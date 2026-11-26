// import React, { useEffect, useState } from "react";
// import { Table, Container, Title, Loader, Pagination, Center, Group, ActionIcon, Tooltip, Modal, Button, Card, Grid, Text, Divider, Stack, Avatar } from "@mantine/core";
// import { IconEdit, IconEye, IconTrash } from "@tabler/icons-react";
// import EditWarehouseManagerForm from "../../Forms/ShipperModule/EditEmployee";

// const WarehouseManagerTable = () => {
//   const [warehouseData, setWarehouseData] = useState(
//     [
//       {
//         "fullName": "John Doe",
//         "designation": "Warehouse Associate",
//         "email": "john.doe@example.com",
//         "warehouseLocation": "123 Warehouse St, New York",
//         "pin": "10001",
//         "state": "New York",
//         "district": "Manhattan"
//       },
//       {
//         "fullName": "Jane Smith",
//         "designation": "Warehouse Operator",
//         "email": "jane.smith@example.com",
//         "warehouseLocation": "456 Storage Ave, Los Angeles",
//         "pin": "90001",
//         "state": "California",
//         "district": "Los Angeles"
//       },
//       {
//         "fullName": "Michael Johnson",
//         "designation": "Warehouse Helper",
//         "email": "michael.johnson@example.com",
//         "warehouseLocation": "789 Supply Rd, Chicago",
//         "pin": "60601",
//         "state": "Illinois",
//         "district": "Cook County"
//       },
//       {
//         "fullName": "Emily Davis",
//         "designation": "Warehouse Handler",
//         "email": "emily.davis@example.com",
//         "warehouseLocation": "321 Distribution Ln, Houston",
//         "pin": "77001",
//         "state": "Texas",
//         "district": "Harris County"
//       },
//       {
//         "fullName": "Robert Wilson",
//         "designation": "Inventory Assistant",
//         "email": "robert.wilson@example.com",
//         "warehouseLocation": "654 Freight Blvd, Phoenix",
//         "pin": "85001",
//         "state": "Arizona",
//         "district": "Maricopa County"
//       },
//       {
//         "fullName": "Sophia Martinez",
//         "designation": "Loader/Unloader",
//         "email": "sophia.martinez@example.com",
//         "warehouseLocation": "987 Inventory St, Philadelphia",
//         "pin": "19101",
//         "state": "Pennsylvania",
//         "district": "Philadelphia County"
//       },
//       {
//         "fullName": "Daniel Anderson",
//         "designation": "Forklift Operator",
//         "email": "daniel.anderson@example.com",
//         "warehouseLocation": "159 Cargo Rd, San Diego",
//         "pin": "92101",
//         "state": "California",
//         "district": "San Diego County"
//       },
//       {
//         "fullName": "Olivia Thomas",
//         "designation": "Picker/Packer",
//         "email": "olivia.thomas@example.com",
//         "warehouseLocation": "753 Packing St, Dallas",
//         "pin": "75201",
//         "state": "Texas",
//         "district": "Dallas County"
//       },
//       {
//         "fullName": "William Taylor",
//         "designation": "Warehouse Helper",
//         "email": "william.taylor@example.com",
//         "warehouseLocation": "852 Logistics Ln, San Francisco",
//         "pin": "94101",
//         "state": "California",
//         "district": "San Francisco County"
//       },
//       {
//         "fullName": "Ava Brown",
//         "designation": "Warehouse Helper",
//         "email": "ava.brown@example.com",
//         "warehouseLocation": "951 Storage Park, Miami",
//         "pin": "33101",
//         "state": "Florida",
//         "district": "Miami-Dade County"
//       }
//     ]

