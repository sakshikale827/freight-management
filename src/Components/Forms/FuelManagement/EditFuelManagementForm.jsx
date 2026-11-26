import React, { useEffect, useState } from 'react';
import { useForm } from '@mantine/form';
import {
  TextInput,
  Button,
  Select,
  Container,
  Grid,
} from '@mantine/core';
import { notifications } from '@mantine/notifications';

function EditFuelManagementForm({ data, onUpdate, onClose, vehicleOptions = [] }) {
  const [loading, setLoading] = useState(false);

  const form = useForm({
    initialValues: {
      vehicleNumber: '',
      date: '',
      vehicleType: '',
      fuelType: '',
      fuelQuantity: '',
      fuelCost: '',
      fuelStation: '',
      driverName: '',
    },
    validate: {
      vehicleNumber: (value) =>
        value.length < 2 ? 'Vehicle number must have at least 2 letters' : null,
      date: (value) => (value ? null : 'Please select a valid date'),
      vehicleType: (value) => (value ? null : 'Please select a vehicle type'),
      fuelType: (value) => (value ? null : 'Please select a fuel type'),
      fuelQuantity: (value) =>
        value && Number(value) > 0 ? null : 'Fuel quantity must be greater than 0',
      fuelCost: (value) =>
        value && Number(value) > 0 ? null : 'Fuel cost must be greater than 0',
      fuelStation: (value) =>
        value.length < 2 ? 'Fuel station name must have at least 2 letters' : null,
      driverName: (value) =>
        value.length < 2 ? 'Driver name must have at least 2 letters' : null,
    },
  });

  useEffect(() => {
    if (data) {
      form.setValues({
        vehicleNumber: data.vehicleNo || '',
        date: data.date || '',
        vehicleType: data.vehicle || '',
        fuelType: data.fuelType || '',
        fuelQuantity: data.quantity?.toString() || '',
        fuelCost: data.totalCost?.toString() || '',
        fuelStation: data.stationName || '',
        driverName: data.driverName || '',
      });
    }
  }, [data]);

  const handleError = (errors) => {
    Object.entries(errors).forEach(([key, error]) => {
      if (error) {
        notifications.show({ message: error, color: 'red' });
      }
    });
  };

  const handleSubmit = async (values) => {
    setLoading(true);
    const updatedEntry = {
      ...data,
      vehicle: values.vehicleType,
      vehicleNo: values.vehicleNumber,
      date: values.date,
      fuelType: values.fuelType,
      quantity: Number(values.fuelQuantity),
      unitPrice: Number(values.fuelCost) / Number(values.fuelQuantity),
      totalCost: Number(values.fuelCost),
      stationName: values.fuelStation,
      driverName: values.driverName,
    };

    await onUpdate(updatedEntry);
    notifications.show({ message: 'Fuel Record Updated', color: 'green' });
    setLoading(false);
    onClose();
  };

  return (
    <Container>
      <form onSubmit={form.onSubmit(handleSubmit, handleError)}>
        <Grid>
          <Grid.Col span={6}>
            {/* <Select
              label="Vehicle Number"
              placeholder="Select vehicle number"
              data={vehicleOptions.map((v) => ({ value: v.value, label: v.label }))}
              value={form.values.vehicleNumber}
              onChange={(value) => {
                form.setFieldValue('vehicleNumber', value);
                const selected = vehicleOptions.find((v) => v.value === value);
                if (selected) {
                  form.setFieldValue('vehicleType', selected.type);
                }
              }}
              withAsterisk
            /> */}
             <TextInput
              label="Ediit vehicle number"
              withAsterisk
              {...form.getInputProps('vehicleNumber')}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Date"
              type="date"
              withAsterisk
              {...form.getInputProps('date')}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Vehicle Type"
              readOnly
              // disabled
              {...form.getInputProps('vehicleType')}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <Select
              label="Fuel Type"
              placeholder="Select your fuel type"
              withAsterisk
              {...form.getInputProps('fuelType')}
              data={[
                { value: 'Diesel', label: 'Diesel' },
                { value: 'Petrol', label: 'Petrol' },
                { value: 'Electric', label: 'Electric' },
                { value: 'CNG', label: 'CNG' },
              ]}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Fuel Quantity (Ltr/Gallons)"
              withAsterisk
              type="number"
              {...form.getInputProps('fuelQuantity')}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Total Fuel Cost"
              withAsterisk
              type="number"
              {...form.getInputProps('fuelCost')}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Fuel Station Name"
              withAsterisk
              {...form.getInputProps('fuelStation')}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Driver/Person Name"
              withAsterisk
              {...form.getInputProps('driverName')}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <Button type="submit" loading={loading}>
              Update
            </Button>
          </Grid.Col>
        </Grid>
      </form>
    </Container>
  );
}

export default EditFuelManagementForm;
