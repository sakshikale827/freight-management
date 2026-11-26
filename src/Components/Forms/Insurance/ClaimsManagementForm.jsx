// import React, { useState } from 'react';
// import { useDisclosure } from '@mantine/hooks';
// import { Modal, Button, Grid, TextInput, Select, FileInput, NumberInput } from '@mantine/core';
// import { notifications } from '@mantine/notifications';
// import { IconCheck } from "@tabler/icons-react";
// import AddClaimsInformation from './AddClaimsInformation';

// const ClaimsManagementForm = () => {
//   const [opened, { open, close }] = useDisclosure(false);
//   const [loading, setLoading] = useState(false);
//   const [vehicleNumbers] = useState(['ABC123', 'XYZ789']);
//   const [policyNumbers] = useState(['POL123', 'POL456']);
//   const [filteredPolicies, setFilteredPolicies] = useState([]);

//   const [formData, setFormData] = useState({
//     claimNumber: '',
//     claimDate: '',
//     claimAmount: '',
//     claimStatus: '',
//     claimDescription: '',
//     settlementAmount: '',
//     settlementDate: '',
//     vehicleNumber: '',
//     policyNumber: '',
//     claimDocument: null,
//     driverName: '',
//     driverLicense: '',
//     driverContact: '',
//     vehicleType: '',
//     vehicleCapacity: '',
//     insuranceExpiryDate: '',
//     freightType: '',
//     freightWeight: '',
//     freightVolume: '',
//     paymentMode: '',
//     paymentStatus: '',
//   });

//   const handleChange = (field, value) => {
//     setFormData(prev => ({ ...prev, [field]: value }));
//     if (field === 'vehicleNumber') {
//       setFilteredPolicies(policyNumbers);
//     }
//   };

//   const handleSubmit = () => {
//     setLoading(true);
//     const id = notifications.show({
//       loading: true,
//       title: 'Loading',
//       message: 'Submitting Claim record!',
//       autoClose: false,
//       withCloseButton: false,
//     });

//     setTimeout(() => {
//       setLoading(false);
//       notifications.update({
//         id,
//         title: 'Hurray 🌟',
//         message: 'Claim record saved successfully',
//         icon: <IconCheck style={{ width: 18, height: 18 }} />,
//         autoClose: 3000,
//       });
//       close();
//     }, 2000);
//   };

//   return (
//     <div>
//       <Button onClick={open}>Add Claims Information</Button>
//       <Modal size="lg" opened={opened} onClose={close} title="Claims Information" centered>
//         <Grid gutter="md">
//           {/* Vehicle and Policy Details */}
//           <Grid.Col span={6}><Select label="Vehicle Number" data={vehicleNumbers} value={formData.vehicleNumber} onChange={(value) => handleChange('vehicleNumber', value)} /></Grid.Col>
//           <Grid.Col span={6}><Select label="Policy Number" data={filteredPolicies} value={formData.policyNumber} onChange={(value) => handleChange('policyNumber', value)} /></Grid.Col>

//           {/* Claim Details */}
//           <Grid.Col span={6}><TextInput label="Claim Number" value={formData.claimNumber} onChange={(e) => handleChange('claimNumber', e.target.value)} /></Grid.Col>
//           <Grid.Col span={6}><TextInput label="Claim Date" type="date" value={formData.claimDate} onChange={(e) => handleChange('claimDate', e.target.value)} /></Grid.Col>
//           <Grid.Col span={6}><NumberInput label="Claim Amount" value={formData.claimAmount} onChange={(value) => handleChange('claimAmount', value)} /></Grid.Col>
//           <Grid.Col span={6}><Select label="Claim Status" data={['Pending', 'Approved', 'Rejected']} onChange={(value) => handleChange('claimStatus', value)} /></Grid.Col>
//           <Grid.Col span={6}><TextInput label="Claim Description" value={formData.claimDescription} onChange={(e) => handleChange('claimDescription', e.target.value)} /></Grid.Col>

//           {/* Settlement Details */}
//           <Grid.Col span={6}><NumberInput label="Settlement Amount" value={formData.settlementAmount} onChange={(value) => handleChange('settlementAmount', value)} /></Grid.Col>
//           <Grid.Col span={6}><TextInput label="Settlement Date" type="date" value={formData.settlementDate} onChange={(e) => handleChange('settlementDate', e.target.value)} /></Grid.Col>

//           {/* Driver Details */}
//           <Grid.Col span={6}><TextInput label="Driver Name" value={formData.driverName} onChange={(e) => handleChange('driverName', e.target.value)} /></Grid.Col>
//           <Grid.Col span={6}><TextInput label="Driver License Number" value={formData.driverLicense} onChange={(e) => handleChange('driverLicense', e.target.value)} /></Grid.Col>
//           <Grid.Col span={6}><TextInput label="Driver Contact" value={formData.driverContact} onChange={(e) => handleChange('driverContact', e.target.value)} /></Grid.Col>

//           {/* Vehicle Details */}
//           <Grid.Col span={6}><Select label="Vehicle Type" data={['Truck', 'Van', 'Container']} onChange={(value) => handleChange('vehicleType', value)} /></Grid.Col>
//           <Grid.Col span={6}><NumberInput label="Vehicle Capacity (Tons)" value={formData.vehicleCapacity} onChange={(value) => handleChange('vehicleCapacity', value)} /></Grid.Col>
//           <Grid.Col span={6}><TextInput label="Insurance Expiry Date" type="date" value={formData.insuranceExpiryDate} onChange={(e) => handleChange('insuranceExpiryDate', e.target.value)} /></Grid.Col>

//           {/* Freight Details */}
//           {/* <Grid.Col span={6}><TextInput label="Freight Type" value={formData.freightType} onChange={(e) => handleChange('freightType', e.target.value)} /></Grid.Col>
//           <Grid.Col span={6}><NumberInput label="Freight Weight (Kg)" value={formData.freightWeight} onChange={(value) => handleChange('freightWeight', value)} /></Grid.Col>
//           <Grid.Col span={6}><NumberInput label="Freight Volume (m³)" value={formData.freightVolume} onChange={(value) => handleChange('freightVolume', value)} /></Grid.Col> */}

