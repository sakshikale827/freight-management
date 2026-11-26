// import React, { useState } from 'react';
// import { useDisclosure } from '@mantine/hooks';
// import { Modal, Button, Grid, TextInput, Select, FileInput } from '@mantine/core';
// import { IconCheck, IconX } from "@tabler/icons-react";
// import { notifications } from '@mantine/notifications'; 

// const InsurancePolicyForm = () => {
//   const [opened, { open, close }] = useDisclosure(false);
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

//   const vehicleNumbers = ['ABC123', 'XYZ456', 'LMN789']; // Dummy data

//   // Handle form input changes
//   const handleInputChange = (field, value) => {
//     setFormValues((prev) => ({ ...prev, [field]: value }));
//   };

//   // Handle form submission
//   const handleSubmit = () => {
//     setLoading(true);
//     const id = notifications.show({
//       loading: true,
//       title: 'Loading',
//       message: 'Submitting Insurance record!',
//       autoClose: false,
//       withCloseButton: false,
//     });
    
//     setTimeout(() => {
//       setLoading(false);
//       notifications.update({
//         id,
//         title: 'Hurray 🌟',
//         message: 'Insurance record saved successfully',
//         icon: <IconCheck style={{ width: 18, height: 18 }} />, 
//         loading: false,
//         autoClose: 3000,
//       });
//       close();
//     }, 2000); // Simulating a save operation
//   };

//   return (
//     <div>
//       <Button onClick={open}> Add Insurance Policy</Button>
//       <Modal size="xl" opened={opened} onClose={close} title="Insurance Policy"
//         overlayProps={{ backgroundOpacity: 0.55, blur: 3 }}>
//         <Grid>
//           <Grid.Col span={12} md={4}>
//             <Grid>
//               <Grid.Col span={6}>
//                 <Select 
//                   label="Vehicle Number"
//                   placeholder="Select Vehicle Number"
//                   data={vehicleNumbers}
//                   value={formValues.vehicleNumber}
//                   onChange={(value) => handleInputChange('vehicleNumber', value)}
//                   required
//                 />
//               </Grid.Col>
//               <Grid.Col span={6}>
//                 <TextInput label="Policy Number" placeholder="Enter Policy Number"
//                   value={formValues.policyNumber}
//                   onChange={(e) => handleInputChange('policyNumber', e.target.value)}
//                   required
//                 />
//               </Grid.Col>
//             </Grid>
//             <Grid>
//               <Grid.Col span={6}>
//                 <TextInput label="Insurance Provider" placeholder="Enter Insurance Provider Name"
//                   value={formValues.insuranceProvider}
//                   onChange={(e) => handleInputChange('insuranceProvider', e.target.value)}
//                   required
//                 />
//               </Grid.Col>
//               <Grid.Col span={6}>
//                 <TextInput label="Policy Type" placeholder="Enter Policy Type"
//                   value={formValues.policyType}
//                   onChange={(e) => handleInputChange('policyType', e.target.value)}
//                   required
//                 />
//               </Grid.Col>
//             </Grid>
//             <Grid>
//               <Grid.Col span={6}>
//                 <TextInput label="Policy Start Date" type='date'
//                   value={formValues.policyStartDate}
//                   onChange={(e) => handleInputChange('policyStartDate', e.target.value)}
//                   required
//                 />
//               </Grid.Col>
//               <Grid.Col span={6}>
//                 <TextInput label="Policy End Date" type='date'
//                   value={formValues.policyExpirationDate}
//                   onChange={(e) => handleInputChange('policyExpirationDate', e.target.value)}
//                   required
//                 />
//               </Grid.Col>
//             </Grid>
//             <Grid>
//               <Grid.Col span={6}>
//                 <TextInput label="Policy Renewal Date" type='date'
//                   value={formValues.policyRenewalDate}
//                   onChange={(e) => handleInputChange('policyRenewalDate', e.target.value)}
//                   required
//                 />
//               </Grid.Col>
//               <Grid.Col span={6}>
//                 <TextInput label="Coverage Details" placeholder="Enter Coverage Details"
//                   value={formValues.coverageDetails}
//                   onChange={(e) => handleInputChange('coverageDetails', e.target.value)}
//                   required
//                 />
//               </Grid.Col>
//             </Grid>
//             <Grid>
//               <Grid.Col span={6}>
//                 <TextInput label="Premium Amount" placeholder="Enter Premium Amount"
//                   value={formValues.premiumAmount}
//                   onChange={(e) => handleInputChange('premiumAmount', e.target.value)}
//                   required
//                 />
//               </Grid.Col>
//               <Grid.Col span={6}>
//                 <Select
//                   label="Current Status"
//                   placeholder="Select Current Status"
//                   data={['Active', 'Expired', 'Pending Renewal']}
//                   value={formValues.currentStatus}
//                   onChange={(value) => handleInputChange('currentStatus', value)}
//                   required
//                 />
//               </Grid.Col>
//             </Grid>
//             <Grid>
//               <Grid.Col span={6}>
//                 <Select
//                   label="Claim Status"
//                   placeholder="Select Claim Status"
//                   data={['Pending', 'Ongoing', 'Resolved']}
//                   value={formValues.claimStatus}
//                   onChange={(value) => handleInputChange('claimStatus', value)}
//                   required
//                 />
//               </Grid.Col>
//               <Grid.Col span={6}>
//                 <FileInput
//                   label="Upload Insurance Document"
//                   placeholder="Upload File"
//                   onChange={(file) => handleInputChange('insuranceDoc', file)}
//                   required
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

