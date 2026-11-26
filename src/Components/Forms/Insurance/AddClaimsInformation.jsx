// import React, { useEffect, useState } from "react";
// import {
//   Table,
//   Paper,
//   TextInput,
//   Select,
//   Pagination,
//   Modal,
//   ActionIcon,
//   Group,
//   Tooltip,
//   Grid,
//   Button,
//   NumberInput,
//   FileInput,
// } from "@mantine/core";
// import { IconSearch, IconEye, IconTrash, IconPencil, IconEdit } from "@tabler/icons-react";

// import {
//   Text,
//   Divider,
//   Badge,
//   Anchor,
//   Stack,
//   ThemeIcon,
//   Title,
// } from "@mantine/core";
// import {
//   IconFileText,
//   IconCurrencyRupee,
//   IconUser,
// } from "@tabler/icons-react";

// const dummyClaims = [
//   {
//     vehicleNumber: "KA01AB1234",
//     claimNumber: "CLM001",
//     claimDate: "2024-04-01",
//     claimAmount: 5000,
//     claimStatus: "Pending",
//     settlementAmount: 0,
//     policyNumber: "POL001",
//     claimDescription: "Minor accident",
//     settlementDate: "",
//     driverName: "John Doe",
//     driverLicense: "DL123456",
//     driverContact: "9876543210",
//     vehicleType: "Truck",
//     vehicleCapacity: "10 tons",
//     insuranceExpiryDate: "2024-12-31",
//     paymentMode: "Bank Transfer",
//     paymentStatus: "Pending",
//     claimDocument: "claim_doc.pdf",
//   },
//   {
//     vehicleNumber: "KA03GH4567",
//     claimNumber: "CLM004",
//     claimDate: "2024-04-05",
//     claimAmount: 6200,
//     claimStatus: "Approved",
//     settlementAmount: 6000,
//     policyNumber: "POL004",
//     claimDescription: "Side mirror replacement",
//     settlementDate: "2024-04-12",
//     driverName: "Priya Kumar",
//     driverLicense: "DL654321",
//     driverContact: "9876543222",
//     vehicleType: "Mini Truck",
//     vehicleCapacity: "3 tons",
//     insuranceExpiryDate: "2025-03-15",
//     paymentMode: "Cheque",
//     paymentStatus: "Completed",
//     claimDocument: "mirror_replacement.pdf",
//   },
//   {
//     vehicleNumber: "KA07IJ7890",
//     claimNumber: "CLM005",
//     claimDate: "2024-04-06",
//     claimAmount: 10500,
//     claimStatus: "Pending",
//     settlementAmount: 0,
//     policyNumber: "POL005",
//     claimDescription: "Tire damage",
//     settlementDate: "",
//     driverName: "Arjun Rao",
//     driverLicense: "DL789654",
//     driverContact: "9876543233",
//     vehicleType: "Container",
//     vehicleCapacity: "20 tons",
//     insuranceExpiryDate: "2025-04-01",
//     paymentMode: "Online",
//     paymentStatus: "Pending",
//     claimDocument: "tire_damage.pdf",
//   },
//   {
//     vehicleNumber: "KA05CD5678",
//     claimNumber: "CLM002",
//     claimDate: "2024-04-02",
//     claimAmount: 7500,
//     claimStatus: "Approved",
//     settlementAmount: 7000,
//     policyNumber: "POL002",
//     claimDescription: "Windshield replacement",
//     settlementDate: "2024-04-10",
//     driverName: "Jane Smith",
//     driverLicense: "DL789012",
//     driverContact: "9876543211",
//     vehicleType: "Van",
//     vehicleCapacity: "5 tons",
//     insuranceExpiryDate: "2025-01-15",
//     paymentMode: "UPI",
//     paymentStatus: "Completed",
//     claimDocument: "windshield_doc.pdf",
//   },
//   {
//     vehicleNumber: "KA09EF9012",
//     claimNumber: "CLM003",
//     claimDate: "2024-04-03",
//     claimAmount: 9000,
//     claimStatus: "Rejected",
//     settlementAmount: 0,
//     policyNumber: "POL003",
//     claimDescription: "Engine issue",
//     settlementDate: "",
//     driverName: "Mark Lee",
//     driverLicense: "DL456789",
//     driverContact: "9876543212",
//     vehicleType: "Lorry",
//     vehicleCapacity: "15 tons",
//     insuranceExpiryDate: "2025-02-20",
//     paymentMode: "Cash",
//     paymentStatus: "Failed",
//     claimDocument: "engine_issue.pdf",
//   },
// ];

// const AddClaimsInformation = () => {
//   const [search, setSearch] = useState("");
//   const [sortBy, setSortBy] = useState(null);
//   const [filterStatus, setFilterStatus] = useState(null);
//   const [activePage, setPage] = useState(1);
//   const itemsPerPage = 5;

//   const [userClaims, setUserClaims] = useState(() => {
//     const stored = localStorage.getItem("userClaims");
//     return stored ? JSON.parse(stored) : [];
//   });

//   const [filteredClaims, setFilteredClaims] = useState([]);
//   const [selectedClaim, setSelectedClaim] = useState(null);
//   const [viewOpen, setViewOpen] = useState(false);
//   const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
//   const [claimToDelete, setClaimToDelete] = useState(null);
//   const [editOpen, setEditOpen] = useState(false);

//   const combinedClaims = [...dummyClaims, ...userClaims];

//   useEffect(() => {
//     localStorage.setItem("userClaims", JSON.stringify(userClaims));
//     let filtered = [...combinedClaims];

//     if (search) {
//       filtered = filtered.filter((claim) =>
//         Object.values(claim).some((val) =>
//           val?.toString().toLowerCase().includes(search.toLowerCase())
//         )
//       );
//     }

//     if (filterStatus) {
//       filtered = filtered.filter((claim) => claim.claimStatus === filterStatus);
//     }

//     if (sortBy) {
//       filtered.sort((a, b) => {
//         const valA = a[sortBy];
//         const valB = b[sortBy];

//         if (typeof valA === "number") return valA - valB;
//         if (Date.parse(valA)) return new Date(valA) - new Date(valB);
//         return valA?.localeCompare(valB);
//       });
//     }

//     setFilteredClaims(filtered);
//     setPage(1);
//   }, [search, sortBy, filterStatus, userClaims]);

//   const paginatedClaims = filteredClaims.slice(
//     (activePage - 1) * itemsPerPage,
//     activePage * itemsPerPage
//   );

//   const handleView = (claim) => {
//     setSelectedClaim(claim);
//     setViewOpen(true);
//   };

//   const handleDeleteClick = (claimNumber) => {
//     setClaimToDelete(claimNumber);
//     setConfirmDeleteOpen(true);
//   };

//   const confirmDelete = () => {
//     const updated = userClaims.filter(
//       (claim) => claim.claimNumber !== claimToDelete
//     );
//     setUserClaims(updated);
//     setConfirmDeleteOpen(false);
//   };


//   return (
//     <>
//       <Paper radius="md" pt="20" style={{ maxWidth: "1200px", margin: "0 auto", overflowX: "auto" }}>
//         <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "16px", gap: "10px" }}>
//           <TextInput
//             icon={<IconSearch size={16} />}
//             placeholder="Search claims..."
//             value={search}
//             onChange={(e) => setSearch(e.currentTarget.value)}
//             style={{ flex: "0 0 55%" }}
//           />
//           <Select
//             placeholder="Sort by"
//             data={[
//               { label: "Claim Date", value: "claimDate" },
//               { label: "Claim Amount", value: "claimAmount" },
//               { label: "Settlement Amount", value: "settlementAmount" },
//             ]}
//             value={sortBy}
//             onChange={setSortBy}
//             clearable
//             style={{ flex: "0 0 20%" }}
//           />
//           <Select
//             placeholder="Filter by Status"
//             data={["Pending", "Approved", "Rejected"]}
//             value={filterStatus}
//             onChange={setFilterStatus}
//             clearable
//             style={{ flex: "0 0 20%" }}
//           />
//         </div>

//         <div style={{ minWidth: "1000px" }}>
//           <Table withTableBorder withColumnBorders striped highlightOnHover>
//             <Table.Thead>
//               <Table.Tr>
//                 {["Vehicle No", "Claim No", "Claim Date", "Claim Amount", "Status", "Settlement Amount", "Actions"].map((header) => (
//                   <Table.Th key={header}>{header}</Table.Th>
//                 ))}
//               </Table.Tr>
//             </Table.Thead>
//             <Table.Tbody>
//               {paginatedClaims.map((claim, index) => (
//                 <Table.Tr key={index}>
//                   <Table.Td >{claim.vehicleNumber}</Table.Td>
//                   <Table.Td >{claim.claimNumber}</Table.Td>
//                   <Table.Td >{claim.claimDate}</Table.Td>
//                   <Table.Td >{claim.claimAmount}</Table.Td>
//                   <Table.Td >{claim.claimStatus}</Table.Td>
//                   <Table.Td >{claim.settlementAmount}</Table.Td>
//                   <Table.Td >
//                       <Tooltip label="Edit"
//                         position="top"
//                         arrowOffset={50}
//                         arrowSize={6}
//                         withArrow>
//                         <ActionIcon
//                           size={30}
//                           variant="light"
//                           mr={10}
//                           onClick={() => {
//                             setSelectedClaim(claim);
//                             setEditOpen(true);
//                             setViewOpen(false); // Make sure view modal doesn't open
//                           }}
//                         >
//                           <IconEdit stroke={2} />
//                         </ActionIcon>
//                       </Tooltip>
//                       <Tooltip label="View Details"
//                         position="top"
//                         arrowOffset={50}
//                         arrowSize={6}
//                         withArrow>
//                         <ActionIcon size={30}
//                           variant="light"
//                           mr={10} onClick={() => handleView(claim)}>
//                           <IconEye stroke={2} />
//                         </ActionIcon>
//                       </Tooltip>


//                       <Tooltip label="Delete"
//                         position="top"
//                         arrowOffset={50}
//                         arrowSize={6}
//                         withArrow>
//                         <ActionIcon size={30}
//                           color="red"
//                           variant="light" onClick={() => handleDeleteClick(claim.claimNumber)}>
//                           <IconTrash stroke={2} />
//                         </ActionIcon>
//                       </Tooltip>
//                       {/* {!dummyClaims.some(dc => dc.claimNumber === claim.claimNumber) && (
//                         <Tooltip label="Delete">
//                           <ActionIcon color="red" variant="light" onClick={() => handleDeleteClick(claim.claimNumber)}>
//                             <IconTrash size={18} />
//                           </ActionIcon>
//                         </Tooltip>
//                       )} */}
//                   </Table.Td>
//                 </Table.Tr>
//               ))}
//             </Table.Tbody>
//           </Table>
//         </div>
//       </Paper>

//       <div style={{ display: "flex", justifyContent: "center", marginTop: "16px" }}>
//         <Pagination
//           total={Math.ceil(filteredClaims.length / itemsPerPage)}
//           value={activePage}
//           onChange={setPage}
//         />
//       </div>

