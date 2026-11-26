import { Container, Flex, Tabs, Select, TextInput, Pagination, Center } from '@mantine/core';
import React, { useState, useEffect } from 'react';
import VehicleAcquisitionTable from '../../../Components/Table/Vehicle/VehicleAcquisitionTable';
import VehicleDisposalTable from '../../../Components/Table/Vehicle/VehicleDisposalTable';
import AcquisitionForm from '../../../Components/Forms/Vehicle/AcquisitionForm';
import DisposalForm from '../../../Components/Forms/Vehicle/DisposalForm';
import InsurancePolicyForm from '../../../Components/Forms/Vehicle/InsurancePolicyForm';
import PageHeader from '../../../Components/PageHeader/PageHeader';
import VehicleMaintenanceTable from '../../../Components/Table/Vehicle/VehicleMaintenanceTable';

const Acquisation = () => {
  const fetchUpdatedData = () => console.log('Fetching updated data');
  const fetchData = () => console.log('Fetching disposal data');
  const fetchInsuranceData = () => console.log('Fetching insurance data');

  const dummyDisposalData = [
    {
      id: 1,
      vehicleNumber: 'MH12AB1234',
      vehicleName: 'Tata Safari',
      vehicleType: 'SUV',
      disposalDate: '2024-12-15',
      sellingPrice: '450000',
      vendorName: 'AutoVendor Pvt. Ltd.',
      disposalReason: 'Aging vehicle',
      document: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    },
    {
      id: 2,
      vehicleNumber: 'MH14XY9876',
      vehicleName: 'Honda City',
      vehicleType: 'Sedan',
      disposalDate: '2025-01-10',
      sellingPrice: '520000',
      vendorName: 'Cars4Sale Ltd.',
      disposalReason: 'Upgrading fleet',
      document: '',
    },
    {
      id: 3,
      vehicleNumber: 'MH01ZZ5678',
      vehicleName: 'Mahindra Bolero',
      vehicleType: 'Utility',
      disposalDate: '2023-11-05',
      sellingPrice: '390000',
      vendorName: 'FleetExchange',
      disposalReason: 'Engine issues',
      document: 'https://via.placeholder.com/800x600.png?text=Vehicle+Document',
    },
  ];

  const [disposalData, setDisposalData] = useState(dummyDisposalData);
  const [editData, setEditData] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');
  const [sort, setSort] = useState('');
  const [activePage, setPage] = useState(1);
  const pageSize = 5;

  const filteredData = disposalData
    .filter((item) => item.vehicleNumber.toLowerCase().includes(search.toLowerCase()))
    .filter((item) => (filter ? item.vehicleType === filter : true))
    .sort((a, b) => {
      if (sort === 'date') return new Date(b.disposalDate) - new Date(a.disposalDate);
      if (sort === 'price') return b.sellingPrice - a.sellingPrice;
      return 0;
    });

  const paginatedData = filteredData.slice((activePage - 1) * pageSize, activePage * pageSize);

  const handleFormSubmit = (formData) => {
    if (isEditing) {
      setDisposalData((prev) =>
        prev.map((item) => (item.id === formData.id ? { ...formData } : item))
      );
    } else {
      setDisposalData((prev) => [
        ...prev,
        { ...formData, id: Date.now() }, // generate unique id
      ]);
    }
    setEditData(null);
    setIsEditing(false);
  };

  return (
    <Container fluid style={{ marginTop: '40px', width: '100%' }}>
      <style>
        {`
        table, th, td {
          border: 1px solid #ccc !important;
          border-collapse: collapse;
        }
        th, td {
          padding: 8px;
          text-align: left;
        }
        table {
          width: 100%;
          border-spacing: 0;
        }
      `}
      </style>

      <PageHeader title="Vehicle Acquisition & Disposal" withActions={true} />
      <br />
      <Tabs defaultValue="first">
        <Tabs.List>
          <Tabs.Tab value="first">Vehicle Acquisition</Tabs.Tab>
          <Tabs.Tab value="second">Vehicle Disposal</Tabs.Tab>
          {/* third tabs added */}
          <Tabs.Tab value="third">Vehicle Maintenance</Tabs.Tab> 
        </Tabs.List>

        <Tabs.Panel value="first" pt="xs">
          <Flex align={'flex-end'} justify={'space-between'}>
            <AcquisitionForm fetchUpdatedData={fetchUpdatedData} />
            <InsurancePolicyForm fetchInsuranceData={fetchInsuranceData} />
          </Flex>
          <br />
          <VehicleAcquisitionTable />
        </Tabs.Panel>

        <Tabs.Panel value="second" pt="xs">
          <DisposalForm
            fetchData={fetchData}
            editData={editData}
            isEditing={isEditing}
            onSubmit={handleFormSubmit}
            onCancelEdit={() => {
              setEditData(null);
              setIsEditing(false);
            }}
          />

          <VehicleDisposalTable
            elements={paginatedData}
            onEdit={(row) => {
              setEditData(row);
              setIsEditing(true);
            }}
          />
        </Tabs.Panel>

        {/* third panal added */}
        <Tabs.Panel value="third" pt="xs">
          <VehicleMaintenanceTable
            elements={paginatedData}
            onEdit={(row) => {
              setEditData(row);
              setIsEditing(true);
            }}
          />
        </Tabs.Panel>
      </Tabs>
    </Container>
  );
};

export default Acquisation;
