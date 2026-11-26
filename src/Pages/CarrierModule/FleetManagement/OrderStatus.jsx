import {
  Button,
  Container,
  Flex,
  Loader,
  Paper,
  Text,
  Title,
  TextInput,
} from "@mantine/core";
import React, { useState } from "react";
import { FaTruck } from "react-icons/fa";
import VehicleStatusTable from "../../../Components/Table/VehicleStatusTable/VehicleStatusTable";
import PageHeader from "../../../Components/PageHeader/PageHeader";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
// import "leaflet/dist/leaflet.css";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { createRoot } from "react-dom/client";
import { IconSearch } from "@tabler/icons-react";

const defaultCenter = [37.7749, -122.4194];

const vehicles = [
  {
    id: 1,
    position: [34.0522, -118.2437],
    name: "Los Angeles",
    speed: "70.5 mph",
    fuel: "5.99 MPG",
    condition: "Satisfactory",
    errors: 1,
  },
  {
    id: 2,
    position: [40.7128, -74.006],
    name: "New York",
    speed: "58.3 mph",
    fuel: "6.2 MPG",
    condition: "Good",
    errors: 0,
  },
  {
    id: 3,
    position: [29.7604, -95.3698],
    name: "Houston",
    speed: "64.7 mph",
    fuel: "5.5 MPG",
    condition: "Critical",
    errors: 2,
  },
];

const createCustomIcon = () => {
  const div = document.createElement("div");
  div.style.fontSize = "24px";
  div.style.color = "#ff5733";
  div.style.display = "flex";
  div.style.alignItems = "center";
  div.style.justifyContent = "center";
  div.style.width = "40px";
  div.style.height = "40px";

  const root = createRoot(div);
  root.render(<FaTruck />);

  return L.divIcon({
    html: div,
    iconSize: [40, 40],
    iconAnchor: [20, 20],
    popupAnchor: [0, -20],
    className: "custom-truck-icon",
  });
};

const OrderStatus = () => {
  const [elements, setElements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <Container fluid style={{ marginTop: "40px", width: "100%" }}>
      <PageHeader title="Order Tracking" withActions={true} />
      
      <Flex mt={'xl'} align={"flex-start"} gap={20}>
        <TextInput
          placeholder="Search by order ID"
          icon={<IconSearch size={16} />}
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.currentTarget.value)}
          style={{ maxWidth: "450px" , width:"100%" }}
        />
         <Button >Search</Button>
      </Flex>
      <br />
      {elements.length > 0 ? (
        <VehicleStatusTable elements={elements} loading={loading} setLoading={setLoading} />
      ) : (
        <Flex w={"100%"} align={"center"} justify={"center"}>
          <Loader mt={20} type="bars" />
        </Flex>
      )}
      <h2>Order Tracking</h2>
      <MapContainer center={defaultCenter} zoom={4} style={{ height: "500px", width: "100%" }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {vehicles.map((vehicle) => (
          <Marker
            key={vehicle.id}
            position={vehicle.position}
            icon={createCustomIcon()}
            eventHandlers={{ click: () => setSelectedVehicle(vehicle) }}
          />
        ))}
        {selectedVehicle && (
          <Paper
            style={{
              position: "absolute",
              top: "50px",
              right: "20px",
              zIndex: 1000,
              width: "320px",
              padding: "20px",
              backgroundColor: "#ffffff",
              borderRadius: "10px",
              boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.2)",
            }}
          >
            <Flex justify="space-between" align="center">
              <Title order={4}>Vehicle {selectedVehicle.id}</Title>
              <Text
                style={{
                  backgroundColor: "#4CAF50",
                  color: "white",
                  padding: "5px 12px",
                  borderRadius: "12px",
                  fontSize: "12px",
                  fontWeight: "bold",
                }}
              >
                TRUCK
              </Text>
              <Text
                style={{
                  cursor: "pointer",
                  fontSize: "22px",
                  fontWeight: "bold",
                  color: "#333",
                }}
                onClick={() => setSelectedVehicle(null)}
              >
                &times;
              </Text>
            </Flex>
            <Text mt="sm" size="sm" color="gray">
              Status: On Route
            </Text>
            <Flex justify="space-between" mt="md">
              <Text weight={600} size="sm">
                Vehicle Condition:
              </Text>
              <Text size="sm" color={selectedVehicle.condition === "Critical" ? "red" : "green"}>
                {selectedVehicle.condition}
              </Text>
            </Flex>
            <hr style={{ margin: "8px 0", border: "0.5px solid #ddd" }} />
            <Flex justify="space-between" mt="sm">
              <Text weight={600} size="sm">
                Number of Errors:
              </Text>
              <Text size="sm" color={selectedVehicle.errors > 0 ? "red" : "green"}>
                {selectedVehicle.errors}
              </Text>
            </Flex>
            <hr style={{ margin: "8px 0", border: "0.5px solid #ddd" }} />
            <Flex justify="space-between" mt="sm">
              <Text weight={600} size="sm">
                Average Speed:
              </Text>
              <Text size="sm">{selectedVehicle.speed}</Text>
            </Flex>
            <hr style={{ margin: "8px 0", border: "0.5px solid #ddd" }} />
            <Flex justify="space-between" mt="sm">
              <Text weight={600} size="sm">
                Fuel Consumption:
              </Text>
              <Text size="sm">{selectedVehicle.fuel}</Text>
            </Flex>
            {selectedVehicle.errors > 0 && (
              <Text color="red" weight={600} mt="sm" size="sm">
                Engine critical state: Check fuel pump!
              </Text>
            )}
            <Flex direction="column" mt="lg">
              <Button fullWidth mb="xs" color="blue">
                View All Events
              </Button>
              <Button fullWidth color="blue">
                Trip Details
              </Button>
            </Flex>
          </Paper>
        )}
      </MapContainer>
    </Container>
  );
};

export default OrderStatus;
