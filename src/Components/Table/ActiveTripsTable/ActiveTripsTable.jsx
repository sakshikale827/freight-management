// import React, { useState } from 'react';
// import { ActionIcon, Badge } from '@mantine/core';
// import { IconMapPin } from '@tabler/icons-react';
// import CollapseTable from "../CollapseTable/CollapseTable";
// import SearchFilterSort from "../../SearchAndFilters/SearchAndFilters";
// import Popup from "../../Maps/Popup";

// const ActiveTripsTable = () => {
//   const [elements, setElements] = useState([]);
//   const [sortedData, setSortedData] = useState(elements);
//   const [popupData, setPopupData] = useState({ isOpen: false, origin: '', destination: '' });
//   const [sortField, setsortField] = useState("vehicle_number");

//   const columns = [
//     { label: "Order ID", accessor: 'orderId' },
//     { label: "Vehicle Number", accessor: "vehicle_number" },
//     { label: "Vehicle Name", accessor: "vehicle_name" },
//     { label: "Vehicle Type", accessor: "vehicle_type" },
//     { label: "Driver Name", accessor: "driver_name" },
//     { label: "Start Date and Time", accessor: "date" },
//     { label: "End Date and Time", accessor: "time" },
//     { label: "Type of Cargo", accessor: "cargo" },
//     { label: "Departure City", accessor: "start_location" },
//     { label: "Arrival City", accessor: "end_location" },
//     { label: "Status", accessor: "status" },
//     { label: "Track Delivery", accessor: "track" }
//   ];

//   const data = [
//     {
//       orderId: 'ORD12345',
//       vehicle_number: 'KA01AB1234',
//       vehicle_name: 'Toyota Corolla',
//       vehicle_type: 'Sedan',
//       driver_name: 'John Doe',
//       date: '2025-04-01 08:00',
//       time: '2025-04-01 12:00',
//       cargo: 'Electronics',
//       start_location: 'Bangalore',
//       end_location: 'Chennai',
//       status: 'In Transit',
//       track: 'https://track.example.com/ORD12345'
//     },
//     {
//       orderId: 'ORD12346',
//       vehicle_number: 'MH12CD5678',
//       vehicle_name: 'Honda Civic',
//       vehicle_type: 'Sedan',
//       driver_name: 'Jane Smith',
//       date: '2025-04-02 09:00',
//       time: '2025-04-02 15:00',
//       cargo: 'Furniture',
//       start_location: 'Mumbai',
//       end_location: 'Pune',
//       status: 'Delivered',
//       track: 'https://track.example.com/ORD12346'
//     },
//     {
//       orderId: 'ORD12347',
//       vehicle_number: 'DL03EF9101',
//       vehicle_name: 'Mahindra XUV500',
//       vehicle_type: 'SUV',
//       driver_name: 'Ravi Kumar',
//       date: '2025-04-03 07:30',
//       time: '2025-04-03 14:30',
//       cargo: 'Automobile Parts',
//       start_location: 'Delhi',
//       end_location: 'Jaipur',
//       status: 'Delayed',
//       track: 'https://track.example.com/ORD12347'
//     },
//     {
//       orderId: 'ORD12348',
//       vehicle_number: 'TN10GH1122',
//       vehicle_name: 'Ford Figo',
//       vehicle_type: 'Hatchback',
//       driver_name: 'Maya Rao',
//       date: '2025-04-04 10:00',
//       time: '2025-04-04 16:00',
//       cargo: 'Clothing',
//       start_location: 'Hyderabad',
//       end_location: 'Bangalore',
//       status: 'In Transit',
//       track: 'https://track.example.com/ORD12348'
//     },
//     {
//       orderId: 'ORD12349',
//       vehicle_number: 'KA03IJ3344',
//       vehicle_name: 'Tata Indica',
//       vehicle_type: 'Hatchback',
//       driver_name: 'Amit Verma',
//       date: '2025-04-05 11:00',
//       time: '2025-04-05 18:00',
//       cargo: 'Groceries',
//       start_location: 'Kochi',
//       end_location: 'Trivandrum',
//       status: 'Pending',
//       track: 'https://track.example.com/ORD12349'
//     }
//   ];