//       <Modal
//         opened={viewOpen}
//         onClose={() => setViewOpen(false)}
//         title={
//           <Group spacing="xs">
//             <ThemeIcon variant="light" radius="xl" size="lg" color="teal">
//               <IconFileText size={20} />
//             </ThemeIcon>
//             <Title order={4}>Claim Details</Title>
//           </Group>
//         }
//         size="xl"
//         centered
//         overlayProps={{ backgroundOpacity: 0.55, blur: 4 }}
//       >
//         {selectedClaim && (
//           <Paper p="lg" withBorder >
//             <Stack spacing="xl">
//               {/* Section: Basic Claim Info */}
//               <Grid>
//                 <Grid.Col span={6}>
//                   <Text size="sm" c="dimmed">Vehicle Number</Text>
//                   <Text fw={600}>{selectedClaim.vehicleNumber}</Text>
//                 </Grid.Col>
//                 <Grid.Col span={6}>
//                   <Text size="sm" c="dimmed">Policy Number</Text>
//                   <Text fw={600}>{selectedClaim.policyNumber}</Text>
//                 </Grid.Col>
//                 <Grid.Col span={6}>
//                   <Text size="sm" c="dimmed">Claim Number</Text>
//                   <Text fw={600}>{selectedClaim.claimNumber}</Text>
//                 </Grid.Col>
//                 <Grid.Col span={6}>
//                   <Text size="sm" c="dimmed">Claim Date</Text>
//                   <Text fw={600}>{selectedClaim.claimDate}</Text>
//                 </Grid.Col>
//               </Grid>

//               <Divider label="Amounts & Status" labelPosition="center" />

//               {/* Section: Amounts & Status */}
//               <Grid>
//                 <Grid.Col span={6}>
//                   <Text size="sm" c="dimmed">Claim Amount</Text>
//                   <Group spacing="xs">
//                     <IconCurrencyRupee size={16} color="green" />
//                     <Text fw={600}>{selectedClaim.claimAmount}</Text>
//                   </Group>
//                 </Grid.Col>
//                 <Grid.Col span={6}>
//                   <Text size="sm" c="dimmed">Settlement Amount</Text>
//                   <Group spacing="xs">
//                     <IconCurrencyRupee size={16} />
//                     <Text fw={600}>{selectedClaim.settlementAmount}</Text>
//                   </Group>
//                 </Grid.Col>
//                 <Grid.Col span={6}>
//                   <Text size="sm" c="dimmed">Claim Status</Text>
//                   <Badge
//                     color={selectedClaim.claimStatus === "Approved" ? "green" : "red"}
//                     variant="filled"
//                   >
//                     {selectedClaim.claimStatus}
//                   </Badge>
//                 </Grid.Col>
//                 <Grid.Col span={6}>
//                   <Text size="sm" c="dimmed">Settlement Date</Text>
//                   <Text fw={600}>{selectedClaim.settlementDate}</Text>
//                 </Grid.Col>
//               </Grid>

//               <Divider label="Vehicle & Driver Info" labelPosition="center" />

//               {/* Section: Vehicle & Driver Info */}
//               <Grid>
//                 <Grid.Col span={6}>
//                   <Text size="sm" c="dimmed">Vehicle Type</Text>
//                   <Text fw={600}>{selectedClaim.vehicleType}</Text>
//                 </Grid.Col>
//                 <Grid.Col span={6}>
//                   <Text size="sm" c="dimmed">Vehicle Capacity</Text>
//                   <Text fw={600}>{selectedClaim.vehicleCapacity}</Text>
//                 </Grid.Col>
//                 <Grid.Col span={6}>
//                   <Text size="sm" c="dimmed">Driver Name</Text>
//                   <Group spacing="xs">
//                     <IconUser size={16} />
//                     <Text fw={600}>{selectedClaim.driverName}</Text>
//                   </Group>
//                 </Grid.Col>
//                 <Grid.Col span={6}>
//                   <Text size="sm" c="dimmed">License Number</Text>
//                   <Text fw={600}>{selectedClaim.driverLicense}</Text>
//                 </Grid.Col>
//                 <Grid.Col span={6}>
//                   <Text size="sm" c="dimmed">Contact</Text>
//                   <Text fw={600}>{selectedClaim.driverContact}</Text>
//                 </Grid.Col>
//                 <Grid.Col span={6}>
//                   <Text size="sm" c="dimmed">Insurance Expiry</Text>
//                   <Text fw={600}>{selectedClaim.insuranceExpiryDate}</Text>
//                 </Grid.Col>
//               </Grid>

//               <Divider label="Payment & Document" labelPosition="center" />

//               {/* Section: Payment & Description */}
//               <Grid>
//                 <Grid.Col span={6}>
//                   <Text size="sm" c="dimmed">Payment Mode</Text>
//                   <Text fw={600}>{selectedClaim.paymentMode}</Text>
//                 </Grid.Col>
//                 <Grid.Col span={6}>
//                   <Text size="sm" c="dimmed">Payment Status</Text>
//                   <Badge
//                     color={selectedClaim.paymentStatus === "Paid" ? "green" : "orange"}
//                     variant="outline"
//                   >
//                     {selectedClaim.paymentStatus}
//                   </Badge>
//                 </Grid.Col>
//                 <Grid.Col span={12}>
//                   <Text size="sm" c="dimmed">Claim Description</Text>
//                   <Text>{selectedClaim.claimDescription}</Text>
//                 </Grid.Col>
//                 <Grid.Col span={12}>
//                   <Text size="sm" c="dimmed">Claim Document</Text>
//                   {selectedClaim.claimDocument !== "N/A" ? (
//                     <Anchor
//                       href={selectedClaim.claimDocument}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                     >
//                       <Group spacing="xs">
//                         <ThemeIcon variant="light" color="blue">
//                           <IconFileText size={16} />
//                         </ThemeIcon>
//                         <Text>View Document</Text>
//                       </Group>
//                     </Anchor>
//                   ) : (
//                     <Text c="dimmed">No document available</Text>
//                   )}
//                 </Grid.Col>
//               </Grid>
//             </Stack>
//           </Paper>
//         )}
//       </Modal>


//       <Modal opened={confirmDeleteOpen} onClose={() => setConfirmDeleteOpen(false)} title="Confirm Delete" centered>
//         <p>Are you sure you want to delete this claim?</p>
//         <Group position="right" mt="md">
//           <button onClick={() => setConfirmDeleteOpen(false)} style={cancelButtonStyle}>No</button>
//           <button onClick={confirmDelete} style={confirmButtonStyle}>Yes</button>
//         </Group>
//       </Modal>

//       <Modal size="lg" opened={editOpen} onClose={() => setEditOpen(false)} title="Edit Claim Information" centered >
//         <Grid gutter="md">
//           <Grid.Col span={6}><Select label="Vehicle Number" placeholder="Enter Vehicle Number" /></Grid.Col>
//           <Grid.Col span={6}><Select label="Policy Number" placeholder="Enter Policy Number" /></Grid.Col>
//           <Grid.Col span={6}><TextInput label="Claim Number" placeholder="Enter Claim Number" /></Grid.Col>
//           <Grid.Col span={6}><NumberInput label="Claim Amount" placeholder="Enter Claim Amount" /></Grid.Col>
//           <Grid.Col span={6}><Select label="Claim Status" placeholder="Enter Claim Status" /></Grid.Col>
//           <Grid.Col span={6}><TextInput label="Claim Description" placeholder="Enter Claim Description" /></Grid.Col>
//           <Grid.Col span={6}><NumberInput label="Settlement Amount" placeholder="Enter SettleMent Amount" /></Grid.Col>
//           <Grid.Col span={6}><TextInput label="Settlement Date" type="date" placeholder="Enter Settlement Date" /></Grid.Col>
//           <Grid.Col span={6}><TextInput label="Driver Name" placeholder="Enter Driver Name" /></Grid.Col>
//           <Grid.Col span={6}><TextInput label="Driver License Number" placeholder="Enter Driver Licence Number" /></Grid.Col>
//           <Grid.Col span={6}><TextInput label="Driver Contact" placeholder="Enter Driver Contact" /></Grid.Col>
//           <Grid.Col span={6}><Select label="Vehicle Type" placeholder="Enter Vehicle Type" /></Grid.Col>
//           <Grid.Col span={6}><NumberInput label="Vehicle Capacity (Tons)" placeholder="Enter Vehicle Capacity" /></Grid.Col>
//           <Grid.Col span={6}><TextInput label="Insurance Expiry Date" type="date" placeholder="Enter Insurance Expiry Date" /></Grid.Col>
//           <Grid.Col span={6}><Select label="Payment Mode" data={['Cash', 'Bank Transfer']} placeholder="Enter Payment Mode" /></Grid.Col>
//           <Grid.Col span={6}><Select label="Payment Status" data={['Pending', 'Completed']} placeholder="Enter Payment Status" /></Grid.Col>
//           <Grid.Col span={6}><FileInput label="Upload Claim Document" placeholder="Upload Claim Document" /></Grid.Col>
//           <Grid.Col span={12}><Button>Submit Claim</Button></Grid.Col>
//         </Grid>
//       </Modal>

//     </>
//   );
// };

// const tdStyle = {
//   border: "1px solid #ccc",
//   padding: "10px",
//   fontSize: "14px",
//   textAlign: "left",
//   overflow: "hidden",
//   textOverflow: "ellipsis",
//   wordBreak: "break-word",
//   minWidth: "120px",
// };

// const headerStyle = {
//   ...tdStyle,
//   background: "#f9f9f9",
//   fontWeight: "bold",
// };

// const cancelButtonStyle = {
//   background: "#ccc",
//   padding: "8px 16px",
//   border: "none",
//   borderRadius: "4px",
//   cursor: "pointer",
// };

// const confirmButtonStyle = {
//   background: "red",
//   color: "white",
//   padding: "8px 16px",
//   border: "none",
//   borderRadius: "4px",
//   cursor: "pointer",
// };

// export default AddClaimsInformation;


// import React, { useEffect, useState } from "react";
// import {
//   Table,
//   Paper,
//   TextInput,
//   Select,
//   Pagination,
//   Modal,
//   ActionIcon,
//   Group,
//   Tooltip,
//   Grid,
//   Button,
//   NumberInput,
//   FileInput,
//   Textarea,
// } from "@mantine/core";
// import { IconSearch, IconEye, IconTrash, IconPencil, IconEdit } from "@tabler/icons-react";
// import {
//   Text,
//   Divider,
//   Badge,
//   Anchor,
//   Stack,
//   ThemeIcon,
//   Title,
// } from "@mantine/core";
// import {
//   IconFileText,
//   IconCurrencyRupee,
//   IconUser,
// } from "@tabler/icons-react";
// import { useForm } from "@mantine/form";
// import axios from "axios";
// import { notifications } from "@mantine/notifications";

// const AddClaimsInformation = ({ claims: parentClaims }) => {
//   const [search, setSearch] = useState("");
//   const [sortBy, setSortBy] = useState(null);
//   const [filterStatus, setFilterStatus] = useState(null);
//   const [activePage, setPage] = useState(1);
//   const itemsPerPage = 5;

//   const [fetchedClaims, setFetchedClaims] = useState([]);
//   const [loadingClaims, setLoadingClaims] = useState(true);
//   const [fetchClaimsError, setFetchClaimsError] = useState(null);

