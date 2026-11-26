// import React, { useState } from 'react';
// import { ActionIcon, Badge } from '@mantine/core';
// import CollapseTable from '../CollapseTable/CollapseTable';
// import SearchFilterSort from "../../SearchAndFilters/SearchAndFilters";
// import { IconMapPin } from '@tabler/icons-react';
// import Popup from "../../Maps/Popup";

// const ScheduledTripsTable = () => {
//   const [elements, setElements] = useState([]);
//   const [sortedData, setSortedData] = useState(elements);
//   const [popupData, setPopupData] = useState({ isOpen: false, origin: '', destination: '' });
//   const [sortField, setsortField] = useState("vehicle_number");

//   const columns = [
//     { label: "Trip ID", accessor: 'tripId' },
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

//   const renderStatusBadge = (status) => {
//     const color = status === 'SCHEDULED' ? 'green' : 'blue';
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
//       <ActionIcon
//         onClick={() => handleTrackDelivery(element)}
//         title="Track Delivery"
//         color="blue"
//         variant="light"
//       >
//         <IconMapPin size={20} />
//       </ActionIcon>
//     ),
//   }));

//   const handleDelete = (id) => {
//     console.log('Delete trip with ID:', id);
//   };

//   const filterOptions = [
//     { value: 'vehicle_number', label: 'Vehicle Number' },
//     { value: 'driver_name', label: 'Driver Name' },
//     { value: 'status', label: 'Status' },
//   ];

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
//         handleDelete={handleDelete}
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

// export default ScheduledTripsTable;

// import React, { useEffect, useState } from 'react';
// import { Table, ActionIcon, Badge, ScrollArea } from '@mantine/core';
// import { IconMapPin } from '@tabler/icons-react';
// import SearchFilterSort from "../../SearchAndFilters/SearchAndFilters";
// import Popup from "../../Maps/Popup";

// const ScheduledTripsTable = () => {
//   const dummyTrips = [
//     {
//       tripId: "TRIP001",
//       vehicle_number: "MH12AB1234",
//       vehicle_name: "Volvo Truck",
//       vehicle_type: "Heavy",
//       driver_name: "Rajesh Kumar",
//       date: "2025-04-07 08:00",
//       time: "2025-04-08 18:00",
//       cargo: "Electronics",
//       start_location: "Pune",
//       end_location: "Mumbai",
//       status: "SCHEDULED"
//     },
//     {
//       tripId: "TRIP002",
//       vehicle_number: "DL05CD5678",
//       vehicle_name: "Ashok Leyland",
//       vehicle_type: "Medium",
//       driver_name: "Amit Sharma",
//       date: "2025-04-06 10:30",
//       time: "2025-04-07 15:45",
//       cargo: "Furniture",
//       start_location: "Delhi",
//       end_location: "Jaipur",
//       status: "COMPLETED"
//     },
//     {
//       tripId: "TRIP003",
//       vehicle_number: "KA09EF9012",
//       vehicle_name: "Tata Ace",
//       vehicle_type: "Light",
//       driver_name: "Suresh Patil",
//       date: "2025-04-07 14:00",
//       time: "2025-04-07 20:00",
//       cargo: "Groceries",
//       start_location: "Bangalore",
//       end_location: "Mysore",
//       status: "SCHEDULED"
//     }
//   ];

//   const [elements, setElements] = useState([]);
//   const [sortedData, setSortedData] = useState([]);
//   const [popupData, setPopupData] = useState({ isOpen: false, origin: '', destination: '' });
//   const [sortField, setsortField] = useState("vehicle_number");

//   useEffect(() => {
//     setElements(dummyTrips);
//     setSortedData(dummyTrips);
//   }, []);

//   const handleTrackDelivery = (rowData) => {
//     setPopupData({
//       isOpen: true,
//       origin: rowData.start_location,
//       destination: rowData.end_location,
//     });
//   };

//   const renderStatusBadge = (status) => {
//     const color = status === 'SCHEDULED' ? 'green' : 'blue';
//     return <Badge color={color}>{status}</Badge>;
//   };

//   const filterOptions = [
//     { value: 'vehicle_number', label: 'Vehicle Number' },
//     { value: 'driver_name', label: 'Driver Name' },
//     { value: 'status', label: 'Status' },
//   ];

//   const rows = sortedData.map((row) => (
//     <Table.Tr key={row.tripId}>
//       <Table.Td>{row.tripId}</Table.Td>
//       <Table.Td>{row.vehicle_number}</Table.Td>
//       <Table.Td>{row.vehicle_name}</Table.Td>
//       <Table.Td>{row.vehicle_type}</Table.Td>
//       <Table.Td>{row.driver_name}</Table.Td>
//       <Table.Td>{row.date}</Table.Td>
//       <Table.Td>{row.time}</Table.Td>
//       <Table.Td>{row.cargo}</Table.Td>
//       <Table.Td>{row.start_location}</Table.Td>
//       <Table.Td>{row.end_location}</Table.Td>
//       <Table.Td>{renderStatusBadge(row.status)}</Table.Td>
//       <Table.Td>
//         <ActionIcon
//           onClick={() => handleTrackDelivery(row)}
//           title="Track Delivery"
//           color="blue"
//           variant="light"
//         >
//           <IconMapPin size={20} />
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
//               <Table.Th>Trip ID</Table.Th>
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
//               <Table.Th>Track Delivery</Table.Th>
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

