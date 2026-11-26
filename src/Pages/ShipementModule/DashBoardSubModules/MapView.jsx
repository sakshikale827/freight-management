// import { Card, Text } from '@mantine/core';

// const MapView = () => (
//   <Card withBorder padding="md" radius="md" style={{ height: 200 }}>
//     <Text>Map view goes here (use Leaflet or Google Maps)</Text>
//   </Card>
// );

// export default MapView;


// import { Card } from '@mantine/core';
// import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
// import 'leaflet/dist/leaflet.css';
// import L from 'leaflet';

// // Fix default marker icon issue
// import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
// import markerIcon from 'leaflet/dist/images/marker-icon.png';
// import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// // Set default icon
// delete L.Icon.Default.prototype._getIconUrl;
// L.Icon.Default.mergeOptions({
//   iconRetinaUrl: markerIcon2x,
//   iconUrl: markerIcon,
//   shadowUrl: markerShadow,
// });

// const MapView = () => (
//   <Card withBorder padding="md" radius="md" style={{ height: 300 }}>
//     <MapContainer
//       center={[51.505, -0.09]} // Default lat/lng
//       zoom={13}
//       style={{ height: '100%', width: '100%' }}
//     >
//       <TileLayer
//         url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//         attribution="&copy; OpenStreetMap contributors"
//       />
//       <Marker position={[51.505, -0.09]}>
//         <Popup>Default Location</Popup>
//       </Marker>
//     </MapContainer>
//   </Card>
// );

// export default MapView;


// import { Card } from '@mantine/core';
// import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
// import L from 'leaflet';
// import 'leaflet/dist/leaflet.css';

// // Fix Leaflet marker issue
// import markerIcon from 'leaflet/dist/images/marker-icon.png';
// import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
// import markerShadow from 'leaflet/dist/images/marker-shadow.png';
// delete L.Icon.Default.prototype._getIconUrl;
// L.Icon.Default.mergeOptions({
//   iconRetinaUrl: markerIcon2x,
//   iconUrl: markerIcon,
//   shadowUrl: markerShadow,
// });

// // Mocked coordinates function (you may use real geocoding API)
// const getLatLng = (city) => {
//   switch (city.toLowerCase()) {
//     case 'shirur': return [18.8231, 74.3756];
//     case 'pune': return [18.5204, 73.8567];
//     default: return [20.5937, 78.9629]; // center of India
//   }
// };

// const MapView = ({ from, to }) => {
//   const fromCoords = getLatLng(from?.city);
//   const toCoords = getLatLng(to?.city);

//   return (
//     <Card withBorder padding="md" radius="md" style={{ height: 300 }}>
//       <MapContainer center={fromCoords} zoom={7} style={{ height: '100%', width: '100%' }}>
//         <TileLayer
//           url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//           attribution="&copy; OpenStreetMap contributors"
//         />
//         <Marker position={fromCoords}>
//           <Popup>Pickup: {from.city}</Popup>
//         </Marker>
//         <Marker position={toCoords}>
//           <Popup>Delivery: {to.city}</Popup>
//         </Marker>
//       </MapContainer>
//     </Card>
//   );
// };

// export default MapView;
// import { Card } from '@mantine/core';
// import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
// import L from 'leaflet';
// import 'leaflet/dist/leaflet.css';
// import 'leaflet-routing-machine/dist/leaflet-routing-machine.css';
// import 'leaflet-routing-machine';

// // Fix Leaflet marker issue
// import markerIcon from 'leaflet/dist/images/marker-icon.png';
// import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
// import markerShadow from 'leaflet/dist/images/marker-shadow.png';
// delete L.Icon.Default.prototype._getIconUrl;
// L.Icon.Default.mergeOptions({
//   iconRetinaUrl: markerIcon2x,
//   iconUrl: markerIcon,
//   shadowUrl: markerShadow,
// });

