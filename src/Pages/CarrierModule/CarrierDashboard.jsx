// import { Card, Text, Table, Button, Group, Container, SimpleGrid, Paper, Grid, Flex, Select } from '@mantine/core';
// import { IconArrowDown, IconArrowDownRight, IconArrowUp, IconArrowUpRight, IconBox, IconCheck, IconCircleCheck, IconCircleX, IconClock, IconSortDescending, IconTruck, IconTruckDelivery } from '@tabler/icons-react';
// import PageHeader from '../../Components/PageHeader/PageHeader';
// import { Link } from 'react-router-dom';
// import { useState } from 'react';
// import TRipsInProgressCard from './DashboardSubmodulesCarrier/TRipsInProgressCard';
// import MapViewForTrip from './DashboardSubmodulesCarrier/MapViewForTRip';
// import UpcomingTripsTable from './DashboardSubmodulesCarrier/UpcomingTripsTable';
// // import SchedulingTripsTable from './DashboardSubmodulesCarrier/SchedulingTripsTable';

// // Sample data (same as provided)

// const activeTripes = [
//   {
//     id: 1,
//     orderId: 'ORD12345',
//     vehicleNumber: 'MH12AB1234',
//     vehicleName: 'Tata Ace',
//     vehicleType: 'Mini Truck',
//     driverName: 'Rajesh Kumar',
//     startDateTime: '2025-05-16T09:30:00',
//     endDateTime: '2025-05-16T18:00:00',
//     goodsType: 'Electronics',
//     pickupAddress: 'Baner, Pune, Maharashtra',
//     deliveryAddress: 'Andheri East, Mumbai, Maharashtra',
//     status: 'In Progress',
//   },
//   {
//     id: 2,
//     orderId: 'ORD12346',
//     vehicleNumber: 'KA01CD5678',
//     vehicleName: 'Ashok Leyland',
//     vehicleType: 'Truck',
//     driverName: 'Suresh Nayak',
//     startDateTime: '2025-05-15T08:00:00',
//     endDateTime: '2025-05-16T15:00:00',
//     goodsType: 'Furniture',
//     pickupAddress: 'Whitefield, Bengaluru, Karnataka',
//     deliveryAddress: 'T. Nagar, Chennai, Tamil Nadu',
//     status: 'In Progress',
//   },
//   {
//     id: 3,
//     orderId: 'ORD12347',
//     vehicleNumber: 'DL04EF7890',
//     vehicleName: 'Eicher Pro',
//     vehicleType: 'Heavy Truck',
//     driverName: 'Anil Sharma',
//     startDateTime: '2025-05-14T07:00:00',
//     endDateTime: '2025-05-17T20:00:00',
//     goodsType: 'Cement Bags',
//     pickupAddress: 'Rohini, Delhi',
//     deliveryAddress: 'Sikar, Rajasthan',
//     status: 'In Progress',
//   }
// ];

// const icons = {
//   user: IconArrowUp,
//   discount: IconSortDescending,
//   receipt: IconBox,
//   coin: IconTruckDelivery,
//   bidAccept: IconArrowDown,
// };

// const upcomingTrips = [
//   {
//     id: 4,
//     orderId: 'ORD12348',
//     vehicleNumber: 'GJ05GH4321',
//     vehicleName: 'Mahindra Bolero',
//     vehicleType: 'Pickup',
//     driverName: 'Vikram Singh',
//     startDateTime: '2025-05-18T10:00:00',
//     endDateTime: '2025-05-18T17:00:00',
//     goodsType: 'Groceries',
//     pickupAddress: 'Surat, Gujarat',
//     deliveryAddress: 'Vashi, Navi Mumbai, Maharashtra',
//     status: 'Scheduled',
//   },
//   {
//     id: 5,
//     orderId: 'ORD12349',
//     vehicleNumber: 'TN07JK9876',
//     vehicleName: 'Tata 407',
//     vehicleType: 'Light Truck',
//     driverName: 'Mohan Raj',
//     startDateTime: '2025-05-19T06:00:00',
//     endDateTime: '2025-05-19T14:00:00',
//     goodsType: 'Textiles',
//     pickupAddress: 'Coimbatore, Tamil Nadu',
//     deliveryAddress: 'Ernakulam, Kerala',
//     status: 'Scheduled',
//   },
// ];

