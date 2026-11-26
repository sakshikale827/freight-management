// import React, { useState, useEffect } from 'react';
// import { useDisclosure } from '@mantine/hooks';
// import { Modal, Button, Grid, TextInput, Autocomplete, FileInput, Select } from '@mantine/core';
// import axios from 'axios';
// import config from '../../../../config';
// import Noticlasses from '../../NotificationCss/Demo.module.css';
// import { IconCheck, IconX } from "@tabler/icons-react";
// import { notifications } from '@mantine/notifications';

// const InsurancePolicyForm = ({fetchInsuranceData}) => {
//   const [opened, { open, close }] = useDisclosure(false);
//   const [vehicleNumbers, setVehicleNumbers] = useState([]);
//   const baseUrl = config.baseUrl;
//   const [Loading, setLoading] = useState(false);
//   const [formValues, setFormValues] = useState({
//     policyNumber: '',
//     insuranceProvider: '',
//     policyType: '',
//     policyStartDate: '',
//     policyExpirationDate: '',
//     policyRenewalDate: '',
//     coverageDetails: '',
//     premiumAmount: '',
//     currentStatus: '',
//     claimStatus: '',
//     insuranceDoc: null,
//     vehicleNumber: '',
//   });
//   // Fetch vehicle numbers for the dropdown
//   const fetchVehicleNumbers = async () => {
//     try {
//       const response = await axios.get(`${baseUrl}/fleet/vehicles`);
//       const data = response.data;
//       const vehicleOptions = data.map((vehicle) => vehicle.vehicleNumber);
//       setVehicleNumbers(vehicleOptions);
//     } catch (error) {
//       console.error('Error fetching vehicle numbers:', error);
//     }
//   };

//   useEffect(() => {
//     fetchVehicleNumbers();
//   }, []);

//   // Handle form input changes
//   const handleInputChange = (field, value) => {
//     setFormValues((prev) => ({ ...prev, [field]: value }));
//   };

//   // Submit form data
//   const handleSubmit = async () => {
//     setLoading(true)
//     const id = notifications.show({
//       loading: true,
//       title: 'Loading',
//       message: 'Submitting Insurance record!',
//       autoClose: false,
//       withCloseButton: false,
//     });
//     const formData = new FormData();

//     // Construct insurance object
//     const insuranceData = {
//       policyNumber: formValues.policyNumber,
//       insuranceProvider: formValues.insuranceProvider,
//       policyStartDate: formValues.policyStartDate,
//       policyExpirationDate: formValues.policyExpirationDate,
//       premiumAmount: parseFloat(formValues.premiumAmount),
//       policyType: formValues.policyType,
//       policyRenewalDate: formValues.policyRenewalDate,
//       coverageDetails: formValues.coverageDetails,
//       currentStatus: formValues.currentStatus,
//       claimStatus: formValues.claimStatus,
//       vehicleAcquisitionDisposal: {
//         vehicleNumber: formValues.vehicleNumber,
//       },
//     };

//     formData.append("insurance", JSON.stringify(insuranceData));
//     if (formValues.insuranceDoc) {
//       formData.append("insuranceDocument", formValues.insuranceDoc);
//     }

//     console.log('insuranceData', insuranceData)

//     try {
//       const response = await axios.post(
//         `${baseUrl}/fleet/insurance-policies`,
//         formData,
//         {
//           headers: { 'Content-Type': 'multipart/form-data' },
//         }
//       );
//       console.log('Policy added successfully:', response.data);
//       close(); // Close modal on success
//       setLoading(false)
//       notifications.update({
//         id,
//         // color: 'teal',
//         title: 'Hurray 🌟',
//         message: 'Insurance record saved successfully',
//         icon: <IconCheck style={{ width: 18, height: 18 }} />,
//         loading: false,
//         autoClose: 3000,
//         classNames: Noticlasses,
//       });
//       fetchInsuranceData()
//     } catch (error) {
//       console.error('Error adding policy:', error);
//       setLoading(false)
//       notifications.update({
//         id,
//         color: 'red',
//         title: 'Error',
//         message: 'Error Submitting Insurance record',
//         loading: false,
//         autoClose: 3000,
//         icon: <IconX style={{ width: 18, height: 18 }} />,
//         classNames: Noticlasses,
//       });
//     }
//   };