// export default ScheduledTripsTable;


// import React, { useEffect, useState } from 'react';
// import { Table, ActionIcon, Badge, ScrollArea, Pagination, Center } from '@mantine/core';
// import { IconMapPin } from '@tabler/icons-react';
// import SearchFilterSort from "../../SearchAndFilters/SearchAndFilters";
// import Popup from "../../Maps/Popup";

// const ScheduledTripsTable = () => {
//   const dummyTrips = [
//     {
//       tripId: "TRIP001",
//       vehicle_number: "MH12AB1234",
//       vehicle_name: "Volvo Truck",
//       vehicle_type: "Heavy",
//       driver_name: "Rajesh Kumar",
//       date: "2025-04-07 08:00",
//       time: "2025-04-08 18:00",
//       cargo: "Electronics",
//       start_location: "Pune",
//       end_location: "Mumbai",
//       status: "SCHEDULED"
//     },
//     {
//       tripId: "TRIP002",
//       vehicle_number: "DL05CD5678",
//       vehicle_name: "Ashok Leyland",
//       vehicle_type: "Medium",
//       driver_name: "Amit Sharma",
//       date: "2025-04-06 10:30",
//       time: "2025-04-07 15:45",
//       cargo: "Furniture",
//       start_location: "Delhi",
//       end_location: "Jaipur",
//       status: "COMPLETED"
//     },
//     {
//       tripId: "TRIP003",
//       vehicle_number: "KA09EF9012",
//       vehicle_name: "Tata Ace",
//       vehicle_type: "Light",
//       driver_name: "Suresh Patil",
//       date: "2025-04-07 14:00",
//       time: "2025-04-07 20:00",
//       cargo: "Groceries",
//       start_location: "Bangalore",
//       end_location: "Mysore",
//       status: "SCHEDULED"
//     }
//     // Add more dummy data to test pagination
//   ];

//   const [elements, setElements] = useState([]);
//   const [sortedData, setSortedData] = useState([]);
//   const [popupData, setPopupData] = useState({ isOpen: false, origin: '', destination: '' });
//   const [sortField, setsortField] = useState("vehicle_number");

//   // Pagination State
//   const [activePage, setActivePage] = useState(1);
//   const itemsPerPage = 6;

//   useEffect(() => {
//     setElements(dummyTrips);
//     setSortedData(dummyTrips);
//   }, []);

//   const handleTrackDelivery = (rowData) => {
//     setPopupData({
//       isOpen: true,
//       origin: rowData.start_location,
//       destination: rowData.end_location,
//     });
//   };

//   const renderStatusBadge = (status) => {
//     const color = status === 'SCHEDULED' ? 'green' : 'blue';
//     return <Badge color={color}>{status}</Badge>;
//   };

//   const filterOptions = [
//     { value: 'vehicle_number', label: 'Vehicle Number' },
//     { value: 'driver_name', label: 'Driver Name' },
//     { value: 'status', label: 'Status' },
//   ];

//   // Pagination logic
//   const startIndex = (activePage - 1) * itemsPerPage;
//   const paginatedData = sortedData.slice(startIndex, startIndex + itemsPerPage);

//   const rows = paginatedData.map((row) => (
//     <Table.Tr key={row.tripId}>
//       <Table.Td>{row.tripId}</Table.Td>
//       <Table.Td>{row.vehicle_number}</Table.Td>
//       <Table.Td>{row.vehicle_name}</Table.Td>
//       <Table.Td>{row.vehicle_type}</Table.Td>
//       <Table.Td>{row.driver_name}</Table.Td>
//       <Table.Td>{row.date}</Table.Td>
//       <Table.Td>{row.time}</Table.Td>
//       <Table.Td>{row.cargo}</Table.Td>
//       <Table.Td>{row.start_location}</Table.Td>
//       <Table.Td>{row.end_location}</Table.Td>
//       <Table.Td>{renderStatusBadge(row.status)}</Table.Td>
//       <Table.Td>
//         <ActionIcon
//           onClick={() => handleTrackDelivery(row)}
//           title="Track Delivery"
//           color="blue"
//           variant="light"
//         >
//           <IconMapPin size={20} />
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
//               <Table.Th>Trip ID</Table.Th>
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
//               <Table.Th>Track Delivery</Table.Th>
//             </Table.Tr>
//           </Table.Thead>
//           <Table.Tbody>{rows}</Table.Tbody>
//         </Table>
//       </ScrollArea>

