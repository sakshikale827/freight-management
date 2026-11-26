// import { IconAccessPoint, IconArrowDownRight, IconArrowUpRight, IconCheck, IconCoin, IconReceipt2, IconUserPlus } from '@tabler/icons-react';
// import { Container, Group, Paper, SimpleGrid, Text } from '@mantine/core';
// import PageHeader from '../../../Components/PageHeader/PageHeader';
// import { Chart as ChartJS, CategoryScale, LinearScale, LineElement, BarElement, Title, Tooltip, Legend ,ArcElement} from 'chart.js';
// import { Bar, Line, Pie } from 'react-chartjs-2';
// ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement,LineElement, Title, Tooltip, Legend);


// const MonthlyShipmentTrendsdata = {
//   labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'], // Months
//   datasets: [
//     {
//       label: 'Shipments',
//       data: [120, 200, 180, 220, 250, 300, 280], // Shipment numbers per month
//       fill: false,
//       borderColor: '#36A2EB',
//       tension: 0.1,
//     },
//   ],
// };
// const MonthlyShipmentTrendsoptions = {
//   responsive: true,
//   scales: {
//     x: {
//       title: {
//         display: true,
//         text: 'Month',
//       },
//     },
//     y: {
//       title: {
//         display: true,
//         text: 'Shipments',
//       },
//       beginAtZero: true,
//     },
//   },
// };
// const shipmentStatusdata = {
//   labels: ['Pending', 'In Transit', 'Delivered'], // Shipment statuses
//   datasets: [
//     {
//       data: [45, 30, 25], // Percentage of shipments in each status
//       backgroundColor: ['#FFCD56', '#36A2EB', '#FF6384'], // Colors for the segments
//       hoverBackgroundColor: ['#FFB347', '#59A7D4', '#FF4F77'], // Hover colors
//     },
//   ],
// };
// const shipmentStatusoptions = {
//   responsive: true,
//   plugins: {
//     legend: {
//       position: 'top',
//     },
//   },
// };
// const bidata = {
//   labels: ['Carrier A', 'Carrier B', 'Carrier C', 'Carrier D'], // Carriers
//   datasets: [
//     {
//       label: 'Bid Amount ($)',
//       data: [1200, 1800, 1400, 1600], // Bid Amounts
//       backgroundColor: 'rgba(75, 192, 192, 0.2)',
//       borderColor: 'rgba(75, 192, 192, 1)',
//       borderWidth: 1,
//     },
//   ],
// };
// const bidoptions = {
//   responsive: true,
//   scales: {
//     x: {
//       title: {
//         display: true,
//         text: 'Carriers',
//       },
//     },
//     y: {
//       title: {
//         display: true,
//         text: 'Bid Amount ($)',
//       },
//       beginAtZero: true,
//     },
//   },
// };
// const icons = {
//   user: IconUserPlus,
//   discount: IconCheck,
//   receipt: IconReceipt2,
//   coin: IconCoin,
//   bidAccept: IconAccessPoint
// };

// const data = [
//   { title: 'Total Shipments', icon: 'receipt', value: '5,423', diff: 12, description: 'Count of all shipments created.' },
//   { title: 'Active Shipments', icon: 'coin', value: '3,128', diff: 5, description: 'Shipments that are in progress.' },
//   { title: 'Completed Shipments', icon: 'discount', value: '1,978', diff: -8, description: 'Shipments that have been delivered.' },
//   { title: 'Pending Bids', icon: 'user', value: '345', diff: 15, description: 'Shipments that are waiting for carrier bids.' },
//   { title: 'Accepted Bids', icon: 'bidAccept', value: '210', diff: 7, description: 'Number of bids that have been accepted.' },
// ];

// export default function ShipmentDashboard() {
//   const stats = data.map((stat) => {
//     const Icon = icons[stat.icon];
//     const DiffIcon = stat.diff > 0 ? IconArrowUpRight : IconArrowDownRight;

//     return (
//       <Paper withBorder p="md" radius="md" key={stat.title}>
//         <Group justify="space-between">
//           <Text size="sm" color="dimmed" fw={700}>
//             {stat.title}
//           </Text>
//           <Icon size={22} stroke={1.5} />
//         </Group>

//         <Group align="flex-end" gap="xs" mt={25}>
//           <Text>{stat.value}</Text>
//           <Text color={stat.diff > 0 ? 'teal' : 'red'} size="sm" weight={500}>
//             <span>{stat.diff}%</span>
//             <DiffIcon size={16} stroke={1.5} />
//           </Text>
//         </Group>

//         <Text size="xs" color="dimmed" mt={7}>
//           {stat.description}
//         </Text>

//       </Paper>
//     );
//   });

//   return (
//     <Container fluid w={'100%'} p={0}>
//       <PageHeader title="Shipment Dashboard" p="10px 10px 0px" />
//       <SimpleGrid mt="md" cols={{ base: 1, sm: 2, md: 3, lg: 5 }} p={'sm'}>
//         {stats}
//       </SimpleGrid>
//       <Paper withBorder p="md" radius="md">
//       <h3>Bids Overview</h3>
//       <Bar data={bidata} options={bidoptions} />
//       <Paper withBorder p="md" radius="md">
//       <h3>Shipment Status Breakdown</h3>
//       <Pie data={shipmentStatusdata} options={shipmentStatusoptions} />
//     </Paper>
//     </Paper>
//     <Paper withBorder p="md" radius="md">
//       <h3>Monthly Shipment Trends</h3>
//       {/* <Line data={MonthlyShipmentTrendsdata} options={MonthlyShipmentTrendsoptions} /> */}
//     </Paper>
//     </Container>
//   );
// }

// import { Link } from 'react-router-dom';
// import { IconArrowDown, IconArrowDownRight, IconArrowUp, IconArrowUpRight, IconBox, IconCheck, IconCoin, IconReceipt2, IconTruckDelivery, IconUserPlus } from '@tabler/icons-react';
// import { Container, Group, Paper, SimpleGrid, Text, Box, Grid, Card } from '@mantine/core';
// import { Chart as ChartJS, CategoryScale, LinearScale, LineElement, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
// import PageHeader from '../../Components/PageHeader/PageHeader';
// import ShipmentChart from './DashBoardSubModules/ShipmentChart';
// import MonthlyProfitChart from './DashBoardSubModules/MonthlyProfitChart';
// import MapView from './DashBoardSubModules/MapView';
// import DeliveryCard from './DashBoardSubModules/DeliveryCard';
// import { useState } from 'react';

// // Registering required chart.js components
// ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, LineElement, Title, Tooltip, Legend);

// // Data for charts
// const MonthlyShipmentTrendsdata = [
//     {
//         date: 'Mar 22',
//         Shipments: 110,
//     },
//     {
//         date: 'Mar 23',
//         Shipments: 60,
//     },
//     {
//         date: 'Mar 24',
//         Shipments: 80,
//     },
//     {
//         date: 'Mar 25',
//         Shipments: null,
//     },
//     {
//         date: 'Mar 26',
//         Shipments: null,
//     },
//     {
//         date: 'Mar 27',
//         Shipments: 40,
//     },
//     {
//         date: 'Mar 28',
//         Shipments: 120,
//     },
//     {
//         date: 'Mar 29',
//         Shipments: 80,
//     },
// ];

// // Icons mapping for the stats
// const icons = {
//     user: IconArrowUp,
//     discount: IconCheck,
//     receipt: IconBox,
//     coin: IconTruckDelivery,
//     bidAccept: IconArrowDown,
// };

