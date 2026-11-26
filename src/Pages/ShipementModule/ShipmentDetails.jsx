// import React from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { Container, Title, Text, Card, Divider, Stack, Group, Button, Grid, Flex } from "@mantine/core";
// import { PDFDownloadLink } from "@react-pdf/renderer";
// import ShipmentDetailsPDF from "../../Components/Cards/Shipments/ShipmentDetailsPDF"; // Import PDF Component
// import { IconMapPin, IconPackage } from "@tabler/icons-react";

// const shipments = [
//     {
//         id: 10,
//         shipmentType: "Domestic",
//         dateOfDelivery: "12-09-2025",
//         goodsType: "Furniture",
//         quantity: 2,
//         budget: "20$",
//         pickupAddress1: "123 Main St",
//         pickupAddress2: "Suite 400",
//         pickupPincode: "10001",
//         pickupState: "New York",
//         pickupDistrict: "Manhattan",
//         deliveryAddress1: "456 Elm St",
//         deliveryAddress2: "Apt 22B",
//         deliveryPincode: "90001",
//         deliveryState: "California",
//         deliveryDistrict: "Los Angeles",
//         estimatedCost: "50$",
//         insuranceRequired: "yes",
//         deadline: "15-09-2025",
//         customClearanceDoc: "Required",
//         weight: "500kg",
//         volume: "20 cubic meters",
//         materialDescription: "Office desks and chairs",
//         materialCondition: "New",
//         status: "available"
//     },
//     {
//         "id": 11,
//         "shipmentType": "International",
//         "dateOfDelivery": "20-10-2025",
//         "goodsType": "Electronics",
//         "quantity": 5,
//         "budget": "500$",
//         "pickupAddress1": "789 Oak St",
//         "pickupAddress2": "Warehouse 5",
//         "pickupPincode": "11002",
//         "pickupState": "Texas",
//         "pickupDistrict": "Houston",
//         "deliveryAddress1": "987 Pine St",
//         "deliveryAddress2": "Building A",
//         "deliveryPincode": "75001",
//         "deliveryState": "Texas",
//         "deliveryDistrict": "Dallas",
//         "estimatedCost": "700$",
//         "insuranceRequired": "yes",
//         "deadline": "25-10-2025",
//         "customClearanceDoc": "Required",
//         "weight": "1000kg",
//         "volume": "50 cubic meters",
//         "materialDescription": "Laptops and monitors",
//         "materialCondition": "New",
//         "status": "in transit"
//     },
//     {
//         "id": 12,
//         "shipmentType": "Domestic",
//         "dateOfDelivery": "05-11-2025",
//         "goodsType": "Pharmaceuticals",
//         "quantity": 10,
//         "budget": "200$",
//         "pickupAddress1": "321 Birch St",
//         "pickupAddress2": "Floor 3",
//         "pickupPincode": "22003",
//         "pickupState": "Florida",
//         "pickupDistrict": "Orlando",
//         "deliveryAddress1": "654 Cedar St",
//         "deliveryAddress2": "Unit 12",
//         "deliveryPincode": "33004",
//         "deliveryState": "Florida",
//         "deliveryDistrict": "Miami",
//         "estimatedCost": "350$",
//         "insuranceRequired": "yes",
//         "deadline": "07-11-2025",
//         "customClearanceDoc": "Not Required",
//         "weight": "300kg",
//         "volume": "10 cubic meters",
//         "materialDescription": "Medical supplies",
//         "materialCondition": "Fragile",
//         "status": "pending"
//     },
//     {
//         "id": 13,
//         "shipmentType": "International",
//         "dateOfDelivery": "18-12-2025",
//         "goodsType": "Automobile Parts",
//         "quantity": 3,
//         "budget": "1000$",
//         "pickupAddress1": "456 Willow St",
//         "pickupAddress2": "Dock 7",
//         "pickupPincode": "33005",
//         "pickupState": "California",
//         "pickupDistrict": "San Francisco",
//         "deliveryAddress1": "987 Redwood St",
//         "deliveryAddress2": "Factory 1",
//         "deliveryPincode": "10005",
//         "deliveryState": "New York",
//         "deliveryDistrict": "Brooklyn",
//         "estimatedCost": "1500$",
//         "insuranceRequired": "yes",
//         "deadline": "22-12-2025",
//         "customClearanceDoc": "Required",
//         "weight": "2000kg",
//         "volume": "100 cubic meters",
//         "materialDescription": "Engine parts and gearboxes",
//         "materialCondition": "New",
//         "status": "shipped"
//     }
// ];

