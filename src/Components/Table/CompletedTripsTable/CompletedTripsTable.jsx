// import React, { useState } from 'react';
// import CollapseTable from "../CollapseTable/CollapseTable";
// import { Badge } from '@mantine/core';
// import SearchFilterSort from "../../SearchAndFilters/SearchAndFilters";

// const CompletedTripsTable = () => {
//   const [sortedData, setSortedData] = useState([]);
//   const [sortField, setsortField] = useState('vehicleNumber');

//   const elements = [];

//   const columns = [
//     { label: 'Vehicle Number', accessor: 'vehicleNumber' },
//     { label: 'Vehicle Name', accessor: 'vehicleName' },
//     { label: 'Vehicle Type', accessor: 'vehicleType' },
//     { label: 'Driver Name', accessor: 'driverName' },
//     { label: 'Start Date and Time', accessor: 'dateRange' },
//     { label: 'End Date Time', accessor: 'timeRange' },
//     { label: 'Type of Cargo', accessor: 'typeOfCargo' },
//     { label: 'Departure City', accessor: 'arrivalCity' },
//     { label: 'Arrival City', accessor: 'departureCity' },
//     { label: 'Status', accessor: 'status' },
//   ];

//   const renderStatusBadge = (status) => {
//     const badgeColor = {
//       COMPLETED: '',
//     }[status] || '';

//     return <Badge color={badgeColor}>{status}</Badge>;
//   };

//   const modifiedElements = elements.map((element) => ({
//     ...element,
//     status: renderStatusBadge(element.status),
//   }));

//   const [filterOptions] = useState([
//     { value: 'vehicleNumber', label: 'Vehicle Number' },
//     { value: 'driverName', label: 'Driver Name' },
//     { value: 'vehicleType', label: 'Vehicle Type' },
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
//         elements={sortedData}
//         columns={columns}
//       />
//     </div>
//   );
// };

// export default CompletedTripsTable;

// import React, { useState, useEffect } from 'react';
// import { Badge, Table } from '@mantine/core';
// import SearchFilterSort from "../../SearchAndFilters/SearchAndFilters";

// const CompletedTripsTable = () => {
//   const [sortedData, setSortedData] = useState([]);
//   const [sortField, setSortField] = useState('vehicleNumber');

//   const data = [
//     {
//       vehicleNumber: 'KA01AB1234',
//       vehicleName: 'Toyota Corolla',
//       vehicleType: 'Sedan',
//       driverName: 'John Doe',
//       dateRange: '2025-04-01 08:00',
//       timeRange: '2025-04-01 12:00',
//       typeOfCargo: 'Electronics',
//       departureCity: 'Bangalore',
//       arrivalCity: 'Chennai',
//       status: 'In Transit',
//     },
//     {
//       orderId: 'ORD12346',
//       vehicleNumber: 'MH12CD5678',
//       vehicleName: 'Honda Civic',
//       vehicleType: 'Sedan',
//       driverName: 'Jane Smith',
//       dateRange: '2025-04-02 09:00',
//       timeRange: '2025-04-02 15:00',
//       typeOfCargo: 'Furniture',
//       departureCity: 'Mumbai',
//       arrivalCity: 'Pune',
//       status: 'Delivered',
//     },
//     {
//       orderId: 'ORD12347',
//       vehicleNumber: 'DL03EF9101',
//       vehicleName: 'Mahindra XUV500',
//       vehicleType: 'SUV',
//       driverName: 'Ravi Kumar',
//       dateRange: '2025-04-03 07:30',
//       timeRange: '2025-04-03 14:30',
//       typeOfCargo: 'Automobile Parts',
//       departureCity: 'Delhi',
//       arrivalCity: 'Jaipur',
//       status: 'Delayed',
//     },
//     {
//       orderId: 'ORD12348',
//       vehicleNumber: 'TN10GH1122',
//       vehicleName: 'Ford Figo',
//       vehicleType: 'Hatchback',
//       driverName: 'Maya Rao',
//       dateRange: '2025-04-04 10:00',
//       timeRange: '2025-04-04 16:00',
//       typeOfCargo: 'Clothing',
//       departureCity: 'Hyderabad',
//       arrivalCity: 'Bangalore',
//       status: 'In Transit',
//     },
//     {
//       orderId: 'ORD12349',
//       vehicleNumber: 'KA03IJ3344',
//       vehicleName: 'Tata Indica',
//       vehicleType: 'Hatchback',
//       driverName: 'Amit Verma',
//       dateRange: '2025-04-05 11:00',
//       timeRange: '2025-04-05 18:00',
//       typeOfCargo: 'Groceries',
//       departureCity: 'Kochi',
//       arrivalCity: 'Trivandrum',
//       status: 'Pending',
//     },
//   ];