//   return (
//     <div>
//       <Button onClick={open}> Add Insurance Policy</Button>

//       <Modal size="xl" opened={opened} onClose={close} title="Insurance Policy"
//         overlayProps={{
//           backgroundOpacity: 0.55,
//           blur: 3,
//         }}
//       >
//         {/* Modal content */}
//         <Grid >
//           <Grid.Col span={12} md={4}>
//             <Grid>
//               <Grid.Col span={6}>
//                 {/* <Autocomplete
//                   label="Vehicle Number"
//                   placeholder="Select Vehicle Number"
//                   data={vehicleNumbers}
//                   value={formValues.vehicleNumber}
//                   onChange={(value) => handleInputChange('vehicleNumber', value)}
//                 /> */}
//                 <Select
//                   label="Vehicle Number"
//                   placeholder="Select Vehicle Number"
//                   data={vehicleNumbers}
//                   value={formValues.vehicleNumber}
//                   onChange={(value) => handleInputChange('vehicleNumber', value)}
//                 />
//               </Grid.Col>
//               <Grid.Col span={6}>
//                 <TextInput label="Policy Number" placeholder="Enter Policy Number"
//                   value={formValues.policyNumber}
//                   onChange={(e) => handleInputChange('policyNumber', e.target.value)}
//                 />
//               </Grid.Col>
//             </Grid>
//             <Grid>
//               <Grid.Col span={6}>
//                 <TextInput label="Insurance Provider" placeholder="Enter Insurance Provider Name"
//                   value={formValues.insuranceProvider}
//                   onChange={(e) => handleInputChange('insuranceProvider', e.target.value)}
//                 />
//               </Grid.Col>
//               <Grid.Col span={6}>
//                 <TextInput label="Policy Type" placeholder="Enter Policy Type"
//                   value={formValues.policyType}
//                   onChange={(e) => handleInputChange('policyType', e.target.value)}
//                 />
//               </Grid.Col>
//             </Grid>
//             <Grid>
//               <Grid.Col span={6}>
//                 <TextInput label="Policy Start Date" type='date' placeholder="Enter Policy Start Date"
//                   value={formValues.policyStartDate}
//                   onChange={(e) => handleInputChange('policyStartDate', e.target.value)}
//                 />
//               </Grid.Col>
//               <Grid.Col span={6}>
//                 <TextInput label="Policy End Date" type='date' placeholder="Enter Policy End Date"
//                   value={formValues.policyExpirationDate}
//                   onChange={(e) => handleInputChange('policyExpirationDate', e.target.value)}
//                 />
//               </Grid.Col>
//             </Grid>
//             <Grid>
//               <Grid.Col span={6}>
//                 <TextInput label="Policy Renewal Date" type='date' placeholder="Enter Policy Renewal Date"
//                   value={formValues.policyRenewalDate}
//                   onChange={(e) => handleInputChange('policyRenewalDate', e.target.value)}
//                 />
//               </Grid.Col>
//               <Grid.Col span={6}>
//                 <TextInput label="Coverage Details" placeholder="Enter Coverage Details"
//                   value={formValues.coverageDetails}
//                   onChange={(e) => handleInputChange('coverageDetails', e.target.value)}
//                 />
//               </Grid.Col>
//             </Grid>
//             <Grid>
//               <Grid.Col span={6}>
//                 <TextInput label=" Premium Amount" placeholder="Enter Premium Amount"
//                   value={formValues.premiumAmount}
//                   onChange={(e) => handleInputChange('premiumAmount', e.target.value)}
//                 />
//               </Grid.Col>
//               <Grid.Col span={6}>
//                 {/* <Autocomplete
//                   label="Current Status"
//                   placeholder="Select Current Status"
//                   data={['Active', 'Expired', 'Pending Renewal']}
//                   value={formValues.currentStatus}
//                   onChange={(value) => handleInputChange('currentStatus', value)}
//                 /> */}
//                 <Select
//                   label="Current Status"
//                   placeholder="Select Current Status"
//                   data={['Active', 'Expired', 'Pending Renewal']}
//                   value={formValues.currentStatus}
//                   onChange={(value) => handleInputChange('currentStatus', value)}
//                 />
//               </Grid.Col>