// // Stats data
// const data = [
//     {
//         title: 'Total Shipments',
//         icon: 'receipt',
//         value: '5,423',
//         diff: 12,
//         description: 'Count of all shipments created.',
//         color: '#e3f2fd', // Light Blue
//         link: '/shipments'
//     },
//     {
//         title: 'Active Shipments',
//         icon: 'coin',
//         value: '3,128',
//         diff: 5,
//         description: 'Shipments that are in progress.',
//         color: '#e8f5e9', // Light Green
//         link: '/shipments'
//     },
//     {
//         title: 'Completed Shipments',
//         icon: 'discount',
//         value: '1,978',
//         diff: -8,
//         description: 'Shipments that have been delivered.',
//         color: '#fff8e1' // Light Yellow
//     },
//     {
//         title: 'Revenue',
//         icon: 'discount',
//         value: '1,978',
//         diff: -8,
//         description: 'Total revenue from completed shipments.',
//         color: '#fff8e1' // Light Yellow
//     },
//     {
//         title: 'Pending Bids',
//         icon: 'user',
//         value: '345',
//         diff: 15,
//         description: 'Shipments that are waiting for carrier bids.',
//         color: '#f3e5f5', // Light Purple
//         link: '/acceptBit'
//     },
//     {
//         title: 'Accepted Bids',
//         icon: 'bidAccept',
//         value: '210',
//         diff: 7,
//         description: 'Number of bids that have been accepted.',
//         color: '#fbe9e7', // Light Coral,
//         link: '/acceptBit'
//     }
// ];

// const shipments = [{
//     "id": 16,
//     "shipperId": 1,
//     "pickupAddress": {
//         "addressLine1": "pune",
//         "addressLine2": "",
//         "state": "Maharashtra",
//         "city": "Shirur",
//         "country": "India",
//         "district": "Pune",
//         "pinCode": "412208"
//     },
//     "deliveryAddress": {
//         "addressLine1": "ksf",
//         "addressLine2": "",
//         "state": "Maharashtra",
//         "city": "Pune",
//         "country": "India",
//         "district": "Pune",
//         "pinCode": "412208"
//     },
//     "shipmentType": "Domestic",
//     "estimatedCost": 0.00,
//     "shipmentStatus": "CREATED",
//     "deadLine": "2025-05-14",
//     "bids": [],
//     "documents": [
//         "shipments/1/custom-docs//1747028477519_invoice_3 (9).pdf"
//     ],
//     "assignedCourierId": null,
//     "customFields": [
//         {
//             "title": "name",
//             "description": "priyanka"
//         }
//     ],
//     "goods": [
//         {
//             "id": 44,
//             "goodsType": "clothing",
//             "subType": "baggy Jeans",
//             "condition": "New",
//             "weight": "2",
//             "volume": "3",
//             "quantity": "4",
//             "description": "dfgdfg"
//         }
//     ]
// },
// {
//     "id": 2,
//     "shipperId": 1,
//     "pickupAddress": {
//         "addressLine1": "pune",
//         "addressLine2": "",
//         "state": "maharashtra",
//         "city": "pune",
//         "country": "India",
//         "district": "shirur",
//         "pinCode": "412208"
//     },
//     "deliveryAddress": {
//         "addressLine1": "mumbai",
//         "addressLine2": "",
//         "state": "maharashtra",
//         "city": "mumbai",
//         "country": "india",
//         "district": "mumbai",
//         "pinCode": "263572"
//     },
//     "shipmentType": "Domestic",
//     "estimatedCost": 0.00,
//     "shipmentStatus": "CREATED",
//     "deadLine": "2025-05-05",
//     "bids": [],
//     "documents": [
//         "shipments/1/custom-docs//1746770386989_testimonials-2.jpg"
//     ],
//     "assignedCourierId": null,
//     "customFields": [],
//     "goods": [
//         {
//             "id": 3,
//             "goodsType": "clothing",
//             "subType": "Jeans",
//             "condition": "New",
//             "weight": "12",
//             "volume": "23",
//             "quantity": "2",
//             "description": "Clothing material"
//         }
//     ]
// },
// {
//     "id": 3,
//     "shipperId": 1,
//     "pickupAddress": {
//         "addressLine1": "pune",
//         "addressLine2": "",
//         "state": "sdfsdf",
//         "city": "pune",
//         "country": "India",
//         "district": "shirur",
//         "pinCode": "412208"
//     },
//     "deliveryAddress": {
//         "addressLine1": "mumbai",
//         "addressLine2": "",
//         "state": "maharashtra",
//         "city": "mumbai",
//         "country": "India",
//         "district": "mumbai",
//         "pinCode": "263572"
//     },
//     "shipmentType": "Domestic",
//     "estimatedCost": 0.00,
//     "shipmentStatus": "ASSIGNED_TO_CARRIER",
//     "deadLine": "2025-05-13",
//     "bids": [
//         2
//     ],
//     "documents": [
//         "shipments/1/custom-docs//1746771291240_testimonials-2.jpg"
//     ],
//     "assignedCourierId": 2,
//     "customFields": [],
//     "goods": [
//         {
//             "id": 4,
//             "goodsType": "furniture",
//             "subType": "Chaier",
//             "condition": "Used",
//             "weight": "12",
//             "volume": "2",
//             "quantity": "1",
//             "description": "Furniture"
//         }
//     ]
// },
// {
//     "id": 4,
//     "shipperId": 1,
//     "pickupAddress": {
//         "addressLine1": "pune",
//         "addressLine2": "",
//         "state": "sdfsdf",
//         "city": "pune",
//         "country": "India",
//         "district": "shirur",
//         "pinCode": "412208"
//     },
//     "deliveryAddress": {
//         "addressLine1": "mumbai",
//         "addressLine2": "",
//         "state": "maharashtra",
//         "city": "mumbai",
//         "country": "India",
//         "district": "mumbai",
//         "pinCode": "263572"
//     },
//     "shipmentType": "Domestic",
//     "estimatedCost": 0.00,
//     "shipmentStatus": "ASSIGNED_TO_CARRIER",
//     "deadLine": "2025-05-13",
//     "bids": [
//         3
//     ],
//     "documents": [
//         "shipments/1/custom-docs//1746771318230_invoice_4 (4).pdf"
//     ],
//     "assignedCourierId": 2,
//     "customFields": [],
//     "goods": [
//         {
//             "id": 5,
//             "goodsType": "furniture",
//             "subType": "Chaier",
//             "condition": "Used",
//             "weight": "12",
//             "volume": "2",
//             "quantity": "1",
//             "description": "Furniture"
//         }
//     ]
// }
// ]

// export default function ShipmentDashboard() {
//     const [selectedShipment, setSelectedShipment] = useState(null);
//     // Mapping stats to Paper components
//     const stats = data.map((stat) => {
//         const Icon = icons[stat.icon];
//         const DiffIcon = stat.diff > 0 ? IconArrowUpRight : IconArrowDownRight;

//         return (
//             <Link to={stat.link} key={stat.title} style={{ textDecoration: 'none' }}>
//                 <Paper
//                     withBorder
//                     p="md"
//                     radius="md"
//                     style={{
//                         backgroundColor: stat.color,
//                         cursor: 'pointer',
//                         transition: 'transform 0.2s',
//                         color: "black",
//                     }}
//                     onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
//                     onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
//                 >
//                     <Group justify="space-between">
//                         <Text size="sm" fw={700}>
//                             {stat.title}
//                         </Text>
//                         <Icon size={22} stroke={1.5} />
//                     </Group>