//           {/* Payment Details */}
//           <Grid.Col span={6}><Select label="Payment Mode" data={['Cash', 'Bank Transfer']} onChange={(value) => handleChange('paymentMode', value)} /></Grid.Col>
//           <Grid.Col span={6}><Select label="Payment Status" data={['Pending', 'Completed']} onChange={(value) => handleChange('paymentStatus', value)} /></Grid.Col>

//           {/* Claim Document */}
//           <Grid.Col span={6}><FileInput label="Upload Claim Document" onChange={(file) => handleChange('claimDocument', file)} /></Grid.Col>

//           {/* Submit Button */}
//           <Grid.Col span={12}><Button onClick={handleSubmit} loading={loading}>Submit Claim</Button></Grid.Col>
//         </Grid>
//       </Modal>

//       <AddClaimsInformation/>
//     </div>
//   );
// };

// export default ClaimsManagementForm;




// import React, { useState, useEffect } from 'react';
// import { useDisclosure } from '@mantine/hooks';
// import {
//   Modal,
//   Button,
//   Grid,
//   TextInput,
//   Select,
//   FileInput,
//   NumberInput,
// } from '@mantine/core';
// import { notifications } from '@mantine/notifications';
// import { IconCheck, IconX } from '@tabler/icons-react';
// import AddClaimsInformation from './AddClaimsInformation';

// const dummyClaims = [
//   // ... your dummy claims data
// ];

// const ClaimsManagementForm = () => {
//   const [opened, { open, close }] = useDisclosure(false);
//   const [loading, setLoading] = useState(false);
//   const [vehicleNumbers] = useState(['MH14KX0757', 'MH21BB0015', 'H1ABS553354']);
//   const [policyNumbers] = useState(['POL111', 'POL098', 'POL123456789']);
//   const [filteredPolicies, setFilteredPolicies] = useState([]);
//   const [claims, setClaims] = useState([]);
//   const [selectedFile, setSelectedFile] = useState(null);

//   const [formData, setFormData] = useState({
//     claimNumber: '',
//     claimDate: '',
//     claimAmount: '',
//     claimStatus: '',
//     claimDescription: '',
//     settlementAmount: '',
//     settlementDate: '',
//     vehicleNumber: '',
//     policyNumber: '',
//     claimDocument: '', // This will hold the file name temporarily
//     driverName: '',
//     driverLicense: '',
//     driverContact: '',
//     vehicleType: '',
//     vehicleCapacity: '',
//     insuranceExpiryDate: '',
//     paymentMode: '',
//     paymentStatus: '',
//   });

//   useEffect(() => {
//     const storedClaims = JSON.parse(localStorage.getItem('claimsData')) || [];
//     setClaims([...dummyClaims, ...storedClaims]);
//   }, []);

//   const handleChange = (field, value) => {
//     setFormData((prev) => ({ ...prev, [field]: value }));
//     if (field === 'vehicleNumber') {
//       setFilteredPolicies(policyNumbers);
//     }
//   };

//   const handleFileChange = (file) => {
//     setSelectedFile(file);
//     setFormData((prev) => ({ ...prev, claimDocument: file?.name || '' }));
//   };

//   const handleSubmit = async () => {
//     setLoading(true);
//     const notificationId = notifications.show({
//       loading: true,
//       title: 'Submitting Claim',
//       message: 'Sending claim data to the server...',
//       autoClose: false,
//       withCloseButton: false,
//     });

//     try {
//       const claimDataToSend = {
//         claimNumber: formData.claimNumber,
//         claimDate: formData.claimDate,
//         claimAmount: parseFloat(formData.claimAmount),
//         claimStatus: formData.claimStatus,
//         claimDescription: formData.claimDescription,
//         settlementAmount: parseFloat(formData.settlementAmount),
//         settlementDate: formData.settlementDate,
//         vehicleAcquisitionDisposal: {
//           vehicleNumber: formData.vehicleNumber,
//         },
//         insurancePolicy: {
//           policyNumber: formData.policyNumber,
//         },
//       };

//       const formDataToSend = new FormData();
//       formDataToSend.append('claim', JSON.stringify(claimDataToSend));
//       if (selectedFile) {
//         formDataToSend.append('claimDocument', selectedFile);
//       }

//       const response = await fetch('http://localhost:9090/carrier/claims', {
//         method: 'POST',
//         body: formDataToSend,
//       });

//       if (!response.ok) {
//         const errorData = await response.json();
//         console.error('API Error:', errorData);
//         notifications.update({
//           id: notificationId,
//           title: 'Error',
//           message: `Failed to submit claim: ${response.statusText}`,
//           icon: <IconX style={{ width: 18, height: 18 }} />,
//           autoClose: 5000,
//           color: 'red',
//         });
//       } else {
//         const responseData = await response.json();
//         console.log('API Response:', responseData);
//         setClaims(responseData); // Update claims state with API response
//         notifications.update({
//           id: notificationId,
//           title: 'Success 🎉',
//           message: 'Claim submitted and data updated successfully!',
//           icon: <IconCheck style={{ width: 18, height: 18 }} />,
//           autoClose: 3000,
//           color: 'green',
//         });
//         setFormData({
//           claimNumber: '',
//           claimDate: '',
//           claimAmount: '',
//           claimStatus: '',
//           claimDescription: '',
//           settlementAmount: '',
//           settlementDate: '',
//           vehicleNumber: '',
//           policyNumber: '',
//           claimDocument: '',
//           driverName: '',
//           driverLicense: '',
//           driverContact: '',
//           vehicleType: '',
//           vehicleCapacity: '',
//           insuranceExpiryDate: '',
//           paymentMode: '',
//           paymentStatus: '',
//         });
//         setSelectedFile(null);
//         close();
//       }
//     } catch (error) {
//       console.error('Fetch Error:', error);
//       notifications.update({
//         id: notificationId,
//         title: 'Error',
//         message: 'An unexpected error occurred while submitting the claim.',
//         icon: <IconX style={{ width: 18, height: 18 }} />,
//         autoClose: 5000,
//         color: 'red',
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div>
//       <Button onClick={open}>Add Claims Information</Button>
//       <Modal size="lg" opened={opened} onClose={close} title="Claims Information" centered>
//         <Grid gutter="md">
//           {/* <Grid.Col span={6}>
//             <Select
//               label="Vehicle Number"
//               data={vehicleNumbers}
//               value={formData.vehicleNumber}
//               onChange={(value) => handleChange('vehicleNumber', value)}
//             />
//           </Grid.Col> */}
//           <Grid.Col span={6}>
//             <TextInput
//               label="Vehicle Number"
//               value={formData.vehicleNumber}
//               onChange={(e) => handleChange('vehicleNumber', e.target.value)}
//             />
//           </Grid.Col>

