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
//     iconRetinaUrl: markerIcon2x,
//     iconUrl: markerIcon,
//     shadowUrl: markerShadow,
// });

// // Mocked coordinates function
// const getLatLng = (address) => {
//     if (!address || address.toLowerCase() === 'non') {
//         return [20.5937, 78.9629];
//     }

//     // Simple keyword matching based on city name in address string
//     const lower = address.toLowerCase();
//     if (lower.includes('shirur')) return [18.8231, 74.3756];
//     if (lower.includes('pune')) return [18.5204, 73.8567];
//     if (lower.includes('mumbai')) return [19.0760, 72.8777];
//     if (lower.includes('bengaluru')) return [12.9716, 77.5946];
//     if (lower.includes('chennai')) return [13.0827, 80.2707];
//     if (lower.includes('delhi')) return [28.6139, 77.2090];
//     if (lower.includes('sikar')) return [27.6121, 75.1399];

//     return [20.5937, 78.9629];
// };

// const MapViewForTrip = ({ from, to }) => {
//     const fromCoords = getLatLng(from);
//     const toCoords = getLatLng(to);

//     const centerCoords =
//         fromCoords[0] === toCoords[0] && fromCoords[1] === toCoords[1]
//             ? [20.5937, 78.9629]
//             : fromCoords;

//     return (
//         <Card withBorder padding="md" radius="md" style={{ height: '100%' }}>
//             <MapContainer center={centerCoords} zoom={7} scrollWheelZoom={true} style={{ height: '100%', width: '100%' }}>
//                 <TileLayer
//                     url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//                     attribution="© OpenStreetMap contributors"
//                 />
//                 {from && from.toLowerCase() !== 'non' && (
//                     <Marker position={fromCoords}>
//                         <Popup>Pickup: {from}</Popup>
//                     </Marker>
//                 )}
//                 {to && to.toLowerCase() !== 'non' && (
//                     <Marker position={toCoords}>
//                         <Popup>Delivery: {to}</Popup>
//                     </Marker>
//                 )}
//             </MapContainer>
//         </Card>
//     );
// };


// export default MapViewForTrip;


import { Card } from '@mantine/core';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import axios from 'axios';
import { useEffect, useState } from 'react';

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

// Mocked coordinates function updated to handle address objects
const getLatLng = (address) => {
    if (!address || !address.district) {
        return [20.5937, 78.9629];
    }

    // Simple keyword matching based on district name in address object
    const lower = address.district.toLowerCase();
    if (lower.includes('shirur')) return [18.8231, 74.3756];
    if (lower.includes('pune')) return [18.5204, 73.8567];
    if (lower.includes('mumbai')) return [19.0760, 72.8777];
    if (lower.includes('bengaluru')) return [12.9716, 77.5946];
    if (lower.includes('chennai')) return [13.0827, 80.2707];
    if (lower.includes('delhi')) return [28.6139, 77.2090];
    if (lower.includes('sikar')) return [27.6121, 75.1399];
    // Map US districts to coordinates (example mappings)
    if (lower.includes('santa clara')) return [37.3541, -121.9552];
    if (lower.includes('manhattan')) return [40.7831, -73.9712];

    return [20.5937, 78.9629];
};

const MapViewForTrip = () => {
    const [pickupAddress, setPickupAddress] = useState(null);
    const [deliveryAddress, setDeliveryAddress] = useState(null);

    useEffect(() => {
        const fetchShipments = async () => {
            try {
                const response = await axios.get('http://localhost:9090/carrier-dashboard/2/active-shipments');
                const shipment = response.data[0]; // Assuming we use the first shipment
                setPickupAddress(shipment.pickupAddress);
                setDeliveryAddress(shipment.deliveryAddress);
            } catch (error) {
                console.error('Error fetching shipments:', error);
            }
        };
        fetchShipments();
    }, []);

    const fromCoords = getLatLng(pickupAddress);
    const toCoords = getLatLng(deliveryAddress);

    const centerCoords =
        fromCoords[0] === toCoords[0] && fromCoords[1] === toCoords[1]
            ? [20.5937, 78.9629]
            : fromCoords;

    return (
        <Card withBorder padding="md" radius="md" style={{ height: '100%' }}>
            <MapContainer center={centerCoords} zoom={7} scrollWheelZoom={true} style={{ height: '100%', width: '100%' }}>
                <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution="© OpenStreetMap contributors"
                />
                {pickupAddress && pickupAddress.district !== 'non' && (
                    <Marker position={fromCoords}>
                        <Popup>Pickup: {pickupAddress.district}</Popup>
                    </Marker>
                )}
                {deliveryAddress && deliveryAddress.district !== 'non' && (
                    <Marker position={toCoords}>
                        <Popup>Delivery: {deliveryAddress.district}</Popup>
                    </Marker>
                )}
            </MapContainer>
        </Card>
    );
};

export default MapViewForTrip;