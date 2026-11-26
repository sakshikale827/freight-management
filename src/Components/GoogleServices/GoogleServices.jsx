import React, { useState } from 'react';
import { Radio, TextInput, Button, Container, Box, Group, Stack } from '@mantine/core';

const GoogleServices = () => {
  const [selectedService, setSelectedService] = useState('map');
  const [accessKey, setAccessKey] = useState('');

  const handleSaveConfiguration = () => {
    console.log(`${selectedService} Access Key:`, accessKey);
    alert(`Saved configuration for ${selectedService.toUpperCase()}:\n${accessKey}`);
  };

  return (
    <Container style={{ height: '100vh' }}>
      <Box maw={500} mx="auto" ml="40px" pt={10}>
        <Radio.Group
          value={selectedService}
          onChange={setSelectedService}
          label="Select Google Service"
          labelProps={{
            style: { fontSize: '18px', fontWeight: 'bold', color: '#4a4a4a' },
          }}
        >
          <Group mt={20} spacing="xl">
            <Radio value="map" label="Google Map Service" />
            <Radio value="calendar" label="Google Calendar Service" />
          </Group>
        </Radio.Group>

        <Box mt="md">
          <Stack spacing="md">
            <TextInput
              label={
                selectedService === 'map'
                  ? 'Google Map Access Key'
                  : 'Google Calendar Access Key'
              }
              placeholder={`Enter ${selectedService === 'map' ? 'Map' : 'Calendar'} Access Key`}
              value={accessKey}
              onChange={(event) => setAccessKey(event.currentTarget.value)}
              required
            />
            <Group position="right">
              <Button onClick={handleSaveConfiguration}>Save Configuration</Button>
            </Group>
          </Stack>
        </Box>
      </Box>
    </Container>
  );
};

export default GoogleServices;