//   useEffect(() => {
//     setSortedData(data);
//   }, []);

//   const renderStatusBadge = (status) => {
//     const badgeColorMap = {
//       'Delivered': 'green',
//       'In Transit': 'blue',
//       'Delayed': 'orange',
//       'Pending': 'gray',
//     };
//     return <Badge color={badgeColorMap[status] || 'gray'}>{status}</Badge>;
//   };

//   const filterOptions = [
//     { value: 'vehicleNumber', label: 'Vehicle Number' },
//     { value: 'driverName', label: 'Driver Name' },
//     { value: 'vehicleType', label: 'Vehicle Type' },
//   ];

//   const rows = sortedData.map((row) => (
//     <Table.Tr key={row.orderId}>
//       <Table.Td>{row.vehicleNumber}</Table.Td>
//       <Table.Td>{row.vehicleName}</Table.Td>
//       <Table.Td>{row.vehicleType}</Table.Td>
//       <Table.Td>{row.driverName}</Table.Td>
//       <Table.Td>{row.dateRange}</Table.Td>
//       <Table.Td>{row.timeRange}</Table.Td>
//       <Table.Td>{row.typeOfCargo}</Table.Td>
//       <Table.Td>{row.departureCity}</Table.Td>
//       <Table.Td>{row.arrivalCity}</Table.Td>
//       {/* <Table.Td>{renderStatusBadge(row.status)}</Table.Td> */}
//     </Table.Tr>
//   ));

//   return (
//     <div style={{ width: '100%', margin: '0 auto' }}>
//       <SearchFilterSort
//         elements={data}
//         setSortedData={setSortedData}
//         filterOptions={filterOptions}
//         sortField={sortField}
//       />

//       <Table striped highlightOnHover withTableBorder withColumnBorders mt="20px">
//         <Table.Thead>
//           <Table.Tr>
//             <Table.Th>Vehicle Number</Table.Th>
//             <Table.Th>Vehicle Name</Table.Th>
//             <Table.Th>Vehicle Type</Table.Th>
//             <Table.Th>Driver Name</Table.Th>
//             <Table.Th>Start Date and Time</Table.Th>
//             <Table.Th>End Date and Time</Table.Th>
//             <Table.Th>Type of Cargo</Table.Th>
//             <Table.Th>Departure City</Table.Th>
//             <Table.Th>Arrival City</Table.Th>
//             {/* <Table.Th>Status</Table.Th> */}
//           </Table.Tr>
//         </Table.Thead>
//         <Table.Tbody>{rows}</Table.Tbody>
//       </Table>
//       {/* Pagination */}
//       <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
//         <Pagination
//           total={Math.ceil(sortedData.length / itemsPerPage)}
//           value={activePage}
//           onChange={setActivePage}
//         />
//       </div>
//     </div>

//   );
// };

// export default CompletedTripsTable;



// import React, { useState, useEffect } from 'react';
// import CollapseTable from "../CollapseTable/CollapseTable";
// import { Badge, Table, Pagination } from '@mantine/core';
// import SearchFilterSort from "../../SearchAndFilters/SearchAndFilters";

// const CompletedTripsTable = () => {
//   const [sortedData, setSortedData] = useState([]);
//   const [sortField, setsortField] = useState('vehicleNumber');
//   const [activePage, setActivePage] = useState(1);
//   const itemsPerPage = 6;