//   const renderStatusBadge = (status) => {
//     const color = status === 'ACTIVE' ? 'green' : 'blue';
//     return <Badge color={color}>{status}</Badge>;
//   };

//   const handleTrackDelivery = (rowData) => {
//     setPopupData({
//       isOpen: true,
//       origin: rowData.start_location,
//       destination: rowData.end_location,
//     });
//   };

//   const modifiedElements = sortedData.map((element) => ({
//     ...element,
//     status: renderStatusBadge(element.status),
//     track: (
//       <ActionIcon onClick={() => handleTrackDelivery(element)} title="Track Delivery" color="blue" variant="light">
//         <IconMapPin size={20} />
//       </ActionIcon>
//     ),
//   }));

//   const [filterOptions, setfilterOptions] = useState([
//     { value: 'vehicle_number', label: 'Vehicle Number' },
//     { value: 'driver_name', label: 'Driver Name' },
//     { value: 'status', label: 'Status' },
//   ]);

//   return (
//     <div style={{ width: '100%', margin: '0 auto' }}>
//       <SearchFilterSort
//         elements={elements}
//         setSortedData={setSortedData}
//         filterOptions={filterOptions}
//         sortField={sortField}
//       />
//       <CollapseTable
//         elements={modifiedElements}
//         columns={columns}
//         activeTripsTableData={data}
//       />
//       <Popup
//         isOpen={popupData.isOpen}
//         onClose={() => setPopupData({ ...popupData, isOpen: false })}
//         origin={popupData.origin}
//         destination={popupData.destination}
//       />
//     </div>
//   );
// };

// export default ActiveTripsTable;

// import React, { useEffect, useState } from 'react';
// import { ActionIcon, Badge, Table, ScrollArea } from '@mantine/core';
// import { IconMapPin } from '@tabler/icons-react';
// import SearchFilterSort from "../../SearchAndFilters/SearchAndFilters";
// import Popup from "../../Maps/Popup";

// const ActiveTripsTable = () => {
//   const [elements, setElements] = useState([]);
//   const [sortedData, setSortedData] = useState([]);
//   const [popupData, setPopupData] = useState({ isOpen: false, origin: '', destination: '' });
//   const [sortField, setsortField] = useState("vehicle_number");

//   const data = [
//     {
//       orderId: 'ORD12345',
//       vehicle_number: 'KA01AB1234',
//       vehicle_name: 'Toyota Corolla',
//       vehicle_type: 'Sedan',
//       driver_name: 'John Doe',
//       date: '2025-04-01 08:00',
//       time: '2025-04-01 12:00',
//       cargo: 'Electronics',
//       start_location: 'Bangalore',
//       end_location: 'Chennai',
//       status: 'In Transit',
//     },
//     {
//       orderId: 'ORD12346',
//       vehicle_number: 'MH12CD5678',
//       vehicle_name: 'Honda Civic',
//       vehicle_type: 'Sedan',
//       driver_name: 'Jane Smith',
//       date: '2025-04-02 09:00',
//       time: '2025-04-02 15:00',
//       cargo: 'Furniture',
//       start_location: 'Mumbai',
//       end_location: 'Pune',
//       status: 'Delivered',
//     },
//     {
//       orderId: 'ORD12347',
//       vehicle_number: 'DL03EF9101',
//       vehicle_name: 'Mahindra XUV500',
//       vehicle_type: 'SUV',
//       driver_name: 'Ravi Kumar',
//       date: '2025-04-03 07:30',
//       time: '2025-04-03 14:30',
//       cargo: 'Automobile Parts',
//       start_location: 'Delhi',
//       end_location: 'Jaipur',
//       status: 'Delayed',
//     },
//     {
//       orderId: 'ORD12348',
//       vehicle_number: 'TN10GH1122',
//       vehicle_name: 'Ford Figo',
//       vehicle_type: 'Hatchback',
//       driver_name: 'Maya Rao',
//       date: '2025-04-04 10:00',
//       time: '2025-04-04 16:00',
//       cargo: 'Clothing',
//       start_location: 'Hyderabad',
//       end_location: 'Bangalore',
//       status: 'In Transit',
//     },
//     {
//       orderId: 'ORD12349',
//       vehicle_number: 'KA03IJ3344',
//       vehicle_name: 'Tata Indica',
//       vehicle_type: 'Hatchback',
//       driver_name: 'Amit Verma',
//       date: '2025-04-05 11:00',
//       time: '2025-04-05 18:00',
//       cargo: 'Groceries',
//       start_location: 'Kochi',
//       end_location: 'Trivandrum',
//       status: 'Pending',
//     }
//   ];

