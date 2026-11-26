// import { Card, Text, Group } from '@mantine/core';
// import { FaTruck } from 'react-icons/fa';

// const DeliveryCard = ({ from, to }) => (
//   <Card withBorder radius="md" padding="md">
//     <Group position="apart">
//       <Text weight={600}>Shipment number</Text>
//       <FaTruck />
//     </Group>
//     <Text size="sm">+ {from}</Text>
//     <Text size="sm">+ {to}</Text>
//   </Card>
// );

// export default DeliveryCard;



// import { Card, Text, Group, Badge, Stack, Container, Flex, Image } from '@mantine/core';
// import { FaTruck } from 'react-icons/fa';

// const DeliveryCard = ({ shipment, onClick }) => {
//   const {
//     id,
//     pickupAddress,
//     deliveryAddress,
//     // goods,
//     // deadLine,
//     shipmentStatus,
//   } = shipment;

//   return (
//     <Card
//       withBorder
//       radius="md"
//       padding="md"
//       style={{ cursor: 'pointer' }}
//       onClick={() => onClick(shipment)}
//     // mb={25}
//     >
//       <Flex justify="space-between" align="center" gap="md">
//         <Container fluid w="100%" style={{ flex: 1 }}>
//           <Group position="apart" mb="xs">
//             <Text fw={600}>Shipment #{id}</Text>
//             <FaTruck />
//             <Badge color="blue" variant="light">
//               {shipmentStatus}
//             </Badge>
//           </Group>

//           <Stack spacing={2}>
//             <Text size="sm">
//               <strong>From:</strong> {pickupAddress.city}, {pickupAddress.state}
//             </Text>
//             <Text size="sm">
//               <strong>To:</strong> {deliveryAddress.city}, {deliveryAddress.state}
//             </Text>
//           </Stack>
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

// export default DeliveryCard;


import { Card, Text, Group, Badge, Stack, Container, Flex, Image } from '@mantine/core';
import { FaTruck } from 'react-icons/fa';

const DeliveryCard = ({ shipment, onClick }) => {
  const { id, pickupAddress, deliveryAddress, shipmentStatus, deadLine, goods } = shipment;

  return (
    <Card
      withBorder
      radius="md"
      padding="md"
      style={{ cursor: 'pointer' }}
      onClick={() => onClick(shipment)}
    >
      <Flex justify="space-between" align="center" gap="md">
        <Container fluid w="100%" style={{ flex: 1 }}>
          <Group position="apart" mb="xs">
            <Text fw={600}>Shipment #{id}</Text>
            <FaTruck />
            <Badge color="blue" variant="light">
              {shipmentStatus.replace('_', ' ')}
            </Badge>
          </Group>

          <Stack spacing={2}>
            <Text size="sm">
              <strong>From:</strong> {pickupAddress.addressLine1}, {pickupAddress.state}
            </Text>
            <Text size="sm">
              <strong>To:</strong> {deliveryAddress.addressLine1}, {deliveryAddress.state}
            </Text>
            {/* <Text size="sm">
              <strong>Deadline:</strong> {new Date(deadLine).toLocaleDateString()}
            </Text>
            <Text size="sm">
              <strong>Goods:</strong> {goods[0]?.goodsType} ({goods[0]?.subType})
            </Text> */}
          </Stack>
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

export default DeliveryCard;