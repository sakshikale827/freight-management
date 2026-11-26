// import { Table, Card, Group,Text, Button } from "@mantine/core";

// export default function UpcomingTripsTable({ trips }) {
//   const rows = trips.map((trip) => (
//     <Table.Tr key={trip.id}>
//       <Table.Td>{trip.orderId}</Table.Td>
//       <Table.Td>{trip.vehicleName} ({trip.vehicleNumber})</Table.Td>
//       <Table.Td>{trip.driverName}</Table.Td>
//       <Table.Td>{new Date(trip.startDateTime).toLocaleString()}</Table.Td>
//       <Table.Td>{trip.pickupAddress}</Table.Td>
//       <Table.Td>{trip.deliveryAddress}</Table.Td>
//       <Table.Td>{trip.goodsType}</Table.Td>
//       <Table.Td>
//         <Text color="teal" size="sm">{trip.status}</Text>
//       </Table.Td>
//     </Table.Tr>
//   ));

//   return (
//     <Card withBorder radius="md" padding="md" mt="md" m={'10'}>
//       <Group justify="space-between" mb="md">
//         <Text size="lg" fw={700}>Upcoming Trips</Text>
//         {/* <Button variant="outline" size="xs"  to="/upcoming-trips">
//           View All
//         </Button> */}
//       </Group>
//       <Table.ScrollContainer minWidth={800}>
//         <Table verticalSpacing="sm" striped
//             highlightOnHover
//             withTableBorder
//             withColumnBorders>
//           <Table.Thead>
//             <Table.Tr>
//               <Table.Th>Order ID</Table.Th>
//               <Table.Th>Vehicle</Table.Th>
//               <Table.Th>Driver</Table.Th>
//               <Table.Th>Start Date</Table.Th>
//               <Table.Th>Pickup Address</Table.Th>
//               <Table.Th>Delivery Address</Table.Th>
//               <Table.Th>Goods Type</Table.Th>
//               <Table.Th>Status</Table.Th>
//             </Table.Tr>
//           </Table.Thead>
//           <Table.Tbody>{rows}</Table.Tbody>
//         </Table>
//       </Table.ScrollContainer>
//     </Card>
//   );
// }

// import { Table, Card, Group, Text, Button, Badge } from "@mantine/core";
// import { useNavigate } from "react-router-dom";

// export default function UpcomingTripsTable({ trips }) {
//   const navigate = useNavigate();

//   const viewAllTableData = () => {
//     navigate('/tripmanagementscheduling');
//   };

//   const rows = trips.map((trip) => (
//     <Table.Tr key={trip.id}>
//       <Table.Td>{trip.orderId}</Table.Td>
//       <Table.Td>
//         {trip.vehicleName} ({trip.vehicleNumber})
//       </Table.Td>
//       <Table.Td>{trip.driverName}</Table.Td>
//       <Table.Td>
//         {new Date(trip.startDateTime).toLocaleString("en-IN", {
//           dateStyle: "medium",
//           timeStyle: "short",
//         })}
//       </Table.Td>
//       <Table.Td>
//         {trip.pickupAddress} → {trip.deliveryAddress}
//       </Table.Td>
//       <Table.Td>{trip.goodsType}</Table.Td>
//       <Table.Td>
//         <Badge
//           color={
//             trip.status === "Scheduled"
//               ? "blue"
//               : trip.status === "In Transit"
//                 ? "orange"
//                 : "gray"
//           }
//           variant="light"
//         >
//           {trip.status}
//         </Badge>
//       </Table.Td>
//     </Table.Tr>
//   ));


//   return (
//     <Card withBorder radius="md" padding="md" mt="md" m="10">
//       <Group justify="space-between" mb="md">
//         <Text size="lg" fw={700}>
//           Upcoming Trips
//         </Text>
//         <Button variant="light" size="xs" onClick={viewAllTableData}>
//           View All
//         </Button>
//       </Group>
//       <Table.ScrollContainer minWidth={900}>
//         <Table
//           verticalSpacing="sm"
//           striped
//           highlightOnHover
//           withTableBorder
//           withColumnBorders
//         >
//           <Table.Thead>
//             <Table.Tr>
//               <Table.Th>Order ID</Table.Th>
//               <Table.Th>Vehicle</Table.Th>
//               <Table.Th>Driver</Table.Th>
//               <Table.Th>Start Time</Table.Th>
//               <Table.Th>Route</Table.Th>
//               <Table.Th>Goods</Table.Th>
//               <Table.Th>Status</Table.Th>
//             </Table.Tr>
//           </Table.Thead>
//           <Table.Tbody>{rows}</Table.Tbody>
//         </Table>
//       </Table.ScrollContainer>
//     </Card>
//   );
// }

// import { Table, Card, Group, Text, Button, Badge } from "@mantine/core";
// import { useNavigate } from "react-router-dom";
// import { useState, useEffect } from "react";
// import axios from "axios";

// export default function UpcomingTripsTable() {
//   const navigate = useNavigate();
//   const [trips, setTrips] = useState([]);