//           {/* <Grid.Col span={6}>
//             <Select
//               label="Policy Number"
//               data={filteredPolicies}
//               value={formData.policyNumber}
//               onChange={(value) => handleChange('policyNumber', value)}
//             />
//           </Grid.Col> */}
//           <Grid.Col span={6}>
//             <TextInput
//               label="Policy Number"
//               value={formData.policyNumber}
//               onChange={(e) => handleChange('policyNumber', e.target.value)}
//             />
//           </Grid.Col>

//           <Grid.Col span={6}>
//             <TextInput
//               label="Claim Number"
//               value={formData.claimNumber}
//               onChange={(e) => handleChange('claimNumber', e.target.value)}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="Claim Date"
//               type="date"
//               value={formData.claimDate}
//               onChange={(e) => handleChange('claimDate', e.target.value)}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <NumberInput
//               label="Claim Amount"
//               value={formData.claimAmount}
//               onChange={(value) => handleChange('claimAmount', value)}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <Select
//               label="Claim Status"
//               data={['Pending', 'Approved', 'Rejected']}
//               value={formData.claimStatus}
//               onChange={(value) => handleChange('claimStatus', value)}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="Claim Description"
//               value={formData.claimDescription}
//               onChange={(e) => handleChange('claimDescription', e.target.value)}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <NumberInput
//               label="Settlement Amount"
//               value={formData.settlementAmount}
//               onChange={(value) => handleChange('settlementAmount', value)}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="Settlement Date"
//               type="date"
//               value={formData.settlementDate}
//               onChange={(e) => handleChange('settlementDate', e.target.value)}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="Driver Name"
//               value={formData.driverName}
//               onChange={(e) => handleChange('driverName', e.target.value)}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="Driver License Number"
//               value={formData.driverLicense}
//               onChange={(e) => handleChange('driverLicense', e.target.value)}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="Driver Contact"
//               value={formData.driverContact}
//               onChange={(e) => handleChange('driverContact', e.target.value)}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <Select
//               label="Vehicle Type"
//               data={['Truck', 'Van', 'Container']}
//               value={formData.vehicleType}
//               onChange={(value) => handleChange('vehicleType', value)}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <NumberInput
//               label="Vehicle Capacity (Tons)"
//               value={formData.vehicleCapacity}
//               onChange={(value) => handleChange('vehicleCapacity', value)}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="Insurance Expiry Date"
//               type="date"
//               value={formData.insuranceExpiryDate}
//               onChange={(e) => handleChange('insuranceExpiryDate', e.target.value)}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <Select
//               label="Payment Mode"
//               data={['Cash', 'Bank Transfer']}
//               value={formData.paymentMode}
//               onChange={(value) => handleChange('paymentMode', value)}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <Select
//               label="Payment Status"
//               data={['Pending', 'Completed']}
//               value={formData.paymentStatus}
//               onChange={(value) => handleChange('paymentStatus', value)}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <FileInput label="Upload Claim Document" onChange={handleFileChange} />
//           </Grid.Col>
//           <Grid.Col span={12}>
//             <Button onClick={handleSubmit} loading={loading}>
//               Submit Claim
//             </Button>
//           </Grid.Col>
//         </Grid>
//       </Modal>

//       <AddClaimsInformation claims={claims} />
//     </div>
//   );
// };

// export default ClaimsManagementForm;


// import React, { useState, useEffect } from 'react';
// import { useDisclosure } from '@mantine/hooks';
// import {
//   Modal,
//   Button,
//   Grid,
//   TextInput,
//   Select,
//   FileInput,
//   NumberInput,
// } from '@mantine/core';
// import { notifications } from '@mantine/notifications';
// import { IconCheck, IconX } from '@tabler/icons-react';
// import axios from 'axios';
// import AddClaimsInformation from './AddClaimsInformation';

// const dummyClaims = [
//   // Add any dummy claims data if needed
// ];

// const ClaimsManagementForm = () => {
//   const [opened, { open, close }] = useDisclosure(false);
//   const [loading, setLoading] = useState(false);
//   const [vehicleNumbers] = useState(['MH14KX0757', 'MH21BB0015', 'H1ABS553354']);
//   const [policyNumbers] = useState(['POL111', 'POL098', 'POL123456789']);
//   const [filteredPolicies, setFilteredPolicies] = useState([]);
//   const [claims, setClaims] = useState([]);
//   const [drivers, setDrivers] = useState([]);
//   const [selectedFile, setSelectedFile] = useState(null);

//   const [formData, setFormData] = useState({
//     claimNumber: '',
//     claimDate: '',
//     claimAmount: '',
//     claimStatus: '',
//     claimDescription: '',
//     settlementAmount: '',
//     settlementDate: '',
//     vehicleNumber: '',
//     policyNumber: '',
//     claimDocument: '',
//     driverId: '',
//     driverName: '',
//     phoneNumber: '',
//     vehicleType: '',
//     vehicleCapacity: '',
//     insuranceExpiryDate: '',
//     paymentMode: '',
//     paymentStatus: '',
//   });

//   useEffect(() => {
//     const storedClaims = JSON.parse(localStorage.getItem('claimsData')) || [];
//     setClaims([...dummyClaims, ...storedClaims]);

//     // Fetch drivers
//     const fetchDrivers = async () => {
//       try {
//         const response = await axios.get('http://localhost:9090/carrier/drivers');
//         const driverOptions = response.data.map(driver => ({
//           value: driver.id.toString(),
//           label: driver.driverName,
//           driverName: driver.driverName,
//           phoneNumber: driver.phoneNumber,
//         }));
//         setDrivers(driverOptions);
//       } catch (error) {
//         console.error('Failed to fetch drivers:', error);
//         notifications.show({
//           title: 'Error',
//           message: 'Failed to load drivers. Please try again.',
//           color: 'red',
//         });
//       }
//     };