//                     <Group align="flex-end" gap="xs" mt={25}>
//                         <Text size="xl" fw={700}>
//                             {stat.value}
//                         </Text>
//                         <Text color={stat.diff > 0 ? 'teal' : 'red'} size="sm" weight={500}>
//                             {stat.diff}% <DiffIcon size={16} stroke={1.5} />
//                         </Text>
//                     </Group>

//                     <Text size="xs" mt={7}>
//                         {stat.description}
//                     </Text>
//                 </Paper>
//             </Link>
//         );
//     });


//     return (
//         <Container w="100%" fluid style={{ marginTop: '30px', width: '100%' }}>
//             <PageHeader title="Dashboard" withActions={true} />
//             {/* Stats Grid */}
//             {/* <SimpleGrid mt="md" cols={{ base: 1, sm: 2, md: 3, lg: 5 }} spacing="lg" p="sm">
//                 {stats}
//             </SimpleGrid> */}

//             <SimpleGrid mt="md" cols={3} spacing="lg" p="sm">
//                 {stats}
//             </SimpleGrid>


//             {/* <Grid>
//                 <Grid.Col span={6}>
//                     <DeliveryCard from="Mohakhali" to="Christian para" />
//                     <DeliveryCard from="Mohakhali" to="Christian para" />
//                     <DeliveryCard from="Mohakhali" to="Christian para" />
//                 </Grid.Col>
//                 <Grid.Col span={6}>
//                     <MapView />
//                 </Grid.Col>
//             </Grid> */}

//             <Card
//                 withBorder
//                 radius="md"
//                 padding="md"
//                 style={{ cursor: 'pointer' }}
//                 mt={'xl'}
//                 m={'sm'}
//             >
//                 <Grid>
//                     <Grid.Col span={6}>
//                         {/* Scrollable container for shipments */}
//                         <div
//                             style={{
//                                 maxHeight: '400px', // Adjust height as needed
//                                 overflowY: 'auto',
//                                 paddingRight: '10px', // For scrollbar spacing
//                             }}
//                         >
//                             <SimpleGrid cols={1}>
//                                 {shipments.map((shipment) => (
//                                     <DeliveryCard
//                                         key={shipment.id}
//                                         shipment={shipment}
//                                         onClick={() => setSelectedShipment(shipment)}
//                                     />
//                                 ))}
//                             </SimpleGrid>
//                         </div>
//                     </Grid.Col>

//                     <Grid.Col span={6}>
//                         {selectedShipment ? (
//                             <MapView
//                                 from={selectedShipment.pickupAddress}
//                                 to={selectedShipment.deliveryAddress}
//                             />
//                         ) : (
//                             <MapView from={'pune'}
//                                 to={'pune'} />
//                         )}
//                     </Grid.Col>
//                 </Grid>

//             </Card>


//             <Card withBorder
//                 radius="md"
//                 padding="md"
//                 style={{ cursor: 'pointer', }}
//                 mt={'xl'}
//                 m={'sm'}
//             >
//                 <Grid justify="space-between" style={{ gap: "20px" }}>
//                     <Grid.Col span={6} style={{ borderRight: "1px solid grey" }}>
//                         <ShipmentChart />
//                     </Grid.Col>
//                     <Grid.Col span={6} align='center' radius="md">
//                         <MonthlyProfitChart />
//                     </Grid.Col>
//                 </Grid>
//             </Card>

//         </Container>
//     );
// }


// import { Link } from 'react-router-dom';
// import { IconArrowDown, IconArrowDownRight, IconArrowUp, IconArrowUpRight, IconBox, IconCheck, IconCoin, IconReceipt2, IconTruckDelivery, IconUserPlus } from '@tabler/icons-react';
// import { Container, Group, Paper, SimpleGrid, Text, Box, Grid, Card, Select, Center, Flex } from '@mantine/core';
// import { Chart as ChartJS, CategoryScale, LinearScale, LineElement, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
// import PageHeader from '../../Components/PageHeader/PageHeader';
// import ShipmentChart from './DashBoardSubModules/ShipmentChart';
// import MonthlyProfitChart from './DashBoardSubModules/MonthlyProfitChart';
// import MapView from './DashBoardSubModules/MapView';
// import DeliveryCard from './DashBoardSubModules/DeliveryCard';
// import { useState } from 'react';

// // Registering required chart.js components
// ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, LineElement, Title, Tooltip, Legend);

// // Data for charts
// const MonthlyShipmentTrendsdata = [
//     {
//         date: 'Mar 22',
//         Shipments: 110,
//     },
//     {
//         date: 'Mar 23',
//         Shipments: 60,
//     },
//     {
//         date: 'Mar 24',
//         Shipments: 80,
//     },
//     {
//         date: 'Mar 25',
//         Shipments: null,
//     },
//     {
//         date: 'Mar 26',
//         Shipments: null,
//     },
//     {
//         date: 'Mar 27',
//         Shipments: 40,
//     },
//     {
//         date: 'Mar 28',
//         Shipments: 120,
//     },
//     {
//         date: 'Mar 29',
//         Shipments: 80,
//     },
// ];

// // Icons mapping for the stats
// const icons = {
//     user: IconArrowUp,
//     discount: IconCheck,
//     receipt: IconBox,
//     coin: IconTruckDelivery,
//     bidAccept: IconArrowDown,
// };

// // Stats data
// const data = [
//     {
//         title: 'Total Shipments',
//         icon: 'receipt',
//         value: '5,423',
//         diff: 12,
//         description: 'Count of all shipments created.',
//         color: '#e3f2fd', // Light Blue
//         link: '/shipments'
//     },
//     {
//         title: 'Active Shipments',
//         icon: 'coin',
//         value: '3,128',
//         diff: 5,
//         description: 'Shipments that are in progress.',
//         color: '#e8f5e9', // Light Green
//         link: '/shipments'
//     },
//     {
//         title: 'Completed Shipments',
//         icon: 'discount',
//         value: '1,978',
//         diff: -8,
//         description: 'Shipments that have been delivered.',
//         color: '#fff8e1' // Light Yellow
//     },
//     {
//         title: 'Revenue',
//         icon: 'discount',
//         value: '1,978',
//         diff: -8,
//         description: 'Total revenue from completed shipments.',
//         color: '#fff8e1' // Light Yellow
//     },
//     {
//         title: 'Pending Bids',
//         icon: 'user',
//         value: '345',
//         diff: 15,
//         description: 'Shipments that are waiting for carrier bids.',
//         color: '#f3e5f5', // Light Purple
//         link: '/acceptBit'
//     },
//     {
//         title: 'Accepted Bids',
//         icon: 'bidAccept',
//         value: '210',
//         diff: 7,
//         description: 'Number of bids that have been accepted.',
//         color: '#fbe9e7', // Light Coral,
//         link: '/acceptBit'
//     }
// ];