//   useEffect(() => {
//     setElements(data);
//     setSortedData(data);
//   }, []);

//   const handleTrackDelivery = (row) => {
//     setPopupData({
//       isOpen: true,
//       origin: row.start_location,
//       destination: row.end_location,
//     });
//   };

//   const renderStatus = (status) => {
//     let color = 'gray';
//     if (status === 'In Transit') color = 'blue';
//     else if (status === 'Delivered') color = 'green';
//     else if (status === 'Pending') color = 'orange';
//     else if (status === 'Delayed') color = 'red';

//     return <Badge color={color}>{status}</Badge>;
//   };

//   const filterOptions = [
//     { value: 'vehicle_number', label: 'Vehicle Number' },
//     { value: 'driver_name', label: 'Driver Name' },
//     { value: 'status', label: 'Status' },
//   ];

//   const rows = sortedData.map((row) => (
//     <Table.Tr key={row.orderId}>
//       <Table.Td>{row.orderId}</Table.Td>
//       <Table.Td>{row.vehicle_number}</Table.Td>
//       <Table.Td>{row.vehicle_name}</Table.Td>
//       <Table.Td>{row.vehicle_type}</Table.Td>
//       <Table.Td>{row.driver_name}</Table.Td>
//       <Table.Td>{row.date}</Table.Td>
//       <Table.Td>{row.time}</Table.Td>
//       <Table.Td>{row.cargo}</Table.Td>
//       <Table.Td>{row.start_location}</Table.Td>
//       <Table.Td>{row.end_location}</Table.Td>
//       <Table.Td>{renderStatus(row.status)}</Table.Td>
//       <Table.Td>
//         <ActionIcon
//           onClick={() => handleTrackDelivery(row)}
//           title="Track Delivery"
//           color="blue"
//           variant="light"
//         >
//           <IconMapPin size={18} />
//         </ActionIcon>
//       </Table.Td>
//     </Table.Tr>
//   ));

//   return (
//     <div style={{ width: '100%', margin: '0 auto' }}>
//       <SearchFilterSort
//         elements={elements}
//         setSortedData={setSortedData}
//         filterOptions={filterOptions}
//         sortField={sortField}
//       />
//       <ScrollArea>
//         <Table striped highlightOnHover withTableBorder withColumnBorders mt={'20px'}>
//           <Table.Thead>
//             <Table.Tr>
//               <Table.Th>Order ID</Table.Th>
//               <Table.Th>Vehicle Number</Table.Th>
//               <Table.Th>Vehicle Name</Table.Th>
//               <Table.Th>Vehicle Type</Table.Th>
//               <Table.Th>Driver Name</Table.Th>
//               <Table.Th>Start Date and Time</Table.Th>
//               <Table.Th>End Date and Time</Table.Th>
//               <Table.Th>Type of Cargo</Table.Th>
//               <Table.Th>Departure City</Table.Th>
//               <Table.Th>Arrival City</Table.Th>
//               <Table.Th>Status</Table.Th>
//               <Table.Th>Track</Table.Th>
//             </Table.Tr>
//           </Table.Thead>
//           <Table.Tbody>{rows}</Table.Tbody>
//         </Table>
//       </ScrollArea>
//       <Popup
//         isOpen={popupData.isOpen}
//         onClose={() => setPopupData({ ...popupData, isOpen: false })}
//         origin={popupData.origin}
//         destination={popupData.destination}
//       />
//     </div>
//   );
// };

// export default ActiveTripsTable;


// import React, { useEffect, useState } from 'react';
// import { ActionIcon, Badge, Table, ScrollArea, Pagination } from '@mantine/core';
// import { IconMapPin } from '@tabler/icons-react';
// import SearchFilterSort from "../../SearchAndFilters/SearchAndFilters";
// import Popup from "../../Maps/Popup";

// const ROWS_PER_PAGE = 6;