//     fetchDrivers();
//   }, []);

//   const handleChange = (field, value) => {
//     setFormData((prev) => ({ ...prev, [field]: value }));
//     if (field === 'vehicleNumber') {
//       setFilteredPolicies(policyNumbers);
//     }
//     if (field === 'driverId') {
//       const selectedDriver = drivers.find(driver => driver.value === value);
//       if (selectedDriver) {
//         setFormData(prev => ({
//           ...prev,
//           driverName: selectedDriver.driverName,
//           phoneNumber: selectedDriver.phoneNumber,
//         }));
//       } else {
//         setFormData(prev => ({
//           ...prev,
//           driverName: '',
//           phoneNumber: '',
//         }));
//       }
//     }
//   };

//   const handleFileChange = (file) => {
//     setSelectedFile(file);
//     setFormData((prev) => ({ ...prev, claimDocument: file?.name || '' }));
//   };

//   const handleSubmit = async (refreshClaims) => {
//     if (!formData.driverId) {
//       notifications.show({
//         title: 'Error',
//         message: 'Please select a driver.',
//         color: 'red',
//       });
//       return;
//     }

//     setLoading(true);
//     const notificationId = notifications.show({
//       loading: true,
//       title: 'Submitting Claim',
//       message: 'Sending claim data to the server...',
//       autoClose: false,
//       withCloseButton: false,
//     });

//     try {
//       const claimDataToSend = {
//         claimNumber: formData.claimNumber,
//         claimDate: formData.claimDate,
//         claimAmount: parseFloat(formData.claimAmount),
//         claimStatus: formData.claimStatus,
//         claimDescription: formData.claimDescription,
//         settlementAmount: parseFloat(formData.settlementAmount),
//         settlementDate: formData.settlementDate,
//         vehicleAcquisitionDisposal: {
//           vehicleNumber: formData.vehicleNumber,
//         },
//         insurancePolicy: {
//           policyNumber: formData.policyNumber,
//         },
//         driver: {
//           id: parseInt(formData.driverId),
//         },
//         vehicleType: formData.vehicleType,
//         vehicleCapacity: formData.vehicleCapacity,
//         insuranceExpiryDate: formData.insuranceExpiryDate,
//         paymentMode: formData.paymentMode,
//         paymentStatus: formData.paymentStatus,
//         document: formData.claimDocument,
//       };

//       const formDataToSend = new FormData();
//       formDataToSend.append('claim', JSON.stringify(claimDataToSend));
//       if (selectedFile) {
//         formDataToSend.append('claimDocument', selectedFile);
//       }

//       const response = await fetch('http://localhost:9090/carrier/claims', {
//         method: 'POST',
//         body: formDataToSend,
//       });