// // const schedulingTrips = [
// //   {
// //     id: 6,
// //     orderId: 'ORD12350',
// //     vehicleNumber: 'TBD',
// //     vehicleName: 'TBD',
// //     vehicleType: 'TBD',
// //     driverName: 'TBD',
// //     startDateTime: '2025-05-20T09:00:00',
// //     endDateTime: '2025-05-20T18:00:00',
// //     goodsType: 'Machinery Parts',
// //     pickupAddress: 'Noida, Uttar Pradesh',
// //     deliveryAddress: 'Gurgaon, Haryana',
// //     status: 'Planning',
// //   },
// //   {
// //     id: 7,
// //     orderId: 'ORD12351',
// //     vehicleNumber: 'TBD',
// //     vehicleName: 'TBD',
// //     vehicleType: 'TBD',
// //     driverName: 'TBD',
// //     startDateTime: '2025-05-21T08:00:00',
// //     endDateTime: '2025-05-21T16:00:00',
// //     goodsType: 'Pharmaceuticals',
// //     pickupAddress: 'Hyderabad, Telangana',
// //     deliveryAddress: 'Vijayawada, Andhra Pradesh',
// //     status: 'Planning',
// //   },
// // ];
// export default function CarrierDashboard() {
//   const [selectedTrip, setSelectedTrip] = useState(null);
//   const [selectedMonth, setSelectedMonth] = useState(null);
//   const [selectedYear, setSelectedYear] = useState(null);

//   const months = [
//     { value: '01', label: 'January' },
//     { value: '02', label: 'February' },
//     { value: '03', label: 'March' },
//     { value: '04', label: 'April' },
//     { value: '05', label: 'May' },
//     { value: '06', label: 'June' },
//     { value: '07', label: 'July' },
//     { value: '08', label: 'August' },
//     { value: '09', label: 'September' },
//     { value: '10', label: 'October' },
//     { value: '11', label: 'November' },
//     { value: '12', label: 'December' },
//   ];

//   const years = [
//     { value: '2025', label: '2025' },
//     { value: '2024', label: '2024' },
//     { value: '2023', label: '2023' },
//   ];

//   // Filter active trips based on selected month and year
//   const filteredShipments = activeTripes.filter((trip) => {
//     const tripDate = new Date(trip.startDateTime);
//     const tripMonth = (tripDate.getMonth() + 1).toString().padStart(2, '0'); // Get month (01-12)
//     const tripYear = tripDate.getFullYear().toString();

//     const monthMatch = selectedMonth ? tripMonth === selectedMonth : true;
//     const yearMatch = selectedYear ? tripYear === selectedYear : true;

//     return monthMatch && yearMatch;
//   });

//   const data = [
//     {
//       title: 'Accepted Shipments',
//       icon: 'receipt',
//       // value: '5,423',
//       diff: 12,
//       value: filteredShipments.length.toLocaleString(),
//       description: 'Count of all shipments accepted.',
//       color: '#e3f2fd',
//       link: '/acceptedshipments'
//     },
//     {
//       title: 'Active Shipments',
//       icon: 'coin',
//       // value: '3,128',
//       value: filteredShipments.filter(s => s.shipmentStatus === 'ASSIGNED_TO_CARRIER').length.toLocaleString(),
//       diff: 5,
//       description: 'Shipments that are in progress.',
//       color: '#e8f5e9',
//     },
//     {
//       title: 'Pending Shipments',
//       icon: 'discount',
//       // value: '1,978',
//       diff: -8,
//       value: filteredShipments.filter(s => s.shipmentStatus === 'DELIVERED').length.toLocaleString(),
//       description: 'Shipments that are Pendings.',
//       color: '#fff8e1'
//     }
//   ];


//   const stats = data.map((stat) => {
//     const Icon = icons[stat.icon];
//     const DiffIcon = stat.diff > 0 ? IconArrowUpRight : IconArrowDownRight;
//     return (
//       <Link to={stat.link} key={stat.title} style={{ textDecoration: 'none' }}>
//         <Paper
//           withBorder
//           p="md"
//           radius="md"
//           style={{
//             backgroundColor: stat.color,
//             cursor: 'pointer',
//             transition: 'transform 0.2s',
//             color: "black",
//           }}
//           onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
//           onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
//         >
//           <Group justify="space-between">
//             <Text size="sm" fw={700}>
//               {stat.title}
//             </Text>
//             <Icon size={22} stroke={1.5} />
//           </Group>

//           <Group align="flex-end" gap="xs" mt={25}>
//             <Text size="xl" fw={700}>
//               {stat.value}
//             </Text>
//             <Text color={stat.diff > 0 ? 'teal' : 'red'} size="sm" weight={500}>
//               {stat.diff}% <DiffIcon size={16} stroke={1.5} />
//             </Text>
//           </Group>

//           <Text size="xs" mt={7}>
//             {stat.description}
//           </Text>
//         </Paper>
//       </Link>
//     );
//   });

