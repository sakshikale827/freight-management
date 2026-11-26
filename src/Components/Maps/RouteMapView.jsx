import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';  // Ensure Leaflet CSS is included

const RouteMapView = () => {
    // Use useState hook to manage state in functional components
    const [center, setCenter] = useState([51.505, -0.091]);
    const [zoom, setZoom] = useState(13);

    return (
        <div>
            <MapContainer center={center} zoom={zoom} style={{ height: '400px', width: '100%' }}>
                <TileLayer
                    attribution='&amp;copy <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.osm.org/{z}/{x}/{y}.png"
                />
                <Marker position={center}>
                    <Popup>
                        A pretty CSS3 popup. <br /> Easily customizable.
                    </Popup>
                </Marker>
            </MapContainer>
        </div>
    );
};

export default RouteMapView;