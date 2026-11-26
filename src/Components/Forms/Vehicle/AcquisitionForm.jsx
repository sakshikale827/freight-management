import React, { useState } from "react";
import {
  TextInput,
  NumberInput,
  Select,
  Button,
  Group,
  Grid,
  Modal,
  FileInput,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import axios from "axios";
import { notifications } from "@mantine/notifications";

const AcquisitionForm = ({ carrierId = 1 }) => {
  const [opened, setOpened] = useState(false);
  const [loading, setLoading] = useState(false);

  // Maximum file size in bytes (e.g., 5MB = 5 * 1024 * 1024 bytes)
  const MAX_FILE_SIZE = 5 * 1024 * 1024;

  const form = useForm({
    initialValues: {
      vehicleNumber: "",
      vehicleName: "",
      vehicleType: "",
      yearOfManufacture: "",
      purchaseDate: "",
      status: "AVAILABLE",
      vendorName: "",
      warrantyPeriod: "",
      purchasePrice: "",
      vehicleCapacity: "",
      totalKmDriven: "",
      vehicleDocument: null,
    },
    validate: {
      vehicleNumber: (value) =>
        value.trim().length < 2 ? "Vehicle Number must have at least 2 characters" : null,
      vehicleName: (value) =>
        value.trim().length < 2 ? "Vehicle Name must have at least 2 characters" : null,
      vehicleType: (value) =>
        value.trim().length < 2 ? "Vehicle Type must have at least 2 characters" : null,
      yearOfManufacture: (value) =>
        value && /^[0-9]{4}$/.test(value) ? null : "Enter a valid year (e.g., 2023)",
      purchaseDate: (value) => (!value ? "Purchase Date is required" : null),
      vendorName: (value) =>
        value.trim().length < 2 ? "Vendor Name must have at least 2 characters" : null,
      warrantyPeriod: (value) =>
        value.trim().length > 0 ? null : "Warranty Period is required (e.g., 3 years)",
      purchasePrice: (value) => (value > 0 ? null : "Purchase Price must be greater than 0"),
      vehicleCapacity: (value) => (value > 0 ? null : "Vehicle Capacity must be greater than 0"),
      totalKmDriven: (value) => (value >= 0 ? null : "Total Km Driven must be non-negative"),
      vehicleDocument: (value) =>
        !value
          ? "Document is required"
          : value.size > MAX_FILE_SIZE
            ? `File size exceeds ${MAX_FILE_SIZE / (1024 * 1024)}MB limit`
            : null,
    },
  });

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      // Prepare vehicle data as a JSON string
      const vehicleData = {
        vehicleNumber: values.vehicleNumber,
        vehicleName: values.vehicleName,
        vehicleType: values.vehicleType,
        yearOfManufacture: parseInt(values.yearOfManufacture),
        purchaseDate: values.purchaseDate,
        status: values.status,
        vendorName: values.vendorName,
        warrantyPeriod: values.warrantyPeriod,
        purchasePrice: parseFloat(values.purchasePrice),
        vehicleCapacity: parseFloat(values.vehicleCapacity),
        totalKmDriven: parseFloat(values.totalKmDriven) || 0,
        carrierId: carrierId,
      };

      // Prepare FormData
      const formData = new FormData();
      formData.append("vehicle", JSON.stringify(vehicleData));
      if (values.vehicleDocument) {
        formData.append("vehicleDocument", values.vehicleDocument);
      }

      console.log("Submitting payload:", Object.fromEntries(formData));
      const TOKEN = localStorage.getItem('authToken');
      // const token = "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJzYWtzaGlrYWxlODI3QGdtYWlsLmNvbSIsInVzZXJJZCI6MSwicm9sZSI6IkNBUlJJRVIiLCJpYXQiOjE3NDY0Mzg5MDUsImV4cCI6MTc0NjUyNTMwNX0.tyOSwDMeYXha8OAik0uX0lxnhUKRRgF6uIYA1lNFPUk";

      const response = await axios.post(
        "http://localhost:9090/carrier/vehicles",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            "Authorization": `Bearer ${TOKEN}`,
          },
        }
      );

      console.log("API Response:", response.data);
      notifications.show({
        message: "Vehicle added successfully!",
        color: "green",
      });

      // Reset form and close modal
      form.reset();
      setOpened(false);
    } catch (error) {
      console.error("Submission Error:", error.response?.data || error.message);
      notifications.show({
        message:
          error.response?.data?.message ||
          "Failed to add vehicle. Please try again.",
        color: "red",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Group>
        <Button mt={20} onClick={() => setOpened(true)}>Add Vehicle</Button>
      </Group>
      <Modal
        opened={opened}
        size="xl"
        title="Add New Vehicle"
        onClose={() => setOpened(false)}
        overlayProps={{ backgroundOpacity: 0.55, blur: 3 }}
      >
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Grid>
            <Grid.Col span={6}>
              <TextInput
                label="Vehicle Number"
                placeholder="Enter vehicle number"
                {...form.getInputProps("vehicleNumber")}
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Vehicle Name"
                placeholder="Enter vehicle name"
                {...form.getInputProps("vehicleName")}
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Vehicle Type"
                placeholder="Enter vehicle type"
                {...form.getInputProps("vehicleType")}
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <NumberInput
                label="Vehicle Capacity"
                placeholder="Enter Vehicle Capacity"
                {...form.getInputProps("vehicleCapacity")}
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <NumberInput
                label="Year of Manufacture"
                placeholder="Enter year (e.g., 2023)"
                {...form.getInputProps("yearOfManufacture")}
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Purchase Date"
                placeholder="Enter purchase date"
                type="date"
                {...form.getInputProps("purchaseDate")}
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <Select
                label="Vehicle Status"
                placeholder="Select Vehicle status"
                data={["ON_TRIP", "AVAILABLE", "UNAVAILABLE"]}
                defaultValue={"AVAILABLE"}
                {...form.getInputProps("status")}
                disabled
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Vendor Name"
                placeholder="Enter vendor name"
                {...form.getInputProps("vendorName")}
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Warranty Period"
                placeholder="Enter warranty period (e.g., 3 years)"
                {...form.getInputProps("warrantyPeriod")}
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <NumberInput
                label="Purchase Price"
                placeholder="Enter purchase price"
                {...form.getInputProps("purchasePrice")}
                hideControls
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <NumberInput
                label="Total Km Driven"
                placeholder="Enter total km driven"
                min={0}
                {...form.getInputProps("totalKmDriven")}
                required
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <FileInput
                label="Upload Vehicle Document"
                placeholder="Choose a file"
                {...form.getInputProps("vehicleDocument")}
                accept="application/pdf,image/*"
                required
              />
            </Grid.Col>
          </Grid>
          <Button type="submit" mt={15} disabled={loading} loading={loading}>
            Submit
          </Button>
        </form>
      </Modal>
    </>
  );
};

export default AcquisitionForm;