//       if (!response.ok) {
//         const errorData = await response.json();
//         console.error('API Error:', errorData);
//         notifications.update({
//           id: notificationId,
//           title: 'Error',
//           message: `Failed to submit claim: ${errorData.message || response.statusText}`,
//           icon: <IconX style={{ width: 18, height: 18 }} />,
//           autoClose: 5000,
//           color: 'red',
//         });
//       } else {
//         const responseData = await response.json();
//         console.log('API Response:', responseData);
//         setClaims((prev) => [...prev, responseData]);
//         notifications.update({
//           id: notificationId,
//           title: 'Success 🎉',
//           message: 'Claim submitted and data updated successfully!',
//           icon: <IconCheck style={{ width: 18, height: 18 }} />,
//           autoClose: 3000,
//           color: 'green',
//         });
//         setFormData({
//           claimNumber: '',
//           claimDate: '',
//           claimAmount: '',
//           claimStatus: '',
//           claimDescription: '',
//           settlementAmount: '',
//           settlementDate: '',
//           vehicleNumber: '',
//           policyNumber: '',
//           claimDocument: '',
//           driverId: '',
//           driverName: '',
//           phoneNumber: '',
//           vehicleType: '',
//           vehicleCapacity: '',
//           insuranceExpiryDate: '',
//           paymentMode: '',
//           paymentStatus: '',
//         });
//         setSelectedFile(null);
//         close();
//         if (refreshClaims) {
//           refreshClaims();
//         }
//       }
//     } catch (error) {
//       console.error('Fetch Error:', error);
//       // notifications.update({
//       //   id: notificationId,
//       //   title: 'Error',
//       //   // message: 'An unexpected error occurred while submitting the claim.',
//       //   icon: <IconX style={{ width: 18, height: 18 }} />,
//       //   autoClose: 5000,
//       //   color: 'red',
//       // });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div>
//       <Button onClick={open}>Add Claims Information</Button>
//       {/* <Modal size="lg" opened={opened} onClose={close} title="Claims Information" centered>
//         <Grid gutter="md">
//           <Grid.Col span={6}>
//             <TextInput
//               label="Vehicle Number"
//               value={formData.vehicleNumber}
//               onChange={(e) => handleChange('vehicleNumber', e.target.value)}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="Policy Number"
//               value={formData.policyNumber}
//               onChange={(e) => handleChange('policyNumber', e.target.value)}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="Claim Number"
//               value={formData.claimNumber}
//               onChange={(e) => handleChange('claimNumber', e.target.value)}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="Claim Date"
//               type="date"
//               value={formData.claimDate}
//               onChange={(e) => handleChange('claimDate', e.target.value)}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <NumberInput
//               label="Claim Amount"
//               value={formData.claimAmount}
//               onChange={(value) => handleChange('claimAmount', value)}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <Select
//               label="Claim Status"
//               data={['Pending', 'Approved', 'Rejected']}
//               value={formData.claimStatus}
//               onChange={(value) => handleChange('claimStatus', value)}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="Claim Description"
//               value={formData.claimDescription}
//               onChange={(e) => handleChange('claimDescription', e.target.value)}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <NumberInput
//               label="Settlement Amount"
//               value={formData.settlementAmount}
//               onChange={(value) => handleChange('settlementAmount', value)}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="Settlement Date"
//               type="date"
//               value={formData.settlementDate}
//               onChange={(e) => handleChange('settlementDate', e.target.value)}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <Select
//               label="Driver"
//               placeholder="Select Driver"
//               data={drivers}
//               value={formData.driverId}
//               onChange={(value) => handleChange('driverId', value)}
//               searchable
//               required
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="Driver Name"
//               value={formData.driverName}
//               onChange={(e) => handleChange('driverName', e.target.value)}
//               disabled
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="Driver Phone Number"
//               value={formData.phoneNumber}
//               onChange={(e) => handleChange('phoneNumber', e.target.value)}
//               disabled
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <Select
//               label="Vehicle Type"
//               data={['Truck', 'Van', 'Container']}
//               value={formData.vehicleType}
//               onChange={(value) => handleChange('vehicleType', value)}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <NumberInput
//               label="Vehicle Capacity (Tons)"
//               value={formData.vehicleCapacity}
//               onChange={(value) => handleChange('vehicleCapacity', value)}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="Insurance Expiry Date"
//               type="date"
//               value={formData.insuranceExpiryDate}
//               onChange={(e) => handleChange('insuranceExpiryDate', e.target.value)}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <Select
//               label="Payment Mode"
//               data={['Cash', 'Bank Transfer']}
//               value={formData.paymentMode}
//               onChange={(value) => handleChange('paymentMode', value)}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <Select
//               label="Payment Status"
//               data={['Pending', 'Completed']}
//               value={formData.paymentStatus}
//               onChange={(value) => handleChange('paymentStatus', value)}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <FileInput label="Upload Claim Document" onChange={handleFileChange} />
//           </Grid.Col>
//           <Grid.Col span={12}>
//             <Button onClick={() => handleSubmit(() => fetchClaimsData())} loading={loading}>
//               Submit Claim
//             </Button>
//           </Grid.Col>
//         </Grid>
//       </Modal> */}
//       <Modal size="lg" opened={opened} onClose={close} title="Claims Information" centered>
//         <Grid gutter="md">
//           <Grid.Col span={6}>
//             <TextInput
//               label="Vehicle Number"
//               value={formData.vehicleNumber}
//               onChange={(e) => handleChange('vehicleNumber', e.target.value)}
//               placeholder="Enter vehicle number"
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="Policy Number"
//               value={formData.policyNumber}
//               onChange={(e) => handleChange('policyNumber', e.target.value)}
//               placeholder="Enter policy number"
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="Claim Number"
//               value={formData.claimNumber}
//               onChange={(e) => handleChange('claimNumber', e.target.value)}
//               placeholder="Enter claim number"
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="Claim Date"
//               type="date"
//               value={formData.claimDate}
//               onChange={(e) => handleChange('claimDate', e.target.value)}
//               placeholder="Select claim date"
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <NumberInput
//               label="Claim Amount"
//               value={formData.claimAmount}
//               onChange={(value) => handleChange('claimAmount', value)}
//               placeholder="Enter claim amount"
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <Select
//               label="Claim Status"
//               data={['Pending', 'Approved', 'Rejected']}
//               value={formData.claimStatus}
//               onChange={(value) => handleChange('claimStatus', value)}
//               placeholder="Select claim status"
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="Claim Description"
//               value={formData.claimDescription}
//               onChange={(e) => handleChange('claimDescription', e.target.value)}
//               placeholder="Enter description"
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <NumberInput
//               label="Settlement Amount"
//               value={formData.settlementAmount}
//               onChange={(value) => handleChange('settlementAmount', value)}
//               placeholder="Enter settlement amount"
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="Settlement Date"
//               type="date"
//               value={formData.settlementDate}
//               onChange={(e) => handleChange('settlementDate', e.target.value)}
//               placeholder="Select settlement date"
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <Select
//               label="Driver"
//               placeholder="Select Driver"
//               data={drivers}
//               value={formData.driverId}
//               onChange={(value) => handleChange('driverId', value)}
//               searchable
//               required
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="Driver Name"
//               value={formData.driverName}
//               onChange={(e) => handleChange('driverName', e.target.value)}
//               disabled
//               placeholder="Driver name"
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="Driver Phone Number"
//               value={formData.phoneNumber}
//               onChange={(e) => handleChange('phoneNumber', e.target.value)}
//               disabled
//               placeholder="Phone number"
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <Select
//               label="Vehicle Type"
//               data={['Truck', 'Van', 'Container']}
//               value={formData.vehicleType}
//               onChange={(value) => handleChange('vehicleType', value)}
//               placeholder="Select vehicle type"
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <NumberInput
//               label="Vehicle Capacity (Tons)"
//               value={formData.vehicleCapacity}
//               onChange={(value) => handleChange('vehicleCapacity', value)}
//               placeholder="Enter capacity in tons"
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="Insurance Expiry Date"
//               type="date"
//               value={formData.insuranceExpiryDate}
//               onChange={(e) => handleChange('insuranceExpiryDate', e.target.value)}
//               placeholder="Select expiry date"
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <Select
//               label="Payment Mode"
//               data={['Cash', 'Bank Transfer']}
//               value={formData.paymentMode}
//               onChange={(value) => handleChange('paymentMode', value)}
//               placeholder="Select payment mode"
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <Select
//               label="Payment Status"
//               data={['Pending', 'Completed']}
//               value={formData.paymentStatus}
//               onChange={(value) => handleChange('paymentStatus', value)}
//               placeholder="Select payment status"
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <FileInput label="Upload Claim Document" onChange={handleFileChange} placeholder="Choose a file" />
//           </Grid.Col>
//           <Grid.Col span={12}>
//             <Button onClick={() => handleSubmit(() => fetchClaimsData())} loading={loading}>
//               Submit Claim
//             </Button>
//           </Grid.Col>
//         </Grid>
//       </Modal>

//       <AddClaimsInformation claims={claims} refreshClaims={() => fetchClaimsData()} />
//     </div>
//   );
// };

// export default ClaimsManagementForm;