// const ActiveTripsTable = () => {
//   const [elements, setElements] = useState([]);
//   const [sortedData, setSortedData] = useState([]);
//   const [popupData, setPopupData] = useState({ isOpen: false, origin: '', destination: '' });
//   const [sortField, setsortField] = useState("vehicle_number");
//   const [currentPage, setCurrentPage] = useState(1);

//   const data = [
//     // your existing data
//     {
//       orderId: 'ORD12345',
//       vehicle_number: 'KA01AB1234',
//       vehicle_name: 'Toyota Corolla',
//       vehicle_type: 'Sedan',
//       driver_name: 'John Doe',
//       date: '2025-04-01 08:00',
//       time: '2025-04-01 12:00',
//       cargo: 'Electronics',
//       start_location: 'Bangalore',
//       end_location: 'Chennai',
//       status: 'In Transit',
//     },
//     {
//       orderId: 'ORD12346',
//       vehicle_number: 'MH12CD5678',
//       vehicle_name: 'Honda Civic',
//       vehicle_type: 'Sedan',
//       driver_name: 'Jane Smith',
//       date: '2025-04-02 09:00',
//       time: '2025-04-02 15:00',
//       cargo: 'Furniture',
//       start_location: 'Mumbai',
//       end_location: 'Pune',
//       status: 'Delivered',
//     },
//     {
//       orderId: 'ORD12347',
//       vehicle_number: 'DL03EF9101',
//       vehicle_name: 'Mahindra XUV500',
//       vehicle_type: 'SUV',
//       driver_name: 'Ravi Kumar',
//       date: '2025-04-03 07:30',
//       time: '2025-04-03 14:30',
//       cargo: 'Automobile Parts',
//       start_location: 'Delhi',
//       end_location: 'Jaipur',
//       status: 'Delayed',
//     },
//     {
//       orderId: 'ORD12348',
//       vehicle_number: 'TN10GH1122',
//       vehicle_name: 'Ford Figo',
//       vehicle_type: 'Hatchback',
//       driver_name: 'Maya Rao',
//       date: '2025-04-04 10:00',
//       time: '2025-04-04 16:00',
//       cargo: 'Clothing',
//       start_location: 'Hyderabad',
//       end_location: 'Bangalore',
//       status: 'In Transit',
//     },
//     {
//       orderId: 'ORD12349',
//       vehicle_number: 'KA03IJ3344',
//       vehicle_name: 'Tata Indica',
//       vehicle_type: 'Hatchback',
//       driver_name: 'Amit Verma',
//       date: '2025-04-05 11:00',
//       time: '2025-04-05 18:00',
//       cargo: 'Groceries',
//       start_location: 'Kochi',
//       end_location: 'Trivandrum',
//       status: 'Pending',
//     }
//   ];

//   useEffect(() => {
//     setElements(data);
//     setSortedData(data);
//   }, []);

//   const handleTrackDelivery = (row) => {
//     setPopupData({
//       isOpen: true,
//       origin: row.start_location,
//       destination: row.end_location,
//     });
//   };

//   const renderStatus = (status) => {
//     let color = 'gray';
//     if (status === 'In Transit') color = 'blue';
//     else if (status === 'Delivered') color = 'green';
//     else if (status === 'Pending') color = 'orange';
//     else if (status === 'Delayed') color = 'red';

//     return <Badge color={color}>{status}</Badge>;
//   };

//   const filterOptions = [
//     { value: 'vehicle_number', label: 'Vehicle Number' },
//     { value: 'driver_name', label: 'Driver Name' },
//     { value: 'status', label: 'Status' },
//   ];

//   // Pagination logic
//   const totalPages = Math.ceil(sortedData.length / ROWS_PER_PAGE);
//   const paginatedData = sortedData.slice(
//     (currentPage - 1) * ROWS_PER_PAGE,
//     currentPage * ROWS_PER_PAGE
//   );