//   return (
//     <Container w="100%" fluid style={{ marginTop: '30px', width: '100%' }}>
//       <PageHeader title="Carrier Dashboard" withActions={true} />
//       <Flex justify={'end'} gap={10} mt={20}>
//         <Select
//           label="Filter by Month"
//           placeholder="Select month"
//           data={months}
//           value={selectedMonth}
//           onChange={setSelectedMonth}
//           clearable
//         />
//         <Select
//           label="Filter by Year"
//           placeholder="Select year"
//           data={years}
//           value={selectedYear}
//           onChange={setSelectedYear}
//           clearable
//         />
//       </Flex>
//       <SimpleGrid mt="md" cols={3} spacing="lg" p="sm">
//         {stats}
//       </SimpleGrid>

//       <Card
//         withBorder
//         radius="md"
//         padding="md"
//         style={{ cursor: 'pointer' }}
//         mt={'xl'}
//         m={'sm'}
//       >
//         <Grid>
//           <Grid.Col span={6}>
//             <div
//               style={{
//                 maxHeight: '400px',
//                 overflowY: 'auto',
//                 paddingRight: '10px',
//               }}
//             >
//               <SimpleGrid cols={1} spacing="sm">
//                 {activeTripes.map((trip) => (
//                   <TRipsInProgressCard
//                     key={trip.id}
//                     trips={trip}
//                     onClick={() => setSelectedTrip(trip)}
//                   />
//                 ))}
//               </SimpleGrid>
//             </div>
//           </Grid.Col>

//           <Grid.Col span={6}>
//             {selectedTrip ? (
//               <MapViewForTrip
//                 from={selectedTrip.pickupAddress}
//                 to={selectedTrip.deliveryAddress}
//               />
//             ) : (
//               <MapViewForTrip
//                 from={'pune'}
//                 to={'mumbai'}
//               />
//             )}
//           </Grid.Col>
//         </Grid>
//       </Card>
//       <UpcomingTripsTable trips={upcomingTrips} />
//       {/* <SchedulingTripsTable trips={schedulingTrips} /> */}
//     </Container>
//   );
// }

// import { Card, Text, Table, Button, Group, Container, SimpleGrid, Paper, Grid, Flex, Select } from '@mantine/core';
// import { IconArrowDown, IconArrowDownRight, IconArrowUp, IconArrowUpRight, IconBox, IconCheck, IconCircleCheck, IconCircleX, IconClock, IconSortDescending, IconTruck, IconTruckDelivery } from '@tabler/icons-react';
// import PageHeader from '../../Components/PageHeader/PageHeader';
// import { Link } from 'react-router-dom';
// import { useState, useEffect } from 'react';
// import axios from 'axios';
// import TRipsInProgressCard from './DashboardSubmodulesCarrier/TRipsInProgressCard';
// import MapViewForTrip from './DashboardSubmodulesCarrier/MapViewForTRip';
// import UpcomingTripsTable from './DashboardSubmodulesCarrier/UpcomingTripsTable';

// const activeTripes = [
//   {
//     id: 1,
//     orderId: 'ORD12345',
//     vehicleNumber: 'MH12AB1234',
//     vehicleName: 'Tata Ace',
//     vehicleType: 'Mini Truck',
//     driverName: 'Rajesh Kumar',
//     startDateTime: '2025-05-16T09:30:00',
//     endDateTime: '2025-05-16T18:00:00',
//     goodsType: 'Electronics',
//     pickupAddress: 'Baner, Pune, Maharashtra',
//     deliveryAddress: 'Andheri East, Mumbai, Maharashtra',
//     status: 'In Progress',
//   },
//   {
//     id: 2,
//     orderId: 'ORD12346',
//     vehicleNumber: 'KA01CD5678',
//     vehicleName: 'Ashok Leyland',
//     vehicleType: 'Truck',
//     driverName: 'Suresh Nayak',
//     startDateTime: '2025-05-15T08:00:00',
//     endDateTime: '2025-05-16T15:00:00',
//     goodsType: 'Furniture',
//     pickupAddress: 'Whitefield, Bengaluru, Karnataka',
//     deliveryAddress: 'T. Nagar, Chennai, Tamil Nadu',
//     status: 'In Progress',
//   },
//   {
//     id: 3,
//     orderId: 'ORD12347',
//     vehicleNumber: 'DL04EF7890',
//     vehicleName: 'Eicher Pro',
//     vehicleType: 'Heavy Truck',
//     driverName: 'Anil Sharma',
//     startDateTime: '2025-05-14T07:00:00',
//     endDateTime: '2025-05-17T20:00:00',
//     goodsType: 'Cement Bags',
//     pickupAddress: 'Rohini, Delhi',
//     deliveryAddress: 'Sikar, Rajasthan',
//     status: 'In Progress',
//   }
// ];

