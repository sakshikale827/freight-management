import React, { useState, useEffect } from "react";
import {
  TextInput,
  NumberInput,
  Select,
  Button,
  Group,
  Modal,
  Grid,
  FileInput,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import axios from "axios";
import { notifications } from "@mantine/notifications";

const DisposalForm = () => {
  const [opened, setOpened] = useState(false);
  const [loading, setLoading] = useState(false);
  const [vehicleDetails, setVehicleDetails] = useState([]);

  // Maximum file size in bytes (e.g., 5MB = 5 * 1024 * 1024 bytes)
  const MAX_FILE_SIZE = 5 * 1024 * 1024;

  const form = useForm({
    initialValues: {
      vehicleNumber: "",
      vehicleName: "",
      vehicleType: "",
      disposalDate: "",
      sellingPrice: "",
      vendorName: "",
      disposalReason: "",
      disposalDocument: null,
    },
    validate: {
      vehicleNumber: (value) => (value ? null : "Vehicle number is required"),
      vehicleName: (value) => (value ? null : "Vehicle name is required"),
      vehicleType: (value) => (value ? null : "Vehicle type is required"),
      disposalDate: (value) => (value ? null : "Disposal date is required"),
      sellingPrice: (value) =>
        value && value > 0 ? null : "Selling price must be greater than 0",
      vendorName: (value) => (value ? null : "Vendor name is required"),
      disposalReason: (value) => (value ? null : "Disposal reason is required"),
      disposalDocument: (value) =>
        !value
          ? "Document is required"
          : value.size > MAX_FILE_SIZE
          ? `File size exceeds ${MAX_FILE_SIZE / (1024 * 1024)}MB limit`
          : null,
    },
  });

  // Fetch vehicle details
  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const response = await axios.get("http://localhost:9090/carrier/vehicles");
        const vehicles = response.data.map((vehicle) => ({
          value: vehicle.vehicleNumber,
          label: vehicle.vehicleNumber,
          name: vehicle.vehicleName,
          type: vehicle.vehicleType,
          vendor: vehicle.vendorName,
        }));
        setVehicleDetails(vehicles);
      } catch (error) {
        console.error("Failed to fetch vehicles:", error);
        notifications.show({
          message: "Failed to load vehicles. Using default options.",
          color: "red",
        });
        setVehicleDetails([
          {
            value: "ABC123",
            label: "ABC123",
            name: "Toyota Innova",
            type: "SUV",
            vendor: "Vendor A",
          },
          {
            value: "XYZ789",
            label: "XYZ789",
            name: "Honda City",
            type: "Sedan",
            vendor: "Vendor B",
          },
        ]);
      }
    };
    fetchVehicles();
  }, []);

  const handleVehicleChange = (value) => {
    const selectedVehicle = vehicleDetails.find((v) => v.value === value);
    if (selectedVehicle) {
      form.setValues({
        vehicleNumber: value,
        vehicleName: selectedVehicle.name,
        vehicleType: selectedVehicle.type,
        vendorName: selectedVehicle.vendor,
      });
    }
  };

  const handleDisposalSubmit = async (values) => {
    setLoading(true);
    try {
      // Format disposalDate to include time (LocalDateTime format: YYYY-MM-DDThh:mm:ss)
      const formattedDisposalDate = `${values.disposalDate}T14:00:00`;

      // Prepare disposal object
      const disposalData = {
        vehicleAcquisitionDisposal: {
          vehicleNumber: values.vehicleNumber,
        },
        disposalDate: formattedDisposalDate,
        sellingPrice: parseFloat(values.sellingPrice),
        vendorName: values.vendorName,
        disposalReason: values.disposalReason,
      };

      // Prepare FormData
      const formData = new FormData();
      formData.append("disposal", JSON.stringify(disposalData));
      if (values.disposalDocument) {
        formData.append("disposalDocument", values.disposalDocument);
      }

      console.log("Submitting payload:", Object.fromEntries(formData));
      const TOKEN = localStorage.getItem('authToken');
      // const token ="eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJzYWtzaGlrYWxlODI3QGdtYWlsLmNvbSIsInVzZXJJZCI6MSwicm9sZSI6IkNBUlJJRVIiLCJpYXQiOjE3NDY0Mzg5MDUsImV4cCI6MTc0NjUyNTMwNX0.tyOSwDMeYXha8OAik0uX0lxnhUKRRgF6uIYA1lNFPUk";
      const response = await axios.post(
        "http://localhost:9090/carrier/vehicle-disposals",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${TOKEN}`,
          },
        }
      );

      console.log("API Response:", response.data);
      notifications.show({
        message: "Vehicle disposed successfully!",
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
          "Failed to dispose vehicle. Please try again.",
        color: "red",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Group position="right">
        <Button mt={20} onClick={() => setOpened(true)}>
          Dispose Vehicle
        </Button>
      </Group>

      <Modal size="xl" opened={opened} onClose={() => setOpened(false)}>
        <form onSubmit={form.onSubmit(handleDisposalSubmit)}>
          <Grid gutter="xl">
            <Grid.Col span={6}>
              <Select
                label="Vehicle Number"
                placeholder="Select vehicle number"
                data={vehicleDetails}
                {...form.getInputProps("vehicleNumber")}
                onChange={handleVehicleChange}
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Vehicle Name"
                placeholder="Enter Vehicle Name"
                {...form.getInputProps("vehicleName")}
                disabled
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Vehicle Type"
                placeholder="Enter Vehicle Type"
                {...form.getInputProps("vehicleType")}
                disabled
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Disposal Date"
                placeholder="Enter Disposal Date"
                type="date"
                {...form.getInputProps("disposalDate")}
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <NumberInput
                label="Selling Price"
                placeholder="Enter Selling Price"
                {...form.getInputProps("sellingPrice")}
                hideControls
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Vendor Name"
                placeholder="Enter Vendor Name"
                {...form.getInputProps("vendorName")}
                disabled
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Disposal Reason"
                placeholder="Enter Reason for Disposal"
                {...form.getInputProps("disposalReason")}
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <FileInput
                label="Upload Disposal Document"
                placeholder="Choose a File"
                {...form.getInputProps("disposalDocument")}
                accept="application/pdf,image/*"
                required
              />
            </Grid.Col>
          </Grid>
          <Button loading={loading} type="submit" mt="md" fullWidth>
            Submit
          </Button>
        </form>
      </Modal>
    </>
  );
};

export default DisposalForm;