//             </Grid>
//             <Grid>
//               <Grid.Col span={6}>
//                 {/* <Autocomplete
//                   label="Claim Status"
//                   placeholder="Select Claim Status"
//                   data={['Pending', 'Ongoing', 'Resolved']}
//                   value={formValues.claimStatus}
//                   onChange={(value) => handleInputChange('claimStatus', value)}
//                 /> */}
//                 <Select
//                   label="Claim Status"
//                   placeholder="Select Claim Status"
//                   data={['Pending', 'Ongoing', 'Resolved']}
//                   value={formValues.claimStatus}
//                   onChange={(value) => handleInputChange('claimStatus', value)}
//                 />
//               </Grid.Col>
//               <Grid.Col span={6}>
//                 <FileInput
//                   label="Upload Insurance Document"
//                   placeholder="Upload File"
//                   onChange={(file) => handleInputChange('insuranceDoc', file)}
//                 />
//               </Grid.Col>
//             </Grid>
//           </Grid.Col>
//         </Grid>
//         <Button mt={18} onClick={handleSubmit} loading={Loading}> Add Insurance Policy</Button>
//       </Modal>
//     </div>
//   )
// }

// export default InsurancePolicyForm




// import React, { useState, useEffect } from "react";
// import { useDisclosure } from "@mantine/hooks";
// import {
//   Modal,
//   Button,
//   Grid,
//   TextInput,
//   Select,
//   FileInput,
// } from "@mantine/core";
// import { IconCheck } from "@tabler/icons-react";
// import { notifications } from "@mantine/notifications";
// import InsurancePolicyTable from "./InsurancePolicyTable";

// const InsurancePolicyForm = () => {
//   const [opened, { open, close }] = useDisclosure(false);
//   const [Loading, setLoading] = useState(false);

//   const [vehicleOptions, setVehicleOptions] = useState([]);

//   const [policies, setPolicies] = useState(() => {
//     const stored = localStorage.getItem("insurancePolicies");
//     return stored ? JSON.parse(stored) : [];
//   });

//   const [formValues, setFormValues] = useState({
//     vehicleNumber: "",
//     policyNumber: "",
//     insuranceProvider: "",
//     policyType: "",
//     policyStartDate: "",
//     policyExpirationDate: "",
//     policyRenewalDate: "",
//     coverageDetails: "",
//     premiumAmount: "",
//     currentStatus: "",
//     claimStatus: "",
//     insuranceDoc: null,
//   });

//   const handleInputChange = (field, value) => {
//     setFormValues((prev) => ({ ...prev, [field]: value }));
//   };

  
//   // const handleSubmit = async () => {
//   //   setLoading(true);
//   //   const id = notifications.show({
//   //     loading: true,
//   //     title: "Loading",
//   //     message: "Submitting Insurance record...",
//   //     autoClose: false,
//   //     withCloseButton: false,
//   //   });

//   //   try {
//   //     const formData = new FormData();

//   //     const insurancePayload = {
//   //       policyNumber: formValues.policyNumber,
//   //       insuranceProvider: formValues.insuranceProvider,
//   //       policyType: formValues.policyType,
//   //       policyStartDate: formValues.policyStartDate,
//   //       policyExpirationDate: formValues.policyExpirationDate,
//   //       policyRenewalDate: formValues.policyRenewalDate,
//   //       coverageDetails: formValues.coverageDetails,
//   //       premiumAmount: parseFloat(formValues.premiumAmount),
//   //       currentStatus: formValues.currentStatus,
//   //       claimStatus: formValues.claimStatus,
//   //       vehicleAcquisitionDisposal: {
//   //         vehicleNumber: formValues.vehicleNumber,
//   //       },
//   //     };

//   //     formData.append("insurance", JSON.stringify(insurancePayload));

//   //     if (formValues.insuranceDoc) {
//   //       formData.append("insuranceDocument", formValues.insuranceDoc);
//   //     }

