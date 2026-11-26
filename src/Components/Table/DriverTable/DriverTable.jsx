// import { useNavigate } from "react-router-dom";
// import { useDisclosure, useViewportSize } from "@mantine/hooks";
// import { notifications } from "@mantine/notifications";
// import {
//   ActionIcon, Button, Center, Container, Grid, Group, Modal, Pagination,
//   Paper, ScrollArea, Table, Text, Title, Tooltip, Card, Divider
// } from "@mantine/core";
// import { Badge,Stack, Avatar} from '@mantine/core';
// import {IconMail, IconPhone, IconLicense, IconMapPin, IconUser, IconCar, IconHeartbeat} from '@tabler/icons-react';

// import { useMemo, useState } from "react";
// import {
//   IconEdit, IconEye, IconTrash, IconCheck
// } from "@tabler/icons-react";

// import EditDriverDetailForm from "../../Forms/DriverManagementForm/EditDriverDetailForm";
// import SearchFilterSort from "../../SearchAndFilters/SearchAndFilters";
// import ExportButton from "../../Button/ExportButton";

// const elements = [
//   {
//     id: 1,
//     driverName: "John Doe",
//     email: "john.doe@example.com",
//     driverStatus: "Active",
//     licenseNumber: "AB12345",
//     licenseType: "Class A",
//     assignedDepot: "Depot 1",
//     dateOfBirth: "1985-05-15",
//   },
//   {
//     id: 2,
//     driverName: "Jane Smith",
//     email: "jane.smith@example.com",
//     driverStatus: "Inactive",
//     licenseNumber: "CD67890",
//     licenseType: "Class B",
//     assignedDepot: "Depot 2",
//     dateOfBirth: "1990-08-20",
//   },
//   {
//     id: 3,
//     driverName: "Mark Johnson",
//     email: "mark.johnson@example.com",
//     driverStatus: "Active",
//     licenseNumber: "EF11223",
//     licenseType: "Class A",
//     assignedDepot: "Depot 3",
//     dateOfBirth: "1980-02-10",
//   },
// ];

// const DriverTable = () => {
//   const navigate = useNavigate();
//   const [sortedData, setSortedData] = useState(elements || []);
//   const [sortField] = useState("driverName");
//   const [opened, { open, close }] = useDisclosure(false);
//   const [openedEdit, { open: openEdit, close: closeEdit }] = useDisclosure(false);
//   const [openedView, { open: openView, close: closeView }] = useDisclosure(false);
//   const [DelId, setDelId] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [editDriverData, setEditDriverData] = useState(null);
//   const [viewDriverData, setViewDriverData] = useState(null);
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 6;

//   const { width } = useViewportSize();
//   const contentWidth = width > 768 ? null : width - 40;

//   const handleDelete = (id) => {
//     setDelId(id);
//     open();
//   };

//   const handleView = (driver) => {
//     setViewDriverData(driver);
//     openView();
//   };

//   const deleteDriver = () => {
//     setLoading(true);
//     const id = notifications.show({
//       loading: true,
//       title: 'Loading',
//       message: 'Deleting Driver!',
//       autoClose: false,
//       withCloseButton: false,
//     });

//     setTimeout(() => {
//       notifications.update({
//         id,
//         title: 'Success',
//         message: 'Driver Deleted Successfully',
//         icon: <IconCheck size={18} />,
//         loading: false,
//         autoClose: 1000,
//       });

//       const updatedElements = sortedData.filter(item => item.id !== DelId);
//       setSortedData(updatedElements);
//       setLoading(false);
//       close();
//     }, 2000);
//   };

//   const columns = [
//     { label: "Driver ID", accessor: "id" },
//     { label: "Driver Name", accessor: "driverName" },
//     { label: "Email", accessor: "email" },
//     { label: "Driver Status", accessor: "driverStatus" },
//     { label: "License Number", accessor: "licenseNumber" },
//     { label: "License Type", accessor: "licenseType" },
//     { label: "Assigned Depot", accessor: "assignedDepot" },
//     { label: "Date Of Birth", accessor: "dateOfBirth" },
//     { label: "Actions", accessor: "actions" },
//   ];

//   const [filterOptions] = useState([
//     { value: "driverName", label: "Driver Name" },
//     { value: "licenseType", label: "License Type" },
//     { value: "assignedDepot", label: "Assigned Depot" },
//   ]);

//   const paginatedData = useMemo(() => {
//     const startIndex = (currentPage - 1) * itemsPerPage;
//     return sortedData.slice(startIndex, startIndex + itemsPerPage);
//   }, [sortedData, currentPage]);

//   return (
//     <div>
//       <Paper shadow="xs" padding="md" pt={20}>
//         <Container w={'1000%'} fluid>
//           <Grid>
//             <Grid.Col span={12} style={{ display: "flex", justifyContent: "flex-end" }}>
//               <ExportButton data={elements} fileName="driver_data.xlsx" />
//             </Grid.Col>
//           </Grid>

//           <SearchFilterSort
//             elements={elements}
//             setSortedData={setSortedData}
//             filterOptions={filterOptions}
//             sortField={sortField}
//           />

//           <ScrollArea w={contentWidth}>
//             <Table striped highlightOnHover withTableBorder withColumnBorders mt="20px">
//               <Table.Thead>
//                 <Table.Tr>
//                   {columns.map((column) => (
//                     <Table.Th key={column.accessor}>{column.label}</Table.Th>
//                   ))}
//                 </Table.Tr>
//               </Table.Thead>
//               <Table.Tbody>
//                 {paginatedData.map((item) => (
//                   <Table.Tr key={item.id}>
//                     <Table.Td>{item.id}</Table.Td>
//                     <Table.Td>{item.driverName}</Table.Td>
//                     <Table.Td>{item.email}</Table.Td>
//                     <Table.Td>{item.driverStatus}</Table.Td>
//                     <Table.Td>{item.licenseNumber}</Table.Td>
//                     <Table.Td>{item.licenseType}</Table.Td>
//                     <Table.Td>{item.assignedDepot}</Table.Td>
//                     <Table.Td>{item.dateOfBirth}</Table.Td>
//                     <Table.Td>
//                       <Group gap="sm">
//                         <Tooltip label="Edit">
//                           <ActionIcon onClick={() => {
//                             setEditDriverData(item);
//                             openEdit();
//                           }}
//                             variant="light"
//                           >
//                             <IconEdit />
//                           </ActionIcon>
//                         </Tooltip>
//                         <Tooltip label="View">
//                           <ActionIcon variant="light" onClick={() => handleView(item)}>
//                             <IconEye />
//                           </ActionIcon>
//                         </Tooltip>
//                         <Tooltip label="Delete">
//                           <ActionIcon color="red" variant="light" onClick={() => handleDelete(item.id)}>
//                             <IconTrash />
//                           </ActionIcon>
//                         </Tooltip>
//                       </Group>
//                     </Table.Td>
//                   </Table.Tr>
//                 ))}
//               </Table.Tbody>
//             </Table>
//           </ScrollArea>

//           <Center mt="md">
//             <Pagination
//               total={Math.ceil(sortedData.length / itemsPerPage)}
//               value={currentPage}
//               onChange={setCurrentPage}
//             />
//           </Center>
//         </Container>
//       </Paper>

//       {/* Delete Modal */}
//       <Modal opened={opened} onClose={close} title="Delete Driver" centered>
//         <Text>Are you sure you want to delete this driver?</Text>
//         <Group position="right" mt="md">
//           <Button variant="outline" onClick={close}>Cancel</Button>
//           <Button color="red" onClick={deleteDriver}>Delete</Button>
//         </Group>
//       </Modal>

//       {/* Edit Modal */}
//       <Modal opened={openedEdit} onClose={closeEdit} title="Edit Driver" size={'75vw'}>
//         <EditDriverDetailForm onClose={closeEdit} driverData={editDriverData} />
//       </Modal>

//       {/* View Modal with Styled Layout */}

//       <Modal opened={openedView} onClose={closeView} title="Driver Details" size="xl" centered>
//         <Card withBorder>
//           <Stack spacing="md">
//             <Title order={3} align="center">Driver Profile</Title>

//             <Center>
//               <Avatar
//                 src="https://via.placeholder.com/150"
//                 size={120}
//                 radius={999}
//                 alt="Driver"
//               />
//             </Center>

//             <Divider label="Basic Information" labelPosition="center" />

//             <Grid gutter="md">
//               <Grid.Col span={6}><Text><IconUser size={16} /> <strong>Name:</strong> John Doe</Text></Grid.Col>
//               <Grid.Col span={6}><Text><IconMail size={16} /> <strong>Email:</strong> john.doe@example.com</Text></Grid.Col>
//               <Grid.Col span={6}><Text><IconPhone size={16} /> <strong>Phone:</strong> +91 9876543210</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Status:</strong> <Badge color="green">Active</Badge></Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Gender:</strong> Male</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>DOB:</strong> 1990-01-15</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Marital Status:</strong> Married</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Blood Group:</strong> <Badge color="red">O+</Badge></Text></Grid.Col>
//             </Grid>