//   );
//   const [loading, setLoading] = useState(true);
//   const [currentPage, setCurrentPage] = useState(1);
//   const pageSize = 8; // Number of rows per page
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await fetch("/api/warehouse"); // Replace with your actual API endpoint
//         const result = await response.json();
//         setWarehouseData(result);
//       } catch (error) {
//         console.error("Error fetching warehouse data:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   // Calculate pagination data
//   const totalPages = Math.ceil(warehouseData.length / pageSize);
//   const startIndex = (currentPage - 1) * pageSize;
//   const paginatedData = warehouseData.slice(startIndex, startIndex + pageSize);
//   const [opened, setOpened] = useState(false);
//   const [selectedEntry, setSelectedEntry] = useState(null);
//   const [viewModalOpened, setViewModalOpened] = useState(false);
//   const [deleteModalOpened, setDeleteModalOpened] = useState(false);
//   return (
//     <Container w={'100%'} fluid>


//       {loading ? (
//         <Loader size="md" />
//       ) : (
//         <>
//           <Table striped highlightOnHover withTableBorder withColumnBorders mt={'40px'}>
//             <Table.Thead>
//               <Table.Tr>
//                 <Table.Th>Full Name</Table.Th>
//                 <Table.Th>Designation</Table.Th>
//                 <Table.Th>Email</Table.Th>
//                 <Table.Th>Warehouse Location</Table.Th>
//                 <Table.Th>PIN Code</Table.Th>
//                 <Table.Th>State</Table.Th>
//                 <Table.Th>District</Table.Th>
//                 <Table.Th>Action</Table.Th>
//               </Table.Tr>
//             </Table.Thead>
//             <Table.Tbody>
//               {paginatedData.length > 0 ? (
//                 paginatedData.map((entry, index) => (
//                   <Table.Tr key={index}>
//                     <Table.Td>{entry.fullName}</Table.Td>
//                     <Table.Td>{entry.designation}</Table.Td>
//                     <Table.Td>{entry.email}</Table.Td>
//                     <Table.Td>{entry.warehouseLocation}</Table.Td>
//                     <Table.Td>{entry.pin}</Table.Td>
//                     <Table.Td>{entry.state}</Table.Td>
//                     <Table.Td>{entry.district}</Table.Td>
//                     <Table.Td>
//                       <Tooltip
//                         label="Edit"
//                         position="top"
//                         arrowOffset={50}
//                         arrowSize={6}
//                         withArrow
//                         onClick={() => {
//                           setSelectedEntry(entry); //  set the current entry
//                           setOpened(true);
//                         }}
//                       >
//                         <ActionIcon
//                           size={30}
//                           variant="light"
//                           mr={10}
//                         >
//                           <IconEdit stroke={2} />
//                         </ActionIcon>
//                       </Tooltip>
//                       <Tooltip
//                         label="View Details"
//                         position="top"
//                         arrowOffset={50}
//                         arrowSize={6}
//                         withArrow
//                         onClick={() => {
//                           setSelectedEntry(entry);
//                           setViewModalOpened(true);
//                         }}
//                       >
//                         <ActionIcon
//                           size={30}
//                           variant="light"
//                           mr={10}
//                         >
//                           <IconEye stroke={2} />
//                         </ActionIcon>
//                       </Tooltip>
//                       <Tooltip
//                         label="Delete"
//                         position="top"
//                         arrowOffset={50}
//                         arrowSize={6}
//                         withArrow
//                         onClick={() => {
//                           setSelectedEntry(entry);
//                           setDeleteModalOpened(true);
//                         }}
//                       >
//                         <ActionIcon
//                           size={30}
//                           color="red"
//                           variant="light"
//                         >
//                           <IconTrash stroke={2} />
//                         </ActionIcon>
//                       </Tooltip>
//                     </Table.Td>
//                   </Table.Tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="7" align="center">
//                     No Data Available
//                   </td>
//                 </tr>
//               )}
//             </Table.Tbody>
//           </Table>
//           {/* Pagination */}
//           {totalPages > 1 && (
//             <Center>
//               <Pagination
//                 total={totalPages}
//                 page={currentPage}
//                 onChange={setCurrentPage}
//                 mt="md"
//               />
//             </Center>
//           )}
//         </>
//       )}
//       <Modal
//         opened={opened}
//         onClose={() => setOpened(false)}
//         title="Edit Employee"
//         size="lg"
//       >
//         {selectedEntry && (
//           <EditWarehouseManagerForm initialData={selectedEntry} />
//         )}
//       </Modal>
//       <Modal
//         opened={viewModalOpened}
//         onClose={() => setViewModalOpened(false)}
//         title="View Employee Details"
//         size="lg"
//         centered
//         radius="md"
//         padding="md"
//       >
//         {selectedEntry && (
//           <Card withBorder p="lg">
//             <Center>
//               <Avatar src={selectedEntry.profileImage || null}
//                 size={100}
//                 radius={100}
//                 alt="Profile"
//               />
//             </Center>
//             <Text align="center" size="xl" fw={600}>
//               {selectedEntry.fullName}
//             </Text>
//             <Text align="center" size="sm" color="dimmed" mb="md">
//               {selectedEntry.designation}
//             </Text>
//             <Stack>
//               <Divider my="md" label="Details" labelPosition="center" />