//   //     const response = await fetch("http://localhost:9090/carrier/insurance", {
//   //       method: "POST",
//   //       body: formData,
//   //     });

//   //     if (!response.ok) throw new Error("Failed to submit insurance data");

//   //     const result = await response.json();

//   //     notifications.update({
//   //       id,
//   //       title: "Success 🎉",
//   //       message: "Insurance policy submitted successfully!",
//   //       icon: <IconCheck style={{ width: 18, height: 18 }} />,
//   //       loading: false,
//   //       autoClose: 3000,
//   //     });

//   //     setPolicies((prev) => {
//   //       const updated = [...prev, result];
//   //       localStorage.setItem("insurancePolicies", JSON.stringify(updated));
//   //       return updated;
//   //     });

//   //     close();
//   //   } catch (err) {
//   //     notifications.update({
//   //       id,
//   //       color: "red",
//   //       title: "Error",
//   //       message: err.message || "Submission failed!",
//   //       loading: false,
//   //       autoClose: 3000,
//   //     });
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };


//   const handleSubmit = async () => {
//     setLoading(true);
//     const id = notifications.show({
//       loading: true,
//       title: "Loading",
//       message: "Submitting Insurance record...",
//       autoClose: false,
//       withCloseButton: false,
//     });

//     try {
//       const formData = new FormData();

//       const insurancePayload = {
//         policyNumber: formValues.policyNumber,
//         insuranceProvider: formValues.insuranceProvider,
//         policyType: formValues.policyType,
//         policyStartDate: formValues.policyStartDate,
//         policyExpirationDate: formValues.policyExpirationDate,
//         policyRenewalDate: formValues.policyRenewalDate,
//         coverageDetails: formValues.coverageDetails,
//         premiumAmount: parseFloat(formValues.premiumAmount),
//         currentStatus: formValues.currentStatus,
//         claimStatus: formValues.claimStatus,
//         vehicleAcquisitionDisposal: {
//           vehicleNumber: formValues.vehicleNumber,
//         },
//       };

//       formData.append("insurance", JSON.stringify(insurancePayload));

//       if (formValues.insuranceDoc) {
//         formData.append("insuranceDocument", formValues.insuranceDoc);
//       }

//       const response = await fetch("http://localhost:9090/carrier/insurance", {
//         method: "POST",
//         body: formData,
//       });

//       if (!response.ok) throw new Error("Failed to submit insurance data");

//       const result = await response.json();

//       notifications.update({
//         id,
//         title: "Success 🎉",
//         message: "Insurance policy submitted successfully!",
//         icon: <IconCheck style={{ width: 18, height: 18 }} />,
//         loading: false,
//         autoClose: 3000,
//       });

//       setPolicies((prev) => {
//         const updated = [...prev, result];
//         localStorage.setItem("insurancePolicies", JSON.stringify(updated));
//         return updated;
//       });