// // Mocked coordinates function
// const getLatLng = (city) => {
//   if (!city || city.toLowerCase() === 'non') {
//     return [20.5937, 78.9629]; // Center of India
//   }
//   switch (city.toLowerCase()) {
//     case 'shirur': return [18.8231, 74.3756];
//     case 'pune': return [18.5204, 73.8567];
//     case 'mumbai': return [19.0760, 72.8777];
//     case 'delhi': return [28.7041, 77.1025];
//     default: return [20.5937, 78.9629]; // Center of India for unknown cities
//   }
// };

// const MapView = ({ from, to }) => {
//   // Get coordinates with fallbacks
//   const fromCoords = getLatLng(from?.city);
//   const toCoords = getLatLng(to?.city);

//   // Use default center if both coordinates are the same or invalid
//   const centerCoords =
//     fromCoords[0] === toCoords[0] && fromCoords[1] === toCoords[1]
//       ? [20.5937, 78.9629]
//       : fromCoords;

//   // Reference to the map instance
//   const mapRef = (map) => {
//     if (map && from?.city && to?.city && from.city !== to.city) {
//       // Remove existing routing control if any
//       map.eachLayer((layer) => {
//         if (layer instanceof L.Routing.Control) {
//           map.removeControl(layer);
//         }
//       });

//       // Add routing control only if valid cities are provided
//       if (from.city.toLowerCase() !== 'non' && to.city.toLowerCase() !== 'non') {
//         const routingControl = L.Routing.control({
//           waypoints: [
//             L.latLng(fromCoords[0], fromCoords[1]),
//             L.latLng(toCoords[0], toCoords[1]),
//           ],
//           routeWhileDragging: true,
//           show: true,
//           lineOptions: {
//             styles: [{ color: '#0078ff', weight: 5, opacity: 0.7 }],
//           },
//           createMarker: () => null, // Use default Leaflet markers
//           router: L.Routing.osrmv1({
//             serviceUrl: 'https://router.project-osrm.org/route/v1',
//           }),
//           formatter: {
//             // Format distance and time
//             distance: (distance) => `${(distance / 1000).toFixed(1)} km`,
//             time: (time) => {
//               const hours = Math.floor(time / 3600);
//               const minutes = Math.round((time % 3600) / 60);
//               return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
//             },
//           },
//         }).addTo(map);

//         // Add summary to the routing control
//         routingControl.on('routesfound', (e) => {
//           const routes = e.routes;
//           const summary = routes[0].summary;
//           const time = summary.totalTime;
//           const distance = summary.totalDistance;
//           const hours = Math.floor(time / 3600);
//           const minutes = Math.round((time % 3600) / 60);
//           const timeStr = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
//           const distanceStr = `${(distance / 1000).toFixed(1)} km`;

//           // Update the routing control's instructions container with summary
//           const instructionsContainer = document.querySelector('.leaflet-routing-instruction');
//           if (instructionsContainer) {
//             instructionsContainer.innerHTML = `<strong>Estimated Time:</strong> ${timeStr}<br><strong>Distance:</strong> ${distanceStr}`;
//           }
//         });
//       }
//     }
//   };

//   return (
//     <Card withBorder padding="md" radius="md" style={{ height: '100%' }}>
//       <MapContainer
//         center={centerCoords}
//         zoom={7}
//         style={{ height: '100%', width: '100%' }}
//         whenCreated={mapRef}
//       >
//         <TileLayer
//           url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//           attribution="© OpenStreetMap contributors"
//         />
//         {from?.city && from.city.toLowerCase() !== 'non' && (
//           <Marker position={fromCoords}>
//             <Popup>Pickup: {from.city}</Popup>
//           </Marker>
//         )}
//         {to?.city && to.city.toLowerCase() !== 'non' && (
//           <Marker position={toCoords}>
//             <Popup>Delivery: {to.city}</Popup>
//           </Marker>
//         )}
//       </MapContainer>
//     </Card>
//   );
// };

// export default MapView;

// import { Card } from '@mantine/core';
// import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
// import L from 'leaflet';
// import 'leaflet/dist/leaflet.css';
// import 'leaflet-routing-machine/dist/leaflet-routing-machine.css';
// import 'leaflet-routing-machine';

