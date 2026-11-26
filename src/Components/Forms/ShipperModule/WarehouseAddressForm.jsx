import React, { useState,useEffect } from "react";
import {
  TextInput,
  Button,
  Container,
  Grid,
  Paper,
  FileInput,
  Select,
  Textarea,
  Title,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";


const WarehouseAddressForm = ({ onClose,onSuccess}) => {
  const [formData, setFormData] = useState({
    warehouseName: "",
    warehouseCompanyName: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    pin: "",
    state: "",
    district: "",
    country: "",
    document: null,
  });

  const [countryOptions, setCountryOptions] = useState([]);
  const [pinRequiredError, setPinRequiredError] = useState(false);
  const [loading, setLoading] = useState(false);


  const requirePinFirst = () => {
    if (!formData.pin || formData.pin.length !== 6 || !formData.district) {
      setPinRequiredError(true);
      return true;
    }
    setPinRequiredError(false);
    return false;
  };

  const handleChange = (eOrName, value) => {
  if (typeof eOrName === "string") {
    // Called like: handleChange("country", value)
    setFormData((prev) => ({
      ...prev,
      [eOrName]: value,
    }));
  } else if (eOrName?.target) {
    const { name, value, type, files } = eOrName.target;
    if (type === "file") {
      setFormData((prev) => ({
        ...prev,
        [name]: files[0],
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  }
};


  const fetchLocationDetails = async (pin) => {
    if (pin.length === 6) {
      setLoading(true);
      try {
        const response = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
        const data = await response.json();
        if (data[0].Status === "Success") {
          const { District, State, Pincode } = data[0].PostOffice[0];
          const countries = [...new Set(data[0].PostOffice.map(po => po.Country))];

          setCountryOptions(countries.map(country => ({ value: country, label: country })));

          setFormData((prevData) => ({
            ...prevData,
            district: District,
            state: State,
            pin: Pincode,
          }));

          setPinRequiredError(false);
        } else {
         
          notifications.show({
            message: "Invalid PIN Code",
            color: 'red',
          });
        }
      } catch (error) {
        notifications.show({
          message: "Error fetching location details",
          color: 'red',
        });
      }
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const TOKEN = localStorage.getItem('authToken');

    // const token = "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJhbnVzaGthQGdtYWlsLmNvbSIsInVzZXJJZCI6MSwicm9sZSI6IlNISVBQRVIiLCJpYXQiOjE3NDY0MjU2NTAsImV4cCI6MTc0NjUxMjA1MH0.MX5SRzKz2zifUclx4O0-T2ChNYiFVD-SAb8F4ZkwBDg";
  
    const {
      warehouseName,
      warehouseCompanyName,
      addressLine1,
      addressLine2,
      city,
      district,
      state,
      pin,
      country,
      document,
    } = formData;
  
    const addressPayload = {
      warehouseName,
      warehouseCompanyName,
      addressLine1,
      addressLine2,
      city,
      district,
      state,
      pinCode: pin,
      country,
    };
  
    const formDataToSend = new FormData();
    formDataToSend.append("data", JSON.stringify(addressPayload));
    if (document) {
      formDataToSend.append("document", document);
    }
  
    try {
      const response = await fetch("http://localhost:9090/warehouse/address/create", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
        body: formDataToSend,
      });
  
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Failed to submit form");
      }
  
      const result = await response.json();
      console.log("Server Response:", result);
      notifications.show({
        title: 'Success',
        message: 'Warehouse address submitted successfully!',
        color: 'green',
      });
       onSuccess(); // ✅ Trigger refresh in parent
       onClose?.();
    } catch (error) {
      console.error("Error submitting form:", error);
      notifications.show({
        title: 'Submission Error',
        message: error.message,
        color: 'red',
      });
    }
  };
  

  return (
    // <Container size="sm" my={40}>
      <Paper>
        <Title order={2} mb="lg" align="center">
          Warehouse Address Form
        </Title>
        <form onSubmit={handleSubmit}>
          <Grid>
            <Grid.Col span={6}>
              <TextInput
                label="Warehouse Name"
                placeholder="Enter warehouse name"
                name="warehouseName"
                value={formData.warehouseName}
                onChange={handleChange}
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Warehouse Company Name"
                placeholder="Enter company name"
                name="warehouseCompanyName"
                value={formData.warehouseCompanyName}
                onChange={handleChange}
                required
              />
            </Grid.Col>

            <Grid.Col span={12}>
              <Textarea
                label="Address Line 1"
                placeholder="Enter full address"
                name="addressLine1"
                value={formData.addressLine1}
                onChange={handleChange}
                required
              />
            </Grid.Col>

            <Grid.Col span={12}>
              <TextInput
                label="Address Line 2"
                placeholder="Landmark / Nearby"
                name="addressLine2"
                value={formData.addressLine2}
                onChange={handleChange}
              />
            </Grid.Col>

            <Grid.Col span={6}>
              <TextInput
                label="City"
                name="city"
                placeholder="city"
                value={formData.city}
                //readOnly
                required
                onChange={handleChange}
                //onFocus={requirePinFirst}
               // error={pinRequiredError ? "Please enter PIN code to fetch City" : null}
              />
            </Grid.Col>

            <Grid.Col span={6}>
              <TextInput
                label="PIN Code"
                name="pin"
                placeholder="Enter 6-digit PIN"
                value={formData.pin}
                maxLength={6}
                required
                onChange={handleChange}
                onBlur={(e) => fetchLocationDetails(e.target.value)}
              />
            </Grid.Col>

            <Grid.Col span={6}>
              <TextInput
                label="District"
                name="district"
                placeholder="Auto-filled from PIN"
                value={formData.district}
                readOnly
                required
                onFocus={requirePinFirst}
                error={pinRequiredError ? "Please enter PIN code to fetch District" : null}
              />
            </Grid.Col>

            <Grid.Col span={6}>
              <TextInput
                label="State "
                name="state"
                placeholder="state"
                value={formData.state}
                readOnly
                required
                onFocus={requirePinFirst}
                error={pinRequiredError ? "Please enter PIN code to fetch State" : null}
              />
            </Grid.Col>

            <Grid.Col span={12}>
              <Select
                label="Country "
                data={countryOptions}
                value={formData.country}
                placeholder="Select Country"
                onChange={(value) => handleChange("country", value)}
                required
              />
            </Grid.Col>

            <Grid.Col span={12}>
            <FileInput
              label="Upload Document"
              name="document"
              onChange={(file) => handleChange("document", file)}
              accept=".pdf,.doc,.docx,.jpg,.png"
              placeholder="Upload document"
              required
            />

            </Grid.Col>
          </Grid>

          <Button type="submit" mt="xl">
            Submit
          </Button>
        </form>
      </Paper>
    // </Container>
  );
};

export default WarehouseAddressForm;