// const icons = {
//   user: IconArrowUp,
//   discount: IconSortDescending,
//   receipt: IconBox,
//   coin: IconTruckDelivery,
//   bidAccept: IconArrowDown,
// };

// const upcomingTrips = [
//   {
//     id: 4,
//     orderId: 'ORD12348',
//     vehicleNumber: 'GJ05GH4321',
//     vehicleName: 'Mahindra Bolero',
//     vehicleType: 'Pickup',
//     driverName: 'Vikram Singh',
//     startDateTime: '2025-05-18T10:00:00',
//     endDateTime: '2025-05-18T17:00:00',
//     goodsType: 'Groceries',
//     pickupAddress: 'Surat, Gujarat',
//     deliveryAddress: 'Vashi, Navi Mumbai, Maharashtra',
//     status: 'Scheduled',
//   },
//   {
//     id: 5,
//     orderId: 'ORD12349',
//     vehicleNumber: 'TN07JK9876',
//     vehicleName: 'Tata 407',
//     vehicleType: 'Light Truck',
//     driverName: 'Mohan Raj',
//     startDateTime: '2025-05-19T06:00:00',
//     endDateTime: '2025-05-19T14:00:00',
//     goodsType: 'Textiles',
//     pickupAddress: 'Coimbatore, Tamil Nadu',
//     deliveryAddress: 'Ernakulam, Kerala',
//     status: 'Scheduled',
//   },
// ];

// export default function CarrierDashboard() {
//   const [selectedTrip, setSelectedTrip] = useState(null);
//   const [selectedMonth, setSelectedMonth] = useState(null);
//   const [selectedYear, setSelectedYear] = useState(null);
//   const [dashboardData, setDashboardData] = useState({
//     totalShipments: 0,
//     activeShipments: 0,
//     pendingShipments: 0,
//   });

//   const months = [
//     { value: '01', label: 'January' },
//     { value: '02', label: 'February' },
//     { value: '03', label: 'March' },
//     { value: '04', label: 'April' },
//     { value: '05', label: 'May' },
//     { value: '06', label: 'June' },
//     { value: '07', label: 'July' },
//     { value: '08', label: 'August' },
//     { value: '09', label: 'September' },
//     { value: '10', label: 'October' },
//     { value: '11', label: 'November' },
//     { value: '12', label: 'December' },
//   ];

//   const years = [
//     { value: '2025', label: '2025' },
//     { value: '2024', label: '2024' },
//     { value: '2023', label: '2023' },
//   ];

//   // Fetch dashboard data from API
//   useEffect(() => {
//     const fetchDashboardData = async () => {
//       try {
//         const params = {};
//         if (selectedMonth) params.month = selectedMonth;
//         if (selectedYear) params.year = selectedYear;

//         const response = await axios.get('http://localhost:9090/carrier-dashboard/2/dashboard-filtered', { params });
//         setDashboardData({
//           totalShipments: response.data.totalShipments,
//           activeShipments: response.data.activeShipments,
//           pendingShipments: response.data.pendingShipments,
//         });
//       } catch (error) {
//         console.error('Error fetching dashboard data:', error);
//       }
//     };

//     fetchDashboardData();
//   }, [selectedMonth, selectedYear]);

//   const data = [
//     {
//       title: 'Accepted Shipments',
//       icon: 'receipt',
//       value: dashboardData.totalShipments.toLocaleString(),
//       diff: 12, // Static diff as API doesn't provide this
//       description: 'Count of all shipments accepted.',
//       color: '#e3f2fd',
//       link: '/acceptedshipments'
//     },
//     {
//       title: 'Active Shipments',
//       icon: 'coin',
//       value: dashboardData.activeShipments.toLocaleString(),
//       diff: 5, // Static diff as API doesn't provide this
//       description: 'Shipments that are in progress.',
//       color: '#e8f5e9',
//     },
//     {
//       title: 'Pending Shipments',
//       icon: 'discount',
//       value: dashboardData.pendingShipments.toLocaleString(),
//       diff: -8, // Static diff as API doesn't provide this
//       description: 'Shipments that are Pendings.',
//       color: '#fff8e1'
//     }
//   ];

//   const stats = data.map((stat) => {
//     const Icon = icons[stat.icon];
//     const DiffIcon = stat.diff > 0 ? IconArrowUpRight : IconArrowDownRight;
//     return (
//       <Link to={stat.link} key={stat.title} style={{ textDecoration: 'none' }}>
//         <Paper
//           withBorder
//           p="md"
//           radius="md"
//           style={{
//             backgroundColor: stat.color,
//             cursor: 'pointer',
//             transition: 'transform 0.2s',
//             color: "black",
//           }}
//           onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
//           onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
//         >
//           <Group justify="space-between">
//             <Text size="sm" fw={700}>
//               {stat.title}
//             </Text>
//             <Icon size={22} stroke={1.5} />
//           </Group>