// // Fix Leaflet marker issue
// import markerIcon from 'leaflet/dist/images/marker-icon.png';
// import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
// import markerShadow from 'leaflet/dist/images/marker-shadow.png';
// delete L.Icon.Default.prototype._getIconUrl;
// L.Icon.Default.mergeOptions({
//   iconRetinaUrl: markerIcon2x,
//   iconUrl: markerIcon,
//   shadowUrl: markerShadow,
// });

// // Mocked coordinates function
// const getLatLng = (city) => {
//   if (!city || city.toLowerCase() === 'non') {
//     return [20.5937, 78.9629]; // Center of India
//   }
//   switch (city.toLowerCase()) {
//     case 'shirur': return [18.8231, 74.3756];
//     case 'pune': return [18.5204, 73.8567];
//     case 'mumbai': return [19.0760, 72.8777];
//     case 'delhi': return [28.7041, 77.1025];
//     default: return [20.5937, 78.9629]; // Center of India for unknown cities
//   }
// };

// const MapView = ({ from, to }) => {
//   // Get coordinates with fallbacks
//   const fromCoords = getLatLng(from?.city);
//   const toCoords = getLatLng(to?.city);

//   // Use default center if both coordinates are invalid or the same
//   const defaultCenter = [20.5937, 78.9629]; // Center of India
//   const centerCoords =
//     fromCoords[0] === toCoords[0] && fromCoords[1] === toCoords[1]
//       ? defaultCenter
//       : fromCoords;

//   // Reference to the map instance
//   const mapRef = (map) => {
//     if (map && from?.city && to?.city) {
//       // Remove existing routing control if any
//       map.eachLayer((layer) => {
//         if (layer instanceof L.Routing.Control) {
//           map.removeControl(layer);
//         }
//       });

//       // Check if valid cities are provided and they are different
//       const isValidRoute =
//         from.city.toLowerCase() !== 'non' &&
//         to.city.toLowerCase() !== 'non' &&
//         (fromCoords[0] !== toCoords[0] || fromCoords[1] !== toCoords[1]);

//       if (isValidRoute) {
//         // Add routing control
//         const routingControl = L.Routing.control({
//           waypoints: [
//             L.latLng(fromCoords[0], fromCoords[1]),
//             L.latLng(toCoords[0], toCoords[1]),
//           ],
//           routeWhileDragging: true,
//           show: true,
//           lineOptions: {
//             styles: [{ color: '#0078ff', weight: 5, opacity: 0.7 }],
//           },
//           createMarker: () => null, // Use default Leaflet markers
//           router: L.Routing.osrmv1({
//             serviceUrl: 'https://router.project-osrm.org/route/v1',
//           }),
//           formatter: {
//             distance: (distance) => `${(distance / 1000).toFixed(1)} km`,
//             time: (time) => {
//               const hours = Math.floor(time / 3600);
//               const minutes = Math.round((time % 3600) / 60);
//               return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
//             },
//           },
//         }).addTo(map);

//         // Add summary to the routing control
//         routingControl.on('routesfound', (e) => {
//           const routes = e.routes;
//           const summary = routes[0].summary;
//           const time = summary.totalTime;
//           const distance = summary.totalDistance;
//           const hours = Math.floor(time / 3600);
//           const minutes = Math.round((time % 3600) / 60);
//           const timeStr = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
//           const distanceStr = `${(distance / 1000).toFixed(1)} km`;

//           // Update the routing control's instructions container with summary
//           const instructionsContainer = document.querySelector('.leaflet-routing-instruction');
//           if (instructionsContainer) {
//             instructionsContainer.innerHTML = `<strong>Estimated Time:</strong> ${timeStr}<br><strong>Distance:</strong> ${distanceStr}`;
//           }
//         });

//         // Fit map to bounds of both coordinates
//         const bounds = L.latLngBounds([
//           [fromCoords[0], fromCoords[1]],
//           [toCoords[0], toCoords[1]],
//         ]);
//         map.fitBounds(bounds, { padding: [50, 50], maxZoom: 14 });
//       } else {
//         // If no valid route, center on fromCoords or default
//         map.setView(fromCoords, 7);
//       }
//     }
//   };