//             <Divider label="Address" labelPosition="center" />

//             <Grid gutter="md">
//               <Grid.Col span={12}><Text><IconMapPin size={16} /> <strong>Address:</strong> 123 Street Name, ABC Area</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>City:</strong> Pune</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>State:</strong> Maharashtra</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Postal Code:</strong> 411001</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Country:</strong> India</Text></Grid.Col>
//             </Grid>

//             <Divider label="License Details" labelPosition="center" />

//             <Grid gutter="md">
//               <Grid.Col span={6}><Text><IconLicense size={16} /> <strong>License No:</strong> MH1234567890</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Type:</strong> Commercial</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Authority:</strong> RTO Pune</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Issued:</strong> 2015-06-20</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Expires:</strong> 2030-06-20</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Endorsements:</strong> Hazardous Materials, Passenger</Text></Grid.Col>
//             </Grid>

//             <Divider label="Employment Info" labelPosition="center" />

//             <Grid gutter="md">
//               <Grid.Col span={6}><Text><strong>Employment Type:</strong> Full-Time</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Depot:</strong> Pune Central Depot</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Driver Code:</strong> DRV-00123</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Joined On:</strong> 2016-01-10</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Experience:</strong> 9 Years</Text></Grid.Col>
//             </Grid>

//             <Divider label="Operational Info" labelPosition="center" />

//             <Grid gutter="md">
//               <Grid.Col span={6}><Text><IconCar size={16} /> <strong>Vehicles:</strong> Trucks, Buses</Text></Grid.Col>
//               <Grid.Col span={6}><Text><IconHeartbeat size={16} /> <strong>Medical Certificate:</strong> Valid</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Background Check:</strong> Cleared</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Insurance:</strong> Yes</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Certifications:</strong> Defensive Driving, First Aid</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Incident History:</strong> No major incidents</Text></Grid.Col>
//             </Grid>

//             <Divider label="Additional Info" labelPosition="center" />

//             <Text><strong>Languages:</strong> English, Hindi, Marathi</Text>
//           </Stack>
//         </Card>
//       </Modal>




//     </div>
//   );
// };

// export default DriverTable;

// import { useNavigate } from "react-router-dom";
// import { useDisclosure, useViewportSize } from "@mantine/hooks";
// import { notifications } from "@mantine/notifications";
// import {
//   ActionIcon, Button, Center, Container, Grid, Group, Modal, Pagination,
//   Paper, ScrollArea, Table, Text, Title, Tooltip, Card, Divider
// } from "@mantine/core";
// import { Badge, Stack, Avatar } from '@mantine/core';
// import { IconMail, IconPhone, IconLicense, IconMapPin, IconUser, IconCar, IconHeartbeat } from '@tabler/icons-react';
// import { useMemo, useState, useEffect } from "react";
// import {
//   IconEdit, IconEye, IconTrash, IconCheck
// } from "@tabler/icons-react";
// import EditDriverDetailForm from "../../Forms/DriverManagementForm/EditDriverDetailForm";
// import SearchFilterSort from "../../SearchAndFilters/SearchAndFilters";
// import ExportButton from "../../Button/ExportButton";
// import axios from "axios";

// const DriverTable = () => {
//   const navigate = useNavigate();
//   const [sortedData, setSortedData] = useState([]);
//   const [sortField] = useState("driverName");
//   const [opened, { open, close }] = useDisclosure(false);
//   const [openedEdit, { open: openEdit, close: closeEdit }] = useDisclosure(false);
//   const [openedView, { open: openView, close: closeView }] = useDisclosure(false);
//   const [DelId, setDelId] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [editDriverData, setEditDriverData] = useState(null);
//   const [viewDriverData, setViewDriverData] = useState(null);
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 6;

//   const { width } = useViewportSize();
//   const contentWidth = width > 768 ? null : width - 40;

//   // Fetch drivers from API
//   const fetchDrivers = async () => {
//     try {
//       const response = await axios.get("http://localhost:9090/carrier/drivers");
//       setSortedData(response.data); // Assuming the API returns an array of driver objects
//     } catch (error) {
//       console.error("Error fetching drivers:", error);
//       notifications.show({
//         title: "Error",
//         message: "Failed to fetch drivers",
//         color: "red",
//       });
//     }
//   };

//   // Fetch drivers on component mount
//   useEffect(() => {
//     fetchDrivers();
//   }, []);

//   const handleDelete = (id) => {
//     setDelId(id);
//     open();
//   };

//   const handleView = (driver) => {
//     setViewDriverData(driver);
//     openView();
//   };

//   const deleteDriver = async () => {
//     setLoading(true);
//     const id = notifications.show({
//       loading: true,
//       title: "Loading",
//       message: "Deleting Driver!",
//       autoClose: false,
//       withCloseButton: false,
//     });

//     try {
//       await axios.delete(`http://localhost:9090/carrier/drivers/${DelId}`);
//       notifications.update({
//         id,
//         title: "Success",
//         message: "Driver Deleted Successfully",
//         icon: <IconCheck size={18} />,
//         loading: false,
//         autoClose: 1000,
//       });
//       fetchDrivers(); // Refresh the table after deletion
//       setLoading(false);
//       close();
//     } catch (error) {
//       notifications.update({
//         id,
//         title: "Error",
//         message: "Failed to delete driver",
//         color: "red",
//         loading: false,
//         autoClose: 2000,
//       });
//       setLoading(false);
//       close();
//     }
//   };

//   const columns = [
//     { label: "Driver ID", accessor: "id" },
//     { label: "Driver Name", accessor: "driverName" },
//     { label: "Email", accessor: "email" },
//     { label: "Driver Status", accessor: "driverStatus" },
//     { label: "License Number", accessor: "licenseNumber" },
//     { label: "License Type", accessor: "licenseType" },
//     { label: "Assigned Depot", accessor: "assignedDepot" },
//     { label: "Date Of Birth", accessor: "dateOfBirth" },
//     { label: "Actions", accessor: "actions" },
//   ];

//   const [filterOptions] = useState([
//     { value: "driverName", label: "Driver Name" },
//     { value: "licenseType", label: "License Type" },
//     { value: "assignedDepot", label: "Assigned Depot" },
//   ]);

//   const paginatedData = useMemo(() => {
//     const startIndex = (currentPage - 1) * itemsPerPage;
//     return sortedData.slice(startIndex, startIndex + itemsPerPage);
//   }, [sortedData, currentPage]);

//   // Handle form submission (assuming EditDriverDetailForm calls this on save)
//   const handleFormSubmit = () => {
//     fetchDrivers(); // Refresh the table after form submission
//   };

//   return (
//     <div>
//       <Paper shadow="xs" padding="md" pt={20}>
//         <Container w={'100%'} fluid>
//           <Grid>
//             <Grid.Col span={12} style={{ display: "flex", justifyContent: "flex-end" }}>
//               <ExportButton data={sortedData} fileName="driver_data.xlsx" />
//             </Grid.Col>
//           </Grid>

//           <SearchFilterSort
//             elements={sortedData}
//             setSortedData={setSortedData}
//             filterOptions={filterOptions}
//             sortField={sortField}
//           />

//           <ScrollArea w={contentWidth}>
//             <Table striped highlightOnHover withTableBorder withColumnBorders mt="20px">
//               <Table.Thead>
//                 <Table.Tr>
//                   {columns.map((column) => (
//                     <Table.Th key={column.accessor}>{column.label}</Table.Th>
//                   ))}
//                 </Table.Tr>
//               </Table.Thead>
//               <Table.Tbody>
//                 {paginatedData.map((item) => (
//                   <Table.Tr key={item.id}>
//                     <Table.Td>{item.id}</Table.Td>
//                     <Table.Td>{item.driverName}</Table.Td>
//                     <Table.Td>{item.email}</Table.Td>
//                     <Table.Td>{item.driverStatus}</Table.Td>
//                     <Table.Td>{item.licenseNumber}</Table.Td>
//                     <Table.Td>{item.licenseType}</Table.Td>
//                     <Table.Td>{item.assignedDepot}</Table.Td>
//                     <Table.Td>{item.dateOfBirth}</Table.Td>
//                     <Table.Td>
//                       <Group gap="sm">
//                         <Tooltip label="Edit">
//                           <ActionIcon onClick={() => {
//                             setEditDriverData(item);
//                             openEdit();
//                           }}
//                             variant="light"
//                           >
//                             <IconEdit />
//                           </ActionIcon>
//                         </Tooltip>
//                         <Tooltip label="View">
//                           <ActionIcon variant="light" onClick={() => handleView(item)}>
//                             <IconEye />
//                           </ActionIcon>
//                         </Tooltip>
//                         <Tooltip label="Delete">
//                           <ActionIcon color="red" variant="light" onClick={() => handleDelete(item.id)}>
//                             <IconTrash />
//                           </ActionIcon>
//                         </Tooltip>
//                       </Group>
//                     </Table.Td>
//                   </Table.Tr>
//                 ))}
//               </Table.Tbody>
//             </Table>
//           </ScrollArea>