//               <Grid gutter="md">
//                 <Grid.Col span={6}>
//                   <Text size="sm" color="dimmed">Full Name</Text>
//                   <Text fw={500}>{selectedEntry.fullName}</Text>
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                   <Text size="sm" color="dimmed">Designation</Text>
//                   <Text fw={500}>{selectedEntry.designation}</Text>
//                 </Grid.Col>
//               </Grid>
//               <Grid gutter="md">
//                 <Grid.Col span={6}>
//                   <Text size="sm" color="dimmed">Email</Text>
//                   <Text fw={500}>{selectedEntry.email}</Text>
//                 </Grid.Col>
//                 <Grid.Col span={6}>
//                   <Text size="sm" color="dimmed">Joining Date</Text>
//                   <Text fw={500}>NA</Text>
//                 </Grid.Col>

//               </Grid>
//               <Grid gutter="md">
//                 <Grid.Col span={6}>
//                   <Text size="sm" color="dimmed">City</Text>
//                   <Text fw={500}>NA</Text>
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                   <Text size="sm" color="dimmed">PIN</Text>
//                   <Text fw={500}>{selectedEntry.pin}</Text>
//                 </Grid.Col>

//               </Grid>
//               <Grid gutter="md">

//                 <Grid.Col span={12}>
//                   <Text size="sm" color="dimmed">Warehouse Location</Text>
//                   <Text fw={500}>{selectedEntry.warehouseLocation}</Text>
//                 </Grid.Col>



//               </Grid>
//               <Grid gutter="md">
//                 <Grid.Col span={6}>
//                   <Text size="sm" color="dimmed">District</Text>
//                   <Text fw={500}>{selectedEntry.district}</Text>
//                 </Grid.Col>
//                 <Grid.Col span={6}>
//                   <Text size="sm" color="dimmed">State</Text>
//                   <Text fw={500}>{selectedEntry.state}</Text>
//                 </Grid.Col>

//               </Grid>
//               <Grid>
//                 <Grid.Col>
//                   <Text size="sm" color="dimmed">Country</Text>
//                   <Text fw={500}>NA</Text>
//                 </Grid.Col>
//               </Grid>
//             </Stack>
//           </Card>
//         )}
//       </Modal>

//       <Modal
//         opened={deleteModalOpened}
//         onClose={() => setDeleteModalOpened(false)}
//         title="Confirm Delete"
//         size="sm"
//         centered
//       >
//         {selectedEntry && (
//           <div>
//             <p>Are you sure you want to delete <strong>{selectedEntry.fullName}</strong>?</p>
//             <Group position="right" mt="md">
//               <Button onClick={() => setDeleteModalOpened(false)}>
//                 Cancel
//               </Button>
//               <Button
//                 color="red"
//                 variant="filled"
//                 onClick={() => {
//                   // your delete logic here
//                   const updatedData = warehouseData.filter(
//                     (item) => item.email !== selectedEntry.email
//                   );
//                   setWarehouseData(updatedData);
//                   setDeleteModalOpened(false);
//                 }}>
//                 Confirm
//               </Button>
//             </Group>
//           </div>
//         )}
//       </Modal>

//     </Container>
//   );
// };

