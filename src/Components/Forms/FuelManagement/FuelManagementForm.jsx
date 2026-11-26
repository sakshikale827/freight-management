import React, { useEffect, useState } from 'react';
import { useForm } from '@mantine/form';
import { TextInput, Button, Select, Container, Grid, Modal, FileInput } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import axios from 'axios';

function FuelManagementForm({ btnclick, SethandleAddClick, onSubmitSuccess, editMode = false, initialRecord }) {
  const [opened, setOpened] = useState(false);
  const [vehicleOptions, setVehicleOptions] = useState([]);
  const [driverOptions, setDriverOptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [customFields, setCustomFields] = useState([]);
  const TOKEN = localStorage.getItem('authToken');

  const MAX_FILE_SIZE = 5 * 1024 * 1024;

  const form = useForm({
    initialValues: {
      vehicleNumber: '',
      date: '',
      vehicleType: '',
      fuelType: '',
      fuelQuantity: '',
      fuelCost: '',
      fuelStation: '',
      driverId: '',
      fuelStationDocument: null,
      perKmDocument: null,
    },
    validate: {
      vehicleNumber: (value) => (value.length < 2 ? 'Vehicle number must have at least 2 letters' : null),
      date: (value) => (value ? null : 'Please select a valid date'),
      vehicleType: (value) => (value ? null : 'Please select a vehicle type'),
      fuelType: (value) => (value ? null : 'Please select a fuel type'),
      fuelQuantity: (value) => {
        const num = Number(value);
        if (!value) return 'Fuel quantity is required';
        if (isNaN(num) || num <= 0) return 'Fuel quantity must be greater than 0';
        return null;
      },
      fuelCost: (value) => {
        const num = Number(value);
        if (!value) return 'Fuel cost is required';
        if (isNaN(num) || num <= 0) return 'Fuel cost must be greater than 0';
        return null;
      },
      fuelStation: (value) => (value.length < 2 ? 'Fuel station name must have at least 2 letters' : null),
      driverId: (value) => (value ? null : 'Please select a driver'),
      fuelStationDocument: (value) =>
        !value && !editMode
          ? 'Fuel station document is required'
          : value && value.size > MAX_FILE_SIZE
          ? `File size exceeds ${MAX_FILE_SIZE / (1024 * 1024)}MB limit`
          : null,
      perKmDocument: (value) =>
        !value && !editMode
          ? 'Per KM document is required'
          : value && value.size > MAX_FILE_SIZE
          ? `File size exceeds ${MAX_FILE_SIZE / (1024 * 1024)}MB limit`
          : null,
    },
  });

  // Pre-populate form in edit mode
  useEffect(() => {
    if (editMode && initialRecord) {
      form.setValues({
        vehicleNumber: initialRecord.vehicleNo || '',
        date: initialRecord.date || '',
        vehicleType: initialRecord.vehicle || '',
        fuelType: initialRecord.fuelType || '',
        fuelQuantity: initialRecord.quantity?.toString() || '',
        fuelCost: initialRecord.totalCost?.toString() || '',
        fuelStation: initialRecord.stationName || '',
        driverId: initialRecord.driverId?.toString() || '', // Assume driverId is stored
        fuelStationDocument: null,
        perKmDocument: null,
      });
    }
  }, [editMode, initialRecord]);

  const handleError = (errors) => {
    Object.entries(errors).forEach(([key, error]) => {
      if (error) {
        notifications.show({ message: error, color: 'red' });
      }
    });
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

  const handleModal = () => {
    setOpened(true);
    SethandleAddClick(false);
  };

  const handleClose = () => {
    setOpened(false);
    SethandleAddClick(false);
    form.reset();
  };

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        // const response = await axios.get('http://localhost:9090/carrier/vehicles');
        const response = await axios.get('http://localhost:9090/carrier/vehicles/all',{
           headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      });
        const vehicles = response.data.map((vehicle) => ({
          value: vehicle.vehicleNumber,
          label: vehicle.vehicleNumber,
          type: vehicle.vehicleType,
        }));
        setVehicleOptions(vehicles);
      } catch (error) {
        notifications.show({
          message: 'Failed to fetch vehicle options',
          color: 'red',
        });
      }
    };

    const fetchDrivers = async () => {
      try {
        // const response = await axios.get('http://localhost:9090/carrier/drivers'); 
        const response = await axios.get('http://localhost:9090/carrier/drivers/all',{
           headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      });
        const drivers = response.data.map((driver) => ({
          value: driver.id.toString(),
          label: driver.name || `Driver ${driver.id}`,
        }));
        setDriverOptions(drivers);
      } catch (error) {
        notifications.show({
          message: 'Failed to fetch driver options',
          color: 'red',
        });
      }
    };

    fetchVehicles();
    fetchDrivers();
  }, []);

  useEffect(() => {
    if (btnclick) {
      handleModal();
    }
  }, [btnclick]);

  const handleSubmit = async (values) => {
    setLoading(true);
    console.log('Form Values:', values);
    if (!values.fuelType) {
      notifications.show({ message: 'Fuel type is missing', color: 'red' });
      setLoading(false);
      return;
    }
    try {
      const fuelData = {
        vehicleType: values.vehicleType,
        fuelType: values.fuelType,
        cost: Number(values.fuelCost),
        quantity: Number(values.fuelQuantity),
        date: values.date,
        fuelStation: values.fuelStation,
        driver: {
          id: Number(values.driverId),
        },
        vehicleAcquisitionDisposal: {
          vehicleNumber: values.vehicleNumber,
        },
      };

      const formData = new FormData();
      formData.append('fuel', JSON.stringify(fuelData));
      if (values.fuelStationDocument) {
        formData.append('fuelStationDocument', values.fuelStationDocument);
      }
      if (values.perKmDocument) {
        formData.append('perKmDocument', values.perKmDocument);
      }

      for (let [key, value] of formData.entries()) {
        console.log(`${key}:`, value);
      }

      const url = editMode
        ? `http://localhost:9090/carrier/fuel/${initialRecord.id}`
        : `http://localhost:9090/carrier/fuel`;
      const method = editMode ? 'put' : 'post';

      const response = await axios[method](url, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      notifications.show({
        message: editMode
          ? `Fuel record updated successfully! Fuel ID: ${response.data.fuelId}`
          : `Fuel record added successfully! Fuel ID: ${response.data.fuelId}`,
        color: 'green',
      });
      form.reset();
      handleClose();
      if (onSubmitSuccess) onSubmitSuccess();
    } catch (error) {
      console.error('Submit error:', error.response?.data || error.message);
      const errorMessage =
        error.response?.data?.message || `Failed to ${editMode ? 'update' : 'submit'} fuel record. Please try again.`;
      notifications.show({
        message: errorMessage,
        color: 'red',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    // <Modal
    //   opened={opened}
    //   onClose={handleClose}
    //   size="lg"
    //   title={editMode ? 'Edit Fuel Record' : 'Add Fuel Record'}
    // >
    //   <Container>
    //     <form onSubmit={form.onSubmit(handleSubmit, handleError)}>
    //       <Grid>
    //         <Grid.Col span={6}>
    //           <Select
    //             label="Vehicle Number"
    //             placeholder="Select vehicle number"
    //             {...form.getInputProps('vehicleNumber')}
    //             data={vehicleOptions}
    //             onChange={(value) => {
    //               form.setFieldValue('vehicleNumber', value);
    //               const selected = vehicleOptions.find((v) => v.value === value);
    //               if (selected) form.setFieldValue('vehicleType', selected.type);
    //             }}
    //             required
    //             searchable
    //           />
    //         </Grid.Col>
    //         <Grid.Col span={6}>
    //           <TextInput
    //             label="Date"
    //             type="date"
    //             withAsterisk
    //             {...form.getInputProps('date')}
    //             required
    //           />
    //         </Grid.Col>
    //         <Grid.Col span={6}>
    //           <TextInput
    //             label="Vehicle Type"
    //             placeholder="Vehicle type"
    //             readOnly
    //             disabled
    //             {...form.getInputProps('vehicleType')}
    //             required
    //           />
    //         </Grid.Col>
    //         <Grid.Col span={6}>
    //           <Select
    //             label="Fuel Type"
    //             placeholder="Select fuel type"
    //             withAsterisk
    //             {...form.getInputProps('fuelType')}
    //             data={[
    //               { value: 'Diesel', label: 'Diesel' },
    //               { value: 'Petrol', label: 'Petrol' },
    //               { value: 'Electric', label: 'Electric' },
    //               { value: 'CNG', label: 'CNG' },
    //             ]}
    //             required
    //           />
    //         </Grid.Col>
    //         <Grid.Col span={6}>
    //           <TextInput
    //             label="Fuel Quantity (Ltr/Gallons)"
    //             withAsterisk
    //             type="number"
    //             step="0.01"
    //             min="0"
    //             {...form.getInputProps('fuelQuantity')}
    //             placeholder="Enter fuel quantity"
    //             required
    //           />
    //         </Grid.Col>
    //         <Grid.Col span={6}>
    //           <TextInput
    //             label="Total Fuel Cost"
    //             placeholder="Enter total fuel cost"
    //             withAsterisk
    //             type="number"
    //             step="0.01"
    //             min="0"
    //             {...form.getInputProps('fuelCost')}
    //             required
    //           />
    //         </Grid.Col>
    //         <Grid.Col span={6}>
    //           <TextInput
    //             label="Fuel Station Name"
    //             placeholder="Enter fuel station name"
    //             withAsterisk
    //             {...form.getInputProps('fuelStation')}
    //             required
    //           />
    //         </Grid.Col>
    //         <Grid.Col span={6}>
    //           <Select
    //             label="Driver"
    //             placeholder="Select driver"
    //             withAsterisk
    //             {...form.getInputProps('driverId')}
    //             data={driverOptions}
    //             required
    //             searchable
    //           />
    //         </Grid.Col>
    //         <Grid.Col span={6}>
    //           <FileInput
    //             label="Fuel Station Document"
    //             placeholder="Upload fuel station document"
    //             {...form.getInputProps('fuelStationDocument')}
    //             accept="application/pdf,image/*"
    //             required={!editMode}
    //           />
    //         </Grid.Col>
    //         <Grid.Col span={6}>
    //           <FileInput
    //             label="Per KM Document"
    //             placeholder="Upload per KM document"
    //             {...form.getInputProps('perKmDocument')}
    //             accept="application/pdf,image/*"
    //             required={!editMode}
    //           />
    //         </Grid.Col>
    //         <Grid.Col span={12}>
    //           <Button type="submit" loading={loading} fullWidth>
    //             {editMode ? 'Update' : 'Submit'}
    //           </Button>
    //         </Grid.Col>
            
    //       </Grid>
    //     </form>
    //   </Container>
    // </Modal>
        <Modal
      opened={opened}
      onClose={handleClose}
      size="lg"
      title={editMode ? 'Edit Fuel Record' : 'Add Fuel Record'}
    >
      <Container>
        <form onSubmit={form.onSubmit(handleSubmit, handleError)}>
          <Grid>
            <Grid.Col span={6}>
              <Select
                label="Vehicle Number"
                placeholder="Select vehicle number"
                {...form.getInputProps('vehicleNumber')}
                data={vehicleOptions}
                onChange={(value) => {
                  form.setFieldValue('vehicleNumber', value);
                  const selected = vehicleOptions.find((v) => v.value === value);
                  if (selected) form.setFieldValue('vehicleType', selected.type);
                }}
                required
                searchable
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Date"
                type="date"
                withAsterisk
                {...form.getInputProps('date')}
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Vehicle Type"
                placeholder="Vehicle type"
                readOnly
                disabled
                {...form.getInputProps('vehicleType')}
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <Select
                label="Fuel Type"
                placeholder="Select fuel type"
                withAsterisk
                {...form.getInputProps('fuelType')}
                data={[
                  { value: 'Diesel', label: 'Diesel' },
                  { value: 'Petrol', label: 'Petrol' },
                  { value: 'Electric', label: 'Electric' },
                  { value: 'CNG', label: 'CNG' },
                ]}
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Fuel Quantity (Ltr/Gallons)"
                withAsterisk
                type="number"
                step="0.01"
                min="0"
                {...form.getInputProps('fuelQuantity')}
                placeholder="Enter fuel quantity"
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Total Fuel Cost"
                placeholder="Enter total fuel cost"
                withAsterisk
                type="number"
                step="0.01"
                min="0"
                {...form.getInputProps('fuelCost')}
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Fuel Station Name"
                placeholder="Enter fuel station name"
                withAsterisk
                {...form.getInputProps('fuelStation')}
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <Select
                label="Driver"
                placeholder="Select driver"
                withAsterisk
                {...form.getInputProps('driverId')}
                data={driverOptions}
                required
                searchable
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <FileInput
                label="Fuel Station Document"
                placeholder="Upload fuel station document"
                {...form.getInputProps('fuelStationDocument')}
                accept="application/pdf,image/*"
                required={!editMode}
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <FileInput
                label="Per KM Document"
                placeholder="Upload per KM document"
                {...form.getInputProps('perKmDocument')}
                accept="application/pdf,image/*"
                required={!editMode}
              />
            </Grid.Col>
          </Grid>

          {/* Custom Fields Section - Moved outside the main Grid for full width */}
          <div style={{ marginTop: 20 }}>
            {customFields.map((field, index) => (
              <div key={index} style={{ display: 'flex', alignItems: 'center', marginBottom: 10 }}>
                <TextInput
                  label={`Title ${index + 1}`}
                  placeholder="Enter Title"
                  value={field.title}
                  style={{ marginRight: 10, flex: 1 }}
                  onChange={(e) => handleCustomFieldChange(index, "title", e.target.value)}
                />
                <TextInput
                  label={`Description ${index + 1}`}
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
            <Button type="submit" loading={loading} fullWidth mt="md" style={{width:"100%", maxWidth:"170px"}}>
              {editMode ? 'Update' : 'Submit'}
            </Button>
          </div>
        </form>
      </Container>
    </Modal>
  );
}

export default FuelManagementForm;