//           <Center mt="md">
//             <Pagination
//               total={Math.ceil(sortedData.length / itemsPerPage)}
//               value={currentPage}
//               onChange={setCurrentPage}
//             />
//           </Center>
//         </Container>
//       </Paper>

//       {/* Delete Modal */}
//       <Modal opened={opened} onClose={close} title="Delete Driver" centered>
//         <Text>Are you sure you want to delete this driver?</Text>
//         <Group position="right" mt="md">
//           <Button variant="outline" onClick={close}>Cancel</Button>
//           <Button color="red" onClick={deleteDriver}>Delete</Button>
//         </Group>
//       </Modal>

//       {/* Edit Modal */}
//       <Modal opened={openedEdit} onClose={closeEdit} title="Edit Driver" size={'75vw'}>
//         <EditDriverDetailForm onClose={closeEdit} driverData={editDriverData} onSubmit={handleFormSubmit} />
//       </Modal>

//       {/* View Modal with Styled Layout */}
//       <Modal opened={openedView} onClose={closeView} title="Driver Details" size="xl" centered>
//         <Card withBorder>
//           <Stack spacing="md">
//             <Title order={3} align="center">Driver Profile</Title>
//             <Center>
//               <Avatar
//                 src={viewDriverData?.avatar || "https://via.placeholder.com/150"}
//                 size={120}
//                 radius={999}
//                 alt="Driver"
//               />
//             </Center>
//             <Divider label="Basic Information" labelPosition="center" />
//             <Grid gutter="md">
//               <Grid.Col span={6}><Text><IconUser size={16} /> <strong>Name:</strong> {viewDriverData?.driverName}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><IconMail size={16} /> <strong>Email:</strong> {viewDriverData?.email}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><IconPhone size={16} /> <strong>Phone:</strong> {viewDriverData?.phone || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Status:</strong> <Badge color={viewDriverData?.driverStatus === "Active" ? "green" : "red"}>{viewDriverData?.driverStatus}</Badge></Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Gender:</strong> {viewDriverData?.gender || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>DOB:</strong> {viewDriverData?.dateOfBirth}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Marital Status:</strong> {viewDriverData?.maritalStatus || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Blood Group:</strong> <Badge color="red">{viewDriverData?.bloodGroup || "N/A"}</Badge></Text></Grid.Col>
//             </Grid>
//             <Divider label="Address" labelPosition="center" />
//             <Grid gutter="md">
//               <Grid.Col span={12}><Text><IconMapPin size={16} /> <strong>Address:</strong> {viewDriverData?.address || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>City:</strong> {viewDriverData?.city || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>State:</strong> {viewDriverData?.state || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Postal Code:</strong> {viewDriverData?.postalCode || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Country:</strong> {viewDriverData?.country || "N/A"}</Text></Grid.Col>
//             </Grid>
//             <Divider label="License Details" labelPosition="center" />
//             <Grid gutter="md">
//               <Grid.Col span={6}><Text><IconLicense size={16} /> <strong>License No:</strong> {viewDriverData?.licenseNumber}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Type:</strong> {viewDriverData?.licenseType}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Authority:</strong> {viewDriverData?.licenseAuthority || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Issued:</strong> {viewDriverData?.licenseIssued || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Expires:</strong> {viewDriverData?.licenseExpires || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Endorsements:</strong> {viewDriverData?.endorsements || "N/A"}</Text></Grid.Col>
//             </Grid>
//             <Divider label="Employment Info" labelPosition="center" />
//             <Grid gutter="md">
//               <Grid.Col span={6}><Text><strong>Employment Type:</strong> {viewDriverData?.employmentType || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Depot:</strong> {viewDriverData?.assignedDepot}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Driver Code:</strong> {viewDriverData?.driverCode || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Joined	On:</strong> {viewDriverData?.joinedOn || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Experience:</strong> {viewDriverData?.experience || "N/A"}</Text></Grid.Col>
//             </Grid>
//             <Divider label="Operational Info" labelPosition="center" />
//             <Grid gutter="md">
//               <Grid.Col span={6}><Text><IconCar size={16} /> <strong>Vehicles:</strong> {viewDriverData?.vehicles || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><IconHeartbeat size={16} /> <strong>Medical Certificate:</strong> {viewDriverData?.medicalCertificate || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Background Check:</strong> {viewDriverData?.backgroundCheck || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Insurance:</strong> {viewDriverData?.insurance || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Certifications:</strong> {viewDriverData?.certifications || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Incident History:</strong> {viewDriverData?.incidentHistory || "N/A"}</Text></Grid.Col>
//             </Grid>
//             <Divider label="Additional Info" labelPosition="center" />
//             <Text><strong>Languages:</strong> {viewDriverData?.languages || "N/A"}</Text>
//           </Stack>
//         </Card>
//       </Modal>
//     </div>
//   );
// };

// export default DriverTable;


// import { useNavigate } from "react-router-dom";
// import { useDisclosure, useViewportSize } from "@mantine/hooks";
// import { notifications } from "@mantine/notifications";
// import {
//   ActionIcon, Button, Center, Container, Grid, Group, Modal, Pagination,
//   Paper, ScrollArea, Table, Text, Title, Tooltip, Card, Divider
// } from "@mantine/core";
// import { Badge, Stack, Avatar } from '@mantine/core';
// import { IconMail, IconPhone, IconLicense, IconMapPin, IconUser, IconCar, IconHeartbeat } from '@tabler/icons-react';
// import { useMemo, useState, useEffect } from "react";
// import {
//   IconEdit, IconEye, IconTrash, IconCheck
// } from "@tabler/icons-react";
// import EditDriverDetailForm from "../../Forms/DriverManagementForm/EditDriverDetailForm";
// import SearchFilterSort from "../../SearchAndFilters/SearchAndFilters";
// import ExportButton from "../../Button/ExportButton";
// import axios from "axios";

// const DriverTable = () => {
//   const navigate = useNavigate();
//   const [sortedData, setSortedData] = useState([]);
//   const [sortField] = useState("driverName");
//   const [opened, { open, close }] = useDisclosure(false);
//   const [openedEdit, { open: openEdit, close: closeEdit }] = useDisclosure(false);
//   const [openedView, { open: openView, close: closeView }] = useDisclosure(false);
//   const [DelId, setDelId] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [editDriverData, setEditDriverData] = useState(null);
//   const [viewDriverData, setViewDriverData] = useState(null);
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 6;

//   const { width } = useViewportSize();
//   const contentWidth = width > 768 ? null : width - 40;

//   // Fetch drivers from API
//   const fetchDrivers = async () => {
//     try {
//       const response = await axios.get("http://localhost:9090/carrier/drivers");
//       setSortedData(response.data); // Assuming the API returns an array of driver objects
//     } catch (error) {
//       console.error("Error fetching drivers:", error);
//       notifications.show({
//         title: "Error",
//         message: "Failed to fetch drivers",
//         color: "red",
//       });
//     }
//   };

//   // Fetch driver details for view
//   const fetchDriverDetails = async (id) => {
//     try {
//       const response = await axios.get(`http://localhost:9090/carrier/drivers/${id}`);
//       setViewDriverData(response.data); // Set the driver data for the view modal
//       openView();
//     } catch (error) {
//       console.error("Error fetching driver details:", error);
//       notifications.show({
//         title: "Error",
//         message: "Failed to fetch driver details",
//         color: "red",
//       });
//     }
//   };

//   // Fetch drivers on component mount
//   useEffect(() => {
//     fetchDrivers();
//   }, []);

//   const handleDelete = (id) => {
//     setDelId(id);
//     open();
//   };

//   const handleView = (id) => {
//     fetchDriverDetails(id); // Fetch driver details dynamically
//   };

//   const deleteDriver = async () => {
//     setLoading(true);
//     const id = notifications.show({
//       loading: true,
//       title: "Loading",
//       message: "Deleting Driver!",
//       autoClose: false,
//       withCloseButton: false,
//     });