// export default WarehouseManagerTable;



// import React, { useEffect, useState } from "react";
// import { Table, Container, Title, Loader, Pagination, Center, Group, ActionIcon, Tooltip, Modal, Button, Card, Grid, Text, Divider, Stack, Avatar } from "@mantine/core";
// import { IconEdit, IconEye, IconTrash } from "@tabler/icons-react";
// import EditWarehouseManagerForm from "../../Forms/ShipperModule/EditEmployee";

// const WarehouseManagerTable = () => {
//   const [warehouseData, setWarehouseData] = useState(
//     [
//       {
//         "fullName": "John Doe",
//         "designation": "Warehouse Associate",
//         "email": "john.doe@example.com",
//         "warehouseLocation": "123 Warehouse St, New York",
//         "pin": "10001",
//         "state": "New York",
//         "district": "Manhattan"
//       },
//       {
//         "fullName": "Jane Smith",
//         "designation": "Warehouse Operator",
//         "email": "jane.smith@example.com",
//         "warehouseLocation": "456 Storage Ave, Los Angeles",
//         "pin": "90001",
//         "state": "California",
//         "district": "Los Angeles"
//       },
//       {
//         "fullName": "Michael Johnson",
//         "designation": "Warehouse Helper",
//         "email": "michael.johnson@example.com",
//         "warehouseLocation": "789 Supply Rd, Chicago",
//         "pin": "60601",
//         "state": "Illinois",
//         "district": "Cook County"
//       },
//       {
//         "fullName": "Emily Davis",
//         "designation": "Warehouse Handler",
//         "email": "emily.davis@example.com",
//         "warehouseLocation": "321 Distribution Ln, Houston",
//         "pin": "77001",
//         "state": "Texas",
//         "district": "Harris County"
//       },
//       {
//         "fullName": "Robert Wilson",
//         "designation": "Inventory Assistant",
//         "email": "robert.wilson@example.com",
//         "warehouseLocation": "654 Freight Blvd, Phoenix",
//         "pin": "85001",
//         "state": "Arizona",
//         "district": "Maricopa County"
//       },
//       {
//         "fullName": "Sophia Martinez",
//         "designation": "Loader/Unloader",
//         "email": "sophia.martinez@example.com",
//         "warehouseLocation": "987 Inventory St, Philadelphia",
//         "pin": "19101",
//         "state": "Pennsylvania",
//         "district": "Philadelphia County"
//       },
//       {
//         "fullName": "Daniel Anderson",
//         "designation": "Forklift Operator",
//         "email": "daniel.anderson@example.com",
//         "warehouseLocation": "159 Cargo Rd, San Diego",
//         "pin": "92101",
//         "state": "California",
//         "district": "San Diego County"
//       },
//       {
//         "fullName": "Olivia Thomas",
//         "designation": "Picker/Packer",
//         "email": "olivia.thomas@example.com",
//         "warehouseLocation": "753 Packing St, Dallas",
//         "pin": "75201",
//         "state": "Texas",
//         "district": "Dallas County"
//       },
//       {
//         "fullName": "William Taylor",
//         "designation": "Warehouse Helper",
//         "email": "william.taylor@example.com",
//         "warehouseLocation": "852 Logistics Ln, San Francisco",
//         "pin": "94101",
//         "state": "California",
//         "district": "San Francisco County"
//       },
//       {
//         "fullName": "Ava Brown",
//         "designation": "Warehouse Helper",
//         "email": "ava.brown@example.com",
//         "warehouseLocation": "951 Storage Park, Miami",
//         "pin": "33101",
//         "state": "Florida",
//         "district": "Miami-Dade County"
//       }
//     ]
//   );
//   const [loading, setLoading] = useState(true);
//   const [currentPage, setCurrentPage] = useState(1);
//   const pageSize = 6; // Updated pagination limit to 6
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await fetch("/api/warehouse"); // Replace with your actual API endpoint
//         const result = await response.json();
//         setWarehouseData(result);
//       } catch (error) {
//         console.error("Error fetching warehouse data:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   // Calculate pagination data
//   const totalPages = Math.ceil(warehouseData.length / pageSize);
//   const startIndex = (currentPage - 1) * pageSize;
//   const paginatedData = warehouseData.slice(startIndex, startIndex + pageSize);
//   const [opened, setOpened] = useState(false);
//   const [selectedEntry, setSelectedEntry] = useState(null);
//   const [viewModalOpened, setViewModalOpened] = useState(false);
//   const [deleteModalOpened, setDeleteModalOpened] = useState(false);
//   return (
//     <Container w={'100%'} fluid>
//       {loading ? (
//         <Loader size="md" />
//       ) : (
//         <>
//           <Table striped highlightOnHover withTableBorder withColumnBorders mt={'40px'}>
//             <Table.Thead>
//               <Table.Tr>
//                 <Table.Th>Full Name</Table.Th>
//                 <Table.Th>Designation</Table.Th>
//                 <Table.Th>Email</Table.Th>
//                 <Table.Th>Warehouse Location</Table.Th>
//                 <Table.Th>PIN Code</Table.Th>
//                 <Table.Th>State</Table.Th>
//                 <Table.Th>District</Table.Th>
//                 <Table.Th>Action</Table.Th>
//               </Table.Tr>
//             </Table.Thead>
//             <Table.Tbody>
//               {paginatedData.length > 0 ? (
//                 paginatedData.map((entry, index) => (
//                   <Table.Tr key={index}>
//                     <Table.Td>{entry.fullName}</Table.Td>
//                     <Table.Td>{entry.designation}</Table.Td>
//                     <Table.Td>{entry.email}</Table.Td>
//                     <Table.Td>{entry.warehouseLocation}</Table.Td>
//                     <Table.Td>{entry.pin}</Table.Td>
//                     <Table.Td>{entry.state}</Table.Td>
//                     <Table.Td>{entry.district}</Table.Td>
//                     <Table.Td>
//                       <Tooltip
//                         label="Edit"
//                         position="top"
//                         arrowOffset={50}
//                         arrowSize={6}
//                         withArrow
//                         onClick={() => {
//                           setSelectedEntry(entry); // set the current entry
//                           setOpened(true);
//                         }}
//                       >
//                         <ActionIcon
//                           size={30}
//                           variant="light"
//                           mr={10}
//                         >
//                           <IconEdit stroke={2} />
//                         </ActionIcon>
//                       </Tooltip>
//                       <Tooltip
//                         label="View Details"
//                         position="top"
//                         arrowOffset={50}
//                         arrowSize={6}
//                         withArrow
//                         onClick={() => {
//                           setSelectedEntry(entry);
//                           setViewModalOpened(true);
//                         }}
//                       >
//                         <ActionIcon
//                           size={30}
//                           variant="light"
//                           mr={10}
//                         >
//                           <IconEye stroke={2} />
//                         </ActionIcon>
//                       </Tooltip>
//                       <Tooltip
//                         label="Delete"
//                         position="top"
//                         arrowOffset={50}
//                         arrowSize={6}
//                         withArrow
//                         onClick={() => {
//                           setSelectedEntry(entry);
//                           setDeleteModalOpened(true);
//                         }}
//                       >
//                         <ActionIcon
//                           size={30}
//                           color="red"
//                           variant="light"
//                         >
//                           <IconTrash stroke={2} />
//                         </ActionIcon>
//                       </Tooltip>
//                     </Table.Td>
//                   </Table.Tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="7" align="center">
//                     No Data Available
//                   </td>
//                 </tr>
//               )}
//             </Table.Tbody>
//           </Table>
//           {/* Pagination */}
//           {totalPages > 1 && (
//             <Center>
//               <Pagination
//                 total={totalPages}
//                 page={currentPage}
//                 onChange={setCurrentPage}
//                 mt="md"
//               />
//             </Center>
//           )}
//         </>
//       )}
//       <Modal
//         opened={opened}
//         onClose={() => setOpened(false)}
//         title="Edit Employee"
//         size="lg"
//       >
//         {selectedEntry && (
//           <EditWarehouseManagerForm initialData={selectedEntry} />
//         )}
//       </Modal>

