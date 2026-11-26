// import { Table, Button, Card, Group, Text } from "@mantine/core";
// import { IconTruck } from "@tabler/icons-react";

// export default function SchedulingTripsTable({ trips }) {
//     const rows = trips.map((trip) => (
//         <Table.Tr key={trip.id}>
//             <Table.Td>{trip.orderId}</Table.Td>
//             <Table.Td>{trip.vehicleName}</Table.Td>
//             <Table.Td>{trip.driverName}</Table.Td>
//             <Table.Td>{new Date(trip.startDateTime).toLocaleString()}</Table.Td>
//             <Table.Td>{trip.pickupAddress}</Table.Td>
//             <Table.Td>{trip.deliveryAddress}</Table.Td>
//             <Table.Td>{trip.goodsType}</Table.Td>
//             <Table.Td>
//                 <Text color="orange" size="sm">{trip.status}</Text>
//             </Table.Td>
//             <Table.Td>
//                 <Button
//                     variant="light"
//                     size="xs"
//                     leftSection={<IconTruck size={16} />}
//                     //   component={Link}
//                     to={`/schedule-trip/${trip.id}`}
//                 >
//                     Schedule
//                 </Button>
//             </Table.Td>
//         </Table.Tr>
//     ));

//     return (
//         <Card withBorder radius="md" padding="md" mt="md" m={'10'}>
//             <Group justify="space-between" mb="md">
//                 <Text size="lg" fw={700}>Scheduling Trips</Text>
//                 {/* <Button variant="outline" size="xs" to="/scheduling-trips">
//                     View All
//                 </Button> */}
//             </Group>
//             <Table.ScrollContainer minWidth={800}>
//                 <Table verticalSpacing="sm" striped
//                     highlightOnHover
//                     withTableBorder
//                     withColumnBorders>
//                     <Table.Thead>
//                         <Table.Tr>
//                             <Table.Th>Order ID</Table.Th>
//                             <Table.Th>Vehicle</Table.Th>
//                             <Table.Th>Driver</Table.Th>
//                             <Table.Th>Start Date</Table.Th>
//                             <Table.Th>Pickup Address</Table.Th>
//                             <Table.Th>Delivery Address</Table.Th>
//                             <Table.Th>Goods Type</Table.Th>
//                             <Table.Th>Status</Table.Th>
//                             <Table.Th>Action</Table.Th>
//                         </Table.Tr>
//                     </Table.Thead>
//                     <Table.Tbody>{rows}</Table.Tbody>
//                 </Table>
//             </Table.ScrollContainer>
//         </Card>
//     );
// }