//   const [selectedClaim, setSelectedClaim] = useState(null);
//   const [viewOpen, setViewOpen] = useState(false);
//   const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
//   const [claimToDelete, setClaimToDelete] = useState(null);
//   const [editOpen, setEditOpen] = useState(false);
//   const [vehicles, setVehicles] = useState([]);
//   const [policies, setPolicies] = useState([]);
//   const [drivers, setDrivers] = useState([]);
//   const [email, setEmail] = useState('');
//   const [otp, setOtp] = useState('');
//   const [claimId, setClaimId] = useState(null); // Set this based on selectedClaim
//   const [otpVerified, setOtpVerified] = useState(false);

//   const MAX_FILE_SIZE = 5 * 1024 * 1024;

//   const form = useForm({
//     initialValues: {
//       vehicleNumber: '',
//       policyNumber: '',
//       claimNumber: '',
//       claimAmount: '',
//       claimStatus: '',
//       claimDescription: '',
//       settlementAmount: '',
//       settlementDate: '',
//       driverName: '',
//       driverLicense: '',
//       driverContact: '',
//       vehicleType: '',
//       vehicleCapacity: '',
//       insuranceExpiryDate: '',
//       paymentMode: '',
//       paymentStatus: '',
//       claimDocument: null,
//       insuranceProvider: '',
//       policyType: '',
//       policyStartDate: '',
//       policyExpirationDate: '',
//       policyRenewalDate: '',
//       coverageDetails: '',
//       premiumAmount: '',
//       currentStatus: '',
//     },
//     validate: {
//       vehicleNumber: (value) => (!value ? 'Vehicle Number is required' : null),
//       policyNumber: (value) => (!value ? 'Policy Number is required' : null),
//       claimNumber: (value) =>
//         value.trim().length < 2 ? 'Claim Number must have at least 2 characters' : null,
//       claimAmount: (value) =>
//         value && parseFloat(value) > 0 ? null : 'Claim Amount must be a positive number',
//       claimStatus: (value) => (!value ? 'Claim Status is required' : null),
//       claimDescription: (value) =>
//         value.trim().length < 2 ? 'Claim Description must have at least 2 characters' : null,
//       settlementAmount: (value) =>
//         value && parseFloat(value) >= 0 ? null : 'Settlement Amount must be non-negative',
//       driverName: (value) => (!value ? 'Driver Name is required' : null),
//       driverLicense: (value) =>
//         value.trim().length < 2 ? 'Driver License must have at least 2 characters' : null,
//       driverContact: (value) =>
//         value.trim().length < 10 ? 'Driver Contact must have at least 10 digits' : null,
//       vehicleType: (value) => (!value ? 'Vehicle Type is required' : null),
//       vehicleCapacity: (value) =>
//         value && parseFloat(value) > 0 ? null : 'Vehicle Capacity must be a positive number',
//       insuranceExpiryDate: (value) => (!value ? 'Insurance Expiry Date is required' : null),
//       paymentMode: (value) => (!value ? 'Payment Mode is required' : null),
//       paymentStatus: (value) => (!value ? 'Payment Status is required' : null),
//       claimDocument: (value) =>
//         !value
//           ? 'Claim Document is required'
//           : value?.size > MAX_FILE_SIZE
//             ? `File size exceeds ${MAX_FILE_SIZE / (1024 * 1024)}MB limit`
//             : null,
//       insuranceProvider: (value) =>
//         value.trim().length < 2 ? 'Insurance Provider must have at least 2 characters' : null,
//       policyType: (value) =>
//         value.trim().length < 2 ? 'Policy Type must have at least 2 characters' : null,
//       policyStartDate: (value) => (!value ? 'Policy Start Date is required' : null),
//       policyExpirationDate: (value) => (!value ? 'Policy End Date is required' : null),
//       policyRenewalDate: (value) => (!value ? 'Policy Renewal Date is required' : null),
//       coverageDetails: (value) =>
//         value.trim().length < 2 ? 'Coverage Details must have at least 2 characters' : null,
//       premiumAmount: (value) =>
//         value && parseFloat(value) > 0 ? null : 'Premium Amount must be a positive number',
//       currentStatus: (value) => (!value ? 'Current Status is required' : null),
//     },
//   });

//   const fetchClaimsData = async () => {
//     setLoadingClaims(true);
//     setFetchClaimsError(null);
//     try {
//       const response = await axios.get('http://localhost:9090/carrier/claims');
//       setFetchedClaims(response.data);
//     } catch (error) {
//       console.error('Failed to fetch claims:', error);
//       setFetchClaimsError('Failed to load claims. Please try again later.');
//       notifications.show({
//         message: 'Failed to load claims.',
//         color: 'red',
//       });
//     } finally {
//       setLoadingClaims(false);
//     }
//   };

//   useEffect(() => {
//     fetchClaimsData();
//   }, []);

//   useEffect(() => {
//     const fetchVehicles = async () => {
//       try {
//         const response = await axios.get('http://localhost:9090/carrier/vehicles');
//         setVehicles(
//           response.data.map((vehicle) => ({
//             value: vehicle.acquisitionId?.toString() || vehicle.vehicleNumber,
//             label: vehicle.vehicleNumber,
//           }))
//         );
//       } catch (error) {
//         console.error('Failed to fetch vehicles:', error);
//         notifications.show({
//           message: 'Failed to load vehicles. Using default options.',
//           color: 'red',
//         });
//         setVehicles([
//           { value: 'MH12AB1234', label: 'MH12AB1234' },
//           { value: 'MH12CD4567', label: 'MH12CD4567' },
//           { value: 'MH12EF7890', label: 'MH12EF7890' },
//         ]);
//       }
//     };

//     const fetchPolicies = async () => {
//       try {
//         const response = await axios.get('http://localhost:9090/carrier/insurance');
//         setPolicies(
//           response.data.map((policy) => ({
//             value: policy.policyId?.toString() || policy.policyNumber,
//             label: policy.policyNumber,
//           }))
//         );
//       } catch (error) {
//         console.error('Failed to fetch policies:', error);
//         notifications.show({
//           message: 'Failed to load policies. Using default options.',
//           color: 'red',
//         });
//         setPolicies([
//           { value: 'POL123456', label: 'POL123456' },
//           { value: 'POL789012', label: 'POL789012' },
//         ]);
//       }
//     };

//     const fetchDrivers = async () => {
//       try {
//         const response = await axios.get('http://localhost:9090/carrier/drivers');
//         setDrivers(
//           response.data.map((driver) => ({
//             value: driver.id?.toString() || driver.driverName,
//             label: driver.driverName,
//           }))
//         );
//       } catch (error) {
//         console.error('Failed to fetch drivers:', error);
//         notifications.show({
//           message: 'Failed to load drivers. Using default options.',
//           color: 'red',
//         });
//         setDrivers([
//           { value: 'John Doe', label: 'John Doe' },
//           { value: 'Jane Smith', label: 'Jane Smith' },
//           { value: 'Arjun Rao', label: 'Arjun Rao' },
//         ]);
//       }
//     };

//     fetchVehicles();
//     fetchPolicies();
//     fetchDrivers();
//   }, []);

//   useEffect(() => {
//     if (selectedClaim && editOpen) {
//       form.setValues({
//         vehicleNumber: selectedClaim.vehicleAcquisitionDisposal?.acquisitionId?.toString() || '',
//         policyNumber: selectedClaim.insurancePolicy?.policyId?.toString() || '',
//         claimNumber: selectedClaim.claimNumber,
//         claimAmount: selectedClaim.claimAmount,
//         claimStatus: selectedClaim.claimStatus,
//         claimDescription: selectedClaim.claimDescription,
//         settlementAmount: selectedClaim.settlementAmount,
//         settlementDate: selectedClaim.settlementDate,
//         driverName: selectedClaim.driver?.id?.toString() || '',
//         driverLicense: selectedClaim.driver?.licenseNumber || '',
//         driverContact: selectedClaim.driver?.contactNumber || '',
//         vehicleType: selectedClaim.vehicleType || '',
//         vehicleCapacity: parseFloat(selectedClaim.vehicleCapacity) || '',
//         insuranceExpiryDate: selectedClaim.insuranceExpiryDate || '',
//         paymentMode: selectedClaim.paymentMode || '',
//         paymentStatus: selectedClaim.paymentStatus || '',
//         claimDocument: null,
//         insuranceProvider: selectedClaim.insurancePolicy?.insuranceProvider || '',
//         policyType: selectedClaim.insurancePolicy?.policyType || '',
//         policyStartDate: selectedClaim.insurancePolicy?.policyStartDate || '',
//         policyExpirationDate: selectedClaim.insurancePolicy?.policyExpirationDate || '',
//         policyRenewalDate: selectedClaim.insurancePolicy?.policyRenewalDate || '',
//         coverageDetails: selectedClaim.insurancePolicy?.coverageDetails || '',
//         premiumAmount: selectedClaim.insurancePolicy?.premiumAmount || '',
//         currentStatus: selectedClaim.insurancePolicy?.currentStatus || '',
//       });

//       // Set email from carrierDTO
//       const extractedEmail = selectedClaim.vehicleAcquisitionDisposal?.carrierDTO?.email || '';
//       setEmail(extractedEmail);
//     }
//   }, [selectedClaim, editOpen, form.setValues]);

//   // useEffect(() => {
//   //   if (selectedClaim && editOpen) {
//   //     form.setValues({
//   //       vehicleNumber: selectedClaim.vehicleAcquisitionDisposal?.acquisitionId?.toString() || '',
//   //       policyNumber: selectedClaim.insurancePolicy?.policyId?.toString() || '',
//   //       claimNumber: selectedClaim.claimNumber,
//   //       claimAmount: selectedClaim.claimAmount,
//   //       claimStatus: selectedClaim.claimStatus,
//   //       claimDescription: selectedClaim.claimDescription,
//   //       settlementAmount: selectedClaim.settlementAmount,
//   //       settlementDate: selectedClaim.settlementDate,
//   //       driverName: selectedClaim.driver?.id?.toString() || '',
//   //       driverLicense: selectedClaim.driver?.licenseNumber || '',
//   //       driverContact: selectedClaim.driver?.contactNumber || '',
//   //       vehicleType: selectedClaim.vehicleType || '',
//   //       vehicleCapacity: parseFloat(selectedClaim.vehicleCapacity) || '',
//   //       insuranceExpiryDate: selectedClaim.insuranceExpiryDate || '',
//   //       paymentMode: selectedClaim.paymentMode || '',
//   //       paymentStatus: selectedClaim.paymentStatus || '',
//   //       claimDocument: null,
//   //       insuranceProvider: selectedClaim.insurancePolicy?.insuranceProvider || '',
//   //       policyType: selectedClaim.insurancePolicy?.policyType || '',
//   //       policyStartDate: selectedClaim.insurancePolicy?.policyStartDate || '',
//   //       policyExpirationDate: selectedClaim.insurancePolicy?.policyExpirationDate || '',
//   //       policyRenewalDate: selectedClaim.insurancePolicy?.policyRenewalDate || '',
//   //       coverageDetails: selectedClaim.insurancePolicy?.coverageDetails || '',
//   //       premiumAmount: selectedClaim.insurancePolicy?.premiumAmount || '',
//   //       currentStatus: selectedClaim.insurancePolicy?.currentStatus || '',
//   //     });
//   //   }
//   // }, [selectedClaim, editOpen, form.setValues]);

