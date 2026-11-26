import { Button, Collapse, Group, Image, Radio, TextInput, Paper } from '@mantine/core';
import { IconChevronUp, IconChevronDown } from '@tabler/icons-react';
import React, { useState } from 'react';
import razor from '/razorpay.png'
import payu from '/payuindia.png';
import ccavenue from '/ccavenue.png';

const paymentGateways = [
  { name: 'Razorpay', logo: razor },
  { name: 'PayPal', logo: payu },
  { name: 'Stripe', logo: ccavenue },
];

const Payment = () => {
  const [selectedGateway, setSelectedGateway] = useState(paymentGateways[0].name);
  const [key, setKey] = useState('');
  const [secret, setSecret] = useState('');
  const [url, setUrl] = useState('');

  const currentGateway = paymentGateways.find(gateway => gateway.name === selectedGateway);

  return (
    <Paper style={{height:"100vh"}}>
      <Radio.Group
        value={selectedGateway}
        onChange={setSelectedGateway}
        orientation="horizontal"
        spacing="md"
        pt={10}
        style={{ display: 'flex', justifyContent: 'center' }}
      >
        <Group mt={20} spacing="xl">
        {paymentGateways.map((gateway) => (
          <Radio key={gateway.name} value={gateway.name} label={gateway.name} />
        ))}
        </Group>
      </Radio.Group>

      <Collapse in pl={30} pr={40} pt={30}>
        <Group position="center" mt="md">
          <Image src={currentGateway.logo} alt={currentGateway.name} width={80} height={80} />
        </Group>
        
        <form style={{ marginTop: '10px' }}>
          <TextInput
            label="API Key"
            placeholder="Enter API Key"
            value={key}
            onChange={(event) => setKey(event.currentTarget.value)}
          />
          <TextInput
            label="API Secret"
            placeholder="Enter API Secret"
            value={secret}
            onChange={(event) => setSecret(event.currentTarget.value)}
            type="password"
          />
          <TextInput
            label="API URL"
            placeholder="Enter API URL"
            value={url}
            onChange={(event) => setUrl(event.currentTarget.value)}
          />
          <Button style={{ marginTop: '10px' }} onClick={() => console.log({ key, secret, url })}>
            Save Configuration
          </Button>
        </form>
      </Collapse>
    </Paper>
  );
};

export default Payment;