//       {/* Pagination Control */}
//      <Center>
//      <Pagination
//         total={Math.ceil(sortedData.length / itemsPerPage)}
//         value={activePage}
//         onChange={setActivePage}
//         mt="md"
//         position="center"
//       />
//      </Center>

//       <Popup
//         isOpen={popupData.isOpen}
//         onClose={() => setPopupData({ ...popupData, isOpen: false })}
//         origin={popupData.origin}
//         destination={popupData.destination}
//       />
//     </div>
//   );
// };

// export default ScheduledTripsTable;



import React, { useEffect, useState } from 'react';
 import { Table, ActionIcon, Badge, ScrollArea, Pagination, Center } from '@mantine/core';
 import { IconMapPin } from '@tabler/icons-react';
 import SearchFilterSort from "../../SearchAndFilters/SearchAndFilters";
 import Popup from "../../Maps/Popup";
 import axios from 'axios';
 import { notifications } from '@mantine/notifications';
 const ScheduledTripsTable = () => {
   const [tripsData, setTripsData] = useState([]);
   const [sortedData, setSortedData] = useState([]);
   const [popupData, setPopupData] = useState({ isOpen: false, origin: '', destination: '' });
   const [sortField, setsortField] = useState("vehicle.vehicleNumber");
   const [activePage, setActivePage] = useState(1);
   const itemsPerPage = 6;
   const TOKEN = localStorage.getItem('authToken')
   const [loading, setLoading] = useState(true);
   const fetchScheduledTrips = async () => {
     setLoading(true);
     try {
       const response = await axios.get("http://localhost:9090/carrier/schedules/all?status=SCHEDULED",{
           headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      }); 
       setTripsData(response.data);
       setSortedData(response.data);
     } catch (error) {
       console.error("Failed to fetch scheduled trips:", error);
       notifications.show({
         message: "Failed to load scheduled trips.",
         color: "red",
       });
       setTripsData([]);
       setSortedData([]);
     } finally {
       setLoading(false);
     }
   };
   useEffect(() => {
     fetchScheduledTrips();
   }, []);
   const handleTrackDelivery = (rowData) => {
     setPopupData({
       isOpen: true,
       origin: rowData.pickupAddress,
       destination: rowData.deliveryAddress,
     });
   };
   const renderStatusBadge = (status) => {
     const color = status === 'SCHEDULED' ? 'green' :
                   status === 'IN TRANSIT' ? 'blue' :
                   status === 'COMPLETED' ? 'teal' :
                   status === 'CANCELLED' ? 'red' : 'gray';
     return <Badge color={color}>{status}</Badge>;
   };
   const filterOptions = [
     { value: 'vehicle.vehicleNumber', label: 'Vehicle Number' },
     { value: 'driver.driverName', label: 'Driver Name' },
     { value: 'status', label: 'Status' },
     // Removed filtering by actual orderId and tripId
   ];
   const startIndex = (activePage - 1) * itemsPerPage;
   const paginatedData = sortedData.slice(startIndex, startIndex + itemsPerPage);
   const rows = paginatedData.map((row, index) => {
     const tripNumber = startIndex + index + 1;
     const formattedTripId = `TRIP${tripNumber.toString().padStart(3, '0')}`;
     return (
       <Table.Tr key={row.scheduleId}>
         <Table.Td>{formattedTripId}</Table.Td> {/* Generate formatted Trip ID */}
         <Table.Td>{row.vehicle?.vehicleNumber}</Table.Td>
         <Table.Td>{row.vehicle?.vehicleName}</Table.Td>
         <Table.Td>{row.vehicle?.vehicleType}</Table.Td>
         <Table.Td>{row.driver?.driverName}</Table.Td>
         <Table.Td>{row.startDateTime}</Table.Td>
         <Table.Td>{row.endDateTime}</Table.Td>
         <Table.Td>{row.typeOfCargo}</Table.Td>
         <Table.Td>{row.pickupAddress}</Table.Td>
         <Table.Td>{row.deliveryAddress}</Table.Td>
         <Table.Td>{renderStatusBadge(row.status)}</Table.Td>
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
     return <Center mt="xl">Loading scheduled trips...</Center>;
   }
   return (
     <div style={{ width: '100%', margin: '0 auto' }}>
        <SearchFilterSort
         data={tripsData}
         onSort={(field) => setsortField(field)}
         onFilter={(results) => setSortedData(results)}
         filterOptions={filterOptions}
       />
       <Table striped highlightOnHover withTableBorder withColumnBorders mt={'20px'}>
         <Table.Thead>
           <Table.Tr>
             <Table.Th>Trip ID</Table.Th> {/* Display formatted Trip ID */}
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
             <Table.Th>Track Delivery</Table.Th>
           </Table.Tr>
         </Table.Thead>
         <Table.Tbody>{rows}</Table.Tbody>
       </Table>
       <Center mt="md">
         <Pagination
           total={Math.ceil(sortedData.length / itemsPerPage)}
           value={activePage}
           onChange={setActivePage}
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
 export default ScheduledTripsTable;