//   return (
//     <Card withBorder padding="md" radius="md" style={{ height: '100%' }}>
//       <MapContainer
//         center={centerCoords}
//         zoom={7}
//         style={{ height: '100%', width: '100%' }}
//         whenCreated={mapRef}
//       >
//         <TileLayer
//           url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//           attribution="© OpenStreetMap contributors"
//         />
//         {from?.city && from.city.toLowerCase() !== 'non' && (
//           <Marker position={fromCoords}>
//             <Popup>Pickup: {from.city}</Popup>
//           </Marker>
//         )}
//         {to?.city && to.city.toLowerCase() !== 'non' && (
//           <Marker position={toCoords}>
//             <Popup>Delivery: {to.city}</Popup>
//           </Marker>
//         )}
//       </MapContainer>
//     </Card>
//   );
// };

// export default MapView;



// import { Card } from '@mantine/core';
// import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
// import L from 'leaflet';
// import 'leaflet/dist/leaflet.css';
// import 'leaflet-routing-machine/dist/leaflet-routing-machine.css';
// import 'leaflet-routing-machine';

// // Fix Leaflet marker issue
// import markerIcon from 'leaflet/dist/images/marker-icon.png';
// import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
// import markerShadow from 'leaflet/dist/images/marker-shadow.png';
// delete L.Icon.Default.prototype._getIconUrl;
// L.Icon.Default.mergeOptions({
//   iconRetinaUrl: markerIcon2x,
//   iconUrl: markerIcon,
//   shadowUrl: markerShadow,
// });

// // Function to get coordinates based on state or address
// const getLatLng = (address) => {
//   if (!address || !address.state) {
//     return [20.5937, 78.9629]; // Center of India
//   }
//   const state = address.state.toLowerCase();
//   switch (state) {
//     case 'maharashtra':
//       return address.addressLine1.toLowerCase().includes('pune') ? [18.5204, 73.8567] :
//         address.addressLine1.toLowerCase().includes('mumbai') ? [19.0760, 72.8777] :
//           address.addressLine1.toLowerCase().includes('shirur') ? [18.8231, 74.3756] :
//             [19.7515, 75.7139]; // Default Maharashtra (Aurangabad)
//     case 'delhi':
//       return [28.7041, 77.1025];
//     default:
//       return [20.5937, 78.9629]; // Center of India for unknown states
//   }
// };

// const MapView = ({ from, to }) => {
//   // Get coordinates with fallbacks
//   const fromCoords = getLatLng(from);
//   const toCoords = getLatLng(to);

//   // Use default center if both coordinates are invalid or the same
//   const defaultCenter = [20.5937, 78.9629]; // Center of India
//   const centerCoords =
//     fromCoords[0] === toCoords[0] && fromCoords[1] === toCoords[1]
//       ? defaultCenter
//       : fromCoords;

//   // Reference to the map instance
//   const mapRef = (map) => {
//     if (map && from && to) {
//       // Remove existing routing control if any
//       map.eachLayer((layer) => {
//         if (layer instanceof L.Routing.Control) {
//           map.removeControl(layer);
//         }
//       });

//       // Check if valid addresses are provided and they are different
//       const isValidRoute =
//         from.state && to.state &&
//         (fromCoords[0] !== toCoords[0] || fromCoords[1] !== toCoords[1]);

//       if (isValidRoute) {
//         // Add routing control
//         const routingControl = L.Routing.control({
//           waypoints: [
//             L.latLng(fromCoords[0], fromCoords[1]),
//             L.latLng(toCoords[0], toCoords[1]),
//           ],
//           routeWhileDragging: true,
//           show: true,
//           lineOptions: {
//             styles: [{ color: '#0078ff', weight: 5, opacity: 0.7 }],
//           },
//           createMarker: () => null, // Use default Leaflet markers
//           router: L.Routing.osrmv1({
//             serviceUrl: 'https://router.project-osrm.org/route/v1',
//           }),
//           formatter: {
//             distance: (distance) => `${(distance / 1000).toFixed(1)} km`,
//             time: (time) => {
//               const hours = Math.floor(time / 3600);
//               const minutes = Math.round((time % 3600) / 60);
//               return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
//             },
//           },
//         }).addTo(map);