import React, { useState, useEffect } from 'react';
import { useDisclosure } from '@mantine/hooks';
import {
  Modal,
  Button,
  Grid,
  TextInput,
  Select,
  FileInput,
  NumberInput,
} from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { IconCheck, IconX } from '@tabler/icons-react';
import axios from 'axios';
import AddClaimsInformation from './AddClaimsInformation';

const dummyClaims = [
  // Add any dummy claims data if needed
];

const ClaimsManagementForm = () => {
  const [opened, { open, close }] = useDisclosure(false);
  const [loading, setLoading] = useState(false);
  const [vehicleSuggestions, setVehicleSuggestions] = useState([]);
  const [policySuggestions, setPolicySuggestions] = useState([]);
  const [claims, setClaims] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [customFields, setCustomFields] = useState([]); //added
   const TOKEN = localStorage.getItem('authToken');

  const [formData, setFormData] = useState({
    claimNumber: '',
    claimDate: '',
    claimAmount: '',
    claimStatus: '',
    claimDescription: '',
    settlementAmount: '',
    settlementDate: '',
    vehicleNumber: '',
    policyNumber: '',
    claimDocument: '',
    driverId: '',
    driverName: '',
    phoneNumber: '',
    vehicleType: '',
    vehicleCapacity: '',
    insuranceExpiryDate: '',
    paymentMode: '',
    paymentStatus: '',
  });

  // added + add custom field
  const handleAddCustomField = () => {
    setCustomFields((prevFields) => [...prevFields, { title: "", description: "" }]);
  };

  const handleCustomFieldChange = (index, name, value) => {
    const updatedFields = customFields.map((field, i) =>
      i === index ? { ...field, [name]: value } : field
    );
    setCustomFields(updatedFields);
  };

  const handleRemoveCustomField = (index) => {
    const updatedFields = customFields.filter((_, i) => i !== index);
    setCustomFields(updatedFields);
  }; // End + add custom field


  // Fetch vehicle numbers and drivers
  useEffect(() => {
    const storedClaims = JSON.parse(localStorage.getItem('claimsData')) || [];
    setClaims([...dummyClaims, ...storedClaims]);

    // Fetch vehicle numbers
    const fetchVehicleNumbers = async () => {
      try {
        setLoading(true);
        // const response = await axios.get('http://localhost:9090/carrier/insurance');
        const response = await axios.get('http://localhost:9090/carrier/insurance/all',{
           headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      }); 
        const uniqueVehicles = [...new Set(
          response.data.map(item => item.vehicleAcquisitionDisposal.vehicleNumber)
        )].map(number => ({ value: number, label: number }));
        setVehicleSuggestions(uniqueVehicles);
      } catch (error) {
        console.error('Error fetching vehicle numbers:', error);
        notifications.show({
          title: 'Error',
          message: 'Failed to load vehicle numbers. Please try again.',
          color: 'red',
        });
      } finally {
        setLoading(false);
      }
    };

    // Fetch drivers
    const fetchDrivers = async () => {
      try {
        // const response = await axios.get('http://localhost:9090/carrier/drivers');
        const response = await axios.get('http://localhost:9090/carrier/drivers/all',{
           headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      }); 
        const driverOptions = response.data.map(driver => ({
          value: driver.id.toString(),
          label: driver.driverName,
          driverName: driver.driverName,
          phoneNumber: driver.phoneNumber,
        }));
        setDrivers(driverOptions);
      } catch (error) {
        console.error('Failed to fetch drivers:', error);
        notifications.show({
          title: 'Error',
          message: 'Failed to load drivers. Please try again.',
          color: 'red',
        });
      }
    };

    fetchVehicleNumbers();
    fetchDrivers();
  }, []);

  // Fetch policy numbers when vehicle number changes
  useEffect(() => {
    const fetchPolicyNumbers = async () => {
      if (formData.vehicleNumber) {
        try {
          setLoading(true);
          // const response = await axios.get('http://localhost:9090/carrier/insurance');
          const response = await axios.get('http://localhost:9090/carrier/insurance/all',{
           headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      }); 
          const seenPolicyNumbers = new Set();
          const filteredPolicies = response.data
            .filter(item => item.vehicleAcquisitionDisposal.vehicleNumber === formData.vehicleNumber)
            .filter(item => {
              if (!seenPolicyNumbers.has(item.policyNumber)) {
                seenPolicyNumbers.add(item.policyNumber);
                return true;
              }
              return false;


            })
            .map(item => ({
              value: item.policyNumber,
              label: item.policyNumber,
              vehicleType: item.vehicleAcquisitionDisposal.vehicleType,
              vehicleCapacity: item.vehicleAcquisitionDisposal.vehicleCapacity
            }));
          setPolicySuggestions(filteredPolicies);
        } catch (error) {
          console.error('Error fetching policy numbers:', error);
          notifications.show({
            title: 'Error',
            message: 'Failed to load policy numbers. Please try again.',
            color: 'red',
          });
        } finally {
          setLoading(false);
        }
      } else {
        setPolicySuggestions([]);
      }
    };
    fetchPolicyNumbers();
  }, [formData.vehicleNumber]);

  const handleChange = (field, value) => {
    setFormData((prev) => {
      const newData = { ...prev, [field]: value };

      // Auto-fill vehicleType and vehicleCapacity when policy number is selected
      if (field === 'policyNumber' && value) {
        const selectedPolicy = policySuggestions.find(policy => policy.value === value);
        if (selectedPolicy) {
          newData.vehicleType = selectedPolicy.vehicleType;
          newData.vehicleCapacity = selectedPolicy.vehicleCapacity;
        }
      }

      // Update driver details when driverId changes
      if (field === 'driverId' && value) {
        const selectedDriver = drivers.find(driver => driver.value === value);
        if (selectedDriver) {
          newData.driverName = selectedDriver.driverName;
          newData.phoneNumber = selectedDriver.phoneNumber;
        } else {
          newData.driverName = '';
          newData.phoneNumber = '';
        }
      }

      return newData;
    });
  };

  const handleFileChange = (file) => {
    setSelectedFile(file);
    setFormData((prev) => ({ ...prev, claimDocument: file?.name || '' }));
  };

  const handleSubmit = async (refreshClaims) => {
    if (!formData.driverId) {
      notifications.show({
        title: 'Error',
        message: 'Please select a driver.',
        color: 'red',
      });
      return;
    }

    setLoading(true);
    const notificationId = notifications.show({
      loading: true,
      title: 'Submitting Claim',
      message: 'Sending claim data to the server...',
      autoClose: false,
      withCloseButton: false,
    });

    try {
      const claimDataToSend = {
        claimNumber: formData.claimNumber,
        claimDate: formData.claimDate,
        claimAmount: parseFloat(formData.claimAmount),
        claimStatus: formData.claimStatus,
        claimDescription: formData.claimDescription,
        settlementAmount: parseFloat(formData.settlementAmount),
        settlementDate: formData.settlementDate,
        vehicleAcquisitionDisposal: {
          vehicleNumber: formData.vehicleNumber,
        },
        insurancePolicy: {
          policyNumber: formData.policyNumber,
        },
        driver: {
          id: parseInt(formData.driverId),
        },
        vehicleType: formData.vehicleType,
        vehicleCapacity: formData.vehicleCapacity,
        insuranceExpiryDate: formData.insuranceExpiryDate,
        paymentMode: formData.paymentMode,
        paymentStatus: formData.paymentStatus,
        document: formData.claimDocument,
      };

      const formDataToSend = new FormData();
      formDataToSend.append('claim', JSON.stringify(claimDataToSend));
      if (selectedFile) {
        formDataToSend.append('claimDocument', selectedFile);
      }

      const response = await fetch('http://localhost:9090/carrier/claims', {
        method: 'POST',
        body: formDataToSend,
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error('API Error:', errorData);
        notifications.update({
          id: notificationId,
          title: 'Error',
          message: `Failed to submit claim: ${errorData.message || response.statusText}`,
          icon: <IconX style={{ width: 18, height: 18 }} />,
          autoClose: 5000,
          color: 'red',
        });
      } else {
        const responseData = await response.json();
        console.log('API Response:', responseData);
        setClaims((prev) => [...prev, responseData]);
        notifications.update({
          id: notificationId,
          title: 'Success 🎉',
          message: 'Claim submitted and data updated successfully!',
          icon: <IconCheck style={{ width: 18, height: 18 }} />,
          autoClose: 3000,
          color: 'green',
        });
        setFormData({
          claimNumber: '',
          claimDate: '',
          claimAmount: '',
          claimStatus: '',
          claimDescription: '',
          settlementAmount: '',
          settlementDate: '',
          vehicleNumber: '',
          policyNumber: '',
          claimDocument: '',
          driverId: '',
          driverName: '',
          phoneNumber: '',
          vehicleType: '',
          vehicleCapacity: '',
          insuranceExpiryDate: '',
          paymentMode: '',
          paymentStatus: '',
        });
        setSelectedFile(null);
        close();
        if (refreshClaims) {
          refreshClaims();
        }
      }
    } catch (error) {
      console.error('Fetch Error:', error);
      notifications.update({
        id: notificationId,
        title: 'Error',
        message: 'An unexpected error occurred while submitting the claim.',
        icon: <IconX style={{ width: 18, height: 18 }} />,
        autoClose: 5000,
        color: 'red',
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchClaimsData = async () => {
    // Implement fetchClaimsData logic if needed
    console.log('Fetching claims data...');
  };

  return (
    <div>
      <Button onClick={open}>Add Claims Information</Button>
      {/* <Modal size="lg" opened={opened} onClose={close} title="Claims Information" centered>
        <Grid gutter="md">
          <Grid.Col span={6}>
            <Select
              label="Vehicle Number"
              placeholder="Select vehicle number"
              data={vehicleSuggestions}
              value={formData.vehicleNumber}
              onChange={(value) => handleChange('vehicleNumber', value)}
              searchable
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <Select
              label="Policy Number"
              placeholder="Select policy number"
              data={policySuggestions}
              value={formData.policyNumber}
              onChange={(value) => handleChange('policyNumber', value)}
              searchable
              disabled={!formData.vehicleNumber}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Claim Number"
              value={formData.claimNumber}
              onChange={(e) => handleChange('claimNumber', e.target.value)}
              placeholder="Enter claim number"
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Claim Date"
              type="date"
              value={formData.claimDate}
              onChange={(e) => handleChange('claimDate', e.target.value)}
              placeholder="Select claim date"
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <NumberInput
              label="Claim Amount"
              value={formData.claimAmount}
              onChange={(value) => handleChange('claimAmount', value)}
              placeholder="Enter claim amount"
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <Select
              label="Claim Status"
              data={['Pending', 'Approved', 'Rejected']}
              value={formData.claimStatus}
              onChange={(value) => handleChange('claimStatus', value)}
              placeholder="Select claim status"
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Claim Description"
              value={formData.claimDescription}
              onChange={(e) => handleChange('claimDescription', e.target.value)}
              placeholder="Enter description"
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <NumberInput
              label="Settlement Amount"
              value={formData.settlementAmount}
              onChange={(value) => handleChange('settlementAmount', value)}
              placeholder="Enter settlement amount"
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Settlement Date"
              type="date"
              value={formData.settlementDate}
              onChange={(e) => handleChange('settlementDate', e.target.value)}
              placeholder="Select settlement date"
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <Select
              label="Driver"
              placeholder="Select Driver"
              data={drivers}
              value={formData.driverId}
              onChange={(value) => handleChange('driverId', value)}
              searchable
              required
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Driver Name"
              value={formData.driverName}
              onChange={(e) => handleChange('driverName', e.target.value)}
              disabled
              placeholder="Driver name"
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Driver Phone Number"
              value={formData.phoneNumber}
              onChange={(e) => handleChange('phoneNumber', e.target.value)}
              disabled
              placeholder="Phone number"
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <Select
              label="Vehicle Type"
              data={['Truck', 'Van', 'Container', 'Mini Truck', 'Bike']}
              value={formData.vehicleType}
              onChange={(value) => handleChange('vehicleType', value)}
              placeholder="Select vehicle type"
              disabled
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <NumberInput
              label="Vehicle Capacity (Tons)"
              value={formData.vehicleCapacity}
              onChange={(value) => handleChange('vehicleCapacity', value)}
              placeholder="Enter capacity in tons"
              disabled
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Insurance Expiry Date"
              type="date"
              value={formData.insuranceExpiryDate}
              onChange={(e) => handleChange('insuranceExpiryDate', e.target.value)}
              placeholder="Select expiry date"
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <Select
              label="Payment Mode"
              data={['Cash', 'Bank Transfer']}
              value={formData.paymentMode}
              onChange={(value) => handleChange('paymentMode', value)}
              placeholder="Select payment mode"
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <Select
              label="Payment Status"
              data={['Pending', 'Completed']}
              value={formData.paymentStatus}
              onChange={(value) => handleChange('paymentStatus', value)}
              placeholder="Select payment status"
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <FileInput
              label="Upload Claim Document"
              onChange={handleFileChange}
              placeholder="Choose a file"
            />
          </Grid.Col>
          <Grid.Col span={12}>
            <Button
              onClick={() => handleSubmit(() => fetchClaimsData())}
              loading={loading}
            >
              Submit Claim
            </Button>
          </Grid.Col>
        </Grid>
      </Modal> */}

      <Modal size="lg" opened={opened} onClose={close} title="Claims Information" centered>
        <Grid gutter="md">
          <Grid.Col span={6}>
            <Select
              label="Vehicle Number"
              placeholder="Select vehicle number"
              data={vehicleSuggestions}
              value={formData.vehicleNumber}
              onChange={(value) => handleChange('vehicleNumber', value)}
              searchable
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <Select
              label="Policy Number"
              placeholder="Select policy number"
              data={policySuggestions}
              value={formData.policyNumber}
              onChange={(value) => handleChange('policyNumber', value)}
              searchable
              disabled={!formData.vehicleNumber}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Claim Number"
              value={formData.claimNumber}
              onChange={(e) => handleChange('claimNumber', e.target.value)}
              placeholder="Enter claim number"
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Claim Date"
              type="date"
              value={formData.claimDate}
              onChange={(e) => handleChange('claimDate', e.target.value)}
              placeholder="Select claim date"
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <NumberInput
              label="Claim Amount"
              value={formData.claimAmount}
              onChange={(value) => handleChange('claimAmount', value)}
              placeholder="Enter claim amount"
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <Select
              label="Claim Status"
              data={['Pending', 'Approved', 'Rejected']}
              value={formData.claimStatus}
              onChange={(value) => handleChange('claimStatus', value)}
              placeholder="Select claim status"
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Claim Description"
              value={formData.claimDescription}
              onChange={(e) => handleChange('claimDescription', e.target.value)}
              placeholder="Enter description"
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <NumberInput
              label="Settlement Amount"
              value={formData.settlementAmount}
              onChange={(value) => handleChange('settlementAmount', value)}
              placeholder="Enter settlement amount"
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Settlement Date"
              type="date"
              value={formData.settlementDate}
              onChange={(e) => handleChange('settlementDate', e.target.value)}
              placeholder="Select settlement date"
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <Select
              label="Driver"
              placeholder="Select Driver"
              data={drivers}
              value={formData.driverId}
              onChange={(value) => handleChange('driverId', value)}
              searchable
              required
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Driver Name"
              value={formData.driverName}
              onChange={(e) => handleChange('driverName', e.target.value)}
              disabled
              placeholder="Driver name"
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Driver Phone Number"
              value={formData.phoneNumber}
              onChange={(e) => handleChange('phoneNumber', e.target.value)}
              disabled
              placeholder="Phone number"
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <Select
              label="Vehicle Type"
              data={['Truck', 'Van', 'Container', 'Mini Truck', 'Bike']}
              value={formData.vehicleType}
              onChange={(value) => handleChange('vehicleType', value)}
              placeholder="Select vehicle type"
              disabled
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <NumberInput
              label="Vehicle Capacity (Tons)"
              value={formData.vehicleCapacity}
              onChange={(value) => handleChange('vehicleCapacity', value)}
              placeholder="Enter capacity in tons"
              disabled
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Insurance Expiry Date"
              type="date"
              value={formData.insuranceExpiryDate}
              onChange={(e) => handleChange('insuranceExpiryDate', e.target.value)}
              placeholder="Select expiry date"
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <Select
              label="Payment Mode"
              data={['Cash', 'Bank Transfer']}
              value={formData.paymentMode}
              onChange={(value) => handleChange('paymentMode', value)}
              placeholder="Select payment mode"
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <Select
              label="Payment Status"
              data={['Pending', 'Completed']}
              value={formData.paymentStatus}
              onChange={(value) => handleChange('paymentStatus', value)}
              placeholder="Select payment status"
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <FileInput
              label="Upload Claim Document"
              onChange={handleFileChange}
              placeholder="Choose a file"
            />
          </Grid.Col>

          {/* Custom Fields Section */}
          <Grid.Col span={12}>


            {customFields.map((field, index) => (
              <div key={index} style={{ display: 'flex', alignItems: 'center', marginBottom:15}}>
                <TextInput
                  label="Title"
                  placeholder="Enter Title"
                  value={field.title}
                  style={{ marginRight: 10, flex: 1 }}
                  onChange={(e) => handleCustomFieldChange(index, "title", e.target.value)}
                />
                <TextInput
                  label="Description"
                  placeholder="Enter Description"
                  value={field.description}
                  style={{ marginRight: 10, flex: 1 }}
                  onChange={(e) =>
                    handleCustomFieldChange(index, "description", e.target.value)
                  }
                />
                <Button mt={25} color="red" size="sm" onClick={() => handleRemoveCustomField(index)}>
                  Remove
                </Button>
              </div>
            ))}
            <Button  onClick={handleAddCustomField}>
              + Add Custom Fields
            </Button>
          </Grid.Col>

          <Grid.Col span={12}>
            <Button
              onClick={() => handleSubmit(() => { /* You might need a different fetch function here */ })}
              loading={loading}
              style={{width:"100%", maxWidth:"170px"}}
            >
              Submit Claim
            </Button>
          </Grid.Col>
        </Grid>
      </Modal>
      <AddClaimsInformation claims={claims} refreshClaims={() => fetchClaimsData()} />
    </div>
  );
};

export default ClaimsManagementForm;