//   const [filterOptions] = useState([
//     { value: 'vehicleNumber', label: 'Vehicle Number' },
//     { value: 'driverName', label: 'Driver Name' },
//     { value: 'vehicleType', label: 'Vehicle Type' },
//   ]);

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

//   // Badge Rendering
//   const renderStatus = (status) => {
//     const colors = {
//       'Delivered': 'green',
//       'Pending': 'yellow',
//       'In Transit': 'blue',
//       'Delayed': 'red',
//     };

//     return <Badge color={colors[status] || 'gray'}>{status}</Badge>;
//   };

//   // Pagination logic
//   const paginatedData = sortedData.slice(
//     (activePage - 1) * itemsPerPage,
//     activePage * itemsPerPage
//   );

//   // Update sortedData initially with all data
//   useEffect(() => {
//     setSortedData(data);
//   }, []);

//   return (
//     <div style={{ width: '100%', margin: '0 auto' }}>
//       <SearchFilterSort
//         elements={data}
//         setSortedData={setSortedData}
//         filterOptions={filterOptions}
//         sortField={sortField}
//       />

//       <Table striped highlightOnHover withTableBorder withColumnBorders mt={'20px'}>
//         <Table.Thead>
//           <Table.Tr>
//             {/* <Table.Th>Order ID</Table.Th> */}
//             <Table.Th>Vehicle Number</Table.Th>
//             <Table.Th>Vehicle Name</Table.Th>
//             <Table.Th>Vehicle Type</Table.Th>
//             <Table.Th>Driver Name</Table.Th>
//             <Table.Th>Start Date and Time</Table.Th>
//             <Table.Th>End Date and Time</Table.Th>
//             <Table.Th>Goods Type</Table.Th>
//             <Table.Th>Pickup Address</Table.Th>
//             <Table.Th>Delivery Address</Table.Th>
//             {/* <Table.Th>Status</Table.Th> */}
//             {/* <Table.Th>Track</Table.Th> */}
//           </Table.Tr>
//         </Table.Thead>
//         <Table.Tbody>
//           {paginatedData.map((row) => (
//             <Table.Tr key={row.orderId}>
//               {/* <Table.Td>{row.orderId}</Table.Td> */}
//               <Table.Td>{row.vehicle_number}</Table.Td>
//               <Table.Td>{row.vehicle_name}</Table.Td>
//               <Table.Td>{row.vehicle_type}</Table.Td>
//               <Table.Td>{row.driver_name}</Table.Td>
//               <Table.Td>{row.date}</Table.Td>
//               <Table.Td>{row.time}</Table.Td>
//               <Table.Td>{row.cargo}</Table.Td>
//               <Table.Td>{row.start_location}</Table.Td>
//               <Table.Td>{row.end_location}</Table.Td>
//               {/* <Table.Td>{renderStatus(row.status)}</Table.Td> */}
//               {/* <Table.Td>-</Table.Td> */}
//             </Table.Tr>
//           ))}
//         </Table.Tbody>
//       </Table>

//       {/* Pagination */}
//       <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
//         <Pagination
//           total={Math.ceil(sortedData.length / itemsPerPage)}
//           value={activePage}
//           onChange={setActivePage}
//         />
//       </div>
//     </div>
//   );
// };

// export default CompletedTripsTable;