//         // Add summary to the routing control
//         routingControl.on('routesfound', (e) => {
//           const routes = e.routes;
//           const summary = routes[0].summary;
//           const time = summary.totalTime;
//           const distance = summary.totalDistance;
//           const hours = Math.floor(time / 3600);
//           const minutes = Math.round((time % 3600) / 60);
//           const timeStr = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
//           const distanceStr = `${(distance / 1000).toFixed(1)} km`;

//           // Update the routing control's instructions container with summary
//           const instructionsContainer = document.querySelector('.leaflet-routing-container');
//           if (instructionsContainer) {
//             instructionsContainer.innerHTML = `
//               <div style="padding: 10px;">
//                 <strong>Estimated Time:</strong> ${timeStr}<br>
//                 <strong>Distance:</strong> ${distanceStr}
//               </div>
//             `;
//           }
//         });

//         // Fit map to bounds of both coordinates
//         const bounds = L.latLngBounds([
//           [fromCoords[0], fromCoords[1]],
//           [toCoords[0], toCoords[1]],
//         ]);
//         map.fitBounds(bounds, { padding: [50, 50], maxZoom: 14 });
//       } else {
//         // If no valid route, center on fromCoords or default
//         map.setView(fromCoords, 7);
//       }
//     }
//   };

//   return (
//     <Card withBorder padding="md" radius="md" style={{ height: '100%' }}>
//       <MapContainer
//         center={centerCoords}
//         zoom={7}
//         style={{ height: '100%', width: '100%' }}
//         whenCreated={mapRef}
//       >
//         <TileLayer
//           url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//           attribution="© OpenStreetMap contributors"
//         />
//         {from?.state && (
//           <Marker position={fromCoords}>
//             <Popup>Pickup: {from.addressLine1}, {from.state}</Popup>
//           </Marker>
//         )}
//         {to?.state && (
//           <Marker position={toCoords}>
//             <Popup>Delivery: {to.addressLine1}, {to.state}</Popup>
//           </Marker>
//         )}
//       </MapContainer>
//     </Card>
//   );
// };

// export default MapView;

// import { Card } from '@mantine/core';
// import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
// import L from 'leaflet';
// import 'leaflet/dist/leaflet.css';
// import 'leaflet-routing-machine/dist/leaflet-routing-machine.css';
// import 'leaflet-routing-machine';
// import { useState, useEffect,} from 'react';

// // Fix Leaflet marker issue
// import markerIcon from 'leaflet/dist/images/marker-icon.png';
// import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
// import markerShadow from 'leaflet/dist/images/marker-shadow.png';
// delete L.Icon.Default.prototype._getIconUrl;
// L.Icon.Default.mergeOptions({
//   iconRetinaUrl: markerIcon2x,
//   iconUrl: markerIcon,
//   shadowUrl: markerShadow,
// });

// // Cache to store geocoded coordinates
// const coordCache = new Map();

// // Function to geocode address using Nominatim API
// const geocodeAddress = async (address) => {
//   if (!address || !address.addressLine1 || !address.state) {
//     return [20.5937, 78.9629]; // Center of India
//   }

//   const addressString = `${address.addressLine1}, ${address.state}, India`;
//   const cacheKey = addressString.toLowerCase();

//   // Check cache first
//   if (coordCache.has(cacheKey)) {
//     return coordCache.get(cacheKey);
//   }

//   try {
//     const response = await fetch(
//       `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(addressString)}`
//     );
//     const data = await response.json();

//     if (data && data.length > 0) {
//       const { lat, lon } = data[0];
//       const coords = [parseFloat(lat), parseFloat(lon)];
//       coordCache.set(cacheKey, coords); // Cache the result
//       return coords;
//     } else {
//       return [20.5937, 78.9629]; // Fallback to center of India
//     }
//   } catch (error) {
//     console.error('Geocoding error:', error);
//     return [20.5937, 78.9629]; // Fallback to center of India
//   }
// };