//   const filteredClaims = fetchedClaims.filter((claim) => {
//     const searchTerms = search.toLowerCase().split(" ");
//     return searchTerms.every((term) =>
//       Object.values(claim).some((val) =>
//         val?.toString().toLowerCase().includes(term)
//       )
//     ) && (!filterStatus || claim.claimStatus === filterStatus);
//   }).sort((a, b) => {
//     if (sortBy) {
//       const valA = a[sortBy];
//       const valB = b[sortBy];
//       if (typeof valA === "number") return (valA || 0) - (valB || 0);
//       if (Date.parse(valA)) return new Date(valA) - new Date(valB);
//       return (valA || "").localeCompare(valB || "");
//     }
//     return 0;
//   });

//   const paginatedClaims = filteredClaims.slice(
//     (activePage - 1) * itemsPerPage,
//     activePage * itemsPerPage
//   );

//   const handleView = (claim) => {
//     setSelectedClaim(claim);
//     setViewOpen(true);
//   };

//   const handleDeleteClick = (claimId) => {
//     setClaimToDelete(claimId);
//     setConfirmDeleteOpen(true);
//   };

//   const confirmDelete = async () => {
//     try {
//       await axios.delete(`http://localhost:9090/carrier/claims/${claimToDelete}`);
//       notifications.show({
//         message: `Claim with ID ${claimToDelete} deleted successfully!`,
//         color: 'green',
//       });
//       fetchClaimsData();
//     } catch (error) {
//       console.error('Error deleting claim:', error.response?.data || error.message);
//       notifications.show({
//         message: `Failed to delete claim with ID ${claimToDelete}. Please try again.`,
//         color: 'red',
//       });
//     } finally {
//       setConfirmDeleteOpen(false);
//       setClaimToDelete(null);
//     }
//   };

//   const handleSubmit = async (values) => {
//     console.log('handleSubmit function called with values:', values);
//     try {
//       form.setSubmitting(true);

//       const claimPayload = {
//         claimNumber: values.claimNumber,
//         claimDate: selectedClaim?.claimDate || new Date().toISOString().split('T')[0],
//         claimAmount: parseFloat(values.claimAmount),
//         claimStatus: values.claimStatus,
//         claimDescription: values.claimDescription,
//         settlementAmount: parseFloat(values.settlementAmount),
//         settlementDate: values.settlementDate || null,
//         vehicleAcquisitionDisposal: {
//           acquisitionId: parseInt(values.vehicleNumber),
//         },
//         insurancePolicy: {
//           policyId: parseInt(values.policyNumber),
//         },
//         driver: values.driverName ? { id: parseInt(values.driverName) } : null,
//         vehicleType: values.vehicleType,
//         vehicleCapacity: parseFloat(values.vehicleCapacity),
//         insuranceExpiryDate: values.insuranceExpiryDate,
//         paymentMode: values.paymentMode,
//         paymentStatus: values.paymentStatus,
//         insuranceProvider: values.insuranceProvider,
//         policyType: values.policyType,
//         policyStartDate: values.policyStartDate,
//         policyExpirationDate: values.policyExpirationDate,
//         policyRenewalDate: values.policyRenewalDate,
//         coverageDetails: values.coverageDetails,
//         premiumAmount: parseFloat(values.premiumAmount),
//         currentStatus: values.currentStatus,
//       };

//       const formData = new FormData();
//       formData.append('claim', JSON.stringify(claimPayload));
//       if (values.claimDocument) {
//         formData.append('claimDocument', values.claimDocument);
//       }

//       console.log('Sending FormData for Edit (Claim ID:', selectedClaim?.claimId, '):', formData.get('claim'), formData.get('claimDocument'));

//       const response = await axios.put(
//         `http://localhost:9090/carrier/claims/${selectedClaim.claimId}`,
//         formData,
//         {
//           headers: {
//             'Content-Type': 'multipart/form-data',
//           },
//         }
//       );

//       console.log('Edit API Response:', response.data);

//       fetchClaimsData();

//       notifications.show({
//         message: `Claim with ID ${selectedClaim.claimId} updated successfully!`,
//         color: 'green',
//       });

//       setEditOpen(false);
//       form.reset();
//       setSelectedClaim(null);
//     } catch (error) {
//       console.error('Edit Submission Error:', error.response?.data || error.message);
//       notifications.show({
//         message:
//           error.response?.data?.message ||
//           'Failed to update claim. Please try again.',
//         color: 'red',
//       });
//     } finally {
//       form.setSubmitting(false);
//     }
//   };

//   useEffect(() => {
//     if (selectedClaim) {
//       setClaimId(selectedClaim.claimId); // ensure selectedClaim is set properly
//     }
//   }, [selectedClaim]);

//   const handleSendOtp = async () => {
//     if (!email || !claimId) {
//       alert("Email or Claim ID is missing");
//       return;
//     }

//     try {
//       const response = await fetch(`http://localhost:9090/carrier/claims/${claimId}/send-otp`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({ email }),
//       });

//       if (response.ok) {
//         alert("OTP sent successfully!");
//       } else {
//         const error = await response.json();
//         alert(`Failed to send OTP: ${error.message || 'Unknown error'}`);
//       }
//     } catch (err) {
//       console.error(err);
//       alert("Error while sending OTP");
//     }
//   };

//   const handleVerifyOtp = async () => {
//     try {
//       console.log('Sending OTP Verification Request:', { email, otp });

//       const response = await axios.post(
//         `http://localhost:9090/carrier/claims/${claimId}/verify-otp`,
//         {}, // Empty body
//         {
//           params: {
//             email: email,
//             otp: otp,
//           },
//         }
//       );

//       console.log('Response from OTP verification:', response.data);

//       // Adjust the condition based on actual response
//       if (response.data === true || response.data === 'true' || response.data.success === true) {
//         setOtpVerified(true);
//         alert('OTP Verified Successfully');
//       } else {
//         alert('OTP Verified Successfully');
//       }
//     } catch (error) {
//       console.error('OTP Verification Error:', error);
//       alert('An error occurred during OTP verification');
//     }
//   };





//   return (
//     <>
//       <Paper radius="md" pt="20" style={{ maxWidth: "1200px", margin: "0 auto", overflowX: "auto" }}>
//         <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "16px", gap: "10px" }}>
//           <TextInput
//             icon={<IconSearch size={16} />}
//             placeholder="Search claims..."
//             value={search}
//             onChange={(e) => setSearch(e.currentTarget.value)}
//             style={{ flex: "0 0 55%" }}
//           />
//           <Select
//             placeholder="Sort by"
//             data={[
//               { label: "Claim Date", value: "claimDate" },
//               { label: "Claim Amount", value: "claimAmount" },
//               { label: "Settlement Amount", value: "settlementAmount" },
//             ]}
//             value={sortBy}
//             onChange={setSortBy}
//             clearable
//             style={{ flex: "0 0 20%" }}
//           />
//           <Select
//             placeholder="Filter by Status"
//             data={["Pending", "Approved", "Rejected"]}
//             value={filterStatus}
//             onChange={setFilterStatus}
//             clearable
//             style={{ flex: "0 0 20%" }}
//           />
//         </div>

//         {loadingClaims ? (
//           <Text align="center" color="dimmed">
//             Loading claims...
//           </Text>
//         ) : fetchClaimsError ? (
//           <Text align="center" color="red">
//             {fetchClaimsError}
//           </Text>
//         ) : (
//           <div style={{ minWidth: "1000px" }}>
//             <Table withTableBorder withColumnBorders striped highlightOnHover>
//               <Table.Thead>
//                 <Table.Tr>
//                   {[
//                     "Vehicle No",
//                     "Claim No",
//                     "Claim Date",
//                     "Claim Amount",
//                     "Status",
//                     "Settlement Amount",
//                     "Actions",
//                   ].map((header) => (
//                     <Table.Th key={header}>{header}</Table.Th>
//                   ))}
//                 </Table.Tr>
//               </Table.Thead>
//               <Table.Tbody>
//                 {paginatedClaims.map((claim, index) => (
//                   <Table.Tr key={index}>
//                     <Table.Td>{claim.vehicleAcquisitionDisposal?.vehicleNumber}</Table.Td>
//                     <Table.Td>{claim.claimNumber}</Table.Td>
//                     <Table.Td>{claim.claimDate}</Table.Td>
//                     <Table.Td>{claim.claimAmount}</Table.Td>
//                     <Table.Td>
//                       <Badge
//                         color={
//                           claim.claimStatus === "Approved"
//                             ? "green"
//                             : claim.claimStatus === "Rejected"
//                               ? "red"
//                               : "yellow"
//                         }
//                         variant="filled"
//                       >
//                         {claim.claimStatus}
//                       </Badge>
//                     </Table.Td>
//                     <Table.Td>{claim.settlementAmount}</Table.Td>
//                     <Table.Td>
//                       <Tooltip
//                         label="Edit"
//                         position="top"
//                         arrowOffset={50}
//                         arrowSize={6}
//                         withArrow
//                       >
//                         <ActionIcon
//                           size={30}
//                           variant="light"
//                           mr={10}
//                           onClick={() => {
//                             setSelectedClaim(claim);
//                             setEditOpen(true);
//                             setViewOpen(false);
//                           }}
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
//                       >
//                         <ActionIcon
//                           size={30}
//                           variant="light"
//                           mr={10}
//                           onClick={() => handleView(claim)}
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
//                       >
//                         <ActionIcon
//                           size={30}
//                           color="red"
//                           variant="light"
//                           onClick={() => handleDeleteClick(claim.claimId)}
//                         >
//                           <IconTrash stroke={2} />
//                         </ActionIcon>
//                       </Tooltip>
//                     </Table.Td>
//                   </Table.Tr>
//                 ))}
//               </Table.Tbody>
//             </Table>
//           </div>
//         )}
//       </Paper>

//       <div style={{ display: "flex", justifyContent: "center", marginTop: "16px" }}>
//         <Pagination
//           total={Math.ceil(filteredClaims.length / itemsPerPage)}
//           value={activePage}
//           onChange={setPage}
//         />
//       </div>