//       <Modal
//         opened={viewModalOpened}
//         onClose={() => setViewModalOpened(false)}
//         title="View Employee Details"
//         size="xl"
//         centered
//         padding="md"
//       >
//         {selectedEntry && (
//           <Card withBorder p="lg">
//             <Center>
//               <Avatar src={selectedEntry.profileImage || null}
//                 size={100}
//                 radius={100}
//                 alt="Profile"
//               />
//             </Center>
//             <Text align="center" size="xl" fw={600}>
//               {selectedEntry.fullName}
//             </Text>
//             <Text align="center" size="sm" color="dimmed" mb="md">
//               {selectedEntry.designation}
//             </Text>
//             <Stack>
//               <Divider my="md" label="Details" labelPosition="center" />

//               <Grid gutter="md">
//                 <Grid.Col span={6}>
//                   <Text size="sm" color="dimmed">Full Name</Text>
//                   <Text fw={500}>{selectedEntry.fullName}</Text>
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                   <Text size="sm" color="dimmed">Designation</Text>
//                   <Text fw={500}>{selectedEntry.designation}</Text>
//                 </Grid.Col>
//               </Grid>
//               <Grid gutter="md">
//                 <Grid.Col span={6}>
//                   <Text size="sm" color="dimmed">Email</Text>
//                   <Text fw={500}>{selectedEntry.email}</Text>
//                 </Grid.Col>
//                 <Grid.Col span={6}>
//                   <Text size="sm" color="dimmed">Joining Date</Text>
//                   <Text fw={500}>NA</Text>
//                 </Grid.Col>