// const shipments = [{
//     "id": 16,
//     "shipperId": 1,
//     "pickupAddress": {
//         "addressLine1": "pune",
//         "addressLine2": "",
//         "state": "Maharashtra",
//         "city": "Shirur",
//         "country": "India",
//         "district": "Pune",
//         "pinCode": "412208"
//     },
//     "deliveryAddress": {
//         "addressLine1": "ksf",
//         "addressLine2": "",
//         "state": "Maharashtra",
//         "city": "Pune",
//         "country": "India",
//         "district": "Pune",
//         "pinCode": "412208"
//     },
//     "shipmentType": "Domestic",
//     "estimatedCost": 0.00,
//     "shipmentStatus": "CREATED",
//     "deadLine": "2025-05-14",
//     "bids": [],
//     "documents": [
//         "shipments/1/custom-docs//1747028477519_invoice_3 (9).pdf"
//     ],
//     "assignedCourierId": null,
//     "customFields": [
//         {
//             "title": "name",
//             "description": "priyanka"
//         }
//     ],
//     "goods": [
//         {
//             "id": 44,
//             "goodsType": "clothing",
//             "subType": "baggy Jeans",
//             "condition": "New",
//             "weight": "2",
//             "volume": "3",
//             "quantity": "4",
//             "description": "dfgdfg"
//         }
//     ]
// },
// {
//     "id": 2,
//     "shipperId": 1,
//     "pickupAddress": {
//         "addressLine1": "puneet",
//         "addressLine2": "",
//         "state": "maharashtra",
//         "city": "pune",
//         "country": "India",
//         "district": "shirur",
//         "pinCode": "412208"
//     },
//     "deliveryAddress": {
//         "addressLine1": "mumbai",
//         "addressLine2": "",
//         "state": "maharashtra",
//         "city": "mumbai",
//         "country": "india",
//         "district": "mumbai",
//         "pinCode": "263572"
//     },
//     "shipmentType": "Domestic",
//     "estimatedCost": 0.00,
//     "shipmentStatus": "CREATED",
//     "deadLine": "2025-05-05",
//     "bids": [],
//     "documents": [
//         "shipments/1/custom-docs//1746770386989_testimonials-2.jpg"
//     ],
//     "assignedCourierId": null,
//     "customFields": [],
//     "goods": [
//         {
//             "id": 3,
//             "goodsType": "clothing",
//             "subType": "Jeans",
//             "condition": "New",
//             "weight": "12",
//             "volume": "23",
//             "quantity": "2",
//             "description": "Clothing material"
//         }
//     ]
// },
// {
//     "id": 3,
//     "shipperId": 1,
//     "pickupAddress": {
//         "addressLine1": "pune",
//         "addressLine2": "",
//         "state": "sdfsdf",
//         "city": "pune",
//         "country": "India",
//         "district": "shirur",
//         "pinCode": "412208"
//     },
//     "deliveryAddress": {
//         "addressLine1": "mumbai",
//         "addressLine2": "",
//         "state": "maharashtra",
//         "city": "mumbai",
//         "country": "India",
//         "pinCode": "263572"
//     },
//     "shipmentType": "Domestic",
//     "estimatedCost": 0.00,
//     "shipmentStatus": "ASSIGNED_TO_CARRIER",
//     "deadLine": "2025-05-13",
//     "bids": [
//         2
//     ],
//     "documents": [
//         "shipments/1/custom-docs//1746771291240_testimonials-2.jpg"
//     ],
//     "assignedCourierId": 2,
//     "customFields": [],
//     "goods": [
//         {
//             "id": 4,
//             "goodsType": "furniture",
//             "subType": "Chaier",
//             "condition": "Used",
//             "weight": "12",
//             "volume": "2",
//             "quantity": "1",
//             "description": "Furniture"
//         }
//     ]
// },
// {
//     "id": 4,
//     "shipperId": 1,
//     "pickupAddress": {
//         "addressLine1": "pune",
//         "addressLine2": "",
//         "state": "sdfsdf",
//         "city": "pune",
//         "country": "India",
//         "district": "shirur",
//         "pinCode": "412208"
//     },
//     "deliveryAddress": {
//         "addressLine1": "mumbai",
//         "addressLine2": "",
//         "state": "maharashtra",
//         "city": "mumbai",
//         "country": "India",
//         "district": "mumbai",
//         "pinCode": "263572"
//     },
//     "shipmentType": "Domestic",
//     "estimatedCost": 0.00,
//     "shipmentStatus": "ASSIGNED_TO_CARRIER",
//     "deadLine": "2025-05-13",
//     "bids": [
//         3
//     ],
//     "documents": [
//         "shipments/1/custom-docs//1746771318230_invoice_4 (4).pdf"
//     ],
//     "assignedCourierId": 2,
//     "customFields": [],
//     "goods": [
//         {
//             "id": 5,
//             "goodsType": "furniture",
//             "subType": "Chaier",
//             "condition": "Used",
//             "weight": "12",
//             "volume": "2",
//             "quantity": "1",
//             "description": "Furniture"
//         }
//     ]
// }
// ]

// export default function ShipmentDashboard() {
//     const [selectedShipment, setSelectedShipment] = useState(null);
//     const [selectedMonth, setSelectedMonth] = useState(null);
//     const [selectedYear, setSelectedYear] = useState(null);

//     // Month and Year options
//     const months = [
//         { value: '01', label: 'January' },
//         { value: '02', label: 'February' },
//         { value: '03', label: 'March' },
//         { value: '04', label: 'April' },
//         { value: '05', label: 'May' },
//         { value: '06', label: 'June' },
//         { value: '07', label: 'July' },
//         { value: '08', label: 'August' },
//         { value: '09', label: 'September' },
//         { value: '10', label: 'October' },
//         { value: '11', label: 'November' },
//         { value: '12', label: 'December' },
//     ];

//     const years = [
//         { value: '2025', label: '2025' },
//         { value: '2024', label: '2024' },
//         { value: '2023', label: '2023' },
//     ];

//     // Filter shipments based on selected month and year
//     const filteredShipments = shipments.filter((shipment) => {
//         const deadline = new Date(shipment.deadLine);
//         const shipmentMonth = (deadline.getMonth() + 1).toString().padStart(2, '0');
//         const shipmentYear = deadline.getFullYear().toString();

//         return (
//             (!selectedMonth || shipmentMonth === selectedMonth) &&
//             (!selectedYear || shipmentYear === selectedYear)
//         );
//     });

//     // Mapping stats to Paper components
//     const stats = data.map((stat) => {
//         const Icon = icons[stat.icon];
//         const DiffIcon = stat.diff > 0 ? IconArrowUpRight : IconArrowDownRight;

//         return (
//             <Link to={stat.link} key={stat.title} style={{ textDecoration: 'none' }}>
//                 <Paper
//                     withBorder
//                     p="md"
//                     radius="md"
//                     style={{
//                         backgroundColor: stat.color,
//                         cursor: 'pointer',
//                         transition: 'transform 0.2s',
//                         color: "black",
//                     }}
//                     onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
//                     onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
//                 >
//                     <Group justify="space-between">
//                         <Text size="sm" fw={700}>
//                             {stat.title}
//                         </Text>
//                         <Icon size={22} stroke={1.5} />
//                     </Group>

//                     <Group align="flex-end" gap="xs" mt={25}>
//                         <Text size="xl" fw={700}>
//                             {stat.value}
//                         </Text>
//                         <Text color={stat.diff > 0 ? 'teal' : 'red'} size="sm" weight={500}>
//                             {stat.diff}% <DiffIcon size={16} stroke={1.5} />
//                         </Text>
//                     </Group>

//                     <Text size="xs" mt={7}>
//                         {stat.description}
//                     </Text>
//                 </Paper>
//             </Link>
//         );
//     });

//     return (
//         <Container w="100%" fluid style={{ marginTop: '30px', width: '100%' }}>
//             <PageHeader title="Dashboard" withActions={true} />
//             {/* Stats Grid */}
//              <Flex justify="end" gap={10} mt={20}>
//                 <Select
//                     label="Filter by Month"
//                     placeholder="Select month"
//                     data={months}
//                     value={selectedMonth}
//                     onChange={setSelectedMonth}
//                     clearable
//                 />
//                 <Select
//                     label="Filter by Year"
//                     placeholder="Select year"
//                     data={years}
//                     value={selectedYear}
//                     onChange={setSelectedYear}
//                     clearable
//                 />
//             </Flex>
//             {/* Stats Grid */}
//             <SimpleGrid mt="md" cols={3} spacing="lg" p="sm">
//                 {stats}
//             </SimpleGrid>