//     try {
//       await axios.delete(`http://localhost:9090/carrier/drivers/${DelId}`);
//       notifications.update({
//         id,
//         title: "Success",
//         message: "Driver Deleted Successfully",
//         icon: <IconCheck size={18} />,
//         loading: false,
//         autoClose: 1000,
//       });
//       fetchDrivers(); // Refresh the table after deletion
//       setLoading(false);
//       close();
//     } catch (error) {
//       notifications.update({
//         id,
//         title: "Error",
//         message: "Failed to delete driver",
//         color: "red",
//         loading: false,
//         autoClose: 2000,
//       });
//       setLoading(false);
//       close();
//     }
//   };

//   const columns = [
//     { label: "Driver ID", accessor: "id" },
//     { label: "Driver Name", accessor: "driverName" },
//     { label: "Email", accessor: "email" },
//     { label: "Driver Status", accessor: "driverStatus" },
//     { label: "License Number", accessor: "licenseNumber" },
//     { label: "License Type", accessor: "licenseType" },
//     { label: "Assigned Depot", accessor: "assignedDepot" },
//     { label: "Date Of Birth", accessor: "dateOfBirth" },
//     { label: "Actions", accessor: "actions" },
//   ];

//   const [filterOptions] = useState([
//     { value: "driverName", label: "Driver Name" },
//     { value: "licenseType", label: "License Type" },
//     { value: "assignedDepot", label: "Assigned Depot" },
//   ]);

//   const paginatedData = useMemo(() => {
//     const startIndex = (currentPage - 1) * itemsPerPage;
//     return sortedData.slice(startIndex, startIndex + itemsPerPage);
//   }, [sortedData, currentPage]);

//   // Handle form submission (assuming EditDriverDetailForm calls this on save)
//   const handleFormSubmit = () => {
//     fetchDrivers(); // Refresh the table after form submission
//   };

//   return (
//     <div>
//       <Paper shadow="xs" padding="md" pt={20}>
//         <Container w={'100%'} fluid>
//           <Grid>
//             <Grid.Col span={12} style={{ display: "flex", justifyContent: "flex-end" }}>
//               <ExportButton data={sortedData} fileName="driver_data.xlsx" />
//             </Grid.Col>
//           </Grid>

//           <SearchFilterSort
//             elements={sortedData}
//             setSortedData={setSortedData}
//             filterOptions={filterOptions}
//             sortField={sortField}
//           />

//           <ScrollArea w={contentWidth}>
//             <Table striped highlightOnHover withTableBorder withColumnBorders mt="20px">
//               <Table.Thead>
//                 <Table.Tr>
//                   {columns.map((column) => (
//                     <Table.Th key={column.accessor}>{column.label}</Table.Th>
//                   ))}
//                 </Table.Tr>
//               </Table.Thead>
//               <Table.Tbody>
//                 {paginatedData.map((item) => (
//                   <Table.Tr key={item.id}>
//                     <Table.Td>{item.id}</Table.Td>
//                     <Table.Td>{item.driverName}</Table.Td>
//                     <Table.Td>{item.email}</Table.Td>
//                     <Table.Td>{item.driverStatus}</Table.Td>
//                     <Table.Td>{item.licenseNumber}</Table.Td>
//                     <Table.Td>{item.licenseType}</Table.Td>
//                     <Table.Td>{item.assignedDepot}</Table.Td>
//                     <Table.Td>{item.dateOfBirth}</Table.Td>
//                     <Table.Td>
//                       <Group gap="sm">
//                         <Tooltip label="Edit">
//                           <ActionIcon onClick={() => {
//                             setEditDriverData(item);
//                             openEdit();
//                           }}
//                             variant="light"
//                           >
//                             <IconEdit />
//                           </ActionIcon>
//                         </Tooltip>
//                         <Tooltip label="View">
//                           <ActionIcon variant="light" onClick={() => handleView(item.id)}>
//                             <IconEye />
//                           </ActionIcon>
//                         </Tooltip>
//                         <Tooltip label="Delete">
//                           <ActionIcon color="red" variant="light" onClick={() => handleDelete(item.id)}>
//                             <IconTrash />
//                           </ActionIcon>
//                         </Tooltip>
//                       </Group>
//                     </Table.Td>
//                   </Table.Tr>
//                 ))}
//               </Table.Tbody>
//             </Table>
//           </ScrollArea>

//           <Center mt="md">
//             <Pagination
//               total={Math.ceil(sortedData.length / itemsPerPage)}
//               value={currentPage}
//               onChange={setCurrentPage}
//             />
//           </Center>
//         </Container>
//       </Paper>

//       {/* Delete Modal */}
//       <Modal opened={opened} onClose={close} title="Delete Driver" centered>
//         <Text>Are you sure you want to delete this driver?</Text>
//         <Group position="right" mt="md">
//           <Button variant="outline" onClick={close}>Cancel</Button>
//           <Button color="red" onClick={deleteDriver}>Delete</Button>
//         </Group>
//       </Modal>

//       {/* Edit Modal */}
//       <Modal opened={openedEdit} onClose={closeEdit} title="Edit Driver" size={'75vw'}>
//         <EditDriverDetailForm onClose={closeEdit} driverData={editDriverData} onSubmit={handleFormSubmit} />
//       </Modal>

//       {/* View Modal with Styled Layout */}
//       <Modal opened={openedView} onClose={closeView} title="Driver Details" size="xl" centered>
//         <Card withBorder>
//           <Stack spacing="md">
//             <Title order={3} align="center">Driver Profile</Title>
//             <Center>
//               <Avatar
//                 src={viewDriverData?.avatar || "https://via.placeholder.com/150"}
//                 size={120}
//                 radius={999}
//                 alt="Driver"
//               />
//             </Center>
//             <Divider label="Basic Information" labelPosition="center" />
//             <Grid gutter="md">
//               <Grid.Col span={6}><Text><IconUser size={16} /> <strong>Name:</strong> {viewDriverData?.driverName || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><IconMail size={16} /> <strong>Email:</strong> {viewDriverData?.email || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><IconPhone size={16} /> <strong>Phone:</strong> {viewDriverData?.phone || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Status:</strong> <Badge color={viewDriverData?.driverStatus === "Active" ? "green" : "red"}>{viewDriverData?.driverStatus || "N/A"}</Badge></Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Gender:</strong> {viewDriverData?.gender || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>DOB:</strong> {viewDriverData?.dateOfBirth || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Marital Status:</strong> {viewDriverData?.maritalStatus || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Blood Group:</strong> <Badge color="red">{viewDriverData?.bloodGroup || "N/A"}</Badge></Text></Grid.Col>
//             </Grid>
//             <Divider label="Address" labelPosition="center" />
//             <Grid gutter="md">
//               <Grid.Col span={12}><Text><IconMapPin size={16} /> <strong>Address:</strong> {viewDriverData?.address || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>City:</strong> {viewDriverData?.city || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>State:</strong> {viewDriverData?.state || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Postal Code:</strong> {viewDriverData?.postalCode || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Country:</strong> {viewDriverData?.country || "N/A"}</Text></Grid.Col>
//             </Grid>
//             <Divider label="License Details" labelPosition="center" />
//             <Grid gutter="md">
//               <Grid.Col span={6}><Text><IconLicense size={16} /> <strong>License No:</strong> {viewDriverData?.licenseNumber || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Type:</strong> {viewDriverData?.licenseType || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Authority:</strong> {viewDriverData?.licenseAuthority || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Issued:</strong> {viewDriverData?.licenseIssued || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Expires:</strong> {viewDriverData?.licenseExpires || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Endorsements:</strong> {viewDriverData?.endorsements || "N/A"}</Text></Grid.Col>
//             </Grid>
//             <Divider label="Employment Info" labelPosition="center" />
//             <Grid gutter="md">
//               <Grid.Col span={6}><Text><strong>Employment Type:</strong> {viewDriverData?.employmentType || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Depot:</strong> {viewDriverData?.assignedDepot || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Driver Code:</strong> {viewDriverData?.driverCode || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Joined On:</strong> {viewDriverData?.joinedOn || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Experience:</strong> {viewDriverData?.experience || "N/A"}</Text></Grid.Col>
//             </Grid>
//             <Divider label="Operational Info" labelPosition="center" />
//             <Grid gutter="md">
//               <Grid.Col span={6}><Text><IconCar size={16} /> <strong>Vehicles:</strong> {viewDriverData?.vehicles || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><IconHeartbeat size={16} /> <strong>Medical Certificate:</strong> {viewDriverData?.medicalCertificate || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Background Check:</strong> {viewDriverData?.backgroundCheck || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Insurance:</strong> {viewDriverData?.insurance || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Certifications:</strong> {viewDriverData?.certifications || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Incident History:</strong> {viewDriverData?.incidentHistory || "N/A"}</Text></Grid.Col>
//             </Grid>
//             <Divider label="Additional Info" labelPosition="center" />
//             <Text><strong>Languages:</strong> {viewDriverData?.languages || "N/A"}</Text>
//           </Stack>
//         </Card>
//       </Modal>
//     </div>
//   );
// };

