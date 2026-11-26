import React, { useState } from 'react';
import { Radio, TextInput, Select, Button, Text, Box, Group, Stack, Paper } from '@mantine/core';

const CloudServices = () => {
  const [selectedService, setSelectedService] = useState('aws');

  return (
    <Box maw={500} mx="auto" ml="40px" pt={10}>
      <Radio.Group
        // label="Select Cloud Service"
        value={selectedService}
        onChange={setSelectedService}
        labelProps={{ 
            style: { fontSize: '18px', fontWeight: 'bold', color: '#4a4a4a' } // Customize the label
          }}  
      >
        <Group mt={20} spacing="xl"> {/* Arrange radio buttons in one line with spacing */}
          <Radio value="aws" label="AWS" />
          <Radio value="azure" label="Azure (Coming Soon)" disabled />
          <Radio value="gcp" label="GCP (Coming Soon)" disabled />
        </Group>
      </Radio.Group>

      {selectedService === 'aws' && (
        <Box mt="md">
          <Stack spacing="md">
            <TextInput
              label="AWS Access Key"
              placeholder="Enter AWS Access Key"
              required
            />
            <TextInput
              label="AWS Secret Key"
              placeholder="Enter AWS Secret Key"
              required
            />
            <Select
              label="Region"
              placeholder="Select region"
              data={[
                { value: 'us-east-1', label: 'US East (N. Virginia)' },
                { value: 'us-west-1', label: 'US West (N. California)' },
                { value: 'eu-west-1', label: 'EU (Ireland)' },
                { value: 'ap-southeast-1', label: 'Asia Pacific (Singapore)' },
              ]}
              required
            />
            <Group position="right">
              <Button>Save Configuration</Button>
            </Group>
          </Stack>
        </Box>
      )}

      {selectedService !== 'aws' && (
        <Box mt="md">
          <Text size="lg" align="center" color="dimmed">
            {selectedService === 'azure' ? 'Azure configuration coming soon...' : 'GCP configuration coming soon...'}
          </Text>
        </Box>
      )}
    </Box>
  
  );
};

export default CloudServices;