// const MapView = ({ from, to }) => {
//   const [fromCoords, setFromCoords] = useState([20.5937, 78.9629]);
//   const [toCoords, setToCoords] = useState([20.5937, 78.9629]);
//   const [loading, setLoading] = useState(false);

//   // Fetch coordinates when from or to changes
//   useEffect(() => {
//     const fetchCoords = async () => {
//       setLoading(true);
//       const [fromResult, toResult] = await Promise.all([
//         geocodeAddress(from),
//         geocodeAddress(to),
//       ]);
//       setFromCoords(fromResult);
//       setToCoords(toResult);
//       setLoading(false);
//     };

//     fetchCoords();
//   }, [from, to]);

//   // Use default center if both coordinates are the same
//   const defaultCenter = [20.5937, 78.9629]; // Center of India
//   const centerCoords =
//     fromCoords[0] === toCoords[0] && fromCoords[1] === toCoords[1]
//       ? defaultCenter
//       : fromCoords;

//   // Reference to the map instance
//   const mapRef = (map) => {
//     if (map && !loading && from && to) {
//       // Remove existing routing control if any
//       map.eachLayer((layer) => {
//         if (layer instanceof L.Routing.Control) {
//           map.removeControl(layer);
//         }
//       });

//       // Check if valid addresses are provided and they are different
//       const isValidRoute =
//         from?.addressLine1 && to?.addressLine1 &&
//         (fromCoords[0] !== toCoords[0] || fromCoords[1] !== toCoords[1]);

//       if (isValidRoute) {
//         // Add routing control
//         const routingControl = L.Routing.control({
//           waypoints: [
//             L.latLng(fromCoords[0], fromCoords[1]),
//             L.latLng(toCoords[0], toCoords[1]),
//           ],
//           routeWhileDragging: true,
//           show: true,
//           lineOptions: {
//             styles: [{ color: '#0078ff', weight: 5, opacity: 0.7 }],
//           },
//           createMarker: () => null, // Use default Leaflet markers
//           router: L.Routing.osrmv1({
//             serviceUrl: 'https://router.project-osrm.org/route/v1',
//           }),
//           formatter: {
//             distance: (distance) => `${(distance / 1000).toFixed(1)} km`,
//             time: (time) => {
//               const hours = Math.floor(time / 3600);
//               const minutes = Math.round((time % 3600) / 60);
//               return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
//             },
//           },
//         }).addTo(map);

//         // Add summary to the routing control
//         routingControl.on('routesfound', (e) => {
//           const routes = e.routes;
//           const summary = routes[0].summary;
//           const time = summary.totalTime;
//           const distance = summary.totalDistance;
//           const hours = Math.floor(time / 3600);
//           const minutes = Math.round((time % 3600) / 60);
//           const timeStr = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
//           const distanceStr = `${(distance / 1000).toFixed(1)} km`;

//           // Update the routing control's instructions container with summary
//           const instructionsContainer = document.querySelector('.leaflet-routing-container');
//           if (instructionsContainer) {
//             instructionsContainer.innerHTML = `
//               <div style="padding: 10px;">
//                 <strong>Estimated Time:</strong> ${timeStr}<br>
//                 <strong>Distance:</strong> ${distanceStr}
//               </div>
//             `;


//           }
//         });

//         // Fit map to bounds of both coordinates
//         const bounds = L.latLngBounds([
//           [fromCoords[0], fromCoords[1]],
//           [toCoords[0], toCoords[1]],
//         ]);
//         map.fitBounds(bounds, { padding: [50, 50], maxZoom: 14 });
//       } else {
//         // If no valid route, center on fromCoords or default
//         map.setView(fromCoords, 7);
//       }
//     }
//   };