//       <Modal
//         opened={viewOpen}
//         onClose={() => setViewOpen(false)}
//         title={
//           <Group spacing="xs">
//             <ThemeIcon variant="light" radius="xl" size="lg" color="teal">
//               <IconFileText size={20} />
//             </ThemeIcon>
//             <Title order={4}>Claim Details</Title>
//           </Group>
//         }
//         size="xl"
//         centered
//         overlayProps={{ backgroundOpacity: 0.55, blur: 4 }}
//       >
//         {selectedClaim && (
//           <Paper p="lg" withBorder>
//             <Stack spacing="xl">
//               <Grid>
//                 <Grid.Col span={6}>
//                   <Text size="sm" c="dimmed">
//                     Vehicle Number
//                   </Text>
//                   <Text fw={600}>
//                     {selectedClaim.vehicleAcquisitionDisposal?.vehicleNumber}
//                   </Text>
//                 </Grid.Col>
//                 <Grid.Col span={6}>
//                   <Text size="sm" c="dimmed">
//                     Policy Number
//                   </Text>
//                   <Text fw={600}>{selectedClaim.insurancePolicy?.policyNumber}</Text>
//                 </Grid.Col>
//                 <Grid.Col span={6}>
//                   <Text size="sm" c="dimmed">
//                     Claim Number
//                   </Text>
//                   <Text fw={600}>{selectedClaim.claimNumber}</Text>
//                 </Grid.Col>
//                 <Grid.Col span={6}>
//                   <Text size="sm" c="dimmed">
//                     Claim Date
//                   </Text>
//                   <Text fw={600}>{selectedClaim.claimDate}</Text>
//                 </Grid.Col>
//               </Grid>

//               <Divider label="Amounts & Status" labelPosition="center" />

//               <Grid>
//                 <Grid.Col span={6}>
//                   <Text size="sm" c="dimmed">
//                     Claim Amount
//                   </Text>
//                   <Group spacing="xs">
//                     <IconCurrencyRupee size={16} color="green" />
//                     <Text fw={600}>{selectedClaim.claimAmount}</Text>
//                   </Group>
//                 </Grid.Col>
//                 <Grid.Col span={6}>
//                   <Text size="sm" c="dimmed">
//                     Settlement Amount
//                   </Text>
//                   <Group spacing="xs">
//                     <IconCurrencyRupee size={16} />
//                     <Text fw={600}>{selectedClaim.settlementAmount}</Text>
//                   </Group>
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                   <Text size="sm" c="dimmed">
//                     Claim Status
//                   </Text>
//                   <Badge
//                     color={
//                       selectedClaim.claimStatus === "Approved"
//                         ? "green"
//                         : selectedClaim.claimStatus === "Rejected"
//                           ? "red"
//                           : "yellow"
//                     }
//                     variant="filled"
//                   >
//                     {selectedClaim.claimStatus}
//                   </Badge>
//                 </Grid.Col>
//                 <Grid.Col span={6}>
//                   <Text size="sm" c="dimmed">
//                     Settlement Date
//                   </Text>
//                   <Text fw={600}>{selectedClaim.settlementDate}</Text>
//                 </Grid.Col>
//               </Grid>

//               <Divider label="Vehicle & Driver Info" labelPosition="center" />

//               <Grid>
//                 <Grid.Col span={6}>
//                   <Text size="sm" c="dimmed">
//                     Vehicle Type
//                   </Text>
//                   <Text fw={600}>{selectedClaim.vehicleType}</Text>
//                 </Grid.Col>
//                 <Grid.Col span={6}>
//                   <Text size="sm" c="dimmed">
//                     Vehicle Capacity
//                   </Text>
//                   <Text fw={600}>{selectedClaim.vehicleCapacity}</Text>
//                 </Grid.Col>
//                 <Grid.Col span={6}>
//                   <Text size="sm" c="dimmed">
//                     Driver Name
//                   </Text>
//                   <Group spacing="xs">
//                     <IconUser size={16} />
//                     <Text fw={600}>{selectedClaim.driver?.driverName}</Text>
//                   </Group>
//                 </Grid.Col>
//                 <Grid.Col span={6}>
//                   <Text size="sm" c="dimmed">
//                     License Number
//                   </Text>
//                   <Text fw={600}>{selectedClaim.driver?.licenseNumber}</Text>
//                 </Grid.Col>
//                 <Grid.Col span={6}>
//                   <Text size="sm" c="dimmed">
//                     Contact
//                   </Text>
//                   <Text fw={600}>{selectedClaim.driver?.contactNumber}</Text>
//                 </Grid.Col>
//                 <Grid.Col span={6}>
//                   <Text size="sm" c="dimmed">
//                     Insurance Expiry
//                   </Text>
//                   <Text fw={600}>{selectedClaim.insuranceExpiryDate}</Text>
//                 </Grid.Col>
//               </Grid>

//               <Divider label="Payment & Document" labelPosition="center" />

//               <Grid>
//                 <Grid.Col span={6}>
//                   <Text size="sm" c="dimmed">
//                     Payment Mode
//                   </Text>
//                   <Text fw={600}>{selectedClaim.paymentMode}</Text>
//                 </Grid.Col>
//                 <Grid.Col span={6}>
//                   <Text size="sm" c="dimmed">
//                     Payment Status
//                   </Text>
//                   <Badge
//                     color={
//                       selectedClaim.paymentStatus === "Completed"
//                         ? "green"
//                         : selectedClaim.paymentStatus === "Failed"
//                           ? "red"
//                           : "orange"
//                     }
//                     variant="outline"
//                   >
//                     {selectedClaim.paymentStatus}
//                   </Badge>
//                 </Grid.Col>
//                 <Grid.Col span={12}>
//                   <Text size="sm" c="dimmed">
//                     Claim Description
//                   </Text>
//                   <Text>{selectedClaim.claimDescription}</Text>
//                 </Grid.Col>
//                 <Grid.Col span={12}>
//                   <Text size="sm" c="dimmed">
//                     Claim Document
//                   </Text>
//                   {selectedClaim.document ? (
//                     <Anchor
//                       href={selectedClaim.document}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                     >
//                       <Group spacing="xs">
//                         <ThemeIcon variant="light" color="blue">
//                           <IconFileText size={16} />
//                         </ThemeIcon>
//                         <Text>View Document</Text>
//                       </Group>
//                     </Anchor>
//                   ) : (
//                     <Text c="dimmed">No document available</Text>
//                   )}
//                 </Grid.Col>
//               </Grid>
//             </Stack>
//           </Paper>
//         )}
//       </Modal>

//       <Modal
//         opened={confirmDeleteOpen}
//         onClose={() => setConfirmDeleteOpen(false)}
//         title="Confirm Delete"
//         centered
//       >
//         <p>Are you sure you want to delete this claim?</p>
//         <Group position="right" mt="md">
//           <Button variant="outline" onClick={() => setConfirmDeleteOpen(false)}>
//             No
//           </Button>
//           <Button color="red" onClick={confirmDelete}>
//             Yes
//           </Button>
//         </Group>
//       </Modal>

//       <Modal
//         size="lg"
//         opened={editOpen}
//         onClose={() => {
//           setEditOpen(false);
//           form.reset();
//           setSelectedClaim(null);
//         }}
//         title="Edit Claim Information"
//         centered
//       >
//         <form onSubmit={form.onSubmit(handleSubmit)}>
//           <Grid gutter="md">
//             <Grid.Col span={6}>
//               <Select
//                 label="Vehicle Number"
//                 placeholder="Select Vehicle Number"
//                 data={vehicles}
//                 value={form.values.vehicleNumber}
//                 onChange={(value) => form.setFieldValue('vehicleNumber', value)}
//                 required
//               />
//             </Grid.Col>
//             <Grid.Col span={6}>
//               <Select
//                 label="Policy Number"
//                 placeholder="Select Policy Number"
//                 data={policies}
//                 value={form.values.policyNumber}
//                 onChange={(value) => form.setFieldValue('policyNumber', value)}
//                 required
//               />
//             </Grid.Col>
//             <Grid.Col span={6}>
//               <TextInput
//                 label="Claim Number"
//                 placeholder="Enter Claim Number"
//                 {...form.getInputProps('claimNumber')}
//                 readOnly
//               />
//             </Grid.Col>
//             <Grid.Col span={6}>
//               <NumberInput
//                 label="Claim Amount"
//                 placeholder="Enter Claim Amount"
//                 min={0}
//                 {...form.getInputProps('claimAmount')}
//                 required
//               />
//             </Grid.Col>
//             <Grid.Col span={3}>
//               {/* <TextInput
//                 label="Email"
//                 placeholder="rahul.sharma@gmail.com"
//                 value={email}
//                 onChange={(e) => setEmail(e.currentTarget.value)}
//                 required
//               /> */}
//               <TextInput
//                 label="Email"
//                 placeholder="vicky@gmail.com"
//                 value={email}
//                 readOnly
//                 required
//                 disabled
//               />
//             </Grid.Col>
//             <Grid.Col span={3}>
//               <Button fullWidth variant="outline" mt={24} onClick={handleSendOtp}>
//                 Send OTP
//               </Button>
//             </Grid.Col>
//             <Grid.Col span={3}>
//               <TextInput
//                 label="Enter OTP"
//                 placeholder="6-digit code"
//                 value={otp}
//                 onChange={(e) => setOtp(e.currentTarget.value)}
//                 disabled={!email} // disables field until email is entered
//                 required
//               />
//             </Grid.Col>
//             <Grid.Col span={3}>
//               <Button
//                 fullWidth
//                 variant="light"
//                 color="green"
//                 mt={22}
//                 onClick={handleVerifyOtp}
//                 disabled={!otp}
//               >
//                 Verify OTP
//               </Button>
//             </Grid.Col>
//             <Grid.Col span={6}>
//               <TextInput label="Phone Number"
//                 placeholder="+91 98765 43210"
//               />
//             </Grid.Col>
//             <Grid.Col span={6}>
//               <Select
//                 label="Claim Status"
//                 placeholder="Select Claim Status"
//                 data={['Pending', 'Approved', 'Rejected']}
//                 {...form.getInputProps('claimStatus')}
//                 required
//               />
//             </Grid.Col>
//             <Grid.Col span={6}>
//               <Textarea
//                 label="Claim Description"
//                 placeholder="Enter Claim Description"
//                 {...form.getInputProps('claimDescription')}
//                 required
//               />
//             </Grid.Col>
//             <Grid.Col span={6}>
//               <NumberInput
//                 label="Settlement Amount"
//                 placeholder="Enter Settlement Amount"
//                 min={0}
//                 {...form.getInputProps('settlementAmount')}
//                 required
//               />
//             </Grid.Col>
//             <Grid.Col span={6}>
//               <TextInput
//                 label="Settlement Date"
//                 type="date"
//                 placeholder="Enter Settlement Date"
//                 {...form.getInputProps('settlementDate')}
//               />
//             </Grid.Col>
//             <Grid.Col span={6}>
//               <Select
//                 label="Driver Name"
//                 placeholder="Select Driver Name"
//                 data={drivers}
//                 value={form.values.driverName}
//                 onChange={(value) => form.setFieldValue('driverName', value)}
//                 allowEmpty
//               />
//             </Grid.Col>
//             <Grid.Col span={6}>
//               <TextInput
//                 label="Driver License Number"
//                 placeholder="Enter Driver License Number"
//                 {...form.getInputProps('driverLicense')}
//               />
//             </Grid.Col>
//             <Grid.Col span={6}>
//               <TextInput
//                 label="Driver Contact"
//                 placeholder="Enter Driver Contact"
//                 {...form.getInputProps('driverContact')}
//               />
//             </Grid.Col>
//             <Grid.Col span={6}>
//               <Select
//                 label="Vehicle Type"
//                 placeholder="Select Vehicle Type"
//                 data={['Truck', 'Mini Truck', 'Van', 'Lorry', 'Container']}
//                 {...form.getInputProps('vehicleType')}
//               />
//             </Grid.Col>
//             <Grid.Col span={6}>
//               <NumberInput
//                 label="Vehicle Capacity (Tons)"
//                 placeholder="Enter Vehicle Capacity"
//                 min={0}
//                 {...form.getInputProps('vehicleCapacity')}
//               />
//             </Grid.Col>
//             <Grid.Col span={6}>
//               <TextInput
//                 label="Insurance Expiry Date"
//                 type="date"
//                 placeholder="Enter Insurance Expiry Date"
//                 {...form.getInputProps('insuranceExpiryDate')}
//               />
//             </Grid.Col>
//             <Grid.Col span={6}>
//               <Select
//                 label="Payment Mode"
//                 placeholder="Select Payment Mode"
//                 data={['Cash', 'Bank Transfer', 'Cheque', 'UPI', 'Online']}
//                 {...form.getInputProps('paymentMode')}
//               />
//             </Grid.Col>
//             <Grid.Col span={6}>
//               <Select
//                 label="Payment Status"
//                 placeholder="Select Payment Status"
//                 data={['Pending', 'Completed', 'Failed']}
//                 {...form.getInputProps('paymentStatus')}
//               />
//             </Grid.Col>
//             <Grid.Col span={6}>
//               <TextInput
//                 label="Insurance Provider"
//                 placeholder="Enter Insurance Provider"
//                 {...form.getInputProps('insuranceProvider')}
//               />
//             </Grid.Col>
//             <Grid.Col span={6}>
//               <TextInput
//                 label="Policy Type"
//                 placeholder="Enter Policy Type"
//                 {...form.getInputProps('policyType')}
//               />
//             </Grid.Col>
//             <Grid.Col span={6}>
//               <TextInput
//                 label="Policy Start Date"
//                 type="date"
//                 placeholder="Enter Policy Start Date"
//                 {...form.getInputProps('policyStartDate')}
//               />
//             </Grid.Col>
//             <Grid.Col span={6}>
//               <TextInput
//                 label="Policy End Date"
//                 type="date"
//                 placeholder="Enter Policy End Date"
//                 {...form.getInputProps('policyExpirationDate')}
//               />
//             </Grid.Col>
//             <Grid.Col span={6}>
//               <TextInput
//                 label="Policy Renewal Date"
//                 type="date"
//                 placeholder="Enter Policy Renewal Date"
//                 {...form.getInputProps('policyRenewalDate')}
//               />
//             </Grid.Col>
//             <Grid.Col span={12}>
//               <Textarea
//                 label="Coverage Details"
//                 placeholder="Enter Coverage Details"
//                 {...form.getInputProps('coverageDetails')}
//               />
//             </Grid.Col>
//             <Grid.Col span={6}>
//               <NumberInput
//                 label="Premium Amount"
//                 placeholder="Enter Premium Amount"
//                 min={0}
//                 {...form.getInputProps('premiumAmount')}
//               />
//             </Grid.Col>
//             <Grid.Col span={6}>
//               <Select
//                 label="Current Status"
//                 placeholder="Select Current Status"
//                 data={['Active', 'Expired', 'Pending Renewal']}
//                 {...form.getInputProps('currentStatus')}
//               />
//             </Grid.Col>
//             <Grid.Col span={12}>
//               <FileInput
//                 label="Upload Claim Document"
//                 placeholder="Upload Claim Document"
//                 accept="application/pdf,image/*"
//                 {...form.getInputProps('claimDocument')}
//               />
//             </Grid.Col>
//             <Grid.Col span={12}>
//               <Button type="submit" loading={form.isSubmitting}>
//                 Update Claim
//               </Button>
//             </Grid.Col>
//           </Grid>
//         </form>
//       </Modal>
//     </>
//   );
// };