//               </Grid>
//               <Grid gutter="md">
//                 <Grid.Col span={6}>
//                   <Text size="sm" color="dimmed">City</Text>
//                   <Text fw={500}>NA</Text>
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                   <Text size="sm" color="dimmed">PIN</Text>
//                   <Text fw={500}>{selectedEntry.pin}</Text>
//                 </Grid.Col>

//               </Grid>
//               <Grid gutter="md">

//                 <Grid.Col span={12}>
//                   <Text size="sm" color="dimmed">Warehouse Location</Text>
//                   <Text fw={500}>{selectedEntry.warehouseLocation}</Text>
//                 </Grid.Col>

//               </Grid>
//               <Grid gutter="md">
//                 <Grid.Col span={6}>
//                   <Text size="sm" color="dimmed">District</Text>
//                   <Text fw={500}>{selectedEntry.district}</Text>
//                 </Grid.Col>
//                 <Grid.Col span={6}>
//                   <Text size="sm" color="dimmed">State</Text>
//                   <Text fw={500}>{selectedEntry.state}</Text>
//                 </Grid.Col>
//               </Grid>
//             </Stack>
//           </Card>
//         )}
//       </Modal>
//       <Modal
//         opened={deleteModalOpened}
//         onClose={() => setDeleteModalOpened(false)}
//         title="Are you sure?"
//         centered
//       >
//         <Text>
//           Are you sure you want to delete this entry? This action cannot be undone.
//         </Text>
//         <Group position="right" mt="md">
//           <Button variant="default" onClick={() => setDeleteModalOpened(false)}>
//             Cancel
//           </Button>
//           <Button color="red" onClick={() => {
//             // Handle delete
//             setDeleteModalOpened(false);
//           }}>
//             Delete
//           </Button>
//         </Group>
//       </Modal>
//     </Container>
//   );
// };

// export default WarehouseManagerTable;



import React, { useEffect, useState } from "react";
import {
  Table,
  Container,
  Title,
  Loader,
  Pagination,
  Center,
  Group,
  ActionIcon,
  Tooltip,
  Modal,
  Button,
  Card,
  Grid,
  Text,
  Divider,
  Stack,
  Avatar,
} from "@mantine/core";
import { IconEdit, IconEye, IconTrash } from "@tabler/icons-react";
import EditWarehouseManagerForm from "../../Forms/ShipperModule/EditEmployee";