//   const rows = paginatedData.map((row) => (
//     <Table.Tr key={row.orderId}>
//       <Table.Td>{row.orderId}</Table.Td>
//       <Table.Td>{row.vehicle_number}</Table.Td>
//       <Table.Td>{row.vehicle_name}</Table.Td>
//       <Table.Td>{row.vehicle_type}</Table.Td>
//       <Table.Td>{row.driver_name}</Table.Td>
//       <Table.Td>{row.date}</Table.Td>
//       <Table.Td>{row.time}</Table.Td>
//       <Table.Td>{row.cargo}</Table.Td>
//       <Table.Td>{row.start_location}</Table.Td>
//       <Table.Td>{row.end_location}</Table.Td>
//       <Table.Td>{renderStatus(row.status)}</Table.Td>
//       <Table.Td>
//         <ActionIcon
//           onClick={() => handleTrackDelivery(row)}
//           title="Track Delivery"
//           color="blue"
//           variant="light"
//         >
//           <IconMapPin size={18} />
//         </ActionIcon>
//       </Table.Td>
//     </Table.Tr>
//   ));

//   return (
//     <div style={{ width: '100%', margin: '0 auto' }}>
//       <SearchFilterSort
//         elements={elements}
//         setSortedData={setSortedData}
//         filterOptions={filterOptions}
//         sortField={sortField}
//       />
//       <ScrollArea>
//         <Table striped highlightOnHover withTableBorder withColumnBorders mt={'20px'}>
//           <Table.Thead>
//             <Table.Tr>
//               <Table.Th>Order ID</Table.Th>
//               <Table.Th>Vehicle Number</Table.Th>
//               <Table.Th>Vehicle Name</Table.Th>
//               <Table.Th>Vehicle Type</Table.Th>
//               <Table.Th>Driver Name</Table.Th>
//               <Table.Th>Start Date and Time</Table.Th>
//               <Table.Th>End Date and Time</Table.Th>
//               <Table.Th>Goods Type</Table.Th>
//               <Table.Th>Pickup Address</Table.Th>
//               <Table.Th>Delivery Address</Table.Th>
//               <Table.Th>Status</Table.Th>
//               <Table.Th>Track</Table.Th>
//             </Table.Tr>
//           </Table.Thead>
//           <Table.Tbody>{rows}</Table.Tbody>
//         </Table>
//       </ScrollArea>

//       {/* Pagination Component */}
//       <div style={{ display: 'flex', justifyContent: 'center', marginTop: 20 }}>
//         <Pagination
//           value={currentPage}
//           onChange={setCurrentPage}
//           total={totalPages}
//           siblings={1}
//           boundaries={1}
//         />
//       </div>

//       <Popup
//         isOpen={popupData.isOpen}
//         onClose={() => setPopupData({ ...popupData, isOpen: false })}
//         origin={popupData.origin}
//         destination={popupData.destination}
//       />
//     </div>
//   );
// };

// export default ActiveTripsTable;