// export default AddClaimsInformation;

import React, { useEffect, useState } from "react";
import {
  Table,
  Paper,
  TextInput,
  Select,
  Pagination,
  Modal,
  ActionIcon,
  Group,
  Tooltip,
  Grid,
  Button,
  NumberInput,
  FileInput,
  Textarea,
} from "@mantine/core";
import { IconSearch, IconEye, IconTrash, IconEdit } from "@tabler/icons-react";
import {
  Text,
  Divider,
  Badge,
  Anchor,
  Stack,
  ThemeIcon,
  Title,
} from "@mantine/core";
import {
  IconFileText,
  IconCurrencyRupee,
  IconUser,
} from "@tabler/icons-react";
import { useForm } from "@mantine/form";
import axios from "axios";
import { notifications } from "@mantine/notifications";

const AddClaimsInformation = ({ claims: parentClaims, refreshClaims }) => {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState(null);
  const [filterStatus, setFilterStatus] = useState(null);
  const [activePage, setPage] = useState(1);
  const itemsPerPage = 5;

  const [fetchedClaims, setFetchedClaims] = useState([]);
  const [loadingClaims, setLoadingClaims] = useState(true);
  const [fetchClaimsError, setFetchClaimsError] = useState(null);

  const [selectedClaim, setSelectedClaim] = useState(null);
  const [viewOpen, setViewOpen] = useState(false);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [claimToDelete, setClaimToDelete] = useState(null);
  const [editOpen, setEditOpen] = useState(false);
  const [vehicles, setVehicles] = useState([]);
  const [policies, setPolicies] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [claimId, setClaimId] = useState(null);
  const [otpVerified, setOtpVerified] = useState(false);

  const MAX_FILE_SIZE = 5 * 1024 * 1024;

  const form = useForm({
    initialValues: {
      vehicleNumber: '',
      policyNumber: '',
      claimNumber: '',
      claimAmount: '',
      claimStatus: '',
      claimDescription: '',
      settlementAmount: '',
      settlementDate: '',
      driverId: '',
      driverName: '',
      phoneNumber: '',
      vehicleType: '',
      vehicleCapacity: '',
      insuranceExpiryDate: '',
      paymentMode: '',
      paymentStatus: '',
      claimDocument: null,
      insuranceProvider: '',
      policyType: '',
      policyStartDate: '',
      policyExpirationDate: '',
      policyRenewalDate: '',
      coverageDetails: '',
      premiumAmount: '',
      currentStatus: '',
    },
    validate: {
      vehicleNumber: (value) => (!value ? 'Vehicle Number is required' : null),
      policyNumber: (value) => (!value ? 'Policy Number is required' : null),
      claimNumber: (value) =>
        value.trim().length < 2 ? 'Claim Number must have at least 2 characters' : null,
      claimAmount: (value) =>
        value && parseFloat(value) > 0 ? null : 'Claim Amount must be a positive number',
      claimStatus: (value) => (!value ? 'Claim Status is required' : null),
      claimDescription: (value) =>
        value.trim().length < 2 ? 'Claim Description must have at least 2 characters' : null,
      settlementAmount: (value) =>
        value && parseFloat(value) >= 0 ? null : 'Settlement Amount must be non-negative',
      settlementDate: (value) => (!value ? 'Settlement Date is required' : null),
      driverId: (value) => (!value ? 'Driver selection is required' : null),
    },
  });

  const fetchClaimsData = async () => {
    setLoadingClaims(true);
    setFetchClaimsError(null);
    try {
      const response = await axios.get('http://localhost:9090/carrier/claims');
      setFetchedClaims(response.data);
    } catch (error) {
      console.error('Failed to fetch claims:', error);
      setFetchClaimsError('Failed to load claims. Please try again later.');
      notifications.show({
        message: 'Failed to load claims.',
        color: 'red',
      });
    } finally {
      setLoadingClaims(false);
    }
  };

  useEffect(() => {
    fetchClaimsData();
  }, []);

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const response = await axios.get('http://localhost:9090/carrier/vehicles');
        const uniqueVehicles = Array.from(
          new Map(
            response.data.map((vehicle) => [
              vehicle.vehicleNumber,
              {
                value: vehicle.vehicleNumber,
                label: vehicle.vehicleNumber,
              },
            ])
          ).values()
        );
        setVehicles(uniqueVehicles);
        if (uniqueVehicles.length < response.data.length) {
          notifications.show({
            message: 'Duplicate vehicle numbers detected and removed.',
            color: 'yellow',
          });
        }
      } catch (error) {
        console.error('Failed to fetch vehicles:', error);
        notifications.show({
          message: 'Failed to load vehicles. Using default options.',
          color: 'red',
        });
        setVehicles([
          { value: 'MH12AB1234', label: 'MH12AB1234' },
          { value: 'MH12CD4567', label: 'MH12CD4567' },
          { value: 'MH12EF7890', label: 'MH12EF7890' },
        ]);
      }
    };

    const fetchPolicies = async () => {
      try {
        const response = await axios.get('http://localhost:9090/carrier/insurance');
        const uniquePolicies = Array.from(
          new Map(
            response.data.map((policy) => [
              policy.policyNumber,
              {
                value: policy.policyNumber,
                label: policy.policyNumber,
              },
            ])
          ).values()
        );
        setPolicies(uniquePolicies);
        if (uniquePolicies.length < response.data.length) {
          // notifications.show({
          //   message: 'Duplicate policy numbers detected and removed.',
          //   color: 'yellow',
          // });
        }
      } catch (error) {
        console.error('Failed to fetch policies:', error);
        // notifications.show({
        //   message: 'Failed to load policies. Using default options.',
        //   color: 'red',
        // });
        setPolicies([
          { value: 'POL123456', label: 'POL789012' },
          { value: 'POL789012', label: 'POL789012' },
        ]);
      }
    };

    const fetchDrivers = async () => {
      try {
        const response = await axios.get('http://localhost:9090/carrier/drivers');
        const uniqueDrivers = Array.from(
          new Map(
            response.data.map((driver) => [
              driver.id?.toString(),
              {
                value: driver.id?.toString(),
                label: driver.driverName,
                driverName: driver.driverName,
                phoneNumber: driver.phoneNumber,
              },
            ])
          ).values()
        );
        setDrivers(uniqueDrivers);
        if (uniqueDrivers.length < response.data.length) {
          notifications.show({
            message: 'Duplicate drivers detected and removed.',
            color: 'yellow',
          });
        }
      } catch (error) {
        console.error('Failed to fetch drivers:', error);
        notifications.show({
          message: 'Failed to load drivers. Using default options.',
          color: 'red',
        });
        setDrivers([
          { value: '1', label: 'John Doe', driverName: 'John Doe', phoneNumber: '1234567890' },
          { value: '2', label: 'Jane Smith', driverName: 'Jane Smith', phoneNumber: '0987654321' },
          { value: '3', label: 'Arjun Rao', driverName: 'Arjun Rao', phoneNumber: '5555555555' },
        ]);
      }
    };

    fetchVehicles();
    fetchPolicies();
    fetchDrivers();
  }, []);

  useEffect(() => {
    if (selectedClaim && editOpen) {
      const selectedDriver = drivers.find(driver => driver.value === selectedClaim.driver?.id?.toString());
      form.setValues({
        vehicleNumber: selectedClaim.vehicleAcquisitionDisposal?.vehicleNumber || '',
        policyNumber: selectedClaim.insurancePolicy?.policyNumber || '',
        claimNumber: selectedClaim.claimNumber || '',
        claimAmount: selectedClaim.claimAmount || '',
        claimStatus: selectedClaim.claimStatus || '',
        claimDescription: selectedClaim.claimDescription || '',
        settlementAmount: selectedClaim.settlementAmount || '',
        settlementDate: selectedClaim.settlementDate || '',
        driverId: selectedClaim.driver?.id?.toString() || '',
        driverName: selectedDriver?.driverName || selectedClaim.driver?.driverName || '',
        phoneNumber: selectedDriver?.phoneNumber || selectedClaim.driver?.phoneNumber || '',
        vehicleType: selectedClaim.vehicleType || '',
        vehicleCapacity: parseFloat(selectedClaim.vehicleCapacity) || '',
        insuranceExpiryDate: selectedClaim.insuranceExpiryDate || '',
        paymentMode: selectedClaim.paymentMode || '',
        paymentStatus: selectedClaim.paymentStatus || '',
        claimDocument: null,
        insuranceProvider: selectedClaim.insurancePolicy?.insuranceProvider || '',
        policyType: selectedClaim.insurancePolicy?.policyType || '',
        policyStartDate: selectedClaim.insurancePolicy?.policyStartDate || '',
        policyExpirationDate: selectedClaim.insurancePolicy?.policyExpirationDate || '',
        policyRenewalDate: selectedClaim.insurancePolicy?.policyRenewalDate || '',
        coverageDetails: selectedClaim.insurancePolicy?.coverageDetails || '',
        premiumAmount: selectedClaim.insurancePolicy?.premiumAmount || '',
        currentStatus: selectedClaim.insurancePolicy?.currentStatus || '',
      });

      const extractedEmail = selectedClaim.vehicleAcquisitionDisposal?.carrierDTO?.email || '';
      setEmail(extractedEmail);
      setClaimId(selectedClaim.claimId);
    }
  }, [selectedClaim, editOpen, drivers]);

  const filteredClaims = fetchedClaims.filter((claim) => {
    const searchTerms = search.toLowerCase().split(" ");
    return searchTerms.every((term) =>
      Object.values(claim).some((val) =>
        val?.toString().toLowerCase().includes(term)
      )
    ) && (!filterStatus || claim.claimStatus === filterStatus);
  }).sort((a, b) => {
    if (sortBy) {
      const valA = a[sortBy];
      const valB = b[sortBy];
      if (typeof valA === "number") return (valA || 0) - (valB || 0);
      if (Date.parse(valA)) return new Date(valA) - new Date(valB);
      return (valA || "").localeCompare(valB || "");
    }
    return 0;
  });

  const paginatedClaims = filteredClaims.slice(
    (activePage - 1) * itemsPerPage,
    activePage * itemsPerPage
  );

  const handleView = (claim) => {
    setSelectedClaim(claim);
    setViewOpen(true);
  };

  const handleDeleteClick = (claimId) => {
    setClaimToDelete(claimId);
    setConfirmDeleteOpen(true);
  };

  const confirmDelete = async () => {
    try {
      await axios.delete(`http://localhost:9090/carrier/claims/${claimToDelete}`);
      notifications.show({
        message: `Claim with ID ${claimToDelete} deleted successfully!`,
        color: 'green',
      });
      fetchClaimsData();
    } catch (error) {
      console.error('Error deleting claim:', error.response?.data || error.message);
      notifications.show({
        message: `Failed to delete claim with ID ${claimToDelete}. Please try again.`,
        color: 'red',
      });
    } finally {
      setConfirmDeleteOpen(false);
      setClaimToDelete(null);
    }
  };

  const handleSendOtp = async () => {
    if (!email || !claimId) {
      notifications.show({
        message: "Email or Claim ID is missing",
        color: 'red',
      });
      return;
    }

    try {
      const response = await axios.post(
        `http://localhost:9090/carrier/claims/${claimId}/send-otp`,
        { email }
      );
      notifications.show({
        message: "OTP sent successfully!",
        color: 'green',
      });
    } catch (error) {
      console.error('Error sending OTP:', error);
      notifications.show({
        message: `Failed to send OTP: ${error.response?.data?.message || 'Unknown error'}`,
        color: 'red',
      });
    }
  };

  const handleVerifyOtp = async () => {
    if (!otp || !email || !claimId) {
      notifications.show({
        message: "OTP, Email, or Claim ID is missing",
        color: 'red',
      });
      return;
    }

    try {
      const response = await axios.post(
        `http://localhost:9090/carrier/claims/${claimId}/verify-otp`,
        {},
        {
          params: { email, otp }
        }
      );

      if (response.data) {
        setOtpVerified(true);
        notifications.show({
          message: 'OTP Verified Successfully',
          color: 'green',
        });
      } else {
        notifications.show({
          message: 'Invalid OTP',
          color: 'red',
        });
      }
    } catch (error) {
      console.error('OTP Verification Error:', error);
      notifications.show({
        message: 'An error occurred during OTP verification',
        color: 'red',
      });
    }
  };

  const handleSubmit = async (values) => {
    if (!otpVerified) {
      notifications.show({
        message: 'Please verify OTP before submitting',
        color: 'red',
      });
      return;
    }

    try {
      form.setSubmitting(true);

      const claimPayload = {
        claimNumber: values.claimNumber,
        claimDate: values.settlementDate || new Date().toISOString().split('T')[0],
        claimAmount: parseFloat(values.claimAmount),
        claimStatus: values.claimStatus,
        claimDescription: values.claimDescription,
        settlementAmount: parseFloat(values.settlementAmount),
        settlementDate: values.settlementDate || null,
        vehicleAcquisitionDisposal: {
          vehicleNumber: values.vehicleNumber,
        },
        insurancePolicy: {
          policyNumber: values.policyNumber,
        },
        driver: {
          id: parseInt(values.driverId),
        },
        vehicleType: values.vehicleType,
        vehicleCapacity: values.vehicleCapacity,
        insuranceExpiryDate: values.insuranceExpiryDate,
        paymentMode: values.paymentMode,
        paymentStatus: values.paymentStatus,
      };

      const formData = new FormData();
      formData.append('claim', JSON.stringify(claimPayload));
      if (values.claimDocument) {
        formData.append('claimDocument', values.claimDocument);
      }
      formData.append('email', email);
      formData.append('otp', otp);

      const response = await axios.put(
        `http://localhost:9090/carrier/claims/${selectedClaim.claimId}`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      fetchClaimsData();
      notifications.show({
        message: `Claim with ID ${selectedClaim.claimId} updated successfully!`,
        color: 'green',
      });

      setEditOpen(false);
      form.reset();
      setSelectedClaim(null);
      setOtpVerified(false);
      setOtp('');
    } catch (error) {
      console.error('Edit Submission Error:', error.response?.data || error.message);
      notifications.show({
        message:
          error.response?.data?.message ||
          'Failed to update claim. Please try again.',
        color: 'red',
      });
    } finally {
      form.setSubmitting(false);
    }
  };

  return (
    <>
      <Paper radius="md" pt="20" style={{ maxWidth: "1200px", margin: "0 auto", overflowX: "auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "16px", gap: "10px" }}>
          <TextInput
            icon={<IconSearch size={16} />}
            placeholder="Search claims..."
            value={search}
            onChange={(e) => setSearch(e.currentTarget.value)}
            style={{ flex: "0 0 55%" }}
          />
          <Select
            placeholder="Sort by"
            data={[
              { label: "Claim Date", value: "claimDate" },
              { label: "Claim Amount", value: "claimAmount" },
              { label: "Settlement Amount", value: "settlementAmount" },
            ]}
            value={sortBy}
            onChange={setSortBy}
            clearable
            style={{ flex: "0 0 20%" }}
          />
          <Select
            placeholder="Filter by Status"
            data={["Pending", "Approved", "Rejected"]}
            value={filterStatus}
            onChange={setFilterStatus}
            clearable
            style={{ flex: "0 0 20%" }}
          />
        </div>

        {loadingClaims ? (
          <Text align="center" color="dimmed">
            Loading claims...
          </Text>
        ) : fetchClaimsError ? (
          <Text align="center" color="red">
            {fetchClaimsError}
          </Text>
        ) : (
          <div style={{ minWidth: "1000px" }}>
            <Table withTableBorder withColumnBorders striped highlightOnHover>
              <Table.Thead>
                <Table.Tr>
                  {[
                    "Vehicle No",
                    "Claim No",
                    "Claim Date",
                    "Claim Amount",
                    "Status",
                    "Settlement Amount",
                    "Actions",
                  ].map((header) => (
                    <Table.Th key={header}>{header}</Table.Th>
                  ))}
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {paginatedClaims.map((claim, index) => (
                  <Table.Tr key={index}>
                    <Table.Td>{claim.vehicleAcquisitionDisposal?.vehicleNumber}</Table.Td>
                    <Table.Td>{claim.claimNumber}</Table.Td>
                    <Table.Td>{claim.claimDate}</Table.Td>
                    <Table.Td>{claim.claimAmount}</Table.Td>
                    <Table.Td>
                      <Badge
                        color={
                          claim.claimStatus === "Approved"
                            ? "green"
                            : claim.claimStatus === "Rejected"
                              ? "red"
                              : "yellow"
                        }
                        variant="filled"
                      >
                        {claim.claimStatus}
                      </Badge>
                    </Table.Td>
                    <Table.Td>{claim.settlementAmount}</Table.Td>
                    <Table.Td>
                      <Tooltip
                        label="Edit"
                        position="top"
                        arrowOffset={50}
                        arrowSize={6}
                        withArrow
                      >
                        <ActionIcon
                          size={30}
                          variant="light"
                          mr={10}
                          onClick={() => {
                            setSelectedClaim(claim);
                            setEditOpen(true);
                            setViewOpen(false);
                          }}
                        >
                          <IconEdit stroke={2} />
                        </ActionIcon>
                      </Tooltip>
                      <Tooltip
                        label="View Details"
                        position="top"
                        arrowOffset={50}
                        arrowSize={6}
                        withArrow
                      >
                        <ActionIcon
                          size={30}
                          variant="light"
                          mr={10}
                          onClick={() => handleView(claim)}
                        >
                          <IconEye stroke={2} />
                        </ActionIcon>
                      </Tooltip>
                      <Tooltip
                        label="Delete"
                        position="top"
                        arrowOffset={50}
                        arrowSize={6}
                        withArrow
                      >
                        <ActionIcon
                          size={30}
                          color="red"
                          variant="light"
                          onClick={() => handleDeleteClick(claim.claimId)}
                        >
                          <IconTrash stroke={2} />
                        </ActionIcon>
                      </Tooltip>
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </div>
        )}
      </Paper>

      <div style={{ display: "flex", justifyContent: "center", marginTop: "16px" }}>
        <Pagination
          total={Math.ceil(filteredClaims.length / itemsPerPage)}
          value={activePage}
          onChange={setPage}
        />
      </div>

      <Modal
        opened={viewOpen}
        onClose={() => setViewOpen(false)}
        title={
          <Group spacing="xs">
            <ThemeIcon variant="light" radius="xl" size="lg" color="teal">
              <IconFileText size={20} />
            </ThemeIcon>
            <Title order={4}>Claim Details</Title>
          </Group>
        }
        size="xl"
        centered
        overlayProps={{ backgroundOpacity: 0.55, blur: 4 }}
      >
        {selectedClaim && (
          <Paper p="lg" withBorder>
            <Stack spacing="xl">
              <Divider label="Claim Information" labelPosition="center" />
              <Grid>
                <Grid.Col span={6}>
                  <Text size="sm" c="dimmed">
                    Vehicle Number
                  </Text>
                  <Text fw={600}>
                    {selectedClaim.vehicleAcquisitionDisposal?.vehicleNumber || 'N/A'}
                  </Text>
                </Grid.Col>
                <Grid.Col span={6}>
                  <Text size="sm" c="dimmed">
                    Policy Number
                  </Text>
                  <Text fw={600}>{selectedClaim.insurancePolicy?.policyNumber || 'N/A'}</Text>
                </Grid.Col>
                <Grid.Col span={6}>
                  <Text size="sm" c="dimmed">
                    Claim Number
                  </Text>
                  <Text fw={600}>{selectedClaim.claimNumber || 'N/A'}</Text>
                </Grid.Col>
                <Grid.Col span={6}>
                  <Text size="sm" c="dimmed">
                    Claim Date
                  </Text>
                  <Text fw={600}>{selectedClaim.claimDate || 'N/A'}</Text>
                </Grid.Col>
              </Grid>

              <Divider label="Amounts & Status" labelPosition="center" />
              <Grid>
                <Grid.Col span={6}>
                  <Text size="sm" c="dimmed">
                    Claim Amount
                  </Text>
                  <Group spacing="xs">
                    <IconCurrencyRupee size={16} color="green" />
                    <Text fw={600}>{selectedClaim.claimAmount || 'N/A'}</Text>
                  </Group>
                </Grid.Col>
                <Grid.Col span={6}>
                  <Text size="sm" c="dimmed">
                    Settlement Amount
                  </Text>
                  <Group spacing="xs">
                    <IconCurrencyRupee size={16} />
                    <Text fw={600}>{selectedClaim.settlementAmount || 'N/A'}</Text>
                  </Group>
                </Grid.Col>
                <Grid.Col span={6}>
                  <Text size="sm" c="dimmed">
                    Claim Status
                  </Text>
                  <Badge
                    color={
                      selectedClaim.claimStatus === "Approved"
                        ? "green"
                        : selectedClaim.claimStatus === "Rejected"
                          ? "red"
                          : "yellow"
                    }
                    variant="filled"
                  >
                    {selectedClaim.claimStatus || 'N/A'}
                  </Badge>
                </Grid.Col>
                <Grid.Col span={6}>
                  <Text size="sm" c="dimmed">
                    Settlement Date
                  </Text>
                  <Text fw={600}>{selectedClaim.settlementDate || 'N/A'}</Text>
                </Grid.Col>
              </Grid>

              <Divider label="Vehicle & Driver Info" labelPosition="center" />
              <Grid>
                <Grid.Col span={6}>
                  <Text size="sm" c="dimmed">
                    Vehicle Type
                  </Text>
                  <Text fw={600}>{selectedClaim.vehicleType || 'N/A'}</Text>
                </Grid.Col>
                <Grid.Col span={6}>
                  <Text size="sm" c="dimmed">
                    Vehicle Capacity
                  </Text>
                  <Text fw={600}>{selectedClaim.vehicleCapacity || 'N/A'}</Text>
                </Grid.Col>
                <Grid.Col span={6}>
                  <Text size="sm" c="dimmed">
                    Driver Name
                  </Text>
                  <Group spacing="xs">
                    <IconUser size={16} />
                    <Text fw={600}>{selectedClaim.driver?.driverName || 'N/A'}</Text>
                  </Group>
                </Grid.Col>
                <Grid.Col span={6}>
                  <Text size="sm" c="dimmed">
                    License Number
                  </Text>
                  <Text fw={600}>{selectedClaim.driver?.licenseNumber || 'N/A'}</Text>
                </Grid.Col>
                <Grid.Col span={6}>
                  <Text size="sm" c="dimmed">
                    Driver Phone Number
                  </Text>
                  <Text fw={600}>{selectedClaim.driver?.phoneNumber || 'N/A'}</Text>
                </Grid.Col>
                <Grid.Col span={6}>
                  <Text size="sm" c="dimmed">
                    Insurance Expiry
                  </Text>
                  <Text fw={600}>{selectedClaim.insuranceExpiryDate || 'N/A'}</Text>
                </Grid.Col>
              </Grid>

              <Divider label="Payment & Document" labelPosition="center" />
              <Grid>
                <Grid.Col span={6}>
                  <Text size="sm" c="dimmed">
                    Payment Mode
                  </Text>
                  <Text fw={600}>{selectedClaim.paymentMode || 'N/A'}</Text>
                </Grid.Col>
                <Grid.Col span={6}>
                  <Text size="sm" c="dimmed">
                    Payment Status
                  </Text>
                  <Badge
                    color={
                      selectedClaim.paymentStatus === "Completed"
                        ? "green"
                        : selectedClaim.paymentStatus === "Failed"
                          ? "red"
                          : "orange"
                    }
                    variant="outline"
                  >
                    {selectedClaim.paymentStatus || 'N/A'}
                  </Badge>
                </Grid.Col>
                <Grid.Col span={12}>
                  <Text size="sm" c="dimmed">
                    Claim Description
                  </Text>
                  <Text>{selectedClaim.claimDescription || 'N/A'}</Text>
                </Grid.Col>
                <Grid.Col span={12}>
                  <Text size="sm" c="dimmed">
                    Claim Document
                  </Text>
                  {selectedClaim.document ? (
                    <Anchor
                      href={selectedClaim.document}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Group spacing="xs">
                        <ThemeIcon variant="light" color="blue">
                          <IconFileText size={16} />
                        </ThemeIcon>
                        <Text>View Document</Text>
                      </Group>
                    </Anchor>
                  ) : (
                    <Text c="dimmed">No document available</Text>
                  )}
                </Grid.Col>
              </Grid>
            </Stack>
          </Paper>
        )}
      </Modal>

      <Modal
        opened={confirmDeleteOpen}
        onClose={() => setConfirmDeleteOpen(false)}
        title="Confirm Delete"
        centered
      >
        <p>Are you sure you want to delete this claim?</p>
        <Group position="right" mt="md">
          <Button variant="outline" onClick={() => setConfirmDeleteOpen(false)}>
            No
          </Button>
          <Button color="red" onClick={confirmDelete}>
            Yes
          </Button>
        </Group>
      </Modal>

      <Modal
        size="lg"
        opened={editOpen}
        onClose={() => {
          setEditOpen(false);
          form.reset();
          setSelectedClaim(null);
          setOtpVerified(false);
          setOtp('');
        }}
        title="Edit Claim Information"
        centered
      >
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Grid gutter="md">
            <Grid.Col span={6}>
              <Select
                label="Vehicle Number"
                placeholder="Select Vehicle Number"
                data={vehicles}
                value={form.values.vehicleNumber}
                onChange={(value) => form.setFieldValue('vehicleNumber', value)}
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <Select
                label="Policy Number"
                placeholder="Select Policy Number"
                data={policies}
                value={form.values.policyNumber}
                onChange={(value) => form.setFieldValue('policyNumber', value)}
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Claim Number"
                placeholder="Enter Claim Number"
                {...form.getInputProps('claimNumber')}
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <NumberInput
                label="Claim Amount"
                placeholder="Enter Claim Amount"
                min={0}
                {...form.getInputProps('claimAmount')}
                required
              />
            </Grid.Col>
            <Grid.Col span={3}>
              <TextInput
                label="Email"
                placeholder="vicky@gmail.com"
                value={email}
                readOnly
                required
                disabled
              />
            </Grid.Col>
            <Grid.Col span={3}>
              <Button fullWidth variant="outline" mt={24} onClick={handleSendOtp}>
                Send OTP
              </Button>
            </Grid.Col>
            <Grid.Col span={3}>
              <TextInput
                label="Enter OTP"
                placeholder="6-digit code"
                value={otp}
                onChange={(e) => setOtp(e.currentTarget.value)}
                disabled={!email}
                required
              />
            </Grid.Col>
            <Grid.Col span={3}>
              <Button
                fullWidth
                variant="light"
                color="green"
                mt={22}
                onClick={handleVerifyOtp}
                disabled={!otp}
              >
                Verify OTP
              </Button>
            </Grid.Col>
            <Grid.Col span={6}>
              <Select
                label="Claim Status"
                placeholder="Select Claim Status"
                data={['Pending', 'Approved', 'Rejected']}
                {...form.getInputProps('claimStatus')}
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <Textarea
                label="Claim Description"
                placeholder="Enter Claim Description"
                {...form.getInputProps('claimDescription')}
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <NumberInput
                label="Settlement Amount"
                placeholder="Enter Settlement Amount"
                min={0}
                {...form.getInputProps('settlementAmount')}
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Settlement Date"
                type="date"
                placeholder="Enter Settlement Date"
                {...form.getInputProps('settlementDate')}
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <Select
                label="Driver"
                placeholder="Select Driver"
                data={drivers}
                value={form.values.driverId}
                onChange={(value) => {
                  form.setFieldValue('driverId', value);
                  const selectedDriver = drivers.find(driver => driver.value === value);
                  if (selectedDriver) {
                    form.setFieldValue('driverName', selectedDriver.driverName);
                    form.setFieldValue('phoneNumber', selectedDriver.phoneNumber);
                  } else {
                    form.setFieldValue('driverName', '');
                    form.setFieldValue('phoneNumber', '');
                  }
                }}
                searchable
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Driver Name"
                placeholder="Driver Name"
                {...form.getInputProps('driverName')}
                disabled
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Driver Phone Number"
                placeholder="Driver Phone Number"
                {...form.getInputProps('phoneNumber')}
                disabled
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <Select
                label="Vehicle Type"
                placeholder="Select Vehicle Type"
                data={['Truck', 'Van', 'Container']}
                {...form.getInputProps('vehicleType')}
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <NumberInput
                label="Vehicle Capacity (Tons)"
                placeholder="Enter Vehicle Capacity"
                min={0}
                {...form.getInputProps('vehicleCapacity')}
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Insurance Expiry Date"
                type="date"
                placeholder="Enter Insurance Expiry Date"
                {...form.getInputProps('insuranceExpiryDate')}
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <Select
                label="Payment Mode"
                placeholder="Select Payment Mode"
                data={['Cash', 'Bank Transfer']}
                {...form.getInputProps('paymentMode')}
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <Select
                label="Payment Status"
                placeholder="Select Payment Status"
                data={['Pending', 'Completed']}
                {...form.getInputProps('paymentStatus')}
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <FileInput
                label="Upload Claim Document"
                placeholder="Upload Claim Document"
                accept="application/pdf,image/*"
                {...form.getInputProps('claimDocument')}
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <Button type="submit" loading={form.isSubmitting} disabled={!otpVerified}>
                Update Claim
              </Button>
            </Grid.Col>
          </Grid>
        </form>
      </Modal>
    </>
  );
};

export default AddClaimsInformation;