// export default DriverTable;


// import { useNavigate } from "react-router-dom";
// import { useDisclosure, useViewportSize } from "@mantine/hooks";
// import { notifications } from "@mantine/notifications";
// import {
//   ActionIcon, Button, Center, Container, Grid, Group, Modal, Pagination,
//   Paper, ScrollArea, Table, Text, Title, Tooltip, Card, Divider, TextInput
// } from "@mantine/core";
// import { Badge, Stack, Avatar } from '@mantine/core';
// import { IconMail, IconPhone, IconLicense, IconMapPin, IconUser, IconCar, IconHeartbeat } from '@tabler/icons-react';
// import { useMemo, useState, useEffect } from "react";
// import {
//   IconEdit, IconEye, IconTrash, IconCheck
// } from "@tabler/icons-react";
// import EditDriverDetailForm from "../../Forms/DriverManagementForm/EditDriverDetailForm";
// import SearchFilterSort from "../../SearchAndFilters/SearchAndFilters";
// import ExportButton from "../../Button/ExportButton";
// import axios from "axios";

// const TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJzYWtzaGlrYWxlODI3QGdtYWlsLmNvbSIsInVzZXJJZCI6MSwicm9sZSI6IkNBUlJJRVIiLCJpYXQiOjE3NDY0MTkxOTAsImV4cCI6MTc0NjUwNTU5MH0.DlULEkFEd5ZRE9rbAA2VMRIuF2f-352PSWyPyCnBv5I";

// const DriverTable = () => {
//   const navigate = useNavigate();
//   const [sortedData, setSortedData] = useState([]);
//   const [sortField] = useState("driverName");
//   const [opened, { open, close }] = useDisclosure(false);
//   const [openedEdit, { open: openEdit, close: closeEdit }] = useDisclosure(false);
//   const [openedView, { open: openView, close: closeView }] = useDisclosure(false);
//   const [openedOtp, { open: openOtp, close: closeOtp }] = useDisclosure(false);
//   const [DelId, setDelId] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [editDriverData, setEditDriverData] = useState(null);
//   const [viewDriverData, setViewDriverData] = useState(null);
//   const [otp, setOtp] = useState("");
//   const [otpDriverId, setOtpDriverId] = useState(null);
//   const [isOtpVerified, setIsOtpVerified] = useState(false);
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 6;

//   const { width } = useViewportSize();
//   const contentWidth = width > 768 ? null : width - 40;

//   // Fetch drivers from API
//   const fetchDrivers = async () => {
//     try {
//       const response = await axios.get("http://localhost:9090/carrier/drivers");
//       setSortedData(response.data);
//     } catch (error) {
//       console.error("Error fetching drivers:", error);
//       notifications.show({
//         title: "Error",
//         message: "Failed to fetch drivers",
//         color: "red",
//       });
//     }
//   };

//   // Fetch driver details for view
//   const fetchDriverDetails = async (id) => {
//     try {
//       const response = await axios.get(`http://localhost:9090/carrier/drivers/${id}`);
//       setViewDriverData(response.data);
//       openView();
//     } catch (error) {
//       console.error("Error fetching driver details:", error);
//       notifications.show({
//         title: "Error",
//         message: "Failed to fetch driver details",
//         color: "red",
//       });
//     }
//   };

//   // Initiate OTP
//   const sendOtp = async (id) => {
//     setLoading(true);
//     const idNotification = notifications.show({
//       loading: true,
//       title: "Sending OTP",
//       message: "Sending OTP to driver...",
//       autoClose: false,
//       withCloseButton: false,
//     });

//     try {
//       await axios.post(`http://localhost:9090/carrier/drivers/${id}/initiate-update`);
//       notifications.update({
//         id: idNotification,
//         title: "Success",
//         message: "OTP sent successfully. Please enter the OTP.",
//         icon: <IconCheck size={18} />,
//         loading: false,
//         autoClose: 2000,
//       });
//       setOtpDriverId(id);
//       setLoading(false);
//       openOtp();
//     } catch (error) {
//       console.error("Error sending OTP:", error);
//       notifications.update({
//         id: idNotification,
//         title: "Error",
//         message: "Failed to send OTP",
//         color: "red",
//         loading: false,
//         autoClose: 2000,
//       });
//       setLoading(false);
//     }
//   };

//   // Verify OTP
//   const verifyOtp = async () => {
//     setLoading(true);
//     const idNotification = notifications.show({
//       loading: true,
//       title: "Verifying OTP",
//       message: "Please wait while we verify the OTP...",
//       autoClose: false,
//       withCloseButton: false,
//     });

//     try {
//       await axios.post(`http://localhost:9090/carrier/drivers/${otpDriverId}/verify-otp?otp=${otp}`);
//       notifications.update({
//         id: idNotification,
//         title: "Success",
//         message: "OTP verified successfully",
//         icon: <IconCheck size={18} />,
//         loading: false,
//         autoClose: 1000,
//       });
//       setIsOtpVerified(true);
//       setLoading(false);
//       closeOtp();
//     } catch (error) {
//       console.error("Error verifying OTP:", error);
//       notifications.update({
//         id: idNotification,
//         title: "Error",
//         message: "Invalid or expired OTP",
//         color: "red",
//         loading: false,
//         autoClose: 2000,
//       });
//       setLoading(false);
//     }
//   };

//   // Handle form submission with update API
//   const handleFormSubmit = async (updatedData) => {
//     if (!isOtpVerified) {
//       notifications.show({
//         title: "Error",
//         message: "Please verify OTP before saving changes",
//         color: "red",
//       });
//       return;
//     }

//     setLoading(true);
//     const idNotification = notifications.show({
//       loading: true,
//       title: "Updating Driver",
//       message: "Saving driver details...",
//       autoClose: false,
//       withCloseButton: false,
//     });

//     try {
//       await axios.put(`http://localhost:9090/carrier/drivers/${otpDriverId}/update`, updatedData);
//       notifications.update({
//         id: idNotification,
//         title: "Success",
//         message: "Driver updated successfully",
//         icon: <IconCheck size={18} />,
//         loading: false,
//         autoClose: 1000,
//       });
//       fetchDrivers();
//       setIsOtpVerified(false);
//       setOtpDriverId(null);
//       closeEdit();
//     } catch (error) {
//       console.error("Error updating driver:", error);
//       notifications.update({
//         id: idNotification,
//         title: "Error",
//         message: "Failed to update driver",
//         color: "red",
//         loading: false,
//         autoClose: 2000,
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Fetch drivers on component mount
//   useEffect(() => {
//     fetchDrivers();
//   }, []);

//   const handleDelete = (id) => {
//     setDelId(id);
//     open();
//   };

//   const handleView = (id) => {
//     fetchDriverDetails(id);
//   };

//   const handleEdit = (item) => {
//     setEditDriverData(item);
//     setOtpDriverId(item.id);
//     setIsOtpVerified(false); // Reset OTP verification status
//     openEdit();
//   };

//   const deleteDriver = async () => {
//     setLoading(true);
//     const id = notifications.show({
//       loading: true,
//       title: "Loading",
//       message: "Deleting Driver!",
//       autoClose: false,
//       withCloseButton: false,
//     });

//     try {
//       await axios.delete(`http://localhost:9090/carrier/drivers/${DelId}`);
//       notifications.update({
//         id,
//         title: "Success",
//         message: "Driver Deleted Successfully",
//         icon: <IconCheck size={18} />,
//         loading: false,
//         autoClose: 1000,
//       });
//       fetchDrivers();
//       setLoading(false);
//       close();
//     } catch (error) {
//       notifications.update({
//         id,
//         title: "Error",
//         message: "Failed to delete driver",
//         color: "red",
//         loading: false,
//         autoClose: 2000,
//       });
//       setLoading(false);
//       close();
//     }
//   };

//   const columns = [
//     { label: "Driver ID", accessor: "id" },
//     { label: "Driver Name", accessor: "driverName" },
//     { label: "Email", accessor: "email" },
//     { label: "Driver Status", accessor: "driverStatus" },
//     { label: "License Number", accessor: "licenseNumber" },
//     { label: "License Type", accessor: "licenseType" },
//     { label: "Assigned Depot", accessor: "assignedDepot" },
//     { label: "Date Of Birth", accessor: "dateOfBirth" },
//     { label: "Actions", accessor: "actions" },
//   ];

//   const [filterOptions] = useState([
//     { value: "driverName", label: "Driver Name" },
//     { value: "licenseType", label: "License Type" },
//     { value: "assignedDepot", label: "Assigned Depot" },
//   ]);

