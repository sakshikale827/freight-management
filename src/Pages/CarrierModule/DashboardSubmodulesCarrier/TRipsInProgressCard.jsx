// import { Card, Text, Badge, Group, Button } from '@mantine/core';

// const TRipsInProgressCard = ({ trips, onClick }) => {
//   return (
//     <Card withBorder padding="md" radius="md" onClick={onClick} style={{ cursor: 'pointer' }}>
//       <Group position="apart" mb="xs">
//         <Text weight={500}>Order ID: {trips}</Text>
//         <Badge color="blue" variant="light">{trips.status}</Badge>
//       </Group>

//       <Text size="sm" color="dimmed">
//         Vehicle: {trips.vehicleNumber} ({trips.vehicleName})
//       </Text>
//       <Text size="sm" color="dimmed">
//         Driver: {trips.driverName}
//       </Text>
//       <Text size="sm" color="dimmed">
//         Start: {new Date(trips.startDateTime).toLocaleString()}
//       </Text>

//       <Group position="right" mt="md">
//         <Button size="xs" variant="outline">Track</Button>
//       </Group>
//     </Card>
//   );
// };

// export default TRipsInProgressCard;


// import { Card, Text, Badge, Group, Button, Container, Image, Flex } from '@mantine/core';

// const TRipsInProgressCard = ({ trips, onClick }) => {
//   return (
//     <Card withBorder padding="md" radius="md" onClick={onClick} style={{ cursor: 'pointer' }}>
//       <Flex justify="space-between" align="center" gap="md">
//         <Container fluid w="100%" style={{ flex: 1 }}>
//           <Group position="apart" mb="xs">
//             <Text weight={500}>Order ID: {trips.orderId}</Text>
//             <Badge color="blue" variant="light">{trips.status}</Badge>
//           </Group>

//           <Text size="sm" color="dimmed">
//             Vehicle: {trips.vehicleNumber} ({trips.vehicleName})
//           </Text>
//           <Text size="sm" color="dimmed">
//             Driver: {trips.driverName}
//           </Text>
//           <Text size="sm" color="dimmed">  
//             Start: {new Date(trips.startDateTime).toLocaleString()}
//           </Text>
//         </Container>

//         <Image
//           src="https://img.freepik.com/premium-photo/ecommerce-concept-transportation-shipment-delivery-by-truck-3d-illustration_68971-1446.jpg"
//           width={120}
//           height={80}
//           radius="md"
//           fit="cover"
//           alt="Shipment"
//         />
//       </Flex>
//     </Card>
//   );
// };

// export default TRipsInProgressCard;



import { Card, Text, Badge, Group, Container, Image, Flex } from '@mantine/core';

const TRipsInProgressCard = ({ trips, onClick }) => {
  return (
    <Card withBorder padding="md" radius="md" onClick={onClick} style={{ cursor: 'pointer' }}>
      <Flex justify="space-between" align="center" gap="md">
        <Container fluid w="100%" style={{ flex: 1 }}>
          <Group position="apart" mb="xs">
            <Text weight={500}>Order ID:</Text>
            <Badge color="blue" variant="light">{trips.shipmentStatus}</Badge>
          </Group>

          <Text size="sm" color="dimmed">
            From: {trips.pickupAddress.addressLine1}, {trips.pickupAddress.district}, {trips.pickupAddress.state}
          </Text>
          <Text size="sm" color="dimmed">
            To: {trips.deliveryAddress.addressLine1}, {trips.deliveryAddress.district}, {trips.deliveryAddress.state}
          </Text>
          <Text size="sm" color="dimmed">
            Start: {new Date(trips.createdAt).toLocaleString()}
          </Text>
          {trips.deadLine && (
            <Text size="sm" color="dimmed">
              Deadline: {new Date(trips.deadLine).toLocaleString()}
            </Text>
          )}
        </Container>

        <Image
          src="https://img.freepik.com/premium-photo/ecommerce-concept-transportation-shipment-delivery-by-truck-3d-illustration_68971-1446.jpg"
          width={120}
          height={80}
          radius="md"
          fit="cover"
          alt="Shipment"
        />
      </Flex>
    </Card>
  );
};

export default TRipsInProgressCard;