//             <Card
//                 withBorder
//                 radius="md"
//                 padding="md"
//                 style={{ cursor: 'pointer' }}
//                 mt={'xl'}
//                 m={'sm'}
//             >
//                 <Grid>
//                     <Grid.Col span={6}>
//                         {/* Filter Controls */}

//                         {/* Scrollable container for shipments */}
//                         <div
//                             style={{
//                                 maxHeight: '400px',
//                                 overflowY: 'auto',
//                                 paddingRight: '10px',
//                             }}
//                         >
//                             <SimpleGrid cols={1}>
//                                 {filteredShipments.length > 0 ? (
//                                     filteredShipments.map((shipment) => (
//                                         <DeliveryCard
//                                             key={shipment.id}
//                                             shipment={shipment}
//                                             onClick={() => setSelectedShipment(shipment)}
//                                         />
//                                     ))
//                                 ) : (
//                                     <Text>No shipments found for the selected filters.</Text>
//                                 )}
//                             </SimpleGrid>
//                         </div>
//                     </Grid.Col>

//                     <Grid.Col span={6}>
//                         {selectedShipment ? (
//                             <MapView
//                                 from={selectedShipment.pickupAddress}
//                                 to={selectedShipment.deliveryAddress}
//                             />
//                         ) : (
//                             <MapView from={'pune'} to={'pune'} />
//                         )}
//                     </Grid.Col>
//                 </Grid>
//             </Card>

//             <Card withBorder
//                 radius="md"
//                 padding="md"
//                 style={{ cursor: 'pointer' }}
//                 mt={'xl'}
//                 m={'sm'}
//             >
//                 <Grid justify="space-between" style={{ gap: "20px" }}>
//                     <Grid.Col span={6} style={{ borderRight: "1px solid grey" }}>
//                         <ShipmentChart />
//                     </Grid.Col>
//                     <Grid.Col span={6} align='center' radius="md">
//                         <Flex justify={'end'} gap={10} w={'100%'}>
//                             <Select
//                                 // label="Filter by Month"
//                                 placeholder="Select month"
//                                 data={months}
//                                 clearable
//                             />
//                             <Select
//                                 // label="Filter by Year"
//                                 placeholder="Select year"
//                                 data={years}
//                                 clearable
//                             />
//                         </Flex>
//                         <MonthlyProfitChart />
//                     </Grid.Col>
//                 </Grid>
//             </Card>
//         </Container>
//     );
// }




// import { Link } from 'react-router-dom';
// import { IconArrowDown, IconArrowDownRight, IconArrowUp, IconArrowUpRight, IconBox, IconCheck, IconCoin, IconReceipt2, IconTruckDelivery, IconUserPlus } from '@tabler/icons-react';
// import { Container, Group, Paper, SimpleGrid, Text, Box, Grid, Card, Select, Flex, Center, Loader, Skeleton } from '@mantine/core';
// import { Chart as ChartJS, CategoryScale, LinearScale, LineElement, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
// import PageHeader from '../../Components/PageHeader/PageHeader';
// import ShipmentChart from './DashBoardSubModules/ShipmentChart';
// import MonthlyProfitChart from './DashBoardSubModules/MonthlyProfitChart';
// import MapView from './DashBoardSubModules/MapView';
// import DeliveryCard from './DashBoardSubModules/DeliveryCard';
// import { useEffect, useState } from 'react';

// // Registering required chart.js components
// ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, LineElement, Title, Tooltip, Legend);

// // Data for charts
// const MonthlyShipmentTrendsdata = [
//     { date: 'Mar 22', Shipments: 110 },
//     { date: 'Mar 23', Shipments: 60 },
//     {
//         dateazionali: true,
//         date: '2025-05-17T13:15:00Z'
//     }];

// // Icons mapping for the stats
// const icons = {
//     user: IconArrowUp,
//     discount: IconCheck,
//     receipt: IconBox,
//     coin: IconTruckDelivery,
//     bidAccept: IconArrowDown,
// };

// export default function ShipmentDashboard() {
//     const [shipments, setShipments] = useState([]);
//     const [dashboardData, setDashboardData] = useState(null);
//     const [selectedShipment, setSelectedShipment] = useState(null);
//     const [selectedMonth, setSelectedMonth] = useState('05'); // default to May
//     const [selectedYear, setSelectedYear] = useState('2025');
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState(null);
//     const shipperId = localStorage.getItem('userId');
//     // Month and Year options
//     const months = [
//         { value: '01', label: 'January' },
//         { value: '02', label: 'February' },
//         { value: '03', label: 'March' },
//         { value: '04', label: 'April' },
//         { value: '05', label: 'May' },
//         { value: '06', label: 'June' },
//         { value: '07', label: 'July' },
//         { value: '08', label: 'August' },
//         { value: '09', label: 'September' },
//         { value: '10', label: 'October' },
//         { value: '11', label: 'November' },
//         { value: '12', label: 'December' },
//     ];

//     const years = [
//         { value: '2025', label: '2025' },
//         { value: '2024', label: '2024' },
//         { value: '2023', label: '2023' },
//     ];

//     // Fetch shipments from API
//     useEffect(() => {
//         const fetchShipments = async () => {
//             try {
//                 setLoading(true);
//                 const response = await fetch(`http://localhost:9090/dashboard/shipper/${shipperId}/active-shipments`);
//                 if (!response.ok) {
//                     throw new Error('Failed to fetch shipments');
//                 }
//                 const data = await response.json();
//                 setShipments(data);
//                 setLoading(false);
//             } catch (err) {
//                 setError(err.message);
//                 setLoading(false);
//             }
//         };

//         fetchShipments();
//     }, []);
//     // Fetch shipments from API
//     useEffect(() => {
//         const fetchShipments = async () => {
//             try {
//                 setLoading(true);
//                 const response = await fetch(`http://localhost:9090/dashboard/shipper/${shipperId}/active-shipments1`);
//                 if (!response.ok) {
//                     throw new Error('Failed to fetch shipments');
//                 }
//                 const data = await response.json();
//                 setShipments(data);
//                 setLoading(false);
//             } catch (err) {
//                 setError(err.message);
//                 setLoading(false);
//             }
//         };

//         fetchShipments();
//     }, []);
//     // Fetch dashboard summary data
//     useEffect(() => {
//         const fetchDashboardStats = async () => {
//             setLoading(true);
//             try {
//                 const url = `http://localhost:9090/dashboard/shipper/${shipperId}?month=${selectedMonth}&year=${selectedYear}`;
//                 const res = await fetch(url);
//                 if (!res.ok) throw new Error('Failed to fetch dashboard data');
//                 const data = await res.json();
//                 setDashboardData(data);
//             } catch (err) {
//                 setError(err.message);
//             } finally {
//                 setLoading(false);
//             }
//         };

//         if (selectedMonth && selectedYear) {
//             fetchDashboardStats();
//         }
//     }, [selectedMonth, selectedYear]);

//     // Filter shipments based on selected month and year
//     // const filteredShipments = shipments.filter((shipment) => {
//     //     const deadline = new Date(shipment.deadLine);
//     //     const shipmentMonth = (deadline.getMonth() + 1).toString().padStart(2, '0');
//     //     const shipmentYear = deadline.getFullYear().toString();