//   const paginatedData = useMemo(() => {
//     const startIndex = (currentPage - 1) * itemsPerPage;
//     return sortedData.slice(startIndex, startIndex + itemsPerPage);
//   }, [sortedData, currentPage]);

//   return (
//     <div>
//       <Paper shadow="xs" padding="md" pt={20}>
//         <Container w={'100%'} fluid>
//           <Grid>
//             <Grid.Col span={12} style={{ display: "flex", justifyContent: "flex-end" }}>
//               <ExportButton data={sortedData} fileName="driver_data.xlsx" />
//             </Grid.Col>
//           </Grid>

//           <SearchFilterSort
//             elements={sortedData}
//             setSortedData={setSortedData}
//             filterOptions={filterOptions}
//             sortField={sortField}
//           />

//           <ScrollArea w={contentWidth}>
//             <Table striped highlightOnHover withTableBorder withColumnBorders mt="20px">
//               <Table.Thead>
//                 <Table.Tr>
//                   {columns.map((column) => (
//                     <Table.Th key={column.accessor}>{column.label}</Table.Th>
//                   ))}
//                 </Table.Tr>
//               </Table.Thead>
//               <Table.Tbody>
//                 {paginatedData.map((item) => (
//                   <Table.Tr key={item.id}>
//                     <Table.Td>{item.id}</Table.Td>
//                     <Table.Td>{item.driverName}</Table.Td>
//                     <Table.Td>{item.email}</Table.Td>
//                     <Table.Td>{item.driverStatus}</Table.Td>
//                     <Table.Td>{item.licenseNumber}</Table.Td>
//                     <Table.Td>{item.licenseType}</Table.Td>
//                     <Table.Td>{item.assignedDepot}</Table.Td>
//                     <Table.Td>{item.dateOfBirth}</Table.Td>
//                     <Table.Td>
//                       <Group gap="sm">
//                         <Tooltip label="Edit">
//                           <ActionIcon
//                             onClick={() => handleEdit(item)}
//                             variant="light"
//                             loading={loading}
//                           >
//                             <IconEdit />
//                           </ActionIcon>
//                         </Tooltip>
//                         <Tooltip label="View">
//                           <ActionIcon variant="light" onClick={() => handleView(item.id)}>
//                             <IconEye />
//                           </ActionIcon>
//                         </Tooltip>
//                         <Tooltip label="Delete">
//                           <ActionIcon color="red" variant="light" onClick={() => handleDelete(item.id)}>
//                             <IconTrash />
//                           </ActionIcon>
//                         </Tooltip>
//                       </Group>
//                     </Table.Td>
//                   </Table.Tr>
//                 ))}
//               </Table.Tbody>
//             </Table>
//           </ScrollArea>

//           <Center mt="md">
//             <Pagination
//               total={Math.ceil(sortedData.length / itemsPerPage)}
//               value={currentPage}
//               onChange={setCurrentPage}
//             />
//           </Center>
//         </Container>
//       </Paper>

//       {/* Delete Modal */}
//       <Modal opened={opened} onClose={close} title="Delete Driver" centered>
//         <Text>Are you sure you want to delete this driver?</Text>
//         <Group position="right" mt="md">
//           <Button variant="outline" onClick={close}>Cancel</Button>
//           <Button color="red" onClick={deleteDriver}>Delete</Button>
//         </Group>
//       </Modal>

//       {/* OTP Verification Modal */}
//       <Modal opened={openedOtp} onClose={closeOtp} title="Verify OTP" centered>
//         <Text>Enter the OTP sent to the driver's registered contact.</Text>
//         <TextInput
//           label="OTP"
//           placeholder="Enter OTP"
//           value={otp}
//           onChange={(event) => setOtp(event.currentTarget.value)}
//           mt="md"
//         />
//         <Group position="right" mt="md">
//           <Button variant="outline" onClick={closeOtp}>Cancel</Button>
//           <Button onClick={verifyOtp} disabled={!otp || loading}>Verify</Button>
//         </Group>
//       </Modal>

//       {/* Edit Modal */}
//       <Modal opened={openedEdit} onClose={closeEdit} title="Edit Driver" size={'75vw'}>
//         <EditDriverDetailForm
//           onClose={closeEdit}
//           driverData={editDriverData}
//           onSubmit={handleFormSubmit}
//           sendOtp={() => sendOtp(otpDriverId)}
//           isOtpVerified={isOtpVerified}
//         />
//       </Modal>

//       {/* View Modal with Styled Layout */}
//       <Modal opened={openedView} onClose={closeView} title="Driver Details" size="xl" centered>
//         <Card withBorder>
//           <Stack spacing="md">
//             <Title order={3} align="center">Driver Profile</Title>
//             <Center>
//               <Avatar
//                 src={viewDriverData?.avatar || "https://via.placeholder.com/150"}
//                 size={120}
//                 radius={999}
//                 alt="Driver"
//               />
//             </Center>
//             <Divider label="Basic Information" labelPosition="center" />
//             <Grid gutter="md">
//               <Grid.Col span={6}><Text><IconUser size={16} /> <strong>Name:</strong> {viewDriverData?.driverName || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><IconMail size={16} /> <strong>Email:</strong> {viewDriverData?.email || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><IconPhone size={16} /> <strong>Phone:</strong> {viewDriverData?.phone || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Status:</strong> <Badge color={viewDriverData?.driverStatus === "Active" ? "green" : "red"}>{viewDriverData?.driverStatus || "N/A"}</Badge></Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Gender:</strong> {viewDriverData?.gender || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>DOB:</strong> {viewDriverData?.dateOfBirth || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Marital Status:</strong> {viewDriverData?.maritalStatus || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Blood Group:</strong> <Badge color="red">{viewDriverData?.bloodGroup || "N/A"}</Badge></Text></Grid.Col>
//             </Grid>
//             <Divider label="Address" labelPosition="center" />
//             <Grid gutter="md">
//               <Grid.Col span={12}><Text><IconMapPin size={16} /> <strong>Address:</strong> {viewDriverData?.address || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>City:</strong> {viewDriverData?.city || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>State:</strong> {viewDriverData?.state || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Postal Code:</strong> {viewDriverData?.postalCode || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Country:</strong> {viewDriverData?.country || "N/A"}</Text></Grid.Col>
//             </Grid>
//             <Divider label="License Details" labelPosition="center" />
//             <Grid gutter="md">
//               <Grid.Col span={6}><Text><IconLicense size={16} /> <strong>License No:</strong> {viewDriverData?.licenseNumber || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Type:</strong> {viewDriverData?.licenseType || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Authority:</strong> {viewDriverData?.licenseAuthority || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Issued:</strong> {viewDriverData?.licenseIssued || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Expires:</strong> {viewDriverData?.licenseExpires || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Endorsements:</strong> {viewDriverData?.endorsements || "N/A"}</Text></Grid.Col>
//             </Grid>
//             <Divider label="Employment Info" labelPosition="center" />
//             <Grid gutter="md">
//               <Grid.Col span={6}><Text><strong>Employment Type:</strong> {viewDriverData?.employmentType || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Depot:</strong> {viewDriverData?.assignedDepot || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Driver Code:</strong> {viewDriverData?.driverCode || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Joined On:</strong> {viewDriverData?.joinedOn || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Experience:</strong> {viewDriverData?.experience || "N/A"}</Text></Grid.Col>
//             </Grid>
//             <Divider label="Operational Info" labelPosition="center" />
//             <Grid gutter="md">
//               <Grid.Col span={6}><Text><IconCar size={16} /> <strong>Vehicles:</strong> {viewDriverData?.vehicles || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><IconHeartbeat size={16} /> <strong>Medical Certificate:</strong> {viewDriverData?.medicalCertificate || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Background Check:</strong> {viewDriverData?.backgroundCheck || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Insurance:</strong> {viewDriverData?.insurance || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Certifications:</strong> {viewDriverData?.certifications || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text><strong>Incident History:</strong> {viewDriverData?.incidentHistory || "N/A"}</Text></Grid.Col>
//             </Grid>
//             <Divider label="Additional Info" labelPosition="center" />
//             <Text><strong>Languages:</strong> {viewDriverData?.languages || "N/A"}</Text>
//           </Stack>
//         </Card>
//       </Modal>
//     </div>
//   );
// };

// export default DriverTable;