import React, { useEffect, useState } from 'react';
 import { ActionIcon, Badge, Table, ScrollArea, Pagination, Center } from '@mantine/core';
 import { IconMapPin } from '@tabler/icons-react';
 import SearchFilterSort from "../../SearchAndFilters/SearchAndFilters";
 import Popup from "../../Maps/Popup";
 import axios from 'axios';
 import { notifications } from '@mantine/notifications';

 const ROWS_PER_PAGE = 6;
 const ActiveTripsTable = () => {
   const [activeTrips, setActiveTrips] = useState([]);
   const [sortedData, setSortedData] = useState([]);
   const [popupData, setPopupData] = useState({ isOpen: false, origin: '', destination: '' });
   const [sortField, setsortField] = useState("vehicle.vehicleNumber");
   const [currentPage, setCurrentPage] = useState(1);
   const [loading, setLoading] = useState(true);
  const TOKEN = localStorage.getItem('authToken')

   const fetchActiveTrips = async () => {
     setLoading(true);
     try {
       const today = new Date();
       // Fetch only 'SCHEDULED' and 'IN TRANSIT' statuses
       const response = await axios.get("http://localhost:9090/carrier/schedules/all?status=SCHEDULED,IN TRANSIT",{
           headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      }); 
       const activeData = response.data.filter(trip => {
         const endDate = new Date(trip.endDateTime);
         return endDate >= today;
       });
       setActiveTrips(activeData);
       setSortedData(activeData);
     } catch (error) {
       console.error("Failed to fetch active trips:", error);
       notifications.show({
         message: "Failed to load active trips.",
         color: "red",
       });
       setActiveTrips([]);
       setSortedData([]);
     } finally {
       setLoading(false);
     }
   };

   useEffect(() => {
     fetchActiveTrips();
   }, []);

   const handleTrackDelivery = (row) => {
     setPopupData({
       isOpen: true,
       origin: row.pickupAddress,
       destination: row.deliveryAddress,
     });
   };

   const renderStatus = (status) => {
     let color = 'gray';
     if (status === 'IN TRANSIT') color = 'blue';
     else if (status === 'COMPLETED') color = 'green';
     else if (status === 'SCHEDULED') color = 'orange';
     else if (status === 'CANCELLED') color = 'red';
     return <Badge color={color}>{status}</Badge>;
   };

   const filterOptions = [
     { value: 'vehicle.vehicleNumber', label: 'Vehicle Number' },
     { value: 'driver.driverName', label: 'Driver Name' },
     { value: 'status', label: 'Status' },
     // Removed filtering by actual orderId and tripId
   ];

   const totalPages = Math.ceil(sortedData.length / ROWS_PER_PAGE);
   const paginatedData = sortedData.slice(
     (currentPage - 1) * ROWS_PER_PAGE,
     currentPage * ROWS_PER_PAGE
   );

   const rows = paginatedData.map((row, index) => {
     const orderNumber = (currentPage - 1) * ROWS_PER_PAGE + index + 1;
     const formattedOrderId = `ORD${orderNumber.toString().padStart(5, '0')}`;
     return (
       <Table.Tr key={row.scheduleId}>
         <Table.Td>{formattedOrderId}</Table.Td> {/* Generate formatted Order ID */}
         <Table.Td>{row.vehicle?.vehicleNumber}</Table.Td>
         <Table.Td>{row.vehicle?.vehicleName}</Table.Td>
         <Table.Td>{row.vehicle?.vehicleType}</Table.Td>
         <Table.Td>{row.driver?.driverName}</Table.Td>
         <Table.Td>{row.startDateTime}</Table.Td>
         <Table.Td>{row.endDateTime}</Table.Td>
         <Table.Td>{row.typeOfCargo}</Table.Td>
         <Table.Td>{row.pickupAddress}</Table.Td>
         <Table.Td>{row.deliveryAddress}</Table.Td>
         <Table.Td>{renderStatus(row.status)}</Table.Td>
         <Table.Td>
           <ActionIcon
             onClick={() => handleTrackDelivery(row)}
             title="Track Delivery"
             color="blue"
             variant="light"
           >
             <IconMapPin size={18} />
           </ActionIcon>
         </Table.Td>
       </Table.Tr>
     );
   });

   if (loading) {
     return <Center mt="xl">Loading active trips...</Center>;
   }

   return (
     <div style={{ width: '100%', margin: '0 auto' }}>
        <SearchFilterSort
         data={activeTrips}
         onSort={(field) => setsortField(field)}
         onFilter={(results) => setSortedData(results)}
         filterOptions={filterOptions}
       />

       <Table striped highlightOnHover withTableBorder withColumnBorders mt={'20px'}>
         <Table.Thead>
           <Table.Tr>
             <Table.Th>Order ID</Table.Th> {/* Display formatted Order ID */}
             <Table.Th>Vehicle Number</Table.Th>
             <Table.Th>Vehicle Name</Table.Th>
             <Table.Th>Vehicle Type</Table.Th>
             <Table.Th>Driver Name</Table.Th>
             <Table.Th>Start Date and Time</Table.Th>
             <Table.Th>End Date and Time</Table.Th>
             <Table.Th>Goods Type</Table.Th>
             <Table.Th>Pickup Address</Table.Th>
             <Table.Th>Delivery Address</Table.Th>
             <Table.Th>Status</Table.Th>
             <Table.Th>Track</Table.Th>
           </Table.Tr>
         </Table.Thead>
         <Table.Tbody>{rows}</Table.Tbody>
       </Table>

       <Center mt="md">
         <Pagination
           value={currentPage}
           onChange={setCurrentPage}
           total={totalPages}
           siblings={1}
           boundaries={1}
         />
       </Center>

       <Popup
         isOpen={popupData.isOpen}
         onClose={() => setPopupData({ ...popupData, isOpen: false })}
         origin={popupData.origin}
         destination={popupData.destination}
       />
     </div>
   );
 };

 export default ActiveTripsTable;