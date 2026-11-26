import React, { useState } from 'react';
import {
  Button,
  TextInput,
  Grid,
  Container,
  Paper,
} from '@mantine/core';

const Email = () => {
  const [formData, setFormData] = useState({
    companyName: '',
    emailAddress: '',
    replyToEmail: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    country: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:9090/sendgrid/save', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to save data');
      }

      const result = await response.json();
      console.log('Response from API:', result);
      alert('Data saved successfully!');
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to save data');
    }
  };

  return (
    <Paper shadow="xs" padding="md" pt={20} style={{ maxWidth: '100%', height: '100vh' }}>
      <Container size="lg" style={{ marginTop: 20 }}>
        <form style={{ marginTop: 20 }} onSubmit={handleSubmit}>
          <Grid>
            <Grid.Col span={5}>
              <TextInput
                label="Company Name"
                name="companyName"
                placeholder="Enter Company Name"
                value={formData.companyName}
                onChange={handleChange}
              />
            </Grid.Col>
            <Grid.Col span={5}>
              <TextInput
                label="Email Address"
                name="emailAddress"
                placeholder="Enter Email"
                value={formData.emailAddress}
                onChange={handleChange}
              />
            </Grid.Col>
            <Grid.Col span={5}>
              <TextInput
                label="Reply-To Email"
                name="replyToEmail"
                placeholder="Enter Reply-To Email"
                value={formData.replyToEmail}
                onChange={handleChange}
              />
            </Grid.Col>
            <Grid.Col span={5}>
              <TextInput
                label="Address"
                name="address"
                placeholder="Enter Address"
                value={formData.address}
                onChange={handleChange}
              />
            </Grid.Col>
            <Grid.Col span={5}>
              <TextInput
                label="City"
                name="city"
                placeholder="Enter City"
                value={formData.city}
                onChange={handleChange}
              />
            </Grid.Col>
            <Grid.Col span={5}>
              <TextInput
                label="State"
                name="state"
                placeholder="Enter State"
                value={formData.state}
                onChange={handleChange}
              />
            </Grid.Col>
            <Grid.Col span={5}>
              <TextInput
                label="Zip"
                name="zip"
                placeholder="Enter Zip Code"
                value={formData.zip}
                onChange={handleChange}
              />
            </Grid.Col>
            <Grid.Col span={5}>
              <TextInput
                label="Country"
                name="country"
                placeholder="Enter Country"
                value={formData.country}
                onChange={handleChange}
              />
            </Grid.Col>
            <Grid.Col>
              <Button type="submit">
                Save
              </Button>
            </Grid.Col>
          </Grid>
        </form>
      </Container>
    </Paper>
  );
};

export default Email;
