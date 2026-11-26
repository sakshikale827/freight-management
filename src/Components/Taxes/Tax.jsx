import React, { useState } from 'react';
import { Select, NumberInput, Button, Group, Paper } from '@mantine/core';

const TaxComponent = () => {
  const [taxType, setTaxType] = useState('');
  const [gstPercentage, setGstPercentage] = useState('');
  const [sgst, setSgst] = useState('');
  const [cgst, setCgst] = useState('');
  const [salesTax, setSalesTax] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  // Handle tax type change
  const handleTaxTypeChange = (value) => {
    setTaxType(value);
    if (value === 'Sales Tax') {
      setSalesTax('');
      setGstPercentage('');
      setSgst('');
      setCgst('');
    } else if (value === 'GST') {
      setSalesTax('');
    }
  };

  // Handle GST percentage change and update SGST and CGST
  const handleGstPercentageChange = (value) => {
    setGstPercentage(value);
    const percentage = parseFloat(value);
    setSgst(percentage / 2);
    setCgst(percentage / 2);
  };

  // Handle Save button (now just simulates saving)
  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      alert('Tax configuration saved locally!');
      setIsSaving(false);
    }, 1000); // simulate saving delay
  };

  return (
    <Paper shadow="xs" padding="md" style={{ maxWidth: '100%', margin: '0 auto', height: '100vh' }}>
      <Select
        label="Tax Type"
        placeholder="Select tax type"
        value={taxType}
        onChange={handleTaxTypeChange}
        data={[
          { value: 'Sales Tax', label: 'Sales Tax' },
          { value: 'GST', label: 'GST' },
        ]}
        mb="md"
        style={{ width: '50%', margin: '0 auto', paddingTop: '30px' }}
      />

      {taxType === 'Sales Tax' && (
        <NumberInput
          label="Sales Tax (%)"
          value={salesTax}
          onChange={setSalesTax}
          placeholder="Enter Sales Tax percentage"
          min={0}
          max={100}
          mb="md"
          style={{ width: '50%', margin: '0 auto' }}
        />
      )}

      {taxType === 'GST' && (
        <>
          <NumberInput
            label="GST (%)"
            value={gstPercentage}
            onChange={handleGstPercentageChange}
            placeholder="Enter GST percentage"
            min={0}
            max={100}
            mb="md"
            style={{ width: '50%', margin: '0 auto' }}
          />
          <Group style={{ width: '50%', margin: '0 auto' }} grow>
            <NumberInput label="SGST (%)" value={sgst} readOnly mb="md" style={{ width: '50%' }} />
            <NumberInput label="CGST (%)" value={cgst} readOnly mb="md" style={{ width: '50%' }} />
          </Group>
        </>
      )}

      <Group style={{ marginLeft: '470px' }} mt="md">
        <Button onClick={handleSave} loading={isSaving}>
          Save
        </Button>
      </Group>
    </Paper>
  );
};

export default TaxComponent;