// import { jwtDecode } from "jwt-decode";

// Example token (usually stored in localStorage after login)
// const token = localStorage.getItem("authToken"); // or sessionStorage, or from context/state

// if (token) {
//   try {
//     const decoded = jwt_decode(token);
//     const userId = decoded.userId || decoded.id || decoded.sub; // depends on how backend creates the token
//     console.log("User ID:", userId);
//   } catch (error) {
//     console.error("Invalid token:", error);
//   }
// }

const WarehouseManagerTable = () => {
 const shipperId = localStorage.getItem('userId');
//  const shipperId = 1;
 console.log ("shipper",shipperId)

  const [warehouseData, setWarehouseData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [opened, setOpened] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [viewModalOpened, setViewModalOpened] = useState(false);
  const [deleteModalOpened, setDeleteModalOpened] = useState(false);
  const [refreshToggle, setRefreshToggle] = useState(false);

  const pageSize = 6;
  const totalPages = Math.ceil(warehouseData.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedData = warehouseData.slice(startIndex, startIndex + pageSize);

  const refreshTableData = () => {
  setRefreshToggle(prev => !prev); // triggers useEffect to refetch
};

  const fetchData = async () => {
    try {
      const response = await fetch(`http://localhost:9090/user/warehouse-managers?shipperId=${shipperId}`);
      if (!response.ok) {
        throw new Error('Failed to fetch warehouse managers');
      }
      const data = await response.json();
      console.log(data)
      setWarehouseData(data);
    } catch (error) {
      console.error("Error fetching warehouse data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [refreshToggle]);

 // Fetch detailed data for the View Modal
const fetchViewData = async (id) => {
  try {
    const response = await fetch(`http://localhost:9090/user/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch warehouse manager details');
    }
    const data = await response.json();
    setSelectedEntry(data); // Set the selected entry for the view modal
  } catch (error) {
    console.error("Error fetching warehouse manager details:", error);
  }
};

// Handle delete API call
const handleDelete = async (id) => {
  try {
    const response = await fetch(`http://localhost:9090/user/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Failed to delete warehouse manager');
    }
   
    setDeleteModalOpened(false); // Close the delete confirmation modal
    refreshTableData();
  } catch (error) {
    console.error("Error deleting warehouse manager:", error);
  }
};
  

  return (
    <Container w={"100%"} fluid>
      {loading ? (
        <Loader size="md" />
      ) : (
        <>
          <Table striped highlightOnHover withTableBorder withColumnBorders mt={"40px"}>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Full Name</Table.Th>
                <Table.Th>Designation</Table.Th>
                <Table.Th>Email</Table.Th>
                <Table.Th>Warehouse Location</Table.Th>
                <Table.Th>PIN Code</Table.Th>
                <Table.Th>State</Table.Th>
                <Table.Th>District</Table.Th>
                <Table.Th>Action</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {paginatedData.length > 0 ? (
                paginatedData.map((entry, index) => (
                  <Table.Tr key={index}>
                    <Table.Td>{entry.fullName}</Table.Td>
                    <Table.Td>{entry.designation || "NA"}</Table.Td>
                    <Table.Td>{entry.email}</Table.Td>
                    <Table.Td>{entry.address?.addressLine || "NA"}</Table.Td>
                    <Table.Td>{entry.address?.pinCode || "NA"}</Table.Td>
                    <Table.Td>{entry.address?.state || "NA"}</Table.Td>
                    <Table.Td>{entry.address?.district || "NA"}</Table.Td>
                    <Table.Td>
                      <Tooltip label="Edit" withArrow>
                        <ActionIcon
                          size={30}
                          variant="light"
                          mr={10}
                          onClick={() => {
                            setSelectedEntry(entry);
                            setOpened(true);
                          }}
                        >
                          <IconEdit stroke={2} />
                        </ActionIcon>
                      </Tooltip>
                      <Tooltip label="View" withArrow>
                        <ActionIcon
                          size={30}
                          variant="light"
                          mr={10}
                          onClick={() => {
                            fetchViewData(entry.id); // Fetch data for view modal
                            setViewModalOpened(true); // Open the View Modal
                          }}
                        >
                          <IconEye stroke={2} />
                        </ActionIcon>
                      </Tooltip>

                      <Tooltip label="Delete" withArrow>
                        <ActionIcon
                          size={30}
                          color="red"
                          variant="light"
                          onClick={() => {
                            setSelectedEntry(entry); // Set the selected entry for delete action
                            setDeleteModalOpened(true); // Open the delete confirmation modal
                          }}
                        >
                          <IconTrash stroke={2} />
                        </ActionIcon>
                      </Tooltip>


                    </Table.Td>
                  </Table.Tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" align="center">
                    No Data Available
                  </td>
                </tr>
              )}
            </Table.Tbody>
          </Table>

          {/* Pagination */}
          {totalPages > 1 && (
            <Center>
              <Pagination
                total={totalPages}
                page={currentPage}
                onChange={setCurrentPage}
                mt="md"
              />
            </Center>
          )}
        </>
      )}

      {/* Edit Modal */}
      <Modal
        opened={opened}
        onClose={() => setOpened(false)}
        title="Edit Warehouse Manager"
        size="xl"
      >
        {selectedEntry && (
          <EditWarehouseManagerForm initialData={selectedEntry} onClose={() => setOpened(false)} refreshData={refreshTableData} />
        )}
      </Modal>

      {/* View Modal */}
      <Modal
        opened={viewModalOpened}
        onClose={() => setViewModalOpened(false)}
        title="View Employee Details"
        size="xl"
        centered
        padding="md"
      >
        {selectedEntry && (
          <Card withBorder p="lg">
            <Center>
              <Avatar
                src={selectedEntry.profileImage || null}
                size={100}
                radius={100}
                alt="Profile"
              />
            </Center>
            <Text align="center" size="xl" fw={600}>
              {selectedEntry.fullName}
            </Text>
            <Text align="center" size="sm" color="dimmed" mb="md">
              {selectedEntry.designation || "NA"}
            </Text>
            <Stack>
              <Divider my="md" label="Details" labelPosition="center" />

              <Grid gutter="md">
                <Grid.Col span={6}>
                  <Text size="sm" color="dimmed">Email</Text>
                  <Text fw={500}>{selectedEntry.email}</Text>
                </Grid.Col>
                <Grid.Col span={6}>
                  <Text size="sm" color="dimmed">Phone</Text>
                  <Text fw={500}>{selectedEntry.phone || "NA"}</Text>
                </Grid.Col>
              </Grid>

              <Grid gutter="md">
                <Grid.Col span={6}>
                  <Text size="sm" color="dimmed">State</Text>
                  <Text fw={500}>{selectedEntry.address.state || "NA"}</Text>
                </Grid.Col>
                <Grid.Col span={6}>
                  <Text size="sm" color="dimmed">District</Text>
                  <Text fw={500}>{selectedEntry.address.district || "NA"}</Text>
                </Grid.Col>
              </Grid>

              <Grid gutter="md">
                <Grid.Col span={12}>
                  <Text size="sm" color="dimmed">Warehouse Location</Text>
                  <Text fw={500}>{selectedEntry.address.addressLine || "NA"}</Text>
                  <Text fw={500}>{selectedEntry.address.addressLine2 || "NA"}</Text>
                </Grid.Col>
              </Grid>
            </Stack>
          </Card>
        )}
      </Modal>

      {/* Delete Modal */}
      <Modal
        opened={deleteModalOpened}
        onClose={() => setDeleteModalOpened(false)}
        title="Are you sure?"
        centered
      >
        <Text>
          Are you sure you want to delete this entry? This action cannot be undone.
        </Text>
        <Group position="right" mt="md">
          <Button variant="default" onClick={() => setDeleteModalOpened(false)}>
            Cancel
          </Button>
          <Button color="red" onClick={() => handleDelete(selectedEntry.id)}>
            Delete
          </Button>

        </Group>
      </Modal>
    </Container>
  );
};

export default WarehouseManagerTable;