//           <Group align="flex-end" gap="xs" mt={25}>
//             <Text size="xl" fw={700}>
//               {stat.value}
//             </Text>
//             <Text color={stat.diff > 0 ? 'teal' : 'red'} size="sm" weight={500}>
//               {stat.diff}% <DiffIcon size={16} stroke={1.5} />
//             </Text>
//           </Group>

//           <Text size="xs" mt={7}>
//             {stat.description}
//           </Text>
//         </Paper>
//       </Link>
//     );
//   });

//   return (
//     <Container w="100%" fluid style={{ marginTop: '30px', width: '100%' }}>
//       <PageHeader title="Carrier Dashboard" withActions={true} />
//       <Flex justify={'end'} gap={10} mt={20}>
//         <Select
//           label="Filter by Month"
//           placeholder="Select month"
//           data={months}
//           value={selectedMonth}
//           onChange={setSelectedMonth}
//           clearable
//         />
//         <Select
//           label="Filter by Year"
//           placeholder="Select year"
//           data={years}
//           value={selectedYear}
//           onChange={setSelectedYear}
//           clearable
//         />
//       </Flex>
//       <SimpleGrid mt="md" cols={3} spacing="lg" p="sm">
//         {stats}
//       </SimpleGrid>

//       <Card
//         withBorder
//         radius="md"
//         padding="md"
//         style={{ cursor: 'pointer' }}
//         mt={'xl'}
//         m={'sm'}
//       >
//         <Grid>
//           <Grid.Col span={6}>
//             <div
//               style={{
//                 maxHeight: '400px',
//                 overflowY: 'auto',
//                 paddingRight: '10px',
//               }}
//             >
//               <SimpleGrid cols={1} spacing="sm">
//                 {activeTripes.map((trip) => (
//                   <TRipsInProgressCard
//                     key={trip.id}
//                     trips={trip}
//                     onClick={() => setSelectedTrip(trip)}
//                   />
//                 ))}
//               </SimpleGrid>
//             </div>
//           </Grid.Col>

//           <Grid.Col span={6}>
//             {selectedTrip ? (
//               <MapViewForTrip
//                 from={selectedTrip.pickupAddress}
//                 to={selectedTrip.deliveryAddress}
//               />
//             ) : (
//               <MapViewForTrip
//                 from={'pune'}
//                 to={'mumbai'}
//               />
//             )}
//           </Grid.Col>
//         </Grid>
//       </Card>
//       <UpcomingTripsTable trips={upcomingTrips} />
//     </Container>
//   );
// }



// import { Card, Text, Table, Button, Group, Container, SimpleGrid, Paper, Grid, Flex, Select } from '@mantine/core';
// import { IconArrowDown, IconArrowDownRight, IconArrowUp, IconArrowUpRight, IconBox, IconCheck, IconCircleCheck, IconCircleX, IconClock, IconSortDescending, IconTruck, IconTruckDelivery } from '@tabler/icons-react';
// import PageHeader from '../../Components/PageHeader/PageHeader';
// import { Link } from 'react-router-dom';
// import { useState, useEffect } from 'react';
// import axios from 'axios';
// import TRipsInProgressCard from './DashboardSubmodulesCarrier/TRipsInProgressCard';
// import MapViewForTrip from './DashboardSubmodulesCarrier/MapViewForTRip';
// import UpcomingTripsTable from './DashboardSubmodulesCarrier/UpcomingTripsTable';


// const icons = {
//   user: IconArrowUp,
//   discount: IconSortDescending,
//   receipt: IconBox,
//   coin: IconTruckDelivery,
//   bidAccept: IconArrowDown,
// };

// const upcomingTrips = [
//   {
//     id: 4,
//     orderId: 'ORD12348',
//     vehicleNumber: 'GJ05GH4321',
//     vehicleName: 'Mahindra Bolero',
//     vehicleType: 'Pickup',
//     driverName: 'Vikram Singh',
//     startDateTime: '2025-05-18T10:00:00',
//     endDateTime: '2025-05-18T17:00:00',
//     goodsType: 'Groceries',
//     pickupAddress: 'Surat, Gujarat',
//     deliveryAddress: 'Vashi, Navi Mumbai, Maharashtra',
//     status: 'Scheduled',
//   },
//   {
//     id: 5,
//     orderId: 'ORD12349',
//     vehicleNumber: 'TN07JK9876',
//     vehicleName: 'Tata 407',
//     vehicleType: 'Light Truck',
//     driverName: 'Mohan Raj',
//     startDateTime: '2025-05-19T06:00:00',
//     endDateTime: '2025-05-19T14:00:00',
//     goodsType: 'Textiles',
//     pickupAddress: 'Coimbatore, Tamil Nadu',
//     deliveryAddress: 'Ernakulam, Kerala',
//     status: 'Scheduled',
//   },
// ];