//       close();
//     } catch (err) {
//       notifications.update({
//         id,
//         color: "red",
//         title: "Error",
//         message: err.message || "Submission failed!",
//         loading: false,
//         autoClose: 3000,
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     const fetchVehicles = async () => {
//       try {
//         const response = await fetch("http://localhost:9090/carrier/vehicles");
//         const data = await response.json();
//         const options = data.map((vehicle) => ({
//           value: vehicle.vehicleNumber,
//           label: vehicle.vehicleNumber,
//         }));
//         setVehicleOptions(options);
//       } catch (err) {
//         console.error("Error fetching vehicle data:", err);
//       }
//     };

//     fetchVehicles();
//   }, []);

//   return (
//     <div>
//       <Button onClick={open}>Add Insurance Policy</Button>
//       <Modal
//         size="xl"
//         opened={opened}
//         onClose={close}
//         title="Insurance Policy"
//         overlayProps={{ backgroundOpacity: 0.55, blur: 3 }}
//       >
//         <Grid>
//           <Grid.Col span={12} md={4}>
//             <Grid>
//               <Grid.Col span={6}>
//                 <Select
//                   label="Vehicle Number"
//                   placeholder="Select Vehicle Number"
//                   data={vehicleOptions} 
//                   searchable
//                   value={formValues.vehicleNumber}
//                   onChange={(value) =>
//                     handleInputChange("vehicleNumber", value)
//                   }
//                 />
//               </Grid.Col>
//               <Grid.Col span={6}>
//                 <TextInput
//                   label="Policy Number"
//                   placeholder="Enter Policy Number"
//                   value={formValues.policyNumber}
//                   onChange={(e) =>
//                     handleInputChange("policyNumber", e.target.value)
//                   }
//                 />
//               </Grid.Col>
//             </Grid>

//             <Grid>
//               <Grid.Col span={6}>
//                 <TextInput
//                   label="Insurance Provider"
//                   placeholder="Enter Insurance Provider Name"
//                   value={formValues.insuranceProvider}
//                   onChange={(e) =>
//                     handleInputChange("insuranceProvider", e.target.value)
//                   }
//                 />
//               </Grid.Col>
//               <Grid.Col span={6}>
//                 <TextInput
//                   label="Policy Type"
//                   placeholder="Enter Policy Type"
//                   value={formValues.policyType}
//                   onChange={(e) =>
//                     handleInputChange("policyType", e.target.value)
//                   }
//                 />
//               </Grid.Col>
//             </Grid>

//             <Grid>
//               <Grid.Col span={6}>
//                 <TextInput
//                   label="Policy Start Date"
//                   type="date"
//                   value={formValues.policyStartDate}
//                   onChange={(e) =>
//                     handleInputChange("policyStartDate", e.target.value)
//                   }
//                 />
//               </Grid.Col>
//               <Grid.Col span={6}>
//                 <TextInput
//                   label="Policy End Date"
//                   type="date"
//                   value={formValues.policyExpirationDate}
//                   onChange={(e) =>
//                     handleInputChange("policyExpirationDate", e.target.value)
//                   }
//                 />
//               </Grid.Col>
//             </Grid>

//             <Grid>
//               <Grid.Col span={6}>
//                 <TextInput
//                   label="Policy Renewal Date"
//                   type="date"
//                   value={formValues.policyRenewalDate}
//                   onChange={(e) =>
//                     handleInputChange("policyRenewalDate", e.target.value)
//                   }
//                 />
//               </Grid.Col>
//               <Grid.Col span={6}>
//                 <TextInput
//                   label="Coverage Details"
//                   value={formValues.coverageDetails}
//                   placeholder="Enter Coverage Details"
//                   onChange={(e) =>
//                     handleInputChange("coverageDetails", e.target.value)
//                   }
//                 />
//               </Grid.Col>
//             </Grid>

//             <Grid>
//               <Grid.Col span={6}>
//                 <TextInput
//                   label="Premium Amount"
//                   value={formValues.premiumAmount}
//                   placeholder="Enter Premium Amount"
//                   onChange={(e) =>
//                     handleInputChange("premiumAmount", e.target.value)
//                   }
//                 />
//               </Grid.Col>
//               <Grid.Col span={6}>
//                 <Select
//                   label="Current Status"
//                   data={["Active", "Expired", "Pending Renewal"]}
//                   value={formValues.currentStatus}
//                   placeholder="Select Current Status"
//                   onChange={(value) =>
//                     handleInputChange("currentStatus", value)
//                   }
//                 />
//               </Grid.Col>
//             </Grid>

//             <Grid>
//               <Grid.Col span={6}>
//                 <Select
//                   label="Claim Status"
//                   data={["Pending", "Ongoing", "Resolved", "No Claim"]}
//                   value={formValues.claimStatus}
//                   placeholder="Select Claim Status"
//                   onChange={(value) =>
//                     handleInputChange("claimStatus", value)
//                   }
//                 />
//               </Grid.Col>
//               <Grid.Col span={6}>
//                 <FileInput
//                   label="Upload Insurance Document"
//                   placeholder="Upload File"
//                   onChange={(file) =>
//                     handleInputChange("insuranceDoc", file)
//                   }
//                 />
//               </Grid.Col>
//             </Grid>
//           </Grid.Col>
//         </Grid>

//         <Button mt={18} onClick={handleSubmit} loading={Loading}>
//           Add Insurance Policy
//         </Button>
//       </Modal>

//       <InsurancePolicyTable policies={policies} />
//     </div>
//   );
// };

// export default InsurancePolicyForm;

import React, { useState, useEffect } from "react";
import { useDisclosure } from "@mantine/hooks";
import {
  Modal,
  Button,
  Grid,
  TextInput,
  Select,
  FileInput,
  Card,
  ActionIcon,
} from "@mantine/core";
import { IconCheck, IconTrash } from "@tabler/icons-react";
import { notifications } from "@mantine/notifications";
import InsurancePolicyTable from "./InsurancePolicyTable";

const InsurancePolicyForm = () => {
  const [opened, { open, close }] = useDisclosure(false);
  const [Loading, setLoading] = useState(false);

  const [vehicleOptions, setVehicleOptions] = useState([]);
  const [customFields, setCustomFields] = useState([]);

  const [policies, setPolicies] = useState(() => {
    const stored = localStorage.getItem("insurancePolicies");
    return stored ? JSON.parse(stored) : [];
  });

  const [formValues, setFormValues] = useState({
    vehicleNumber: "",
    policyNumber: "",
    insuranceProvider: "",
    policyType: "",
    policyStartDate: "",
    policyExpirationDate: "",
    policyRenewalDate: "",
    coverageDetails: "",
    premiumAmount: "",
    currentStatus: "",
    claimStatus: "",
    insuranceDoc: null,
  });

  const handleInputChange = (field, value) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
  };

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
  };

  const handleSubmit = async () => {
    setLoading(true);
    const id = notifications.show({
      loading: true,
      title: "Loading",
      message: "Submitting Insurance record...",
      autoClose: false,
      withCloseButton: false,
    });

    try {
      const formData = new FormData();

      const insurancePayload = {
        policyNumber: formValues.policyNumber,
        insuranceProvider: formValues.insuranceProvider,
        policyType: formValues.policyType,
        policyStartDate: formValues.policyStartDate,
        policyExpirationDate: formValues.policyExpirationDate,
        policyRenewalDate: formValues.policyRenewalDate,
        coverageDetails: formValues.coverageDetails,
        premiumAmount: parseFloat(formValues.premiumAmount),
        currentStatus: formValues.currentStatus,
        claimStatus: formValues.claimStatus,
        vehicleAcquisitionDisposal: {
          vehicleNumber: formValues.vehicleNumber,
        },
        // customFields: customFields, // Include custom fields in the payload
      };

      formData.append("insurance", JSON.stringify(insurancePayload));

      if (formValues.insuranceDoc) {
        formData.append("insuranceDocument", formValues.insuranceDoc);
      }

      const response = await fetch("http://localhost:9090/carrier/insurance", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Failed to submit insurance data");

      const result = await response.json();

      notifications.update({
        id,
        title: "Success 🎉",
        message: "Insurance policy submitted successfully!",
        icon: <IconCheck style={{ width: 18, height: 18 }} />,
        loading: false,
        autoClose: 3000,
      });

      setPolicies((prev) => {
        const updated = [...prev, result];
        localStorage.setItem("insurancePolicies", JSON.stringify(updated));
        return updated;
      });

      close();
    } catch (err) {
      notifications.update({
        id,
        color: "red",
        title: "Error",
        message: err.message || "Submission failed!",
        loading: false,
        autoClose: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const response = await fetch("http://localhost:9090/carrier/vehicles");
        const data = await response.json();
        const options = data.map((vehicle) => ({
          value: vehicle.vehicleNumber,
          label: vehicle.vehicleNumber,
        }));
        setVehicleOptions(options);
      } catch (err) {
        console.error("Error fetching vehicle data:", err);
      }
    };

    fetchVehicles();
  }, []);

  return (
    <div>
      <Button onClick={open}>Add Insurance Policy</Button>
      <Modal
        size="xl"
        opened={opened}
        onClose={close}
        title="Insurance Policy"
        overlayProps={{ backgroundOpacity: 0.55, blur: 3 }}
      >
        <Grid>
          <Grid.Col span={12} md={8}>
            <Grid>
              <Grid.Col span={6}>
                <Select
                  label="Vehicle Number"
                  placeholder="Select Vehicle Number"
                  data={vehicleOptions}
                  searchable
                  value={formValues.vehicleNumber}
                  onChange={(value) => handleInputChange("vehicleNumber", value)}
                />
              </Grid.Col>
              <Grid.Col span={6}>
                <TextInput
                  label="Policy Number"
                  placeholder="Enter Policy Number"
                  value={formValues.policyNumber}
                  onChange={(e) => handleInputChange("policyNumber", e.target.value)}
                />
              </Grid.Col>
            </Grid>

            <Grid>
              <Grid.Col span={6}>
                <TextInput
                  label="Insurance Provider"
                  placeholder="Enter Insurance Provider Name"
                  value={formValues.insuranceProvider}
                  onChange={(e) => handleInputChange("insuranceProvider", e.target.value)}
                />
              </Grid.Col>
              <Grid.Col span={6}>
                <TextInput
                  label="Policy Type"
                  placeholder="Enter Policy Type"
                  value={formValues.policyType}
                  onChange={(e) => handleInputChange("policyType", e.target.value)}
                />
              </Grid.Col>
            </Grid>

            <Grid>
              <Grid.Col span={6}>
                <TextInput
                  label="Policy Start Date"
                  type="date"
                  value={formValues.policyStartDate}
                  onChange={(e) => handleInputChange("policyStartDate", e.target.value)}
                />
              </Grid.Col>
              <Grid.Col span={6}>
                <TextInput
                  label="Policy End Date"
                  type="date"
                  value={formValues.policyExpirationDate}
                  onChange={(e) => handleInputChange("policyExpirationDate", e.target.value)}
                />
              </Grid.Col>
            </Grid>

            <Grid>
              <Grid.Col span={6}>
                <TextInput
                  label="Policy Renewal Date"
                  type="date"
                  value={formValues.policyRenewalDate}
                  onChange={(e) => handleInputChange("policyRenewalDate", e.target.value)}
                />
              </Grid.Col>
              <Grid.Col span={6}>
                <TextInput
                  label="Coverage Details"
                  value={formValues.coverageDetails}
                  placeholder="Enter Coverage Details"
                  onChange={(e) => handleInputChange("coverageDetails", e.target.value)}
                />
              </Grid.Col>
            </Grid>

            <Grid>
              <Grid.Col span={6}>
                <TextInput
                  label="Premium Amount"
                  value={formValues.premiumAmount}
                  placeholder="Enter Premium Amount"
                  onChange={(e) => handleInputChange("premiumAmount", e.target.value)}
                />
              </Grid.Col>
              <Grid.Col span={6}>
                <Select
                  label="Current Status"
                  data={["Active", "Expired", "Pending Renewal"]}
                  value={formValues.currentStatus}
                  placeholder="Select Current Status"
                  onChange={(value) => handleInputChange("currentStatus", value)}
                />
              </Grid.Col>
            </Grid>

            <Grid>
              <Grid.Col span={6}>
                <Select
                  label="Claim Status"
                  data={["Pending", "Ongoing", "Resolved", "No Claim"]}
                  value={formValues.claimStatus}
                  placeholder="Select Claim Status"
                  onChange={(value) => handleInputChange("claimStatus", value)}
                />
              </Grid.Col>
              <Grid.Col span={6}>
                <FileInput
                  label="Upload Insurance Document"
                  placeholder="Upload File"
                  onChange={(file) => handleInputChange("insuranceDoc", file)}
                />
              </Grid.Col>
            </Grid>
            <div>
              {customFields.map((field, index) => (
                <div key={index} style={{ display: 'flex', alignItems: 'center',  marginTop:"10px"}}>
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
              <Button mt="md" onClick={handleAddCustomField}>
                + Add Custom Fields
              </Button>
            </div>
          </Grid.Col>
        </Grid>

        <Button mt={18} onClick={handleSubmit} loading={Loading}>
          Add Insurance Policy
        </Button>
      </Modal>

      <InsurancePolicyTable policies={policies} />
    </div>
  );
};

export default InsurancePolicyForm;