import { useNavigate } from "react-router-dom";
import { useDisclosure, useViewportSize } from "@mantine/hooks";
import { notifications } from "@mantine/notifications";
import {
  ActionIcon, Button, Center, Container, Grid, Group, Modal, Pagination,
  Paper, ScrollArea, Table, Text, Title, Tooltip, Card, Divider, TextInput
} from "@mantine/core";
import { Badge, Stack, Avatar } from '@mantine/core';
import { IconMail, IconPhone, IconLicense, IconMapPin, IconUser, IconCar, IconHeartbeat } from '@tabler/icons-react';
import { useMemo, useState, useEffect } from "react";
import {
  IconEdit, IconEye, IconTrash, IconCheck
} from "@tabler/icons-react";
import EditDriverDetailForm from "../../Forms/DriverManagementForm/EditDriverDetailForm";
import SearchFilterSort from "../../SearchAndFilters/SearchAndFilters";
import ExportButton from "../../Button/ExportButton";
import axios from "axios";

const TOKEN = localStorage.getItem('authToken');
// const TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ2aWthczFAbWFpbGluYXRvci5jb20iLCJ1c2VySWQiOjcsInJvbGUiOiJDQVJSSUVSIiwiaWF0IjoxNzQ3ODIxNzEwLCJleHAiOjE3NDc5MDgxMTB9.wZAJODWlMC6Rjo6glF4pVhJEzOaaXcYS361x-aX6f7A";
const DriverTable = () => {
  const navigate = useNavigate();
  const [sortedData, setSortedData] = useState([]);
  const [sortField] = useState("driverName");
  const [opened, { open, close }] = useDisclosure(false);
  const [openedEdit, { open: openEdit, close: closeEdit }] = useDisclosure(false);
  const [openedView, { open: openView, close: closeView }] = useDisclosure(false);
  const [openedOtp, { open: openOtp, close: closeOtp }] = useDisclosure(false);
  const [DelId, setDelId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [editDriverData, setEditDriverData] = useState(null);
  const [viewDriverData, setViewDriverData] = useState(null);
  const [otp, setOtp] = useState("");
  const [otpDriverId, setOtpDriverId] = useState(null);
  const [isOtpVerified, setIsOtpVerified] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const { width } = useViewportSize();
  const contentWidth = width > 768 ? null : width - 40;

  // Fetch drivers from API
  const fetchDrivers = async () => {
    try {
      // const response = await axios.get("http://localhost:9090/carrier/drivers", {
      const response = await axios.get("http://localhost:9090/carrier/drivers/all", {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      });
      setSortedData(response.data);
    } catch (error) {
      console.error("Error fetching drivers:", error);
      notifications.show({
        title: "Error",
        message: "Failed to fetch drivers",
        color: "red",
      });
    }
  };

  // Fetch driver details for view
  const fetchDriverDetails = async (id) => {
    try {
      const response = await axios.get(`http://localhost:9090/carrier/drivers/${id}`, {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      });
      setViewDriverData(response.data);
      openView();
    } catch (error) {
      console.error("Error fetching driver details:", error);
      notifications.show({
        title: "Error",
        message: "Failed to fetch driver details",
        color: "red",
      });
    }
  };

  // Initiate OTP
  const sendOtp = async (id) => {
    setLoading(true);
    const idNotification = notifications.show({
      loading: true,
      title: "Sending OTP",
      message: "Sending OTP to driver...",
      autoClose: false,
      withCloseButton: false,
    });

    try {
      await axios.post(`http://localhost:9090/carrier/drivers/${id}/initiate-update`, null, {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      });
      notifications.update({
        id: idNotification,
        title: "Success",
        message: "OTP sent successfully. Please enter the OTP.",
        icon: <IconCheck size={18} />,
        loading: false,
        autoClose: 2000,
      });
      setOtpDriverId(id);
      setLoading(false);
      openOtp();
    } catch (error) {
      console.error("Error sending OTP:", error);
      notifications.update({
        id: idNotification,
        title: "Error",
        message: "Failed to send OTP",
        color: "red",
        loading: false,
        autoClose: 2000,
      });
      setLoading(false);
    }
  };

  // Verify OTP
  const verifyOtp = async () => {
    setLoading(true);
    const idNotification = notifications.show({
      loading: true,
      title: "Verifying OTP",
      message: "Please wait while we verify the OTP...",
      autoClose: false,
      withCloseButton: false,
    });

    try {
      await axios.post(`http://localhost:9090/carrier/drivers/${otpDriverId}/verify-otp?otp=${otp}`, null, {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      });
      notifications.update({
        id: idNotification,
        title: "Success",
        message: "OTP verified successfully",
        icon: <IconCheck size={18} />,
        loading: false,
        autoClose: 1000,
      });
      setIsOtpVerified(true);
      setLoading(false);
      closeOtp();
    } catch (error) {
      console.error("Error verifying OTP:", error);
      notifications.update({
        id: idNotification,
        title: "Error",
        message: "Invalid or expired OTP",
        color: "red",
        loading: false,
        autoClose: 2000,
      });
      setLoading(false);
    }
  };

  // Handle form submission with update API
  const handleFormSubmit = async (updatedData) => {
    if (!isOtpVerified) {
      notifications.show({
        title: "Error",
        message: "Please verify OTP before saving changes",
        color: "red",
      });
      return;
    }

    setLoading(true);
    const idNotification = notifications.show({
      loading: true,
      title: "Updating Driver",
      message: "Saving driver details...",
      autoClose: false,
      withCloseButton: false,
    });

    try {
      await axios.put(`http://localhost:9090/carrier/drivers/${otpDriverId}/update`, updatedData, {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      });
      notifications.update({
        id: idNotification,
        title: "Success",
        message: "Driver updated successfully",
        icon: <IconCheck size={18} />,
        loading: false,
        autoClose: 1000,
      });
      fetchDrivers();
      setIsOtpVerified(false);
      setOtpDriverId(null);
      closeEdit();
    } catch (error) {
      console.error("Error updating driver:", error);
      notifications.update({
        id: idNotification,
        title: "Error",
        message: "Failed to update driver",
        color: "red",
        loading: false,
        autoClose: 2000,
      });
    } finally {
      setLoading(false);
    }
  };

  // Fetch drivers on component mount
  useEffect(() => {
    fetchDrivers();
  }, []);

  const handleDelete = (id) => {
    setDelId(id);
    open();
  };

  const handleView = (id) => {
    fetchDriverDetails(id);
  };

  const handleEdit = (item) => {
    setEditDriverData(item);
    setOtpDriverId(item.id);
    setIsOtpVerified(false); // Reset OTP verification status
    openEdit();
  };

  const deleteDriver = async () => {
    setLoading(true);
    const id = notifications.show({
      loading: true,
      title: "Loading",
      message: "Deleting Driver!",
      autoClose: false,
      withCloseButton: false,
    });

    try {
      await axios.delete(`http://localhost:9090/carrier/drivers/${DelId}`, {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      });
      notifications.update({
        id,
        title: "Success",
        message: "Driver Deleted Successfully",
        icon: <IconCheck size={18} />,
        loading: false,
        autoClose: 1000,
      });
      fetchDrivers();
      setLoading(false);
      close();
    } catch (error) {
      notifications.update({
        id,
        title: "Error",
        message: "Failed to delete driver",
        color: "red",
        loading: false,
        autoClose: 2000,
      });
      setLoading(false);
      close();
    }
  };

  const columns = [
    { label: "Driver ID", accessor: "id" },
    { label: "Driver Name", accessor: "driverName" },
    { label: "Email", accessor: "email" },
    { label: "Driver Status", accessor: "driverStatus" },
    { label: "License Number", accessor: "licenseNumber" },
    { label: "License Type", accessor: "licenseType" },
    { label: "Assigned Depot", accessor: "assignedDepot" },
    { label: "Date Of Birth", accessor: "dateOfBirth" },
    { label: "Actions", accessor: "actions" },
  ];

  const [filterOptions] = useState([
    { value: "driverName", label: "Driver Name" },
    { value: "licenseType", label: "License Type" },
    { value: "assignedDepot", label: "Assigned Depot" },
  ]);

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return sortedData.slice(startIndex, startIndex + itemsPerPage);
  }, [sortedData, currentPage]);

  return (
    <div>
      <Paper shadow="xs" padding="md" pt={20}>
        <Container w={'100%'} fluid>
          <Grid>
            <Grid.Col span={12} style={{ display: "flex", justifyContent: "flex-end" }}>
              <ExportButton data={sortedData} fileName="driver_data.xlsx" />
            </Grid.Col>
          </Grid>

          <SearchFilterSort
            elements={sortedData}
            setSortedData={setSortedData}
            filterOptions={filterOptions}
            sortField={sortField}
          />

          <ScrollArea w={contentWidth}>
            <Table striped highlightOnHover withTableBorder withColumnBorders mt="20px">
              <Table.Thead>
                <Table.Tr>
                  {columns.map((column) => (
                    <Table.Th key={column.accessor}>{column.label}</Table.Th>
                  ))}
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {paginatedData.map((item) => (
                  <Table.Tr key={item.id}>
                    <Table.Td>{item.id}</Table.Td>
                    <Table.Td>{item.driverName}</Table.Td>
                    <Table.Td>{item.email}</Table.Td>
                    <Table.Td>{item.driverStatus}</Table.Td>
                    <Table.Td>{item.licenseNumber}</Table.Td>
                    <Table.Td>{item.licenseType}</Table.Td>
                    <Table.Td>{item.assignedDepot}</Table.Td>
                    <Table.Td>{item.dateOfBirth}</Table.Td>
                    <Table.Td>
                      <Group gap="sm">
                        <Tooltip label="Edit">
                          <ActionIcon
                            onClick={() => handleEdit(item)}
                            variant="light"
                            loading={loading}
                          >
                            <IconEdit />
                          </ActionIcon>
                        </Tooltip>
                        <Tooltip label="View">
                          <ActionIcon variant="light" onClick={() => handleView(item.id)}>
                            <IconEye />
                          </ActionIcon>
                        </Tooltip>
                        <Tooltip label="Delete">
                          <ActionIcon color="red" variant="light" onClick={() => handleDelete(item.id)}>
                            <IconTrash />
                          </ActionIcon>
                        </Tooltip>
                      </Group>
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </ScrollArea>

          <Center mt="md">
            <Pagination
              total={Math.ceil(sortedData.length / itemsPerPage)}
              value={currentPage}
              onChange={setCurrentPage}
            />
          </Center>
        </Container>
      </Paper>

      {/* Delete Modal */}
      <Modal opened={opened} onClose={close} title="Delete Driver" centered>
        <Text>Are you sure you want to delete this driver?</Text>
        <Group position="right" mt="md">
          <Button variant="outline" onClick={close}>Cancel</Button>
          <Button color="red" onClick={deleteDriver}>Delete</Button>
        </Group>
      </Modal>

      {/* OTP Verification Modal */}
      <Modal opened={openedOtp} onClose={closeOtp} title="Verify OTP" centered>
        <Text>Enter the OTP sent to the driver's registered contact.</Text>
        <TextInput
          label="OTP"
          placeholder="Enter OTP"
          value={otp}
          onChange={(event) => setOtp(event.currentTarget.value)}
          mt="md"
        />
        <Group position="right" mt="md">
          <Button variant="outline" onClick={closeOtp}>Cancel</Button>
          <Button onClick={verifyOtp} disabled={!otp || loading}>Verify</Button>
        </Group>
      </Modal>

      {/* Edit Modal */}
      <Modal opened={openedEdit} onClose={closeEdit} title="Edit Driver" size={'75vw'}>
        <EditDriverDetailForm
          onClose={closeEdit}
          driverData={editDriverData}
          onSubmit={handleFormSubmit}
          sendOtp={() => sendOtp(otpDriverId)}
          isOtpVerified={isOtpVerified}
        />
      </Modal>

      {/* View Modal with Styled Layout */}
      <Modal opened={openedView} onClose={closeView} title="Driver Details" size="xl" centered>
        <Card withBorder>
          <Stack spacing="md">
            <Title order={3} align="center">Driver Profile</Title>
            <Center>
              <Avatar
                src={viewDriverData?.avatar || "https://via.placeholder.com/150"}
                size={120}
                radius={999}
                alt="Driver"
              />
            </Center>
            <Divider label="Basic Information" labelPosition="center" />
            <Grid gutter="md">
              <Grid.Col span={6}><Text><IconUser size={16} /> <strong>Name:</strong> {viewDriverData?.driverName || "N/A"}</Text></Grid.Col>
              <Grid.Col span={6}><Text><IconMail size={16} /> <strong>Email:</strong> {viewDriverData?.email || "N/A"}</Text></Grid.Col>
              <Grid.Col span={6}><Text><IconPhone size={16} /> <strong>Phone:</strong> {viewDriverData?.phone || "N/A"}</Text></Grid.Col>
              <Grid.Col span={6}><Text><strong>Status:</strong> <Badge color={viewDriverData?.driverStatus === "Active" ? "green" : "red"}>{viewDriverData?.driverStatus || "N/A"}</Badge></Text></Grid.Col>
              <Grid.Col span={6}><Text><strong>Gender:</strong> {viewDriverData?.gender || "N/A"}</Text></Grid.Col>
              <Grid.Col span={6}><Text><strong>DOB:</strong> {viewDriverData?.dateOfBirth || "N/A"}</Text></Grid.Col>
              <Grid.Col span={6}><Text><strong>Marital Status:</strong> {viewDriverData?.maritalStatus || "N/A"}</Text></Grid.Col>
              <Grid.Col span={6}><Text><strong>Blood Group:</strong> <Badge color="red">{viewDriverData?.bloodGroup || "N/A"}</Badge></Text></Grid.Col>
            </Grid>
            <Divider label="Address" labelPosition="center" />
            <Grid gutter="md">
              <Grid.Col span={12}><Text><IconMapPin size={16} /> <strong>Address:</strong> {viewDriverData?.address || "N/A"}</Text></Grid.Col>
              <Grid.Col span={6}><Text><strong>City:</strong> {viewDriverData?.city || "N/A"}</Text></Grid.Col>
              <Grid.Col span={6}><Text><strong>State:</strong> {viewDriverData?.state || "N/A"}</Text></Grid.Col>
              <Grid.Col span={6}><Text><strong>Postal Code:</strong> {viewDriverData?.postalCode || "N/A"}</Text></Grid.Col>
              <Grid.Col span={6}><Text><strong>Country:</strong> {viewDriverData?.country || "N/A"}</Text></Grid.Col>
            </Grid>
            <Divider label="License Details" labelPosition="center" />
            <Grid gutter="md">
              <Grid.Col span={6}><Text><IconLicense size={16} /> <strong>License No:</strong> {viewDriverData?.licenseNumber || "N/A"}</Text></Grid.Col>
              <Grid.Col span={6}><Text><strong>Type:</strong> {viewDriverData?.licenseType || "N/A"}</Text></Grid.Col>
              <Grid.Col span={6}><Text><strong>Authority:</strong> {viewDriverData?.licenseAuthority || "N/A"}</Text></Grid.Col>
              <Grid.Col span={6}><Text><strong>Issued:</strong> {viewDriverData?.licenseIssued || "N/A"}</Text></Grid.Col>
              <Grid.Col span={6}><Text><strong>Expires:</strong> {viewDriverData?.licenseExpires || "N/A"}</Text></Grid.Col>
              <Grid.Col span={6}><Text><strong>Endorsements:</strong> {viewDriverData?.endorsements || "N/A"}</Text></Grid.Col>
            </Grid>
            <Divider label="Employment Info" labelPosition="center" />
            <Grid gutter="md">
              <Grid.Col span={6}><Text><strong>Employment Type:</strong> {viewDriverData?.employmentType || "N/A"}</Text></Grid.Col>
              <Grid.Col span={6}><Text><strong>Depot:</strong> {viewDriverData?.assignedDepot || "N/A"}</Text></Grid.Col>
              <Grid.Col span={6}><Text><strong>Driver Code:</strong> {viewDriverData?.driverCode || "N/A"}</Text></Grid.Col>
              <Grid.Col span={6}><Text><strong>Joined On:</strong> {viewDriverData?.joinedOn || "N/A"}</Text></Grid.Col>
              <Grid.Col span={6}><Text><strong>Experience:</strong> {viewDriverData?.experience || "N/A"}</Text></Grid.Col>
            </Grid>
            <Divider label="Operational Info" labelPosition="center" />
            <Grid gutter="md">
              <Grid.Col span={6}><Text><IconCar size={16} /> <strong>Vehicles:</strong> {viewDriverData?.vehicles || "N/A"}</Text></Grid.Col>
              <Grid.Col span={6}><Text><IconHeartbeat size={16} /> <strong>Medical Certificate:</strong> {viewDriverData?.medicalCertificate || "N/A"}</Text></Grid.Col>
              <Grid.Col span={6}><Text><strong>Background Check:</strong> {viewDriverData?.backgroundCheck || "N/A"}</Text></Grid.Col>
              <Grid.Col span={6}><Text><strong>Insurance:</strong> {viewDriverData?.insurance || "N/A"}</Text></Grid.Col>
              <Grid.Col span={6}><Text><strong>Certifications:</strong> {viewDriverData?.certifications || "N/A"}</Text></Grid.Col>
              <Grid.Col span={6}><Text><strong>Incident History:</strong> {viewDriverData?.incidentHistory || "N/A"}</Text></Grid.Col>
            </Grid>
            <Divider label="Additional Info" labelPosition="center" />
            <Text><strong>Languages:</strong> {viewDriverData?.languages || "N/A"}</Text>
          </Stack>
        </Card>
      </Modal>
    </div>
  );
};

export default DriverTable;