// export default function CarrierDashboard() {
//   const [selectedTrip, setSelectedTrip] = useState(null);
//   const [selectedMonth, setSelectedMonth] = useState('05'); // Default to May
//   const [selectedYear, setSelectedYear] = useState('2025'); // Default to 2025
//   const [dashboardData, setDashboardData] = useState(null);
//   const [error, setError] = useState(null);
//   const [activeShipments, setActiveShipments] = useState([]);
//   const months = [
//     { value: '01', label: 'January' },
//     { value: '02', label: 'February' },
//     { value: '03', label: 'March' },
//     { value: '04', label: 'April' },
//     { value: '05', label: 'May' },
//     { value: '06', label: 'June' },
//     { value: '07', label: 'July' },
//     { value: '08', label: 'August' },
//     { value: '09', label: 'September' },
//     { value: '10', label: 'October' },
//     { value: '11', label: 'November' },
//     { value: '12', label: 'December' },
//   ];

//   const years = [
//     { value: '2025', label: '2025' },
//     { value: '2024', label: '2024' },
//     { value: '2023', label: '2023' },
//   ];

//   // Fetch dashboard data from API
//   useEffect(() => {
//     const fetchDashboardData = async () => {
//       try {
//         const response = await axios.get(
//           `http://localhost:9090/carrier-dashboard/2/dashboard-filtered`,
//           {
//             params: {
//               year: selectedYear || '2025',
//               month: selectedMonth || '5',
//             },
//           }
//         );
//         const shipmentsResponse = await axios.get(
//           `http://localhost:9090/carrier-dashboard/2/active-shipments`
//         );
//         setDashboardData(response.data);
//         setActiveShipments(shipmentsResponse.data);
//         setError(null);
//       } catch (err) {
//         setError('Failed to fetch dashboard data');
//         console.error(err);
//       }
//     };

//     fetchDashboardData();
//   }, [selectedMonth, selectedYear]);

//   // Filter active trips based on selected month and year
//   // Filter active shipments based on selected month and year
//   const filteredShipments = activeShipments.filter((shipment) => {
//     const shipmentDate = new Date(shipment.createdAt);
//     const shipmentMonth = (shipmentDate.getMonth() + 1).toString().padStart(2, '0');
//     const shipmentYear = shipmentDate.getFullYear().toString();

//     const monthMatch = selectedMonth ? shipmentMonth === selectedMonth : true;
//     const yearMatch = selectedYear ? shipmentYear === selectedYear : true;

//     return monthMatch && yearMatch;
//   });

//   // Map API data to stats
//   const data = dashboardData
//     ? [
//       {
//         title: 'Accepted Shipments',
//         icon: 'receipt',
//         value: dashboardData.totalShipments.toLocaleString(),
//         diff: 12, // Static diff as API doesn't provide this
//         description: 'Count of all shipments accepted.',
//         color: '#e3f2fd',
//         link: '/acceptedshipments',
//       },
//       {
//         title: 'Active Shipments',
//         icon: 'coin',
//         value: dashboardData.activeShipments.toLocaleString(),
//         diff: 5, // Static diff as API doesn't provide this
//         description: 'Shipments that are in progress.',
//         color: '#e8f5e9',
//       },
//       {
//         title: 'Pending Shipments',
//         icon: 'discount',
//         value: dashboardData.pendingShipments.toLocaleString(),
//         diff: -8, // Static diff as API doesn't provide this
//         description: 'Shipments that are pending.',
//         color: '#fff8e1',
//       },
//     ]
//     : [];

//   const stats = data.map((stat) => {
//     const Icon = icons[stat.icon];
//     const DiffIcon = stat.diff > 0 ? IconArrowUpRight : IconArrowDownRight;
//     return (
//       <Link to={stat.link} key={stat.title} style={{ textDecoration: 'none' }}>
//         <Paper
//           withBorder
//           p="md"
//           radius="md"
//           style={{
//             backgroundColor: stat.color,
//             cursor: 'pointer',
//             transition: 'transform 0.2s',
//             color: 'black',
//           }}
//           onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.02)')}
//           onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
//         >
//           <Group justify="space-between">
//             <Text size="sm" fw={700}>
//               {stat.title}
//             </Text>
//             <Icon size={22} stroke={1.5} />
//           </Group>

