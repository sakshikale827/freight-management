import React, { useState, useEffect } from 'react';
import { GoogleMap, LoadScript, DirectionsRenderer } from '@react-google-maps/api';
import { Modal, Button } from '@mantine/core';

const Popup = ({ isOpen, onClose, origin, destination }) => {
  const [directionsResponse, setDirectionsResponse] = useState(null);

  useEffect(() => {
    if (origin && destination) {
      const fetchDirections = async () => {
        const directionsService = new google.maps.DirectionsService();
        directionsService.route(
          {
            origin,
            destination,
            travelMode: google.maps.TravelMode.DRIVING,
          },
          (result, status) => {
            if (status === google.maps.DirectionsStatus.OK) {
              setDirectionsResponse(result);
            } else {
              console.error(`Error fetching directions: ${status}`);
            }
          }
        );
      };

      fetchDirections();
    }
  }, [origin, destination]);

  const containerStyle = {
    width: '100%',
    height: '400px',
  };

  const center = directionsResponse?.routes[0]?.legs[0]?.start_location || {
    lat: 20.5937, // Default latitude (India)
    lng: 78.9629, // Default longitude (India)
  };

  return (
    <Modal
      opened={isOpen}
      onClose={onClose}
      title={`Route from ${origin} to ${destination}`}
      size="lg"
    >
      {/* <LoadScript googleMapsApiKey="YOUR_API_KEY"> */}
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={center}
          zoom={6}
        >
          {directionsResponse && <DirectionsRenderer directions={directionsResponse} />}
        </GoogleMap>
      {/* </LoadScript> */}
      <Button mt="md" onClick={onClose}>
        Close
      </Button>
    </Modal>
  );
};

export default Popup;