//   useEffect(() => {
//     const fetchTrips = async () => {
//       try {
//         const response = await axios.get("http://localhost:9090/carrier-dashboard/2/upcoming");
//         setTrips(response.data);
//       } catch (error) {
//         console.error("Error fetching trips:", error);
//       }
//     };

//     fetchTrips();
//   }, []);

//   const viewAllTableData = () => {
//     navigate('/tripmanagementscheduling');
//   };

//   const rows = trips.map((trip) => (
//     <Table.Tr key={trip.id}>
//       <Table.Td>{trip.id}</Table.Td>
//       <Table.Td>
//         {trip.vehicleName} ({trip.vehicleNumber})
//       </Table.Td>
//       <Table.Td>{trip.driverName}</Table.Td>
//       <Table.Td>
//         {new Date(trip.startDateTime).toLocaleString("en-IN", {
//           dateStyle: "medium",
//           timeStyle: "short",
//         })}
//       </Table.Td>
//       <Table.Td>
//         {trip.pickupAddress} → {trip.deliveryAddress}
//       </Table.Td>
//       <Table.Td>{trip.goodsType}</Table.Td>
//       <Table.Td>
//         <Badge
//           color={
//             trip.status === "Scheduled"
//               ? "blue"
//               : trip.status === "In Transit"
//                 ? "orange"
//                 : "gray"
//           }
//           variant="light"
//         >
//           {trip.status}
//         </Badge>
//       </Table.Td>
//     </Table.Tr>
//   ));

//   return (
//     <Card withBorder radius="md" padding="md" mt="md" m="10">
//       <Group justify="space-between" mb="md">
//         <Text size="lg" fw={700}>
//           Upcoming Trips
//         </Text>
//         <Button variant="light" size="xs" onClick={viewAllTableData}>
//           View All
//         </Button>
//       </Group>
//       <Table.ScrollContainer minWidth={900}>
//         <Table
//           verticalSpacing="sm"
//           striped
//           highlightOnHover
//           withTableBorder
//           withColumnBorders
//         >
//           <Table.Thead>
//             <Table.Tr>
//               <Table.Th>Order ID</Table.Th>
//               <Table.Th>Vehicle</Table.Th>
//               <Table.Th>Driver</Table.Th>
//               <Table.Th>Start Time</Table.Th>
//               <Table.Th>Route</Table.Th>
//               <Table.Th>Goods</Table.Th>
//               <Table.Th>Status</Table.Th>
//             </Table.Tr>
//           </Table.Thead>
//           <Table.Tbody>{rows}</Table.Tbody>
//         </Table>
//       </Table.ScrollContainer>
//     </Card>
//   );
// }


import { Table, Card, Group, Text, Button, Badge } from "@mantine/core";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

export default function UpcomingTripsTable() {
  const navigate = useNavigate();
  const [trips, setTrips] = useState([]);
  const userId = localStorage.getItem('userId');
  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const response = await axios.get(`http://localhost:9090/carrier-dashboard/${userId}/upcoming`);
        setTrips(response.data);
      } catch (error) {
        console.error("Error fetching trips:", error);
      }
    };

    fetchTrips();
  }, []);

  const viewAllTableData = () => {
    navigate('/tripmanagementscheduling');
  };

  const rows = trips.map((trip) => (
    <Table.Tr key={trip.id}>
      <Table.Td>{trip.id}</Table.Td>
      <Table.Td>
        {trip.vehicle?.vehicleName} ({trip.vehicle?.vehicleNumber})
      </Table.Td>
      <Table.Td>{trip.driver?.driverName}</Table.Td>
      <Table.Td>
        {new Date(trip.startDateTime).toLocaleString("en-IN", {
          dateStyle: "medium",
          timeStyle: "short",
        })}
      </Table.Td>
      <Table.Td>
        {trip.pickupAddress} → {trip.deliveryAddress}
      </Table.Td>
      <Table.Td>{trip.typeOfCargo}</Table.Td>
      <Table.Td>
        <Badge
          color={
            trip.status?.toLowerCase() === "scheduled"
              ? "blue"
              : trip.status?.toLowerCase() === "in transit"
              ? "orange"
              : "gray"
          }
          variant="light"
        >
          {trip.status}
        </Badge>
      </Table.Td>
    </Table.Tr>
  ));

  return (
    <Card withBorder radius="md" padding="md" mt="md" m="10">
      <Group justify="space-between" mb="md">
        <Text size="lg" fw={700}>
          Upcoming Trips
        </Text>
        <Button variant="light" size="xs" onClick={viewAllTableData}>
          View All
        </Button>
      </Group>
      <Table.ScrollContainer minWidth={900}>
        <Table
          verticalSpacing="sm"
          striped
          highlightOnHover
          withTableBorder
          withColumnBorders
        >
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Order ID</Table.Th>
              <Table.Th>Vehicle</Table.Th>
              <Table.Th>Driver</Table.Th>
              <Table.Th>Start Time</Table.Th>
              <Table.Th>Route</Table.Th>
              <Table.Th>Goods</Table.Th>
              <Table.Th>Status</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>{rows}</Table.Tbody>
        </Table>
      </Table.ScrollContainer>
    </Card>
  );
}
