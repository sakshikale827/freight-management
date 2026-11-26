import React, { useState, useEffect } from 'react';
import {
  Select, Button, Group, Container, TextInput
} from '@mantine/core';
import { IconCalendar } from '@tabler/icons-react';
import { rem } from '@mantine/core';
import CollapseTable from '../CollapseTable/CollapseTable';

const FuelManagementTable = ({ elements }) => {

  const [sortedData, setSortedData] = useState(elements);
  const [selectedVehicle, setSelectedVehicle] = useState('');
  const [selectedFuelType, setSelectedFuelType] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [vehicles, setVehicles] = useState([]);
  const [FuelType, setFuelType] = useState([]);

  const columns = [
    { label: "Vehicle Number", accessor: "vehicleNumber" },
    { label: "Vehicle Type", accessor: "vehicleType" },
    { label: "Fuel Type", accessor: "fuelType" },
    { label: "Driver/Person Name", accessor: "driverName" },
    { label: "Cost", accessor: "cost" },
    { label: "Quantity", accessor: "quantity" },
    { label: "Date", accessor: "date" },
    { label: "Fuel Station", accessor: "fuelStation" },
    {
      label: "Fuel Receipt",
      accessor: "fuelStationDocument",
      render: (record) => (
        <Button
          variant="outline"
          size="xs"
          onClick={() => window.open(record, "_blank")}
        >
          View Receipt
        </Button>
      ),
    },
    {
      label: "Kilometer Proof",
      accessor: "perKmDocument",
      render: (record) => (
        <Button
          variant="outline"
          size="xs"
          onClick={() => window.open(record, "_blank")}
        >
          View Proof
        </Button>
      ),
    }
  ];

  useEffect(() => {
    setSortedData(elements);

    // Extract unique vehicle types and fuel types
    const uniqueVehicleTypes = Array.from(
      new Set(elements.map((vehicle) => vehicle.vehicleType))
    ).map((vehicleType) => ({
      value: vehicleType,
      label: vehicleType,
    }));

    const uniqueFuelTypes = Array.from(
      new Set(elements.map((vehicle) => vehicle.fuelType))
    ).map((fuelType) => ({
      value: fuelType,
      label: fuelType,
    }));

    setVehicles(uniqueVehicleTypes);
    setFuelType(uniqueFuelTypes);
  }, [elements]);

  const filterData = () => {
    const filtered = elements.filter((record) => {
      const matchesVehicle = selectedVehicle ? record.vehicleType === selectedVehicle : true;
      const matchesFuelType = selectedFuelType ? record.fuelType === selectedFuelType : true;
      const matchesDate = selectedDate ? record.date === selectedDate : true;
      return matchesVehicle && matchesFuelType && matchesDate;
    });
    setSortedData(filtered);
  };

  useEffect(() => {
    filterData();
  }, [selectedVehicle, selectedFuelType, selectedDate]);

  return (
    <Container fluid style={{ width: '100%' }}>
      <Group position="center" grow>
        <Select
          label="Select Vehicle"
          placeholder="Choose a vehicle"
          data={vehicles}
          value={selectedVehicle}
          onChange={(value) => setSelectedVehicle(value)}
          style={{ width: '100%' }}
          searchable
          nothingFound="No vehicles found"
        />
        <Select
          label="Select Fuel Type"
          placeholder="Choose fuel type"
          data={FuelType}
          value={selectedFuelType}
          onChange={(value) => setSelectedFuelType(value)}
          style={{ width: '100%' }}
          searchable
          nothingFound="No fuel types found"
        />
        <TextInput
          type="date"
          label="Select Date"
          placeholder="YYYY-MM-DD"
          value={selectedDate}
          onChange={(event) => setSelectedDate(event.currentTarget.value)}
          style={{ display: 'block', width: '100%' }}
        />
      </Group>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <CollapseTable
            elements={sortedData}
            columns={columns}
          />
        </div>
      </div>
    </Container>
  );
};

export default FuelManagementTable;