// const ShipmentDetails = () => {
//     const { shipmentId } = useParams();
//     const shipment = shipments.find((s) => s.id === parseInt(shipmentId));
//     const navigate = useNavigate();

//     if (!shipment) {
//         return <Container><Title>Shipment Not Found</Title></Container>;
//     }

//     return (



//         <Container fluid w={"80%"} mt="md">
//             <Card shadow="sm" padding="lg" radius="md" withBorder>
//                 <Title order={2} align="center" mb="md" style={{ color: "#4A90E2" }}>Shipment Details</Title>
//                 {/* <Divider mb="md" /> */}

//                 {/* Address Information */}
//                 <Card shadow="xs" padding="md" radius="md" withBorder mb="md">
//                     <Flex mb="lg" gap={10} align={'center'}><IconMapPin /><Title order={3}>Address Information</Title></Flex>
//                     {/* <Title order={4} mb="xs" style={{ color: "#333" }}>Address Information</Title> */}
//                     <Text><strong>Pickup Address:</strong> {shipment.pickupAddress1}, {shipment.pickupAddress2}, {shipment.pickupDistrict}, {shipment.pickupState}, {shipment.pickupPincode}</Text>
//                     <Text><strong>Delivery Address:</strong> {shipment.deliveryAddress1}, {shipment.deliveryAddress2}, {shipment.deliveryDistrict}, {shipment.deliveryState}, {shipment.deliveryPincode}</Text>
//                 </Card>

//                 {/* Shipment Information */}
//                 <Card shadow="xs" padding="md" radius="md" withBorder mb="md">
//                     {/* <Title order={4} mb="xs" style={{ color: "#333" }}>Shipment Information</Title> */}
//                     <Flex mb="lg" gap={10} align={'center'}><IconPackage /><Title order={3}>Shipment Information</Title></Flex>
//                     <Stack spacing="xs">
//                         <Text><strong>Shipment ID:</strong> {shipment.id}</Text>
//                         <Text><strong>Type:</strong> {shipment.shipmentType}</Text>
//                         <Text><strong>Goods:</strong> {shipment.goodsType}</Text>
//                         <Text><strong>Quantity:</strong> {shipment.quantity}</Text>
//                         <Text><strong>Budget:</strong> {shipment.budget}</Text>
//                         <Text><strong>Estimated Cost:</strong> {shipment.estimatedCost}</Text>
//                         <Text><strong>Insurance Required:</strong> {shipment.insuranceRequired}</Text>
//                         <Text><strong>Delivery Date:</strong> {shipment.dateOfDelivery}</Text>
//                     </Stack>
//                 </Card>

//                 {/* Shipment Details */}
//                 <Card shadow="xs" padding="md" radius="md" withBorder>
//                     <Flex mb="lg" gap={10} align={'center'}><IconPackage /><Title order={3}>Shipment Details</Title></Flex>
//                     {/* <Title order={4} mb="xs" style={{ color: "#333" }}>Shipment Details</Title> */}
//                     <Stack spacing="xs">
//                         <Text><strong>Weight:</strong> {shipment.weight}</Text>