//   return (
//     <Card withBorder padding="md" radius="md" style={{ height: '100%' }}>
//       {loading ? (
//         <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
//           <span>Loading map...</span>
//         </div>
//       ) : (
//         <MapContainer
//           center={centerCoords}
//           zoom={7}
//           style={{ height: '100%', width: '100%' }}
//           whenCreated={mapRef}
//         >
//           <TileLayer
//             url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//             attribution="© OpenStreetMapa contributors"
//           />
//           {from?.addressLine1 && (
//             <Marker position={fromCoords}>
//               <Popup>Pickup: {from.addressLine1}, {from.state}</Popup>
//             </Marker>
//           )}
//           {to?.addressLine1 && (
//             <Marker position={toCoords}>
//               <Popup>Delivery: {to.addressLine1}, {to.state}</Popup>
//             </Marker>
//           )}
//         </MapContainer>
//       )}
//     </Card>
//   );
// };

// export default MapView;

import { Card, Text, Group } from '@mantine/core';
import { MapContainer, TileLayer, Marker, Popup, Tooltip } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet-routing-machine/dist/leaflet-routing-machine.css';
import 'leaflet-routing-machine';
import { useState, useEffect } from 'react';

// Fix Leaflet marker issue
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// Cache to store geocoded coordinates
const coordCache = new Map();