//           <Group align="flex-end" gap="xs" mt={25}>
//             <Text size="xl" fw={700}>
//               {stat.value}
//             </Text>
//             <Text color={stat.diff > 0 ? 'teal' : 'red'} size="sm" weight={500}>
//               {stat.diff}% <DiffIcon size={16} stroke={1.5} />
//             </Text>
//           </Group>

//           <Text size="xs" mt={7}>
//             {stat.description}
//           </Text>
//         </Paper>
//       </Link>
//     );
//   });

//   return (
//     <Container w="100%" fluid style={{ marginTop: '30px', width: '100%' }}>
//       <PageHeader title="Carrier Dashboard" withActions={true} />
//       {error && (
//         <Text color="red" size="sm" mt="md">
//           {error}
//         </Text>
//       )}
//       <Flex justify={'end'} gap={10} mt={20}>
//         <Select
//           label="Filter by Month"
//           placeholder="Select month"
//           data={months}
//           value={selectedMonth}
//           onChange={setSelectedMonth}
//           clearable
//         />
//         <Select
//           label="Filter by Year"
//           placeholder="Select year"
//           data={years}
//           value={selectedYear}
//           onChange={setSelectedYear}
//           clearable
//         />
//       </Flex>
//       {dashboardData ? (
//         <SimpleGrid mt="md" cols={3} spacing="lg" p="sm">
//           {stats}
//         </SimpleGrid>
//       ) : (
//         <Text mt="md">Loading dashboard data...</Text>
//       )}
//       <Card
//         withBorder
//         radius="md"
//         padding="md"
//         style={{ cursor: 'pointer' }}
//         mt={'xl'}
//         m={'sm'}
//       >
//         <Grid>
//           <Grid.Col span={6}>
//             <div
//               style={{
//                 maxHeight: '400px',
//                 overflowY: 'auto',
//                 paddingRight: '10px',
//               }}
//             >
//               <SimpleGrid cols={1} spacing="sm">
//                 {filteredShipments.map((shipment, index) => (
//                   <TRipsInProgressCard
//                     key={index}
//                     trips={shipment}
//                     onClick={() => setSelectedTrip(shipment)}
//                   />
//                 ))}
//               </SimpleGrid>
//             </div>
//           </Grid.Col>
//           <Grid.Col span={6}>
//             {selectedTrip ? (
//               <MapViewForTrip
//                 from={selectedTrip.pickupAddress}
//                 to={selectedTrip.deliveryAddress}
//               />
//             ) : (
//               <MapViewForTrip from={'pune'} to={'mumbai'} />
//             )}
//           </Grid.Col>
//         </Grid>
//       </Card>
//       <UpcomingTripsTable trips={upcomingTrips} />
//     </Container>
//   );
// }


import { Card, Text, Table, Button, Group, Container, SimpleGrid, Paper, Grid, Flex, Select } from '@mantine/core';
import { IconArrowDown, IconArrowDownRight, IconArrowUp, IconArrowUpRight, IconBox, IconCheck, IconCircleCheck, IconCircleX, IconClock, IconSortDescending, IconTruck, IconTruckDelivery } from '@tabler/icons-react';
import PageHeader from '../../Components/PageHeader/PageHeader';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';
import TRipsInProgressCard from './DashboardSubmodulesCarrier/TRipsInProgressCard';
import MapViewForTrip from './DashboardSubmodulesCarrier/MapViewForTRip';
import UpcomingTripsTable from './DashboardSubmodulesCarrier/UpcomingTripsTable';
import { jwtDecode } from 'jwt-decode';

const icons = {
  user: IconArrowUp,
  discount: IconSortDescending,
  receipt: IconBox,
  coin: IconTruckDelivery,
  bidAccept: IconArrowDown,
};

const upcomingTrips = [
  {
    id: 4,
    orderId: 'ORD12348',
    vehicleNumber: 'GJ05GH4321',
    vehicleName: 'Mahindra Bolero',
    vehicleType: 'Pickup',
    driverName: 'Vikram Singh',
    startDateTime: '2025-05-18T10:00:00',
    endDateTime: '2025-05-18T17:00:00',
    goodsType: 'Groceries',
    pickupAddress: 'Surat, Gujarat',
    deliveryAddress: 'Vashi, Navi Mumbai, Maharashtra',
    status: 'Scheduled',
  },
  {
    id: 5,
    orderId: 'ORD12349',
    vehicleNumber: 'TN07JK9876',
    vehicleName: 'Tata 407',
    vehicleType: 'Light Truck',
    driverName: 'Mohan Raj',
    startDateTime: '2025-05-19T06:00:00',
    endDateTime: '2025-05-19T14:00:00',
    goodsType: 'Textiles',
    pickupAddress: 'Coimbatore, Tamil Nadu',
    deliveryAddress: 'Ernakulam, Kerala',
    status: 'Scheduled',
  },
];