//     //     return (
//     //         (!selectedMonth || shipmentMonth === selectedMonth) &&
//     //         (!selectedYear || shipmentYear === selectedYear)
//     //     );
//     // });

//     // Calculate stats based on filtered shipments
//     const statsData = dashboardData
//         ? [
//             {
//                 title: 'Total Shipments',
//                 icon: 'receipt',
//                 value: dashboardData.totalShipments.toLocaleString(),
//                 diff: 0,
//                 description: 'Count of all shipments created.',
//                 color: '#e3f2fd',
//                 link: '/shipments'
//             },
//             {
//                 title: 'Active Shipments',
//                 icon: 'coin',
//                 value: dashboardData.activeShipments.toLocaleString(),
//                 diff: 0,
//                 description: 'Shipments that are in progress.',
//                 color: '#e8f5e9',
//                 link: '/shipments'
//             },
//             {
//                 title: 'Completed Shipments',
//                 icon: 'discount',
//                 value: dashboardData.completedShipments.toLocaleString(),
//                 diff: 0,
//                 description: 'Shipments that have been delivered.',
//                 color: '#fff8e1'
//             },
//             {
//                 title: 'Revenue',
//                 icon: 'discount',
//                 value: `₹${dashboardData.totalRevenue.toLocaleString()}`,
//                 diff: 0,
//                 description: 'Total revenue from completed shipments.',
//                 color: '#fff8e1'
//             },
//             {
//                 title: 'Pending Bids',
//                 icon: 'user',
//                 value: dashboardData.pendingBids.toLocaleString(),
//                 diff: 0,
//                 description: 'Shipments that are waiting for carrier bids.',
//                 color: '#f3e5f5',
//                 link: '/acceptBit'
//             },
//             {
//                 title: 'Accepted Bids',
//                 icon: 'bidAccept',
//                 value: dashboardData.acceptedBids.toLocaleString(),
//                 diff: 0,
//                 description: 'Number of bids that have been accepted.',
//                 color: '#fbe9e7',
//                 link: '/acceptBit'
//             }
//         ]
//         : [];

//     // Mapping stats to Paper components
//     const stats = statsData.map((stat) => {
//         const Icon = icons[stat.icon];
//         const DiffIcon = stat.diff >= 0 ? IconArrowUpRight : IconArrowDownRight;

//         return (
//             <Link to={stat.link || '#'} key={stat.title} style={{ textDecoration: 'none' }}>
//                 <Paper
//                     withBorder
//                     p="md"
//                     radius="md"
//                     style={{
//                         backgroundColor: stat.color,
//                         cursor: stat.link ? 'pointer' : 'default',
//                         transition: 'transform 0.2s',
//                         color: 'black'
//                     }}
//                     onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.02)')}
//                     onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
//                 >
//                     <Group justify="space-between">
//                         <Text size="sm" fw={700}>
//                             {stat.title}
//                         </Text>
//                         <Icon size={22} stroke={1.5} />
//                     </Group>

//                     <Group align="flex-end" gap="xs" mt={25}>
//                         <Text size="xl" fw={700}>
//                             {stat.value}
//                         </Text>
//                         <Text color={stat.diff >= 0 ? 'teal' : 'red'} size="sm" weight={500}>
//                             {stat.diff}% <DiffIcon size={16} stroke={1.5} />
//                         </Text>
//                     </Group>

//                     <Text size="xs" mt={7}>
//                         {stat.description}
//                     </Text>
//                 </Paper>
//             </Link>
//         );
//     });
//     return (
//         <Container w="100%" fluid style={{ marginTop: '30px', width: '100%' }}>
//             <PageHeader title="Dashboard" withActions={true} />
//             {/* Filter Controls */}
//             <Flex justify="end" gap={10} mt={20}>
//                 <Select
//                     label="Filter by Month"
//                     placeholder="Select month"
//                     data={months}
//                     value={selectedMonth}
//                     onChange={setSelectedMonth}
//                     clearable
//                 />
//                 <Select
//                     label="Filter by Year"
//                     placeholder="Select year"
//                     data={years}
//                     value={selectedYear}
//                     onChange={setSelectedYear}
//                     clearable
//                 />
//             </Flex>
//             {/* Stats Grid */}
//             {/* Content */}

//             {/* <SimpleGrid mt="md" cols={3} spacing="lg" p="sm">
//                 {stats}
//             </SimpleGrid> */}

//             <SimpleGrid mt="md" cols={3} spacing="lg" p="sm">
//                 {loading
//                     ? Array.from({ length: 6 }).map((_, index) => (
//                         <Paper
//                             key={index}
//                             withBorder
//                             p="md"
//                             radius="md"
//                             style={{
//                                 backgroundColor: '#f0f0f0',
//                             }}
//                         >
//                             <Skeleton height={20} width="60%" radius="sm" />
//                             <Skeleton height={28} mt="md" width="80%" radius="sm" />
//                             <Skeleton height={16} mt="sm" width="90%" radius="sm" />
//                         </Paper>
//                     ))
//                     : stats}
//             </SimpleGrid>


//             <Card
//                 withBorder
//                 radius="md"
//                 padding="md"
//                 style={{ cursor: 'pointer' }}
//                 mt={'xl'}
//                 m={'sm'}
//             >
//                 <Grid>
//                     <Grid.Col span={6} h={'60vh'}>
//                         {/* Scrollable container for shipments */}
//                         <div style={{ maxHeight: '400px', overflowY: 'auto', paddingRight: '10px' }}>
//                             <SimpleGrid cols={1}>
//                                 {shipments.length > 0 ? (
//                                     shipments.map((shipment) => (
//                                         <DeliveryCard
//                                             key={shipment.id}
//                                             shipment={shipment}
//                                             onClick={() => setSelectedShipment(shipment)}
//                                         />
//                                     ))
//                                 ) : (
//                                     <Text>No shipments found for the selected filters.</Text>
//                                 )}
//                             </SimpleGrid>
//                         </div>
//                     </Grid.Col>

//                     <Grid.Col span={6} h={'60vh'}>
//                         {selectedShipment ? (
//                             <MapView
//                                 from={selectedShipment.pickupAddress}
//                                 to={selectedShipment.deliveryAddress}
//                             />
//                         ) : (
//                             <MapView />
//                         )}
//                     </Grid.Col>
//                 </Grid>
//             </Card>

//             <Card withBorder
//                 radius="md"
//                 padding="md"
//                 style={{ cursor: 'pointer' }}
//                 mt={'xl'}
//                 m={'sm'}
//             >
//                 <Grid justify="space-between" style={{ gap: "20px" }}>
//                     <Grid.Col span={6} style={{ borderRight: "1px solid grey" }}>
//                         <ShipmentChart />
//                     </Grid.Col>
//                     <Grid.Col span={6} align='center' radius="md">
//                         <Flex justify={'end'} gap={10} w={'100%'}>
//                             <Select
//                                 // label="Filter by Month"
//                                 placeholder="Select month"
//                                 data={months}
//                                 clearable
//                             />
//                             <Select
//                                 // label="Filter by Year"
//                                 placeholder="Select year"
//                                 data={years}
//                                 clearable
//                             />
//                         </Flex>
//                         <MonthlyProfitChart />
//                     </Grid.Col>
//                 </Grid>
//             </Card>
//         </Container>
//     );
// }



