import { IconTruck, IconCalendar, IconBox } from '@tabler/icons-react';
import axios from 'axios';
import { useCallback, useEffect, useState } from 'react';
import { Container, Grid, Card, SimpleGrid, Skeleton, Stack, Group, Flex, Center, Text, Badge, Button, Loader } from '@mantine/core';
import { GoogleMap, useJsApiLoader, DirectionsRenderer, Marker } from '@react-google-maps/api';
import PageHeader from '../../Components/PageHeader/PageHeader';
const coordCache = new Map();

// Fallback coordinates
const FALLBACK_COORDS = {
  pune: { lat: 18.5204, lng: 73.8567 }, // Pune, Maharashtra (used as fallback since city is "pune")
  india: { lat: 20.5937, lng: 78.9629 }, // Center of India
};

// Convert heading degrees to direction
const getDirectionFromHeading = (heading) => {
  if (heading == null) return 'N/A';
  const directions = ['North', 'Northeast', 'East', 'Southeast', 'South', 'Southwest', 'West', 'Northwest'];
  const index = Math.round(heading / 45) % 8;
  return directions[index];
};

const geocodeAddress = async (address) => {
  if (!address || !address.addressLine1 || !address.state || !address.city) {
    console.warn('Invalid address:', address);
    return FALLBACK_COORDS.india;
  }

  const addressString = `${address.addressLine1}, ${address.city}, ${address.state}, ${address.country || 'USA'}`;
  const cacheKey = addressString.toLowerCase().trim();

  if (coordCache.has(cacheKey)) {
    return coordCache.get(cacheKey);
  }

  try {
    const response = await axios.get('http://localhost:9090/carrier/tracking/geocode', {
      params: { address: addressString },
    });
    const data = JSON.parse(response.data); // Backend returns a JSON string
    console.log(`Geocoding response for ${addressString}:`, data);

    if (data.status !== 'OK' || !data.results || data.results.length === 0) {
      throw new Error('Geocoding failed: Invalid response');
    }

    const coords = data.results[0].geometry.location; // { lat, lng }
    if (!coords.lat || !coords.lng) {
      throw new Error('Invalid coordinates');
    }

    coordCache.set(cacheKey, coords);
    return coords;
  } catch (error) {
    console.error(`Geocoding error for ${addressString}:`, error.message);
    if (address.city.toLowerCase() === 'pune') return FALLBACK_COORDS.pune;
    return FALLBACK_COORDS.india;
  }
};