import React, { useState, useEffect } from 'react';
 import { Table, Pagination, Center } from '@mantine/core';
 import SearchFilterSort from "../../SearchAndFilters/SearchAndFilters";
 import axios from 'axios';
 import { notifications } from '@mantine/notifications';

 const CompletedTripsTable = () => {
   const [completedTrips, setCompletedTrips] = useState([]);
   const [sortedData, setSortedData] = useState([]);
   const [sortField, setsortField] = useState('vehicle.vehicleNumber');
   const [activePage, setActivePage] = useState(1);
   const itemsPerPage = 6;
   const [loading, setLoading] = useState(true);
  const TOKEN = localStorage.getItem('authToken')

   const fetchCompletedTrips = async () => {
     setLoading(true);
     try {
       const today = new Date();
//        const response = await axios.get("http://localhost:9090/carrier/schedules");
       const response = await axios.get("http://localhost:9090/carrier/schedules/all",{
           headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      }); 
       const pastDueData = response.data.filter(trip => {
         const endDate = new Date(trip.endDateTime);
         return endDate < today;
       });
       setCompletedTrips(pastDueData);
       setSortedData(pastDueData);
     } catch (error) {
       console.error("Failed to fetch past due trips:", error);
       notifications.show({
         message: "Failed to load past due trips.",
         color: "red",
       });
       setCompletedTrips([]);
       setSortedData([]);
     } finally {
       setLoading(false);
     }
   };

   useEffect(() => {
     fetchCompletedTrips();
   }, []);

   const filterOptions = [
     { value: 'vehicle.vehicleNumber', label: 'Vehicle Number' },
     { value: 'driver.driverName', label: 'Driver Name' },
     { value: 'vehicle.vehicleType', label: 'Vehicle Type' },
     { value: 'status', label: 'Status' },
     // Removed filtering by actual orderId and tripId
   ];

   const paginatedData = sortedData.slice(
     (activePage - 1) * itemsPerPage,
     activePage * itemsPerPage
   );

   const rows = paginatedData.map((row) => (
     <Table.Tr key={row.scheduleId}>
       <Table.Td>{row.vehicle?.vehicleNumber}</Table.Td>
       <Table.Td>{row.vehicle?.vehicleName}</Table.Td>
       <Table.Td>{row.vehicle?.vehicleType}</Table.Td>
       <Table.Td>{row.driver?.driverName}</Table.Td>
       <Table.Td>{row.startDateTime}</Table.Td>
       <Table.Td>{row.endDateTime}</Table.Td>
       <Table.Td>{row.typeOfCargo}</Table.Td>
       <Table.Td>{row.pickupAddress}</Table.Td>
       <Table.Td>{row.deliveryAddress}</Table.Td>
       {/* We can still show the status if you want to see if these past due trips were marked as 'COMPLETED' or something else */}
       {/* <Table.Td>{renderStatus(row.status)}</Table.Td> */}
     </Table.Tr>
   ));

   if (loading) {
     return <Center mt="xl">Loading past due trips...</Center>;
   }

   return (
     <div style={{ width: '100%', margin: '0 auto' }}>
        <SearchFilterSort
         data={completedTrips}
         onSort={(field) => setsortField(field)}
         onFilter={(results) => setSortedData(results)}
         filterOptions={filterOptions}
       />

       {completedTrips.length > 0 ? (
         <Table striped highlightOnHover withTableBorder withColumnBorders mt={'20px'}>
           <Table.Thead>
             <Table.Tr>
               <Table.Th>Vehicle Number</Table.Th>
               <Table.Th>Vehicle Name</Table.Th>
               <Table.Th>Vehicle Type</Table.Th>
               <Table.Th>Driver Name</Table.Th>
               <Table.Th>Start Date and Time</Table.Th>
               <Table.Th>End Date and Time</Table.Th>
               <Table.Th>Goods Type</Table.Th>
               <Table.Th>Pickup Address</Table.Th>
               <Table.Th>Delivery Address</Table.Th>
               {/* Optionally, you can add the Status column back if you want to see the status of these past due trips */}
               {/* <Table.Th>Status</Table.Th> */}
             </Table.Tr>
           </Table.Thead>
           <Table.Tbody>{rows}</Table.Tbody>
         </Table>
       ) : (
         <Center mt="xl">No Past Due Trips to Display</Center>
       )}

       {completedTrips.length > 0 && (
         <Center mt="md">
           <Pagination
             total={Math.ceil(sortedData.length / itemsPerPage)}
             value={activePage}
             onChange={setActivePage}
             siblings={1}
             boundaries={1}
           />
         </Center>
       )}
     </div>
   );
 };
 export default CompletedTripsTable;