// Function to geocode address using Nominatim API
const geocodeAddress = async (address) => {
  if (!address || !address.addressLine1 || !address.state) {
    return [20.5937, 78.9629]; // Center of India
  }

  const addressString = `${address.addressLine1}, ${address.state}, India`;
  const cacheKey = addressString.toLowerCase();

  // Check cache first
  if (coordCache.has(cacheKey)) {
    return coordCache.get(cacheKey);
  }

  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(addressString)}`
    );
    const data = await response.json();

    if (data && data.length > 0) {
      const { lat, lon } = data[0];
      const coords = [parseFloat(lat), parseFloat(lon)];
      coordCache.set(cacheKey, coords); // Cache the result
      return coords;
    } else {
      return [20.5937, 78.9629]; // Fallback to center of India
    }
  } catch (error) {
    console.error('Geocoding error:', error);
    return [20.5937, 78.9629]; // Fallback to center of India
  }
};

const MapView = ({ from, to }) => {
  const [fromCoords, setFromCoords] = useState([20.5937, 78.9629]);
  const [toCoords, setToCoords] = useState([20.5937, 78.9629]);
  const [loading, setLoading] = useState(false);
  const [estimatedTime, setEstimatedTime] = useState(null);
  const [distance, setDistance] = useState(null);


  // Custom Pickup Icon (green marker)
  const pickupIcon = new L.Icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684908.png',
    iconSize: [30, 40],
    iconAnchor: [15, 40],
    popupAnchor: [0, -35],
  });

  // Custom Delivery Icon (red marker)
  const deliveryIcon = new L.Icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/891/891462.png',
    iconSize: [30, 40],
    iconAnchor: [15, 40],
    popupAnchor: [0, -35],
  });

  // Fetch coordinates when from or to changes
  useEffect(() => {
    const fetchCoords = async () => {
      setLoading(true);
      setEstimatedTime(null); // Reset estimated time
      setDistance(null); // Reset distance
      const [fromResult, toResult] = await Promise.all([
        geocodeAddress(from),
        geocodeAddress(to),
      ]);
      setFromCoords(fromResult);
      setToCoords(toResult);
      setLoading(false);
    };

    fetchCoords();
  }, [from, to]);

  // Use default center if both coordinates are the same
  const defaultCenter = [20.5937, 78.9629]; // Center of India
  const centerCoords =
    fromCoords[0] === toCoords[0] && fromCoords[1] === toCoords[1]
      ? defaultCenter
      : fromCoords;

  // Reference to the map instance
  const mapRef = (map) => {
    if (map && !loading && from && to) {
      // Remove existing routing control if any
      map.eachLayer((layer) => {
        if (layer instanceof L.Routing.Control) {
          map.removeControl(layer);
        }
      });

      // Check if valid addresses are provided and they are different
      const isValidRoute =
        from?.addressLine1 && to?.addressLine1 &&
        (fromCoords[0] !== toCoords[0] || fromCoords[1] !== toCoords[1]);

      if (isValidRoute) {
        // Add routing control
        const routingControl = L.Routing.control({
          waypoints: [
            L.latLng(fromCoords[0], fromCoords[1]),
            L.latLng(toCoords[0], toCoords[1]),
          ],
          routeWhileDragging: true,
          show: true,
          lineOptions: {
            styles: [{ color: '#0078ff', weight: 5, opacity: 0.7 }],
          },
          createMarker: () => null, // Use default Leaflet markers
          router: L.Routing.osrmv1({
            serviceUrl: 'https://router.project-osrm.org/route/v1',
          }),
          formatter: {
            distance: (distance) => `${(distance / 1000).toFixed(1)} km`,
            time: (time) => {
              const hours = Math.floor(time / 3600);
              const minutes = Math.round((time % 3600) / 60);
              return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
            },
          },
        }).addTo(map);

        // Add summary to the routing control
        routingControl.on('routesfound', (e) => {
          const routes = e.routes;
          const summary = routes[0].summary;
          const time = summary.totalTime;
          const distance = summary.totalDistance;
          const hours = Math.floor(time / 3600);
          const minutes = Math.round((time % 3600) / 60);
          const timeStr = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
          const distanceStr = `${(distance / 1000).toFixed(1)} km`;

          // Update state with estimated time and distance
          setEstimatedTime(timeStr);
          setDistance(distanceStr);

          // Update the routing control's instructions container with summary
          const instructionsContainer = document.querySelector('.leaflet-routing-container');
          if (instructionsContainer) {
            instructionsContainer.innerHTML = `
              <div style="padding: 10px;">
                <strong>Estimated Time:</strong> ${timeStr}<br>
                <strong>Distance:</strong> ${distanceStr}
              </div>
            `;
          }
        });

        // Fit map to bounds of both coordinates
        const bounds = L.latLngBounds([
          [fromCoords[0], fromCoords[1]],
          [toCoords[0], toCoords[1]],
        ]);
        map.fitBounds(bounds, { padding: [50, 50], maxZoom: 14 });
      } else {
        // If no valid route, center on fromCoords or default
        map.setView(fromCoords, 7);
        setEstimatedTime(null); // Clear estimated time
        setDistance(null); // Clear distance
      }
    }
  };

  return (
    <Card withBorder padding="md" radius="md" style={{ height: '100%' }}>
      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
          <Text>Loading map...</Text>
        </div>
      ) : (
        <>
          {estimatedTime && distance && from?.addressLine1 && to?.addressLine1 ? (
            <Group mb="md">
              <Text fw={500}>
                From {from.addressLine1}, {from.state} to {to.addressLine1}, {to.state}:&nbsp;
                <Text span c="blue" fw={700}>
                  {estimatedTime}
                </Text>
                &nbsp;({distance})
              </Text>
            </Group>
          ) : (
            <Group mb="md">
              <Text c="dimmed">
                {from?.addressLine1 && to?.addressLine1
                  ? 'No route available between locations'
                  : 'Select a shipment to view route details'}
              </Text>
            </Group>
          )}
          <MapContainer
            center={centerCoords}
            zoom={7}
            style={{ height: 'calc(100% - 40px)', width: '100%' }}
            whenCreated={mapRef}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="© OpenStreetMap contributors"
            />
            {from?.addressLine1 && (
              <Marker position={fromCoords} icon={pickupIcon}>
                <Tooltip direction="top" offset={[0, -20]} opacity={1} permanent>
                  Pickup
                </Tooltip>
                <Popup>
                  <strong>Pickup Address:</strong><br />
                  {from.addressLine1}, {from.state}
                </Popup>
              </Marker>
            )}
            {to?.addressLine1 && (
              <Marker position={toCoords} icon={deliveryIcon}>
                <Tooltip direction="top" offset={[0, -20]} opacity={1} permanent>
                  Delivery
                </Tooltip>
                <Popup>
                  <strong>Delivery Address:</strong><br />
                  {to.addressLine1}, {to.state}
                </Popup>
              </Marker>
            )}
          </MapContainer>
        </>
      )}
    </Card>
  );
};

export default MapView;