//                         <Text><strong>Volume:</strong> {shipment.volume}</Text>
//                         <Text><strong>Material Description:</strong> {shipment.materialDescription}</Text>
//                         <Text><strong>Material Condition:</strong> {shipment.materialCondition}</Text>
//                         <Text><strong>Custom Clearance Doc:</strong> {shipment.customClearanceDoc}</Text>
//                         <Text><strong>Deadline:</strong> {shipment.deadline}</Text>
//                         <Text><strong>Status:</strong> {shipment.status}</Text>
//                     </Stack>
//                 </Card>

//                 {/* <Divider mt="md" /> */}
//                 <Grid align="center" mt="md">
//                     <Grid.Col>
//                         <Button mr={20} variant="outline" color="blue" onClick={() => navigate(-1)}>Back</Button>

//                         {/* <PDFDownloadLink document={<ShipmentDetailsPDF shipment={shipment} />} fileName={`Shipment_${shipment.id}.pdf`}>
//                             {({ loading }) => <Button color="blue">{loading ? "Loading PDF..." : "Download PDF"}</Button>}
//                         </PDFDownloadLink> */}
//                     </Grid.Col>
//                 </Grid>
//             </Card>
//         </Container>
//     );
// };

// export default ShipmentDetails;



import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Container, Title, Text, Card, Flex, Stack } from "@mantine/core";
import { IconMapPin, IconPackage } from "@tabler/icons-react";

const ShipmentDetails = () => {
  const { shipmentId } = useParams();
  const [shipment, setShipment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!shipmentId) {
      setError("Shipment ID not provided.");
      setLoading(false);
      return;
    }

    const fetchShipment = async () => {
      try {
        const response = await axios.get(`http://localhost:9090/shipments/${shipmentId}`);
        setShipment(response.data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch shipment details.");
      } finally {
        setLoading(false);
      }
    };

    fetchShipment();
  }, [shipmentId]);


  if (loading) return <Container><Text>Loading...</Text></Container>;
  if (error) return <Container><Text>{error}</Text></Container>;
  if (!shipment) return <Container><Title>Shipment Not Found</Title></Container>;

  return (
    <Container fluid w={"80%"} mt="md">
      <Card shadow="sm" padding="lg" radius="md" withBorder>
        <Title order={2} align="center" mb="md" style={{ color: "#4A90E2" }}>Shipment Details</Title>

        {/* Address Information */}
        <Card shadow="xs" padding="md" radius="md" withBorder mb="md">
          <Flex mb="lg" gap={10} align={'center'}><IconMapPin /><Title order={3}>Address Information</Title></Flex>
          <Text><strong>Pickup Address:</strong> {shipment.pickupAddress?.addressLine1}, {shipment.pickupAddress?.district}, {shipment.pickupAddress?.state}, {shipment.pickupAddress?.country}, {shipment.pickupAddress?.pincode}</Text>
          <Text><strong>Delivery Address:</strong> {shipment.deliveryAddress?.addressLine1}, {shipment.deliveryAddress?.district}, {shipment.deliveryAddress?.state}, {shipment.deliveryAddress?.country}, {shipment.deliveryAddress?.pincode}</Text>
        </Card>

        {/* Shipment Info */}
        <Card shadow="xs" padding="md" radius="md" withBorder mb="md">
          <Flex mb="lg" gap={10} align={'center'}><IconPackage /><Title order={3}>Shipment Information</Title></Flex>
          <Stack spacing="xs">
            <Text><strong>Shipment ID:</strong> SH00{shipment.id}</Text>
            <Text><strong>Type:</strong> {shipment.shipmentType}</Text>
            <Text><strong>Goods:</strong> {shipment.goods.map(g => `${g.goodsType} (${g.quantity})`).join(", ")}</Text>
            <Text><strong>Budget:</strong> ₹{shipment.estimatedCost?.toFixed(2)}</Text>
            <Text><strong>Delivery Date:</strong> {shipment.deadLine}</Text>
            <Text><strong>Status:</strong> {shipment.status}</Text>
          </Stack>
        </Card>
      </Card>
    </Container>
  );
};

export default ShipmentDetails;
