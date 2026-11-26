import { Button, Container, Flex, Loader } from '@mantine/core';
import React, { useState, useEffect } from 'react';
import FuelManagementForm from '../../../Components/Forms/FuelManagement/FuelManagementForm';
import PageHeader from '../../../Components/PageHeader/PageHeader';
import FuelRecordTable from '../../../Components/Table/FuelRecordTable/FuelRecordTable';

const FuelManagement = ({ hideheader = false }) => {
  const [handleAddClick, SethandleAddClick] = useState(false);
  const [elements, setElements] = useState([]);

  const defaultRecords = [
    {
      id: 1,
      vehicleNo: 'MH12AB1234',
      date: '2025-04-01',
      vehicle: 'Truck',
      fuelType: 'Diesel',
      quantity: 50,
      unitPrice: 90,
      totalCost: 4500,
      odometer: 12000,
      stationName: 'HP Petrol Pump',
      driverName: 'Raj Singh',
    },
    {
      id: 2,
      vehicleNo: 'MH12CD5678',
      date: '2025-04-02',
      vehicle: 'Van',
      fuelType: 'Petrol',
      quantity: 30,
      unitPrice: 95,
      totalCost: 2850,
      odometer: 8000,
      stationName: 'BPCL Station',
      driverName: 'Amit Verma',
    },
    {
      id: 3,
      vehicleNo: 'MH14EF9012',
      date: '2025-04-03',
      vehicle: 'Car',
      fuelType: 'Petrol',
      quantity: 40,
      unitPrice: 92,
      totalCost: 3680,
      odometer: 5500,
      stationName: 'Indian Oil',
      driverName: 'Sunil Patil',
    },
    {
      id: 4,
      vehicleNo: 'MH13GH3456',
      date: '2025-04-04',
      vehicle: 'Bus',
      fuelType: 'Diesel',
      quantity: 70,
      unitPrice: 88,
      totalCost: 6160,
      odometer: 23000,
      stationName: 'Shell Station',
      driverName: 'Deepak Naik',
    },
    {
      id: 5,
      vehicleNo: 'MH15IJ7890',
      date: '2025-04-05',
      vehicle: 'Tempo',
      fuelType: 'Diesel',
      quantity: 60,
      unitPrice: 89,
      totalCost: 5340,
      odometer: 16000,
      stationName: 'Reliance Pump',
      driverName: 'Kiran Joshi',
    },
  ];

  useEffect(() => {
    const savedData = localStorage.getItem('fuelRecords');
    if (savedData) {
      const parsedData = JSON.parse(savedData);
      if (parsedData.length > 0) {
        setElements(parsedData);
      } else {
        setElements(defaultRecords);
        localStorage.setItem('fuelRecords', JSON.stringify(defaultRecords));
      }
    } else {
      setElements(defaultRecords);
      localStorage.setItem('fuelRecords', JSON.stringify(defaultRecords));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('fuelRecords', JSON.stringify(elements));
  }, [elements]);

  const handleAddRecord = (newData) => {
    setElements((prev) => [...prev, newData]);
  };

  return (
    <Container fluid style={{ marginTop: hideheader ? 0 : '40px', width: '100%' }}>
      {!hideheader && <PageHeader title="Fuel Management" withActions={true} />}

      <Flex pt={17} style={{ justifyContent: 'space-between' }}>
        <Button onClick={() => SethandleAddClick(!handleAddClick)}>Add Fuel Record</Button>
        <Flex gap={10}>{/* Add export/report buttons here */}</Flex>
      </Flex>

      <FuelManagementForm
        btnclick={handleAddClick}
        SethandleAddClick={SethandleAddClick}
        onAdd={handleAddRecord}
      />

      {elements.length > 0 ? (
        <FuelRecordTable
          data={elements}
          onEdit={(item) => console.log('Edit:', item)}
          onDelete={(id) => setElements((prev) => prev.filter((el) => el.id !== id))}
        />
      ) : (
        <Flex w="100%" align="center" justify="center">
          <Loader mt={20} type="bars" />
        </Flex>
      )}
    </Container>
  );
};

export default FuelManagement;