export default function CarrierDashboard() {
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState('05'); // Default to May
  const [selectedYear, setSelectedYear] = useState('2025'); // Default to 2025
  const [dashboardData, setDashboardData] = useState(null);
  const [error, setError] = useState(null);
  const [activeShipments, setActiveShipments] = useState([]);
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

  const years = [
    { value: '2025', label: '2025' },
    { value: '2024', label: '2024' },
    { value: '2023', label: '2023' },
  ];

    const TOKEN = localStorage.getItem('authToken');
    useEffect(() => {
  
      try {
        const decoded = jwtDecode(TOKEN);
        // Store userId in localStorage
        localStorage.setItem('userId', decoded.userId);
        localStorage.setItem('role', decoded.role);

      } catch (error) {
        console.error('Invalid token', error);
      }
    }, []);
    const userId = localStorage.getItem('userId');
  // Fetch dashboard data from API
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await axios.get(
          `http://localhost:9090/carrier-dashboard/${userId}/dashboard-filtered`,
          {
            params: {
              year: selectedYear || '2025',
              month: selectedMonth || '5',
            },
          }
        );
        const shipmentsResponse = await axios.get(
          `http://localhost:9090/carrier-dashboard/${userId}/active-shipments`
        );
        setDashboardData(response.data);
        setActiveShipments(shipmentsResponse.data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch dashboard data');
        console.error(err);
      }
    };

    fetchDashboardData();
  }, [selectedMonth, selectedYear]);

  // Map API data to stats
  const data = dashboardData
    ? [
      {
        title: 'Accepted Shipments',
        icon: 'receipt',
        value: dashboardData.totalShipments.toLocaleString(),
        diff: 12, // Static diff as API doesn't provide this
        description: 'Count of all shipments accepted.',
        color: '#e3f2fd',
        link: '/acceptedshipments',
      },
      {
        title: 'Active Shipments',
        icon: 'coin',
        value: dashboardData.activeShipments.toLocaleString(),
        diff: 5, // Static diff as API doesn't provide this
        description: 'Shipments that are in progress.',
        color: '#e8f5e9',
      },
      {
        title: 'Pending Shipments',
        icon: 'discount',
        value: dashboardData.pendingShipments.toLocaleString(),
        diff: -8, // Static diff as API doesn't provide this
        description: 'Shipments that are pending.',
        color: '#fff8e1',
      },
    ]
    : [];

  const stats = data.map((stat) => {
    const Icon = icons[stat.icon];
    const DiffIcon = stat.diff > 0 ? IconArrowUpRight : IconArrowDownRight;
    return (
      <Link to={stat.link} key={stat.title} style={{ textDecoration: 'none' }}>
        <Paper
          withBorder
          p="md"
          radius="md"
          style={{
            backgroundColor: stat.color,
            cursor: 'pointer',
            transition: 'transform 0.2s',
            color: 'black',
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
            <Text color={stat.diff > 0 ? 'teal' : 'red'} size="sm" weight={500}>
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
      <PageHeader title="Carrier Dashboard" withActions={true} />
      {error && (
        <Text color="red" size="sm" mt="md">
          {error}
        </Text>
      )}
      <Flex justify={'end'} gap={10} mt={20}>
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
      {dashboardData ? (
        <SimpleGrid mt="md" cols={3} spacing="lg" p="sm">
          {stats}
        </SimpleGrid>
      ) : (
        <Text mt="md">Loading dashboard data...</Text>
      )}
      <Card
        withBorder
        radius="md"
        padding="md"
        style={{ cursor: 'pointer' }}
        mt={'xl'}
        m={'sm'}
      >
        <Grid>
          <Grid.Col span={6}>
            <div
              style={{
                maxHeight: '400px',
                overflowY: 'auto',
                paddingRight: '10px',
              }}
            >
              <SimpleGrid cols={1} spacing="sm">
                {activeShipments.map((shipment, index) => ( // Use unfiltered activeShipments
                  <TRipsInProgressCard
                    key={index}
                    trips={shipment}
                    onClick={() => setSelectedTrip(shipment)}
                  />
                ))}
              </SimpleGrid>
            </div>
          </Grid.Col>
          <Grid.Col span={6}>
            {selectedTrip ? (
              <MapViewForTrip
                from={selectedTrip.pickupAddress}
                to={selectedTrip.deliveryAddress}
              />
            ) : (
              <MapViewForTrip from={'pune'} to={'mumbai'} />
            )}
          </Grid.Col>
        </Grid>
      </Card>
      <UpcomingTripsTable trips={upcomingTrips} />
    </Container>
  );
}