const TrackingShipment = () => {
  const [shipments, setShipments] = useState([]);
  const [selectedShipment, setSelectedShipment] = useState(null);
  const [fromCoords, setFromCoords] = useState(FALLBACK_COORDS.india);
  const [toCoords, setToCoords] = useState(FALLBACK_COORDS.india);
  const [trackingData, setTrackingData] = useState([]);
  const [directions, setDirections] = useState(null);
  const [remainingDistance, setRemainingDistance] = useState('N/A');
  const [remainingDuration, setRemainingDuration] = useState('N/A');
  const [eta, setEta] = useState('N/A');
  const [loadingShipments, setLoadingShipments] = useState(true);
  const [loadingMap, setLoadingMap] = useState(false);
  const [error, setError] = useState(null);
  const [mapKey, setMapKey] = useState(Date.now());
  const shipperId = localStorage.getItem('userId');
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: 'AIzaSyBC60VFi2Xa5ULW2OVr7V8n3H7uB2UrTtk', // Your Google Maps API key
    libraries: ['places'],
  });

  // Fetch active shipments
  useEffect(() => {
    const fetchShipments = async () => {
      try {
        setLoadingShipments(true);
        const response = await fetch(`http://localhost:9090/dashboard/shipper/${shipperId}/active-shipments`);
        if (!response.ok) {
          throw new Error('Failed to fetch active shipments');
        }
        const data = await response.json();
        setShipments(data);
        setLoadingShipments(false);
      } catch (err) {
        setError(err.message);
        setLoadingShipments(false);
      }
    };

    fetchShipments();
  }, [shipperId]);

  const fetchDirectionsWithFallback = useCallback(async (origin, destination, token) => {
    try {
      const directionsResponse = await axios.get('http://localhost:9090/carrier/tracking/directions', {
        params: { origin, destination },
        headers: { Authorization: `Bearer ${token}` },
      });
      const directionsData = JSON.parse(directionsResponse.data); // Backend returns a JSON string
      console.log('Directions Response:', directionsData);

      if (directionsData.status !== 'OK' || !directionsData.routes || !directionsData.routes[0]?.overview_polyline) {
        throw new Error('Invalid directions response');
      }

      return directionsData;
    } catch (err) {
      console.error('Directions API failed:', err.message);
      if (window.google && window.google.maps) {
        const directionsService = new window.google.maps.DirectionsService();
        const request = {
          origin,
          destination,
          travelMode: 'DRIVING',
        };
        try {
          const result = await new Promise((resolve, reject) => {
            directionsService.route(request, (result, status) => {
              if (status === 'OK') resolve(result);
              else reject(new Error(`Directions Service failed: ${status}`));
            });
          });
          console.log('Google Directions Service Response:', result);
          return result;
        } catch (fallbackError) {
          console.error('Directions Service fallback failed:', fallbackError.message);
          throw fallbackError;
        }
      } else {
        throw new Error('Google Maps API not loaded for fallback');
      }
    }
  }, []);

  const fetchRemainingDistanceAndDuration = useCallback(async (currentLocation, destination, token) => {
    try {
      const response = await axios.post(
        'http://localhost:9090/carrier/tracking/distance-matrix',
        {
          origins: [currentLocation],
          destinations: [destination],
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const distanceMatrix = JSON.parse(response.data); // Backend returns a JSON string
      console.log('Distance Matrix Response:', distanceMatrix);

      if (distanceMatrix.status !== 'OK' || !distanceMatrix.rows || !distanceMatrix.rows[0]?.elements[0]?.distance) {
        throw new Error('Invalid distance matrix response');
      }

      const element = distanceMatrix.rows[0].elements[0];
      return {
        remainingDistance: element.distance.text,
        remainingDuration: element.duration.text,
        remainingDurationInSeconds: element.duration.value, // Duration in seconds for ETA calculation
      };
    } catch (err) {
      console.error('Distance Matrix API failed:', err.message);
      return { remainingDistance: 'N/A', remainingDuration: 'N/A', remainingDurationInSeconds: 0 };
    }
  }, []);

  const calculateETA = (remainingDurationInSeconds) => {
    if (!remainingDurationInSeconds) return 'N/A';
    const now = new Date('2025-06-05T13:09:00+05:30'); // Current time: 01:09 PM IST on June 05, 2025
    const etaDate = new Date(now.getTime() + remainingDurationInSeconds * 1000);
    return etaDate.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
  };

  const fetchRouteAndTracking = useCallback(async () => {
    if (!isLoaded || !selectedShipment || !selectedShipment.pickupAddress?.addressLine1 || !selectedShipment.deliveryAddress?.addressLine1) {
      console.warn('Cannot fetch route:', { isLoaded, selectedShipment });
      setDirections(null);
      setTrackingData([]);
      setRemainingDistance('N/A');
      setRemainingDuration('N/A');
      setEta('N/A');
      setFromCoords(FALLBACK_COORDS.india);
      setToCoords(FALLBACK_COORDS.india);
      setLoadingMap(false);
      return;
    }

    setLoadingMap(true);
    try {
      // Geocode pickup and delivery addresses for markers
      const [fromResult, toResult] = await Promise.all([
        geocodeAddress(selectedShipment.pickupAddress),
        geocodeAddress(selectedShipment.deliveryAddress),
      ]);
      console.log('Coordinates:', { from: fromResult, to: toResult });
      setFromCoords(fromResult);
      setToCoords(toResult);

      // Fetch tracking data
      const token = localStorage.getItem('authToken');
      let latestTracking = null;
      if (selectedShipment.id) {
        try {
          const trackingResponse = await axios.get(
            `http://localhost:9090/carrier/tracking/shipment/${selectedShipment.id}`,
            { headers: { Authorization: `Bearer ${token}` } }
          );
          console.log('Tracking Data:', trackingResponse.data);
          const tracking = Array.isArray(trackingResponse.data) ? trackingResponse.data : [];
          setTrackingData(tracking);
          latestTracking = tracking.length > 0 ? tracking[0] : null;
        } catch (err) {
          console.warn('Tracking API failed:', err.message);
          setTrackingData([]);
        }
      }

      // Fetch directions from current location (or pickup if no tracking) to delivery
      const addressStringTo = `${selectedShipment.deliveryAddress.addressLine1}, ${selectedShipment.deliveryAddress.city}, ${selectedShipment.deliveryAddress.state}, ${selectedShipment.deliveryAddress.country}`;
      let origin;
      if (latestTracking && latestTracking.latitude && latestTracking.longitude) {
        // Use current vehicle location as origin
        origin = `${latestTracking.latitude},${latestTracking.longitude}`;
      } else {
        // Fallback to pickup address if no tracking data
        origin = `${selectedShipment.pickupAddress.addressLine1}, ${selectedShipment.pickupAddress.city}, ${selectedShipment.pickupAddress.state}, ${selectedShipment.pickupAddress.country}`;
      }

      try {
        const directionsData = await fetchDirectionsWithFallback(origin, addressStringTo, token);
        setDirections(directionsData);
        const route = directionsData.routes[0]?.legs[0];
        setRemainingDistance(route?.distance?.text || 'N/A');
        setRemainingDuration(route?.duration?.text || 'N/A');
        setEta(calculateETA(route?.duration?.value || 0));
      } catch (err) {
        console.error('Failed to fetch directions:', err.message);
        setDirections(null);
        setRemainingDistance('N/A');
        setRemainingDuration('N/A');
        setEta('N/A');
      }

      // If we already used Directions API for distance and duration, no need for Distance Matrix
      // But if Directions API fails, you might still want to call Distance Matrix as a fallback (optional)

      setMapKey(Date.now()); // Force map re-render
    } catch (error) {
      console.error('Fetch error:', error.message);
      setDirections(null);
      setTrackingData([]);
      setRemainingDistance('N/A');
      setRemainingDuration('N/A');
      setEta('N/A');
      setFromCoords(FALLBACK_COORDS.india);
      setToCoords(FALLBACK_COORDS.india);
    } finally {
      setLoadingMap(false);
    }
  }, [isLoaded, selectedShipment, fetchDirectionsWithFallback]);

  // Real-time polling for updates
  useEffect(() => {
    fetchRouteAndTracking(); 
  }, [fetchRouteAndTracking]);

  const renderShipmentCard = (shipment) => {
    const { id, pickupAddress, deliveryAddress, shipmentStatus, shipmentType, deadLine, goods, estimatedCost } = shipment;

    const handleButtonClick = (e) => {
      e.stopPropagation();
      console.log('View Route Button Clicked:', shipment);
      setSelectedShipment(shipment);
    };

    return (
      <Card
        withBorder
        radius="md"
        padding="md"
        style={{ cursor: 'pointer', marginBottom: '10px' }}
        onClick={() => {
          console.log('Card Clicked:', shipment);
          setSelectedShipment(shipment);
        }}
        key={id}
      >
        <Group position="apart" mb="xs">
          <Text fw={700}>Shipment ID: {id}</Text>
          <Badge color={shipmentStatus === 'IN_TRANSIT' ? 'blue' : 'green'} variant="light">
            {shipmentStatus}
          </Badge>
        </Group>
        <Stack spacing="xs">
          <Group spacing="xs">
            <IconTruck size={16} />
            <Text size="sm">
              From: {pickupAddress.addressLine1}, {pickupAddress.city}, {pickupAddress.state}
            </Text>
          </Group>
          <Group spacing="xs">
            <IconTruck size={16} />
            <Text size="sm">
              To: {deliveryAddress.addressLine1}, {deliveryAddress.city}, {deliveryAddress.state}
            </Text>
          </Group>
          <Group spacing="xs">
            <IconBox size={16} />
            <Text size="sm">
              Goods: {goods.map((item) => `${item.quantity} x ${item.subType} (${item.goodsType})`).join(', ')}
            </Text>
          </Group>
          <Group spacing="xs">
            <IconCalendar size={16} />
            <Text size="sm">Deadline: {new Date(deadLine).toLocaleDateString()}</Text>
          </Group>
          <Text size="sm">Type: {shipmentType}</Text>
          <Text size="sm">Estimated Cost: ${estimatedCost}</Text>
        </Stack>
        <Button variant="outline" size="xs" mt="md" onClick={handleButtonClick}>
          View Route & Track
        </Button>
      </Card>
    );
  };

  const renderMap = () => {
    const containerStyle = { width: '100%', height: 'calc(100% - 40px)' };
    const center = fromCoords.lat === toCoords.lat && fromCoords.lng === toCoords.lng
      ? FALLBACK_COORDS.india
      : { lat: (fromCoords.lat + toCoords.lat) / 2, lng: (fromCoords.lng + toCoords.lng) / 2 };

    const latestTracking = trackingData.length > 0 ? trackingData[0] : null;

    if (loadError) {
      return (
        <Card withBorder padding="md" radius="md" style={{ height: '100%' }}>
          <Text c="red">Error loading Google Maps: {loadError.message}</Text>
        </Card>
      );
    }

    return (
      <Card withBorder padding="md" radius="md" style={{ height: '100%' }}>
        {loadingMap || !isLoaded ? (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
            <Loader />
          </div>
        ) : (
          <>
            <Group mb="md" direction="column">
              {selectedShipment?.pickupAddress?.addressLine1 && selectedShipment?.deliveryAddress?.addressLine1 ? (
                <>
                  <Text fw={500}>
                    From {latestTracking ? 'Current Location' : selectedShipment.pickupAddress.addressLine1 + ', ' + selectedShipment.pickupAddress.city + ', ' + selectedShipment.pickupAddress.state} to{' '}
                    {selectedShipment.deliveryAddress.addressLine1}, {selectedShipment.deliveryAddress.city}, {selectedShipment.deliveryAddress.state}
                  </Text>
                  <Text size="sm">
                    Remaining Distance: <Text span c="blue" fw={700}>{remainingDistance}</Text>
                  </Text>
                  <Text size="sm">
                    Remaining Duration: <Text span c="blue" fw={700}>{remainingDuration}</Text>
                  </Text>
                  <Text size="sm">
                    Estimated Delivery Time: <Text span c="green" fw={700}>{eta}</Text>
                  </Text>
                  {latestTracking && (
                    <>
                      <Text size="sm">
                        Current Location: {latestTracking.latitude}, {latestTracking.longitude}
                      </Text>
                      <Text size="sm">
                        Direction: {getDirectionFromHeading(latestTracking.heading)}
                      </Text>
                      <Text size="sm">
                        Speed: {latestTracking.speed || 0} mph
                      </Text>
                      <Text size="sm">
                        Last Update: {new Date(latestTracking.timestamp).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
                      </Text>
                    </>
                  )}
                </>
              ) : (
                <Text c="dimmed">Select a shipment to view route details</Text>
              )}
            </Group>
            <GoogleMap
              key={mapKey}
              mapContainerStyle={containerStyle}
              center={center}
              zoom={8}
              options={{ disableDefaultUI: false, zoomControl: true }}
            >
              {selectedShipment?.pickupAddress?.addressLine1 && (
                <Marker
                  position={fromCoords}
                  icon={{ url: 'https://cdn-icons-png.flaticon.com/512/684/684908.png', scaledSize: new window.google.maps.Size(30, 40) }}
                  title="Pickup"
                  label={{ text: 'Pickup', color: 'black', fontSize: '12px', fontWeight: 'bold' }}
                />
              )}
              {selectedShipment?.deliveryAddress?.addressLine1 && (
                <Marker
                  position={toCoords}
                  icon={{ url: 'https://cdn-icons-png.flaticon.com/512/891/891462.png', scaledSize: new window.google.maps.Size(30, 40) }}
                  title="Delivery"
                  label={{ text: 'Delivery', color: 'black', fontSize: '12px', fontWeight: 'bold' }}
                />
              )}
              {latestTracking && latestTracking.latitude && latestTracking.longitude && (
                <Marker
                  position={{ lat: latestTracking.latitude, lng: latestTracking.longitude }}
                  icon={{ url: 'https://cdn-icons-png.flaticon.com/512/171/171239.png', scaledSize: new window.google.maps.Size(30, 30) }}
                  title="Current Location"
                  label={{ text: 'Vehicle', color: 'black', fontSize: '12px', fontWeight: 'bold' }}
                />
              )}
              {directions && (
                <DirectionsRenderer
                  directions={directions}
                  options={{
                    suppressMarkers: true,
                    polylineOptions: {
                      strokeColor: '#0000FF', // Blue line
                      strokeWeight: 5,
                      strokeOpacity: 0.8,
                    },
                  }}
                />
              )}
            </GoogleMap>
          </>
        )}
      </Card>
    );
  };

  return (
    // <Container fluid style={{ marginTop: '30px', width: '100%' }}>
      <Container w="100%" fluid style={{ marginTop: '30px', width: '100%' }}>
      <PageHeader title="Shipment Tracking" withActions={true} />
      <Card withBorder radius="md" padding="md" mt="xl" m="sm">
        <Grid>
          <Grid.Col span={6} h="70vh">
            {/* Scrollable container for shipments */}
            <div style={{ maxHeight: '70vh', overflowY: 'auto', paddingRight: '10px' }}>
              <SimpleGrid cols={1}>
                {loadingShipments ? (
                  <>
                    <Card withBorder radius="md" padding="md">
                      <Flex justify="space-between" align="center" gap="md">
                        <Container fluid w="100%" style={{ flex: 1 }}>
                          <Group position="apart" mb="xs">
                            <Skeleton height={20} width="30%" radius="sm" />
                            <Skeleton circle height={24} width={24} />
                            <Skeleton height={20} width="20%" radius="sm" />
                          </Group>
                          <Stack spacing={2}>
                            <Skeleton height={16} width="80%" radius="sm" />
                            <Skeleton height={16} width="80%" radius="sm" />
                          </Stack>
                        </Container>
                        <Skeleton height={80} width={120} radius="md" />
                      </Flex>
                    </Card>
                    <Card withBorder radius="md" padding="md">
                      <Flex justify="space-between" align="center" gap="md">
                        <Container fluid w="100%" style={{ flex: 1 }}>
                          <Group position="apart" mb="xs">
                            <Skeleton height={20} width="30%" radius="sm" />
                            <Skeleton circle height={24} width={24} />
                            <Skeleton height={20} width="20%" radius="sm" />
                          </Group>
                          <Stack spacing={2}>
                            <Skeleton height={16} width="80%" radius="sm" />
                            <Skeleton height={16} width="80%" radius="sm" />
                          </Stack>
                        </Container>
                        <Skeleton height={80} width={120} radius="md" />
                      </Flex>
                    </Card>
                  </>
                ) : error ? (
                  <Center>❌ Error: {error}</Center>
                ) : shipments.length > 0 ? (
                  shipments.map((shipment) => renderShipmentCard(shipment))
                ) : (
                  <Center>🚫 No Active Shipments Found</Center>
                )}
              </SimpleGrid>
            </div>
          </Grid.Col>
          <Grid.Col span={6} h="70vh">
            {renderMap()}
          </Grid.Col>
        </Grid>
      </Card>
    </Container>
  );
};

export default TrackingShipment;