// export default InsurancePolicyForm;

import React, { useState, useEffect } from 'react';
import { useDisclosure } from '@mantine/hooks';
import { Modal, Button, Grid, TextInput, Select, FileInput } from '@mantine/core';
import { IconCheck, IconX } from "@tabler/icons-react";
import { notifications } from '@mantine/notifications';
import { useForm } from '@mantine/form';
import axios from 'axios';

const InsurancePolicyForm = () => {
  const [opened, { open, close }] = useDisclosure(false);
  const [loading, setLoading] = useState(false);
  const [vehicles, setVehicles] = useState([]);

  // Maximum file size: 5MB
  const MAX_FILE_SIZE = 5 * 1024 * 1024;

  // Form setup with validation
  const form = useForm({
    initialValues: {
      policyNumber: '',
      insuranceProvider: '',
      policyType: '',
      policyStartDate: '',
      policyExpirationDate: '',
      policyRenewalDate: '',
      coverageDetails: '',
      premiumAmount: '',
      currentStatus: '',
      claimStatus: '',
      insuranceDoc: null,
      vehicleNumber: '',
    },
    validate: {
      policyNumber: (value) =>
        value.trim().length < 2 ? 'Policy Number must have at least 2 characters' : null,
      insuranceProvider: (value) =>
        value.trim().length < 2 ? 'Insurance Provider must have at least 2 characters' : null,
      policyType: (value) =>
        value.trim().length < 2 ? 'Policy Type must have at least 2 characters' : null,
      policyStartDate: (value) => (!value ? 'Policy Start Date is required' : null),
      policyExpirationDate: (value) => (!value ? 'Policy End Date is required' : null),
      policyRenewalDate: (value) => (!value ? 'Policy Renewal Date is required' : null),
      coverageDetails: (value) =>
        value.trim().length < 2 ? 'Coverage Details must have at least 2 characters' : null,
      premiumAmount: (value) =>
        value && parseFloat(value) > 0 ? null : 'Premium Amount must be a positive number',
      currentStatus: (value) => (!value ? 'Current Status is required' : null),
      claimStatus: (value) => (!value ? 'Claim Status is required' : null),
      insuranceDoc: (value) =>
        !value
          ? 'Insurance Document is required'
          : value.size > MAX_FILE_SIZE
          ? `File size exceeds ${MAX_FILE_SIZE / (1024 * 1024)}MB limit`
          : null,
      vehicleNumber: (value) => (!value ? 'Vehicle Number is required' : null),
    },
  });

  // Fetch vehicles
  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const response = await axios.get('http://localhost:9090/carrier/vehicles');
        setVehicles(
          response.data.map((vehicle) => ({
            value: vehicle.acquisitionId.toString(),
            label: vehicle.vehicleNumber,
          }))
        );
      } catch (error) {
        console.error('Failed to fetch vehicles:', error);
        notifications.show({
          message: 'Failed to load vehicles. Using default options.',
          color: 'red',
        });
        // Fallback hardcoded data
        setVehicles([
          { value: '1', label: 'MH12AB1234' },
          { value: '2', label: 'MH12CD4567' },
          { value: '3', label: 'MH12EF7890' },
        ]);
      }
    };
    fetchVehicles();
  }, []);

  // Handle form submission
  const handleSubmit = async (values) => {
    setLoading(true);
    const id = notifications.show({
      loading: true,
      title: 'Submitting',
      message: 'Submitting Insurance record!',
      autoClose: false,
      withCloseButton: false,
    });

    try {
      // Prepare FormData
      const formData = new FormData();
      formData.append('vehicleAcquisitionDisposal', JSON.stringify({ acquisitionId: parseInt(values.vehicleNumber) }));
      formData.append('policyNumber', values.policyNumber);
      formData.append('insuranceProvider', values.insuranceProvider);
      formData.append('policyType', values.policyType);
      formData.append('policyStartDate', values.policyStartDate);
      formData.append('policyExpirationDate', values.policyExpirationDate);
      formData.append('policyRenewalDate', values.policyRenewalDate);
      formData.append('coverageDetails', values.coverageDetails);
      formData.append('premiumAmount', parseFloat(values.premiumAmount));
      formData.append('currentStatus', values.currentStatus);
      formData.append('claimStatus', values.claimStatus);
      if (values.insuranceDoc) {
        formData.append('document', values.insuranceDoc);
      }

      console.log('Submitting payload:', Object.fromEntries(formData));

      const response = await axios.post(
        'http://localhost:9090/carrier/insurance',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      console.log('API Response:', response.data);
      notifications.update({
        id,
        title: 'Success',
        message: 'Insurance record saved successfully',
        icon: <IconCheck style={{ width: 18, height: 18 }} />,
        color: 'green',
        autoClose: 3000,
      });

      // Reset form and close modal
      form.reset();
      close();
    } catch (error) {
      console.error('Submission Error:', error.response?.data || error.message);
      notifications.update({
        id,
        title: 'Error',
        message:
          error.response?.data?.message ||
          'Failed to save insurance record. Please try again.',
        icon: <IconX style={{ width: 18, height: 18 }} />,
        color: 'red',
        autoClose: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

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
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Grid>
            <Grid.Col span={12} md={4}>
              <Grid>
                <Grid.Col span={6}>
                  <Select
                    label="Vehicle Number"
                    placeholder="Select Vehicle Number"
                    data={vehicles}
                    {...form.getInputProps('vehicleNumber')}
                    required
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <TextInput
                    label="Policy Number"
                    placeholder="Enter Policy Number"
                    {...form.getInputProps('policyNumber')}
                    required
                  />
                </Grid.Col>
              </Grid>
              <Grid>
                <Grid.Col span={6}>
                  <TextInput
                    label="Insurance Provider"
                    placeholder="Enter Insurance Provider Name"
                    {...form.getInputProps('insuranceProvider')}
                    required
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <TextInput
                    label="Policy Type"
                    placeholder="Enter Policy Type"
                    {...form.getInputProps('policyType')}
                    required
                  />
                </Grid.Col>
              </Grid>
              <Grid>
                <Grid.Col span={6}>
                  <TextInput
                    label="Policy Start Date"
                    type="date"
                    {...form.getInputProps('policyStartDate')}
                    required
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <TextInput
                    label="Policy End Date"
                    type="date"
                    {...form.getInputProps('policyExpirationDate')}
                    required
                  />
                </Grid.Col>
              </Grid>
              <Grid>
                <Grid.Col span={6}>
                  <TextInput
                    label="Policy Renewal Date"
                    type="date"
                    {...form.getInputProps('policyRenewalDate')}
                    required
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <TextInput
                    label="Coverage Details"
                    placeholder="Enter Coverage Details"
                    {...form.getInputProps('coverageDetails')}
                    required
                  />
                </Grid.Col>
              </Grid>
              <Grid>
                <Grid.Col span={6}>
                  <TextInput
                    label="Premium Amount"
                    placeholder="Enter Premium Amount"
                    type="number"
                    {...form.getInputProps('premiumAmount')}
                    required
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <Select
                    label="Current Status"
                    placeholder="Select Current Status"
                    data={['Active', 'Expired', 'Pending Renewal']}
                    {...form.getInputProps('currentStatus')}
                    required
                  />
                </Grid.Col>
              </Grid>
              <Grid>
                <Grid.Col span={6}>
                  <Select
                    label="Claim Status"
                    placeholder="Select Claim Status"
                    data={['No Claims', 'Pending', 'Ongoing', 'Resolved']}
                    {...form.getInputProps('claimStatus')}
                    required
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <FileInput
                    label="Upload Insurance Document"
                    placeholder="Upload File"
                    accept="application/pdf,image/*"
                    {...form.getInputProps('insuranceDoc')}
                    required
                  />
                </Grid.Col>
              </Grid>
            </Grid.Col>
          </Grid>
          <Button mt={18} type="submit" loading={loading}>
            Add Insurance Policy
          </Button>
        </form>
      </Modal>
    </div>
  );
};

export default InsurancePolicyForm;