import { Link } from 'react-router-dom';
import { IconArrowDown, IconArrowDownRight, IconArrowUp, IconArrowUpRight, IconBox, IconCheck, IconCoin, IconReceipt2, IconTruckDelivery, IconUserPlus } from '@tabler/icons-react';
import { Container, Group, Paper, SimpleGrid, Text, Box, Grid, Card, Select, Flex, Center, Loader, Skeleton, Stack, Divider } from '@mantine/core';
import { Chart as ChartJS, CategoryScale, LinearScale, LineElement, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import PageHeader from '../../Components/PageHeader/PageHeader';
import ShipmentChart from './DashBoardSubModules/ShipmentChart';
import MapView from './DashBoardSubModules/MapView';
import DeliveryCard from './DashBoardSubModules/DeliveryCard';
import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { DonutChart } from '@mantine/charts';

// Registering required chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, LineElement, Title, Tooltip, Legend);

// Icons mapping for the stats
const icons = {
    user: IconArrowUp,
    discount: IconCheck,
    receipt: IconBox,
    coin: IconTruckDelivery,
    bidAccept: IconArrowDown,
};

export default function ShipmentDashboard() {
    const [shipments, setShipments] = useState([]);
    const [dashboardData, setDashboardData] = useState(null);
    const [selectedShipment, setSelectedShipment] = useState(null);
    const [selectedMonth, setSelectedMonth] = useState('05'); // default to May
    const [selectedYear, setSelectedYear] = useState('2025');
    const [selectedMonthForProfit, setSelectedMonthForProfit] = useState('5'); // default to May
    const [selectedYearForProfit, setSelectedYearForProfit] = useState('2025');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [profitData, setProfitData] = useState({
        totalRevenue: 0,
        carrierCharges: 0,
        platformCharges: 0,
        profit: 0,
    });
    const shipperId = localStorage.getItem('userId');
    // Month and Year options
    const months = [
        { value: '01', label: 'January' },
        { value: '02', label: 'February' },
        { value: '03', label: 'March' },
        { value: '04', label: 'April' },
        { value: '05', label: 'May' },
        { value: '06', label: 'June' },
        { value: '07', label: 'July' },
        { value: '08', label: 'August' },
        { value: '09', label: 'September' },
        { value: '10', label: 'October' },
        { value: '11', label: 'November' },
        { value: '12', label: 'December' },
    ];

    const currentYear = new Date().getFullYear();

    // Generate last 5 years dynamically
    const years = useMemo(() => {
        const arr = [];
        for (let i = 4; i >= 0; i--) {
            const year = currentYear - i;
            arr.push({ value: year.toString(), label: year.toString() });
        }
        return arr;
    }, [currentYear]);


    // Fetch shipments from API
    useEffect(() => {
        const fetchShipments = async () => {
            try {
                setLoading(true);
                const response = await fetch(`http://localhost:9090/dashboard/shipper/${shipperId}/active-shipments`);
                if (!response.ok) {
                    throw new Error('Failed to fetch shipments');
                }
                const data = await response.json();
                setShipments(data);
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };

        fetchShipments();
    }, []);
    // Fetch dashboard summary data
    useEffect(() => {
        const fetchDashboardStats = async () => {
            setLoading(true);
            try {
                // ✅ base URL with year
                let url = `http://localhost:9090/dashboard/shipper/${shipperId}?year=${selectedYear}`;

                // ✅ add month only if selected
                if (selectedMonth) {
                    url += `&month=${selectedMonth}`;
                }

                const res = await fetch(url);
                if (!res.ok) throw new Error('Failed to fetch dashboard data');
                const data = await res.json();
                setDashboardData(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        // ✅ fetch only if year is selected
        if (selectedYear) {
            fetchDashboardStats();
        }
    }, [selectedMonth, selectedYear, shipperId]);


    const monthsForProfit = [
        { value: '1', label: 'January' },
        { value: '2', label: 'February' },
        { value: '3', label: 'March' },
        { value: '4', label: 'April' },
        { value: '5', label: 'May' },
        { value: '6', label: 'June' },
        { value: '7', label: 'July' },
        { value: '8', label: 'August' },
        { value: '9', label: 'September' },
        { value: '10', label: 'October' },
        { value: '11', label: 'November' },
        { value: '12', label: 'December' },
    ];

    useEffect(() => {
        const fetchProfitData = async () => {
            try {
                // Dynamically build URL
                let url = `http://localhost:9090/dashboard/shipper/${shipperId}/profit?year=${selectedYearForProfit}`;
                if (selectedMonthForProfit) {
                    url += `&month=${selectedMonthForProfit}`;
                }

                const response = await axios.get(url);
                setProfitData(response.data);
            } catch (error) {
                console.error('Error fetching profit data:', error);
            }
        };

        // Year is compulsory
        if (selectedYearForProfit) {
            fetchProfitData();
        }

    }, [selectedMonthForProfit, selectedYearForProfit, shipperId]);

    // Convert data to chart format
    const chartData = [
        {
            value: profitData.carrierCharges > 0 ? profitData.carrierCharges : 0.01,
            color: 'red',
            label: 'Carrier Charges',
            name: `Carrier Charges: ${profitData.carrierCharges}`,
        },
        {
            value: profitData.platformCharges > 0 ? profitData.platformCharges : 0.01,
            color: 'blue',
            label: 'Platform Charges',
            name: `Platform Charges: ${profitData.platformCharges}`,
        },
        {
            value: profitData.profit > 0 ? profitData.profit : 0.01,
            color: 'green',
            label: 'Profit',
            name: `Profit: ${profitData.profit}`,
        },
    ];

    const totalProfit = `₹${profitData.totalRevenue}`;

    // Filter shipments based on selected month and year
    // const filteredShipments = shipments.filter((shipment) => {
    //     const deadline = new Date(shipment.deadLine);
    //     const shipmentMonth = (deadline.getMonth() + 1).toString().padStart(2, '0');
    //     const shipmentYear = deadline.getFullYear().toString();

    //     return (
    //         (!selectedMonth || shipmentMonth === selectedMonth) &&
    //         (!selectedYear || shipmentYear === selectedYear)
    //     );
    // });

    // Calculate stats based on filtered shipments
    const statsData = dashboardData
        ? [
            {
                title: 'Total Shipments',
                icon: 'receipt',
                value: dashboardData.totalShipments.toLocaleString(),
                diff: 0,
                description: 'Count of all shipments created.',
                color: '#e3f2fd',
                link: '/shipments'
            },
            {
                title: 'Active Shipments',
                icon: 'coin',
                value: dashboardData.activeShipments.toLocaleString(),
                diff: 0,
                description: 'Shipments that are in progress.',
                color: '#e8f5e9',
                link: '/shipments'
            },
            {
                title: 'Completed Shipments',
                icon: 'discount',
                value: dashboardData.completedShipments.toLocaleString(),
                diff: 0,
                description: 'Shipments that have been delivered.',
                color: '#fff8e1'
            },
            {
                title: 'Revenue',
                icon: 'discount',
                value: `₹${dashboardData.totalRevenue.toLocaleString()}`,
                diff: 0,
                description: 'Total revenue from completed shipments.',
                color: '#fff8e1'
            },
            {
                title: 'Pending Bids',
                icon: 'user',
                value: dashboardData.pendingBids.toLocaleString(),
                diff: 0,
                description: 'Shipments that are waiting for carrier bids.',
                color: '#f3e5f5',
                link: '/acceptBit'
            },
            {
                title: 'Accepted Bids',
                icon: 'bidAccept',
                value: dashboardData.acceptedBids.toLocaleString(),
                diff: 0,
                description: 'Number of bids that have been accepted.',
                color: '#fbe9e7',
                link: '/acceptBit'
            }
        ]
        : [];

    // Mapping stats to Paper components
    const stats = statsData.map((stat) => {
        const Icon = icons[stat.icon];
        const DiffIcon = stat.diff >= 0 ? IconArrowUpRight : IconArrowDownRight;

        return (
            <Link to={stat.link || '#'} key={stat.title} style={{ textDecoration: 'none' }}>
                <Paper
                    withBorder
                    p="md"
                    radius="md"
                    style={{
                        backgroundColor: stat.color,
                        cursor: stat.link ? 'pointer' : 'default',
                        transition: 'transform 0.2s',
                        color: 'black'
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.02)')}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                >
                    <Group justify="space-between">
                        <Text size="sm" fw={700}>
                            {stat.title}
                        </Text>
                        <Icon size={22} stroke={1.5} />
                    </Group>

                    <Group align="flex-end" gap="xs" mt={25}>
                        <Text size="xl" fw={700}>
                            {stat.value}
                        </Text>
                        <Text color={stat.diff >= 0 ? 'teal' : 'red'} size="sm" weight={500}>
                            {stat.diff}% <DiffIcon size={16} stroke={1.5} />
                        </Text>
                    </Group>

                    <Text size="xs" mt={7}>
                        {stat.description}
                    </Text>
                </Paper>
            </Link>
        );
    });
    return (
        <Container w="100%" fluid style={{ marginTop: '30px', width: '100%' }}>
            <PageHeader title="Dashboard" withActions={true} />
            {/* Filter Controls */}
            <Flex justify="end" gap={10} mt={20}>
                <Select
                    label="Filter by Month"
                    placeholder="Select month"
                    data={months}
                    value={selectedMonth}
                    onChange={setSelectedMonth}
                    clearable
                />
                <Select
                    label="Filter by Year"
                    placeholder="Select year"
                    data={years}
                    value={selectedYear}
                    onChange={setSelectedYear}
                    clearable
                />
            </Flex>
            {/* Stats Grid */}
            {/* Content */}

            {/* <SimpleGrid mt="md" cols={3} spacing="lg" p="sm">
                {stats}
            </SimpleGrid> */}

            <SimpleGrid mt="md" cols={3} spacing="lg" p="sm">
                {loading
                    ? Array.from({ length: 6 }).map((_, index) => (
                        <Paper
                            key={index}
                            withBorder
                            p="md"
                            radius="md"
                            style={{
                                backgroundColor: '#f0f0f0',
                            }}
                        >
                            <Skeleton height={20} width="60%" radius="sm" />
                            <Skeleton height={28} mt="md" width="80%" radius="sm" />
                            <Skeleton height={16} mt="sm" width="90%" radius="sm" />
                        </Paper>
                    ))
                    : stats}
            </SimpleGrid>


            <Card
                withBorder
                radius="md"
                padding="md"
                style={{ cursor: 'pointer' }}
                mt={'xl'}
                m={'sm'}
            >
                <Grid>
                    <Grid.Col span={6} h={'60vh'}>
                        {/* Scrollable container for shipments */}
                        <div style={{ maxHeight: '400px', overflowY: 'auto', paddingRight: '10px' }}>
                            <SimpleGrid cols={1}>
                                {shipments.length > 0 ? (
                                    shipments.map((shipment) => (
                                        <DeliveryCard
                                            key={shipment.id}
                                            shipment={shipment}
                                            onClick={() => setSelectedShipment(shipment)}
                                        />
                                    ))
                                ) : (
                                    <>
                                        <Card withBorder radius="md" padding="md">
                                            <Flex justify="space-between" align="center" gap="md">
                                                <Container fluid w="100%" style={{ flex: 1 }}>
                                                    <Group position="apart" mb="xs">
                                                        <Skeleton height={20} width="30%" radius="sm" />
                                                        <Skeleton circle height={24} width={24} />
                                                        <Skeleton height={20} width="20%" radius="sm" />
                                                    </Group>
                                                    <Stack spacing={2}>
                                                        <Skeleton height={16} width="80%" radius="sm" />
                                                        <Skeleton height={16} width="80%" radius="sm" />
                                                    </Stack>
                                                </Container>
                                                <Skeleton height={80} width={120} radius="md" />
                                            </Flex>
                                        </Card>

                                        <Card withBorder radius="md" padding="md">
                                            <Flex justify="space-between" align="center" gap="md">
                                                <Container fluid w="100%" style={{ flex: 1 }}>
                                                    <Group position="apart" mb="xs">
                                                        <Skeleton height={20} width="30%" radius="sm" />
                                                        <Skeleton circle height={24} width={24} />
                                                        <Skeleton height={20} width="20%" radius="sm" />
                                                    </Group>
                                                    <Stack spacing={2}>
                                                        <Skeleton height={16} width="80%" radius="sm" />
                                                        <Skeleton height={16} width="80%" radius="sm" />
                                                    </Stack>
                                                </Container>
                                                <Skeleton height={80} width={120} radius="md" />
                                            </Flex>
                                        </Card>
                                        <Center> 🚫 No shipment Found</Center>
                                    </>
                                )}
                            </SimpleGrid>
                        </div>
                    </Grid.Col>

                    <Grid.Col span={6} h={'60vh'}>
                        {selectedShipment ? (
                            <MapView
                                from={selectedShipment.pickupAddress}
                                to={selectedShipment.deliveryAddress}
                            />
                        ) : (
                            <MapView />
                        )}
                    </Grid.Col>
                </Grid>
            </Card>

            <Card withBorder
                radius="md"
                padding="md"
                style={{ cursor: 'pointer' }}
                mt={'xl'}
                m={'sm'}
            >
                <Grid justify="space-between" style={{ gap: "20px" }}>
                    <Grid.Col span={6} style={{ borderRight: "1px solid grey" }}>
                        <ShipmentChart />
                    </Grid.Col>
                    <Grid.Col span={6} align='center' radius="md">
                        <Flex justify={'end'} gap={10} w={'100%'}>
                            <Select
                                placeholder="Select month"
                                data={monthsForProfit}
                                value={selectedMonthForProfit}
                                onChange={setSelectedMonthForProfit}
                                clearable
                            />
                            <Select
                                placeholder="Select year"
                                data={years}
                                value={selectedYearForProfit}
                                onChange={setSelectedYearForProfit}
                                clearable
                            />
                        </Flex>
                        <div>
                            <Text fw={700} size="lg" mb="sm" mt={20}>Profit Breakdown - {monthsForProfit.find(m => m.value === selectedMonthForProfit)?.label} {selectedYearForProfit}</Text>
                            <DonutChart
                                tooltipDataSource="segment"
                                mx="auto"
                                data={chartData}
                                withLabelsLine
                                strokeWidth={2}
                                radius={80}
                                innerRadius={40}
                                legendProps={{ position: 'right' }}
                            />
                        </div>
                        <Text fw={500} ta="center" mt="md">
                            Total Revenue: {totalProfit}
                        </Text>
                        {chartData.map((item) => (
                            <Group key={item.name} spacing="sm" mb="xs" >
                                <Box w={12} h={12} bg={item.color} style={{ borderRadius: 4 }} />
                                <Text size="sm" fw={500}>{item.label} :</Text>
                                <Text size="sm" c="dimmed" fw={500}> {item.value}</Text>
                            </Group>
                        ))}

                        {/* <Divider my="sm" /> */}

                        {/* <Group spacing="sm">
                            <Text fw={600}>Total Revenue:</Text>
                            <Text c="blue" fw={600}>{totalProfit}</Text>
                        </Group> */}
                    </Grid.Col>
                </Grid>
            </Card>
        </Container>
    );
}
