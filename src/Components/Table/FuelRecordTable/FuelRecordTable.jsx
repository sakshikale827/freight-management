import React, { useState, useEffect } from 'react';
import {
  Table,
  Container,
  ScrollArea,
  Pagination,
  Flex,
  ActionIcon,
  Badge,
  Text,
  Modal,
  Tooltip,
  Button,
  Loader,
  TextInput,
  NumberInput,
  Select,
  FileInput,
} from '@mantine/core';
import { IconEye, IconTrash, IconPencil } from '@tabler/icons-react';
import { useDisclosure } from '@mantine/hooks';
import { notifications } from '@mantine/notifications';
import axios from 'axios';
import {
  Grid,
  Paper,
  Group,
  Title,
  ThemeIcon,
  Stack,
} from '@mantine/core';
import {
  IconGasStation,
  IconCar,
  IconCalendarEvent,
  IconCurrencyRupee,
  IconMapPin,
  IconUser,
} from '@tabler/icons-react';

export default function FuelRecordTable({ refresh, setRefresh }) {
  const rowsPerPage = 6;
  const [activePage, setPage] = useState(1);
  const [fuelRecords, setFuelRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [viewRecord, setViewRecord] = useState(null);
  const [editRecord, setEditRecord] = useState(null);
  const [vehicleOptions, setVehicleOptions] = useState([]);
  const [driverOptions, setDriverOptions] = useState([]);
  const [viewOpen, { open: openView, close: closeView }] = useDisclosure(false);
  const [editOpen, { open: openEdit, close: closeEdit }] = useDisclosure(false);
  const [deleteRecordId, setDeleteRecordId] = useState(null);
  const [deleteModalOpen, { open: openDeleteModal, close: closeDeleteModal }] = useDisclosure(false);
  const TOKEN = localStorage.getItem('authToken');

  // Fetch vehicle and driver options for the edit modal
  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        // const response = await axios.get('http://localhost:9090/carrier/vehicles');
        const response = await axios.get('http://localhost:9090/carrier/vehicles/all', {
           headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      });
        const vehicles = response.data.map((vehicle) => ({
          value: vehicle.vehicleNumber,
          label: vehicle.vehicleNumber,
        }));
        setVehicleOptions(vehicles);
      } catch (error) {
        notifications.show({
          message: 'Failed to fetch vehicle options',
          color: 'red',
        });
      }
    };

    const fetchDrivers = async () => {
      try {
        // const response = await axios.get('http://localhost:9090/carrier/drivers');
        const response = await axios.get('http://localhost:9090/carrier/drivers/all',{
           headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      });
        const drivers = response.data.map((driver) => ({
          value: driver.id.toString(),
          label: driver.name || `Driver ${driver.id}`,
        }));
        setDriverOptions(drivers);
      } catch (error) {
        notifications.show({
          message: 'Failed to fetch driver options',
          color: 'red',
        });
      }
    };

    fetchVehicles();
    fetchDrivers();
  }, []);

  // Fetch fuel records
  useEffect(() => {
    const fetchRecords = async () => {
      setLoading(true);
      try {
        const response = await axios.get('http://localhost:9090/carrier/fuel/all',{
           headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      });
        // const response = await axios.get('http://localhost:9090/carrier/fuel/all');
        
        const mappedData = (Array.isArray(response.data) ? response.data : []).map((item) => ({
          id: item.fuelId,
          vehicleNumber: item.vehicleAcquisitionDisposal?.vehicleNumber || '-',
          date: item.date || '-',
          vehicleType: item.vehicleType || '-',
          fuelType: item.fuelType || '-',
          quantity: item.quantity || 0,
          unitPrice: item.quantity ? item.cost / item.quantity : 0,
          totalCost: item.cost || 0,
          fuelStation: item.fuelStation || '-',
          driverId: item.driver?.id?.toString() || '-',
          driverName: item.driver?.name || '-',
          fuelStationDocument: item.fuelStationDocument || [],
          perKmDocument: item.perKmDocument || [],
          email: item.email || '',
        }));
        setFuelRecords(mappedData);
      } catch (error) {
        console.error('Fetch error:', error);
        notifications.show({
          message: 'Failed to fetch fuel records',
          color: 'red',
        });
        setFuelRecords([]);
      } finally {
        setLoading(false);
      }
    };
    fetchRecords();
  }, [refresh]);

  const start = (activePage - 1) * rowsPerPage;
  const end = start + rowsPerPage;
  const paginatedData = fuelRecords.slice(start, end);

  const handleView = (record) => {
    setViewRecord(record);
    openView();
  };

  const handleEdit = (record) => {
    setEditRecord({
      ...record,
      driverId: record.driverId,
      email: record.email || '',
      otp: '',
      otpVerified: false,
    });
    openEdit();
  };

  const handleSendOTP = async () => {
    if (!editRecord.email) {
      notifications.show({
        message: 'Please enter a valid email address',
        color: 'red',
      });
      return;
    }
    try {
      await axios.post(`http://localhost:9090/carrier/fuel/${editRecord.id}/send-otp`, { email: editRecord.email });
      notifications.show({
        message: 'OTP sent successfully',
        color: 'green',
      });
    } catch (error) {
      console.error('Send OTP error:', error);
      notifications.show({
        message: error.response?.data?.message || 'Failed to send OTP',
        color: 'red',
      });
    }
  };

  const handleVerifyOTP = async () => {
    if (!editRecord.otp) {
      notifications.show({
        message: 'Please enter the OTP',
        color: 'red',
      });
      return;
    }
    try {
      await axios.post(
        `http://localhost:9090/carrier/fuel/${editRecord.id}/verify-otp?email=${encodeURIComponent(editRecord.email)}&otp=${encodeURIComponent(editRecord.otp)}`
      );
      setEditRecord({ ...editRecord, otpVerified: true });
      notifications.show({
        message: 'OTP verified successfully',
        color: 'green',
      });
    } catch (error) {
      console.error('Verify OTP error:', error);
      notifications.show({
        message: error.response?.data?.message || 'Invalid OTP',
        color: 'red',
      });
    }
  };

  const handleEditSubmit = async () => {
    // Basic validation for required fields
    if (!editRecord.vehicleNumber || !editRecord.date || !editRecord.vehicleType || !editRecord.fuelType || !editRecord.quantity || !editRecord.totalCost || !editRecord.fuelStation || !editRecord.driverId) {
      notifications.show({
        message: 'Please fill all required fields',
        color: 'red',
      });
      return;
    }

    try {
      const fuelData = {
        vehicleType: editRecord.vehicleType,
        fuelType: editRecord.fuelType,
        cost: Number(editRecord.totalCost),
        quantity: Number(editRecord.quantity),
        date: editRecord.date,
        fuelStation: editRecord.fuelStation,
        driver: {
          id: Number(editRecord.driverId),
        },
        vehicleAcquisitionDisposal: {
          vehicleNumber: editRecord.vehicleNumber,
        },
      };

      const formData = new FormData();
      formData.append('fuel', JSON.stringify(fuelData));
      if (editRecord.fuelStationDocument?.length && editRecord.fuelStationDocument[0] instanceof File) {
        formData.append('fuelStationDocument', editRecord.fuelStationDocument[0]);
      }
      if (editRecord.perKmDocument?.length && editRecord.perKmDocument[0] instanceof File) {
        formData.append('perKmDocument', editRecord.perKmDocument[0]);
      }
      // Add email and otp as separate fields in FormData
      if (editRecord.email) {
        formData.append('email', editRecord.email);
      }
      if (editRecord.otp) {
        formData.append('otp', editRecord.otp);
      }

      // Log FormData for debugging
      for (let [key, value] of formData.entries()) {
        console.log(`${key}:`, value);
      }

      await axios.put(`http://localhost:9090/carrier/fuel/${editRecord.id}/update`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setFuelRecords(
        fuelRecords.map((record) =>
          record.id === editRecord.id
            ? {
                ...record,
                ...editRecord,
                unitPrice: editRecord.quantity ? editRecord.totalCost / editRecord.quantity : 0,
              }
            : record
        )
      );
      notifications.show({
        message: 'Fuel record updated successfully',
        color: 'green',
      });
      setRefresh((prev) => prev + 1);
      closeEdit();
    } catch (error) {
      console.error('Edit error:', error);
      notifications.show({
        message: error.response?.data?.message || 'Failed to update fuel record',
        color: 'red',
      });
    }
  };

  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:9090/carrier/fuel/${deleteRecordId}`);
      setFuelRecords(fuelRecords.filter((record) => record.id !== deleteRecordId));
      notifications.show({
        message: 'Fuel record deleted successfully',
        color: 'green',
      });
      setRefresh((prev) => prev + 1);
    } catch (error) {
      console.error('Delete error:', error.response || error);
      notifications.show({
        message: error.response?.data?.message || 'Failed to delete fuel record',
        color: 'red',
      });
    } finally {
      closeDeleteModal();
    }
  };

  return (
    <Container mt="lg" fluid style={{ padding: '0px' }}>
      {loading ? (
        <Loader />
      ) : (
        <>
          <ScrollArea>
            <Table withTableBorder withColumnBorders striped highlightOnHover>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Vehicle Number</Table.Th>
                  <Table.Th>Date</Table.Th>
                  <Table.Th>Vehicle Type</Table.Th>
                  <Table.Th>Fuel Type</Table.Th>
                  <Table.Th>Quantity</Table.Th>
                  <Table.Th>Unit Price</Table.Th>
                  <Table.Th>Total Cost</Table.Th>
                  <Table.Th>Fuel Station</Table.Th>
                  <Table.Th>Driver</Table.Th>
                  <Table.Th>Action</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {paginatedData.length ? (
                  paginatedData.map((item) => (
                    <Table.Tr key={item.id}>
                      <Table.Td>{item.vehicleNumber}</Table.Td>
                      <Table.Td>{item.date}</Table.Td>
                      <Table.Td>{item.vehicleType}</Table.Td>
                      <Table.Td>{item.fuelType}</Table.Td>
                      <Table.Td>{item.quantity}</Table.Td>
                      <Table.Td>{item.unitPrice.toFixed(2)}</Table.Td>
                      <Table.Td>{item.totalCost.toFixed(2)}</Table.Td>
                      <Table.Td>{item.fuelStation}</Table.Td>
                      <Table.Td>{item.driverName}</Table.Td>
                      <Table.Td>
                        <Tooltip
                          label="Edit"
                          position="top"
                          arrowOffset={50}
                          arrowSize={6}
                          withArrow
                        >
                          <ActionIcon
                            size={30}
                            variant="light"
                            color="blue"
                            mr={10}
                            onClick={() => handleEdit(item)}
                          >
                            <IconPencil stroke={2} />
                          </ActionIcon>
                        </Tooltip>
                        <Tooltip
                          label="View Details"
                          position="top"
                          arrowOffset={50}
                          arrowSize={6}
                          withArrow
                        >
                          <ActionIcon
                            size={30}
                            variant="light"
                            mr={10}
                            onClick={() => handleView(item)}
                          >
                            <IconEye stroke={2} />
                          </ActionIcon>
                        </Tooltip>
                        <Tooltip
                          label="Delete"
                          position="top"
                          arrowOffset={50}
                          arrowSize={6}
                          withArrow
                        >
                          <ActionIcon
                            size={30}
                            color="red"
                            variant="light"
                            onClick={() => {
                              setDeleteRecordId(item.id);
                              openDeleteModal();
                            }}
                          >
                            <IconTrash stroke={2} />
                          </ActionIcon>
                        </Tooltip>
                      </Table.Td>
                    </Table.Tr>
                  ))
                ) : (
                  <Table.Tr>
                    <Table.Td colSpan={10}>No records found</Table.Td>
                  </Table.Tr>
                )}
              </Table.Tbody>
            </Table>
          </ScrollArea>

          <Flex justify="center" mt="md">
            <Pagination
              total={Math.ceil(fuelRecords.length / rowsPerPage)}
              value={activePage}
              onChange={setPage}
              size="md"
              siblings={0}
              boundaries={0}
              withControls
            />
          </Flex>

          {/* View details */}
          <Modal
            opened={viewOpen}
            onClose={closeView}
            title={
              <Group spacing="xs">
                <ThemeIcon variant="light" color="blue" size="lg" radius="xl">
                  <IconGasStation size={20} />
                </ThemeIcon>
                <Title order={4}>Fuel Record Details</Title>
              </Group>
            }
            centered
            size="xl"
            overlayProps={{ blur: 2, backgroundOpacity: 0.6 }}
            padding="lg"
          >
            {viewRecord && (
              <Paper p="xl" withBorder>
                <Stack spacing="xl">
                  <Grid gutter="md">
                    <Grid.Col span={6}>
                      <Text size="sm" c="dimmed">
                        Vehicle Number
                      </Text>
                      <Group spacing="xs">
                        <ThemeIcon variant="light" color="blue" size="sm">
                          <IconCar size={16} />
                        </ThemeIcon>
                        <Text fw={600}>{viewRecord.vehicleNumber}</Text>
                      </Group>
                    </Grid.Col>
                    <Grid.Col span={6}>
                      <Text size="sm" c="dimmed">
                        Date
                      </Text>
                      <Group spacing="xs">
                        <ThemeIcon variant="light" color="grape" size="sm">
                          <IconCalendarEvent size={16} />
                        </ThemeIcon>
                        <Text fw={600}>{viewRecord.date}</Text>
                      </Group>
                    </Grid.Col>
                    <Grid.Col span={6}>
                      <Text size="sm" c="dimmed">
                        Vehicle Type
                      </Text>
                      <Text fw={600}>{viewRecord.vehicleType}</Text>
                    </Grid.Col>
                    <Grid.Col span={6}>
                      <Text size="sm" c="dimmed">
                        Fuel Type
                      </Text>
                      <Badge color="orange" variant="light">
                        {viewRecord.fuelType}
                      </Badge>
                    </Grid.Col>
                    <Grid.Col span={6}>
                      <Text size="sm" c="dimmed">
                        Quantity
                      </Text>
                      <Text fw={600}>{viewRecord.quantity} L</Text>
                    </Grid.Col>
                    <Grid.Col span={6}>
                      <Text size="sm" c="dimmed">
                        Unit Price
                      </Text>
                      <Group spacing="xs">
                        <ThemeIcon variant="light" color="green" size="sm">
                          <IconCurrencyRupee size={16} />
                        </ThemeIcon>
                        <Text fw={600}>₹ {viewRecord.unitPrice.toFixed(2)}</Text>
                      </Group>
                    </Grid.Col>
                    <Grid.Col span={6}>
                      <Text size="sm" c="dimmed">
                        Total Cost
                      </Text>
                      <Text fw={600}>₹ {viewRecord.totalCost.toFixed(2)}</Text>
                    </Grid.Col>
                    <Grid.Col span={6}>
                      <Text size="sm" c="dimmed">
                        Fuel Station
                      </Text>
                      <Group spacing="xs">
                        <ThemeIcon variant="light" color="red" size="sm">
                          <IconMapPin size={16} />
                        </ThemeIcon>
                        <Text fw={600}>{viewRecord.fuelStation}</Text>
                      </Group>
                    </Grid.Col>
                    <Grid.Col span={6}>
                      <Text size="sm" c="dimmed">
                        Driver
                      </Text>
                      <Group spacing="xs">
                        <ThemeIcon variant="light" color="gray" size="sm">
                          <IconUser size={16} />
                        </ThemeIcon>
                        <Text fw={600}>{viewRecord.driverName}</Text>
                      </Group>
                    </Grid.Col>
                    <Grid.Col span={6}>
                      <Text size="sm" c="dimmed">
                        Fuel Station Document
                      </Text>
                      <Text fw={600}>
                        {viewRecord.fuelStationDocument?.[0] ? (
                          <a href={viewRecord.fuelStationDocument[0]} target="_blank" rel="noopener noreferrer">
                            View Document
                          </a>
                        ) : '-'}
                      </Text>
                    </Grid.Col>
                    <Grid.Col span={6}>
                      <Text size="sm" c="dimmed">
                        Per KM Document
                      </Text>
                      <Text fw={600}>
                        {viewRecord.perKmDocument?.[0] ? (
                          <a href={viewRecord.perKmDocument[0]} target="_blank" rel="noopener noreferrer">
                            View Document
                          </a>
                        ) : '-'}
                      </Text>
                    </Grid.Col>
                  </Grid>
                </Stack>
              </Paper>
            )}
          </Modal>

          {/* Edit modal */}
          <Modal
            opened={editOpen}
            onClose={closeEdit}
            title={
              <Group spacing="xs">
                <ThemeIcon variant="light" color="blue" size="lg" radius="xl">
                  <IconPencil size={20} />
                </ThemeIcon>
                <Title order={4}>Edit Fuel Record</Title>
              </Group>
            }
            centered
            size="lg"
            overlayProps={{ blur: 2, backgroundOpacity: 0.6 }}
            padding="lg"
          >
            {editRecord && (
              <Stack spacing="md">
                <Grid gutter="md">
                  <Grid.Col span={6}>
                    <Select
                      label="Vehicle Number "
                      placeholder="Select vehicle number"
                      value={editRecord.vehicleNumber}
                      onChange={(value) => setEditRecord({ ...editRecord, vehicleNumber: value })}
                      data={vehicleOptions}
                      required
                    />
                  </Grid.Col>
                  <Grid.Col span={6}>
                    <TextInput
                      label="Date "
                      type="date"
                      value={editRecord.date}
                      onChange={(e) => setEditRecord({ ...editRecord, date: e.target.value })}
                      required
                    />
                  </Grid.Col>
                  <Grid.Col span={6}>
                    <TextInput
                      label="Email "
                      placeholder="Enter email"
                      value={editRecord.email}
                      onChange={(e) => setEditRecord({ ...editRecord, email: e.target.value })}
                    />
                  </Grid.Col>
                  <Grid.Col span={3}>
                    <Button
                      variant="outline"
                      onClick={handleSendOTP}
                      fullWidth
                      mt="25px"
                      disabled={editRecord.otpVerified}
                    >
                      Send OTP
                    </Button>
                  </Grid.Col>
                  <Grid.Col span={3} />
                  <Grid.Col span={6}>
                    <TextInput
                      label="Enter OTP"
                      placeholder="Enter the OTP"
                      value={editRecord.otp}
                      onChange={(e) => setEditRecord({ ...editRecord, otp: e.target.value })}
                      disabled={editRecord.otpVerified}
                    />
                  </Grid.Col>
                  <Grid.Col span={3}>
                    <Button
                      color="green"
                      onClick={handleVerifyOTP}
                      fullWidth
                      mt="25px"
                      disabled={editRecord.otpVerified}
                    >
                      Verify OTP
                    </Button>
                  </Grid.Col>
                  <Grid.Col span={3} />
                  <Grid.Col span={6}>
                    <TextInput
                      label="Vehicle Type "
                      placeholder="Vehicle type"
                      value={editRecord.vehicleType}
                      onChange={(e) => setEditRecord({ ...editRecord, vehicleType: e.target.value })}
                      required
                    />
                  </Grid.Col>
                  <Grid.Col span={6}>
                    <Select
                      label="Fuel Type "
                      placeholder="Select fuel type"
                      value={editRecord.fuelType}
                      onChange={(value) => setEditRecord({ ...editRecord, fuelType: value })}
                      data={['Petrol', 'Diesel', 'CNG', 'Electric']}
                      required
                    />
                  </Grid.Col>
                  <Grid.Col span={6}>
                    <NumberInput
                      label="Fuel Quantity (Ltr/Gallons) "
                      placeholder="Enter fuel quantity"
                      value={editRecord.quantity}
                      onChange={(value) => setEditRecord({ ...editRecord, quantity: value })}
                      min={0}
                      decimalScale={2}
                      required
                    />
                  </Grid.Col>
                  <Grid.Col span={6}>
                    <NumberInput
                      label="Total Fuel Cost "
                      placeholder="Enter total fuel cost"
                      value={editRecord.totalCost}
                      onChange={(value) => setEditRecord({ ...editRecord, totalCost: value })}
                      min={0}
                      decimalScale={2}
                      required
                    />
                  </Grid.Col>
                  <Grid.Col span={6}>
                    <TextInput
                      label="Fuel Station Name "
                      placeholder="Enter fuel station name"
                      value={editRecord.fuelStation}
                      onChange={(e) => setEditRecord({ ...editRecord, fuelStation: e.target.value })}
                      required
                    />
                  </Grid.Col>
                  <Grid.Col span={6}>
                    <Select
                      label="Driver "
                      placeholder="Select driver"
                      value={editRecord.driverId}
                      onChange={(value) => setEditRecord({ ...editRecord, driverId: value })}
                      data={driverOptions}
                      required
                    />
                  </Grid.Col>
                  <Grid.Col span={6}>
                    <FileInput
                      label="Fuel Station Document"
                      placeholder="Upload fuel station document"
                      value={editRecord.fuelStationDocument?.[0] && typeof editRecord.fuelStationDocument[0] === 'string' ? null : editRecord.fuelStationDocument?.[0]}
                      onChange={(file) => setEditRecord({ ...editRecord, fuelStationDocument: file ? [file] : [] })}
                      accept="application/pdf,image/*"
                    />
                  </Grid.Col>
                  <Grid.Col span={6}>
                    <FileInput
                      label="Per KM Document"
                      placeholder="Upload per KM document"
                      value={editRecord.perKmDocument?.[0] && typeof editRecord.perKmDocument[0] === 'string' ? null : editRecord.perKmDocument?.[0]}
                      onChange={(file) => setEditRecord({ ...editRecord, perKmDocument: file ? [file] : [] })}
                      accept="application/pdf,image/*"
                    />
                  </Grid.Col>
                </Grid>
                <Flex justify="end" gap="sm" mt="md">
                  <Button variant="light" onClick={closeEdit}>
                    Cancel
                  </Button>
                  <Button color="blue" onClick={handleEditSubmit}>
                    Submit
                  </Button>
                </Flex>
              </Stack>
            )}
          </Modal>

          {/* Delete confirmation */}
          <Modal
            opened={deleteModalOpen}
            onClose={closeDeleteModal}
            title="Confirm Delete"
            centered
            withCloseButton={false}
          >
            <Text>Are you sure you want to delete this fuel record?</Text>
            <Flex justify="end" mt="md" gap="sm">
              <Button variant="light" onClick={closeDeleteModal}>
                Cancel
              </Button>
              <Button color="red" variant="filled" onClick={handleDelete}>
                Confirm
              </Button>
            </Flex>
          </Modal>
        </>
      )}
    </Container>
  );
}





// import React, { useState, useEffect } from 'react';
// import {
//   Table,
//   Container,
//   ScrollArea,
//   Pagination,
//   Flex,
//   ActionIcon,
//   Badge,
//   Text,
//   Modal,
//   Tooltip,
//   Button,
//   Loader,
//   TextInput,
//   NumberInput,
//   Select,
//   FileInput,
// } from '@mantine/core';
// import { IconEye, IconTrash, IconPencil } from '@tabler/icons-react';
// import { useDisclosure } from '@mantine/hooks';
// import { notifications } from '@mantine/notifications';
// import axios from 'axios';
// import {
//   Grid,
//   Paper,
//   Group,
//   Title,
//   ThemeIcon,
//   Stack,
// } from '@mantine/core';
// import {
//   IconGasStation,
//   IconCar,
//   IconCalendarEvent,
//   IconCurrencyRupee,
//   IconMapPin,
//   IconUser,
// } from '@tabler/icons-react';

// export default function FuelRecordTable({ refresh, setRefresh }) {
//   const rowsPerPage = 6;
//   const [activePage, setPage] = useState(1);
//   const [fuelRecords, setFuelRecords] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [viewRecord, setViewRecord] = useState(null);
//   const [editRecord, setEditRecord] = useState(null);
//   const [vehicleOptions, setVehicleOptions] = useState([]);
//   const [driverOptions, setDriverOptions] = useState([]);
//   const [viewOpen, { open: openView, close: closeView }] = useDisclosure(false);
//   const [editOpen, { open: openEdit, close: closeEdit }] = useDisclosure(false);
//   const [deleteRecordId, setDeleteRecordId] = useState(null);
//   const [deleteModalOpen, { open: openDeleteModal, close: closeDeleteModal }] = useDisclosure(false);

//   // Fetch vehicle and driver options for the edit modal
//   useEffect(() => {
//     const fetchVehicles = async () => {
//       try {
//         const response = await axios.get('http://localhost:9090/carrier/vehicles');
//         const vehicles = response.data.map((vehicle) => ({
//           value: vehicle.vehicleNumber,
//           label: vehicle.vehicleNumber,
//         }));
//         setVehicleOptions(vehicles);
//       } catch (error) {
//         notifications.show({
//           message: 'Failed to fetch vehicle options',
//           color: 'red',
//         });
//       }
//     };

//     const fetchDrivers = async () => {
//       try {
//         const response = await axios.get('http://localhost:9090/carrier/drivers');
//         const drivers = response.data.map((driver) => ({
//           value: driver.id.toString(),
//           label: driver.name || `Driver ${driver.id}`,
//         }));
//         setDriverOptions(drivers);
//       } catch (error) {
//         notifications.show({
//           message: 'Failed to fetch driver options',
//           color: 'red',
//         });
//       }
//     };

//     fetchVehicles();
//     fetchDrivers();
//   }, []);

//   // Fetch fuel records
//   useEffect(() => {
//     const fetchRecords = async () => {
//       setLoading(true);
//       try {
//         const response = await axios.get('http://localhost:9090/carrier/fuel');
//         const mappedData = (Array.isArray(response.data) ? response.data : []).map((item) => ({
//           id: item.fuelId,
//           vehicleNumber: item.vehicleAcquisitionDisposal?.vehicleNumber || '-',
//           date: item.date || '-',
//           vehicleType: item.vehicleType || '-',
//           fuelType: item.fuelType || '-',
//           quantity: item.quantity || 0,
//           unitPrice: item.quantity ? item.cost / item.quantity : 0,
//           totalCost: item.cost || 0,
//           fuelStation: item.fuelStation || '-',
//           driverId: item.driver?.id?.toString() || '-',
//           driverName: item.driver?.name || '-',
//           fuelStationDocument: item.fuelStationDocument || [],
//           perKmDocument: item.perKmDocument || [],
//           email: item.email || '',
//         }));
//         setFuelRecords(mappedData);
//       } catch (error) {
//         console.error('Fetch error:', error);
//         notifications.show({
//           message: 'Failed to fetch fuel records',
//           color: 'red',
//         });
//         setFuelRecords([]);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchRecords();
//   }, [refresh]);

//   const start = (activePage - 1) * rowsPerPage;
//   const end = start + rowsPerPage;
//   const paginatedData = fuelRecords.slice(start, end);

//   const handleView = (record) => {
//     setViewRecord(record);
//     openView();
//   };

//   const handleEdit = (record) => {
//     setEditRecord({
//       ...record,
//       driverId: record.driverId,
//       email: record.email || '',
//       otp: '',
//       otpVerified: false,
//     });
//     openEdit();
//   };

//   const handleSendOTP = async () => {
//     if (!editRecord.email) {
//       notifications.show({
//         message: 'Please enter a valid email address',
//         color: 'red',
//       });
//       return;
//     }
//     try {
//       await axios.post(`http://localhost:9090/carrier/fuel/${editRecord.id}/send-otp`, { email: editRecord.email });
//       notifications.show({
//         message: 'OTP sent successfully',
//         color: 'green',
//       });
//     } catch (error) {
//       console.error('Send OTP error:', error);
//       notifications.show({
//         message: error.response?.data?.message || 'Failed to send OTP',
//         color: 'red',
//       });
//     }
//   };

//   const handleVerifyOTP = async () => {
//     if (!editRecord.otp) {
//       notifications.show({
//         message: 'Please enter the OTP',
//         color: 'red',
//       });
//       return;
//     }
//     try {
//       await axios.post(
//         `http://localhost:9090/carrier/fuel/${editRecord.id}/verify-otp?email=${encodeURIComponent(editRecord.email)}&otp=${encodeURIComponent(editRecord.otp)}`
//       );
//       setEditRecord({ ...editRecord, otpVerified: true });
//       notifications.show({
//         message: 'OTP verified successfully',
//         color: 'green',
//       });
//     } catch (error) {
//       console.error('Verify OTP error:', error);
//       notifications.show({
//         message: error.response?.data?.message || 'Invalid OTP',
//         color: 'red',
//       });
//     }
//   };

//   const handleEditSubmit = async () => {
//     // Basic validation for required fields
//     if (!editRecord.vehicleNumber || !editRecord.date || !editRecord.vehicleType || !editRecord.fuelType || !editRecord.quantity || !editRecord.totalCost || !editRecord.fuelStation || !editRecord.driverId) {
//       notifications.show({
//         message: 'Please fill all required fields',
//         color: 'red',
//       });
//       return;
//     }

//     try {
//       const fuelData = {
//         vehicleType: editRecord.vehicleType,
//         fuelType: editRecord.fuelType,
//         cost: Number(editRecord.totalCost),
//         quantity: Number(editRecord.quantity),
//         date: editRecord.date,
//         fuelStation: editRecord.fuelStation,
//         driver: {
//           id: Number(editRecord.driverId),
//         },
//         vehicleAcquisitionDisposal: {
//           vehicleNumber: editRecord.vehicleNumber,
//         },
//         email: editRecord.email,
//       };

//       const formData = new FormData();
//       formData.append('fuel', JSON.stringify(fuelData));
//       if (editRecord.fuelStationDocument?.length && editRecord.fuelStationDocument[0] instanceof File) {
//         formData.append('fuelStationDocument', editRecord.fuelStationDocument[0]);
//       }
//       if (editRecord.perKmDocument?.length && editRecord.perKmDocument[0] instanceof File) {
//         formData.append('perKmDocument', editRecord.perKmDocument[0]);
//       }

//       // Log FormData for debugging
//       for (let [key, value] of formData.entries()) {
//         console.log(`${key}:`, value);
//       }

//       await axios.put(`http://localhost:9090/carrier/fuel/${editRecord.id}`, formData, {
//         headers: {
//           'Content-Type': 'multipart/form-data',
//         },
//       });

//       setFuelRecords(
//         fuelRecords.map((record) =>
//           record.id === editRecord.id
//             ? {
//                 ...record,
//                 ...editRecord,
//                 unitPrice: editRecord.quantity ? editRecord.totalCost / editRecord.quantity : 0,
//               }
//             : record
//         )
//       );
//       notifications.show({
//         message: 'Fuel record updated successfully',
//         color: 'green',
//       });
//       setRefresh((prev) => prev + 1);
//       closeEdit();
//     } catch (error) {
//       console.error('Edit error:', error);
//       notifications.show({
//         message: error.response?.data?.message || 'Failed to update fuel record',
//         color: 'red',
//       });
//     }
//   };

//   const handleDelete = async () => {
//     try {
//       await axios.delete(`http://localhost:9090/carrier/fuel/${deleteRecordId}`);
//       setFuelRecords(fuelRecords.filter((record) => record.id !== deleteRecordId));
//       notifications.show({
//         message: 'Fuel record deleted successfully',
//         color: 'green',
//       });
//       setRefresh((prev) => prev + 1);
//     } catch (error) {
//       console.error('Delete error:', error.response || error);
//       notifications.show({
//         message: error.response?.data?.message || 'Failed to delete fuel record',
//         color: 'red',
//       });
//     } finally {
//       closeDeleteModal();
//     }
//   };

//   return (
//     <Container mt="lg" fluid style={{ padding: '0px' }}>
//       {loading ? (
//         <Loader />
//       ) : (
//         <>
//           <ScrollArea>
//             <Table withTableBorder withColumnBorders striped highlightOnHover>
//               <Table.Thead>
//                 <Table.Tr>
//                   <Table.Th>Vehicle Number</Table.Th>
//                   <Table.Th>Date</Table.Th>
//                   <Table.Th>Vehicle Type</Table.Th>
//                   <Table.Th>Fuel Type</Table.Th>
//                   <Table.Th>Quantity</Table.Th>
//                   <Table.Th>Unit Price</Table.Th>
//                   <Table.Th>Total Cost</Table.Th>
//                   <Table.Th>Fuel Station</Table.Th>
//                   <Table.Th>Driver</Table.Th>
//                   <Table.Th>Action</Table.Th>
//                 </Table.Tr>
//               </Table.Thead>
//               <Table.Tbody>
//                 {paginatedData.length ? (
//                   paginatedData.map((item) => (
//                     <Table.Tr key={item.id}>
//                       <Table.Td>{item.vehicleNumber}</Table.Td>
//                       <Table.Td>{item.date}</Table.Td>
//                       <Table.Td>{item.vehicleType}</Table.Td>
//                       <Table.Td>{item.fuelType}</Table.Td>
//                       <Table.Td>{item.quantity}</Table.Td>
//                       <Table.Td>{item.unitPrice.toFixed(2)}</Table.Td>
//                       <Table.Td>{item.totalCost.toFixed(2)}</Table.Td>
//                       <Table.Td>{item.fuelStation}</Table.Td>
//                       <Table.Td>{item.driverName}</Table.Td>
//                       <Table.Td>
//                         <Tooltip
//                           label="Edit"
//                           position="top"
//                           arrowOffset={50}
//                           arrowSize={6}
//                           withArrow
//                         >
//                           <ActionIcon
//                             size={30}
//                             variant="light"
//                             color="blue"
//                             mr={10}
//                             onClick={() => handleEdit(item)}
//                           >
//                             <IconPencil stroke={2} />
//                           </ActionIcon>
//                         </Tooltip>
//                         <Tooltip
//                           label="View Details"
//                           position="top"
//                           arrowOffset={50}
//                           arrowSize={6}
//                           withArrow
//                         >
//                           <ActionIcon
//                             size={30}
//                             variant="light"
//                             mr={10}
//                             onClick={() => handleView(item)}
//                           >
//                             <IconEye stroke={2} />
//                           </ActionIcon>
//                         </Tooltip>
//                         <Tooltip
//                           label="Delete"
//                           position="top"
//                           arrowOffset={50}
//                           arrowSize={6}
//                           withArrow
//                         >
//                           <ActionIcon
//                             size={30}
//                             color="red"
//                             variant="light"
//                             onClick={() => {
//                               setDeleteRecordId(item.id);
//                               openDeleteModal();
//                             }}
//                           >
//                             <IconTrash stroke={2} />
//                           </ActionIcon>
//                         </Tooltip>
//                       </Table.Td>
//                     </Table.Tr>
//                   ))
//                 ) : (
//                   <Table.Tr>
//                     <Table.Td colSpan={10}>No records found</Table.Td>
//                   </Table.Tr>
//                 )}
//               </Table.Tbody>
//             </Table>
//           </ScrollArea>

//           <Flex justify="center" mt="md">
//             <Pagination
//               total={Math.ceil(fuelRecords.length / rowsPerPage)}
//               value={activePage}
//               onChange={setPage}
//               size="md"
//               siblings={0}
//               boundaries={0}
//               withControls
//             />
//           </Flex>

//           {/* View details */}
//           <Modal
//             opened={viewOpen}
//             onClose={closeView}
//             title={
//               <Group spacing="xs">
//                 <ThemeIcon variant="light" color="blue" size="lg" radius="xl">
//                   <IconGasStation size={20} />
//                 </ThemeIcon>
//                 <Title order={4}>Fuel Record Details</Title>
//               </Group>
//             }
//             centered
//             size="xl"
//             overlayProps={{ blur: 2, backgroundOpacity: 0.6 }}
//             padding="lg"
//           >
//             {viewRecord && (
//               <Paper p="xl" withBorder>
//                 <Stack spacing="xl">
//                   <Grid gutter="md">
//                     <Grid.Col span={6}>
//                       <Text size="sm" c="dimmed">
//                         Vehicle Number
//                       </Text>
//                       <Group spacing="xs">
//                         <ThemeIcon variant="light" color="blue" size="sm">
//                           <IconCar size={16} />
//                         </ThemeIcon>
//                         <Text fw={600}>{viewRecord.vehicleNumber}</Text>
//                       </Group>
//                     </Grid.Col>
//                     <Grid.Col span={6}>
//                       <Text size="sm" c="dimmed">
//                         Date
//                       </Text>
//                       <Group spacing="xs">
//                         <ThemeIcon variant="light" color="grape" size="sm">
//                           <IconCalendarEvent size={16} />
//                         </ThemeIcon>
//                         <Text fw={600}>{viewRecord.date}</Text>
//                       </Group>
//                     </Grid.Col>
//                     <Grid.Col span={6}>
//                       <Text size="sm" c="dimmed">
//                         Vehicle Type
//                       </Text>
//                       <Text fw={600}>{viewRecord.vehicleType}</Text>
//                     </Grid.Col>
//                     <Grid.Col span={6}>
//                       <Text size="sm" c="dimmed">
//                         Fuel Type
//                       </Text>
//                       <Badge color="orange" variant="light">
//                         {viewRecord.fuelType}
//                       </Badge>
//                     </Grid.Col>
//                     <Grid.Col span={6}>
//                       <Text size="sm" c="dimmed">
//                         Quantity
//                       </Text>
//                       <Text fw={600}>{viewRecord.quantity} L</Text>
//                     </Grid.Col>
//                     <Grid.Col span={6}>
//                       <Text size="sm" c="dimmed">
//                         Unit Price
//                       </Text>
//                       <Group spacing="xs">
//                         <ThemeIcon variant="light" color="green" size="sm">
//                           <IconCurrencyRupee size={16} />
//                         </ThemeIcon>
//                         <Text fw={600}>₹ {viewRecord.unitPrice.toFixed(2)}</Text>
//                       </Group>
//                     </Grid.Col>
//                     <Grid.Col span={6}>
//                       <Text size="sm" c="dimmed">
//                         Total Cost
//                       </Text>
//                       <Text fw={600}>₹ {viewRecord.totalCost.toFixed(2)}</Text>
//                     </Grid.Col>
//                     <Grid.Col span={6}>
//                       <Text size="sm" c="dimmed">
//                         Fuel Station
//                       </Text>
//                       <Group spacing="xs">
//                         <ThemeIcon variant="light" color="red" size="sm">
//                           <IconMapPin size={16} />
//                         </ThemeIcon>
//                         <Text fw={600}>{viewRecord.fuelStation}</Text>
//                       </Group>
//                     </Grid.Col>
//                     <Grid.Col span={6}>
//                       <Text size="sm" c="dimmed">
//                         Driver
//                       </Text>
//                       <Group spacing="xs">
//                         <ThemeIcon variant="light" color="gray" size="sm">
//                           <IconUser size={16} />
//                         </ThemeIcon>
//                         <Text fw={600}>{viewRecord.driverName}</Text>
//                       </Group>
//                     </Grid.Col>
//                     <Grid.Col span={6}>
//                       <Text size="sm" c="dimmed">
//                         Fuel Station Document
//                       </Text>
//                       <Text fw={600}>
//                         {viewRecord.fuelStationDocument?.[0] ? (
//                           <a href={viewRecord.fuelStationDocument[0]} target="_blank" rel="noopener noreferrer">
//                             View Document
//                           </a>
//                         ) : '-'}
//                       </Text>
//                     </Grid.Col>
//                     <Grid.Col span={6}>
//                       <Text size="sm" c="dimmed">
//                         Per KM Document
//                       </Text>
//                       <Text fw={600}>
//                         {viewRecord.perKmDocument?.[0] ? (
//                           <a href={viewRecord.perKmDocument[0]} target="_blank" rel="noopener noreferrer">
//                             View Document
//                           </a>
//                         ) : '-'}
//                       </Text>
//                     </Grid.Col>
//                   </Grid>
//                 </Stack>
//               </Paper>
//             )}
//           </Modal>

//           {/* Edit modal */}
//           <Modal
//             opened={editOpen}
//             onClose={closeEdit}
//             title={
//               <Group spacing="xs">
//                 <ThemeIcon variant="light" color="blue" size="lg" radius="xl">
//                   <IconPencil size={20} />
//                 </ThemeIcon>
//                 <Title order={4}>Edit Fuel Record</Title>
//               </Group>
//             }
//             centered
//             size="lg"
//             overlayProps={{ blur: 2, backgroundOpacity: 0.6 }}
//             padding="lg"
//           >
//             {editRecord && (
//               <Stack spacing="md">
//                 <Grid gutter="md">
//                   <Grid.Col span={6}>
//                     <Select
//                       label="Vehicle Number "
//                       placeholder="Select vehicle number"
//                       value={editRecord.vehicleNumber}
//                       onChange={(value) => setEditRecord({ ...editRecord, vehicleNumber: value })}
//                       data={vehicleOptions}
//                       required
//                     />
//                   </Grid.Col>
//                   <Grid.Col span={6}>
//                     <TextInput
//                       label="Date "
//                       type="date"
//                       value={editRecord.date}
//                       onChange={(e) => setEditRecord({ ...editRecord, date: e.target.value })}
//                       required
//                     />
//                   </Grid.Col>
//                   <Grid.Col span={6}>
//                     <TextInput
//                       label="Email "
//                       placeholder="Enter email"
//                       value={editRecord.email}
//                       onChange={(e) => setEditRecord({ ...editRecord, email: e.target.value })}
//                     />
//                   </Grid.Col>
//                   <Grid.Col span={3}>
//                     <Button
//                       variant="outline"
//                       onClick={handleSendOTP}
//                       fullWidth
//                       mt="25px"
//                       disabled={editRecord.otpVerified}
//                     >
//                       Send OTP
//                     </Button>
//                   </Grid.Col>
//                   <Grid.Col span={3} />
//                   <Grid.Col span={6}>
//                     <TextInput
//                       label="Enter OTP"
//                       placeholder="Enter the OTP"
//                       value={editRecord.otp}
//                       onChange={(e) => setEditRecord({ ...editRecord, otp: e.target.value })}
//                       disabled={editRecord.otpVerified}
//                     />
//                   </Grid.Col>
//                   <Grid.Col span={3}>
//                     <Button
//                       color="green"
//                       onClick={handleVerifyOTP}
//                       fullWidth
//                       mt="25px"
//                       disabled={editRecord.otpVerified}
//                     >
//                       Verify OTP
//                     </Button>
//                   </Grid.Col>
//                   <Grid.Col span={3} />
//                   <Grid.Col span={6}>
//                     <TextInput
//                       label="Vehicle Type "
//                       placeholder="Vehicle type"
//                       value={editRecord.vehicleType}
//                       onChange={(e) => setEditRecord({ ...editRecord, vehicleType: e.target.value })}
//                       required
//                     />
//                   </Grid.Col>
//                   <Grid.Col span={6}>
//                     <Select
//                       label="Fuel Type "
//                       placeholder="Select fuel type"
//                       value={editRecord.fuelType}
//                       onChange={(value) => setEditRecord({ ...editRecord, fuelType: value })}
//                       data={['Petrol', 'Diesel', 'CNG', 'Electric']}
//                       required
//                     />
//                   </Grid.Col>
//                   <Grid.Col span={6}>
//                     <NumberInput
//                       label="Fuel Quantity (Ltr/Gallons) "
//                       placeholder="Enter fuel quantity"
//                       value={editRecord.quantity}
//                       onChange={(value) => setEditRecord({ ...editRecord, quantity: value })}
//                       min={0}
//                       decimalScale={2}
//                       required
//                     />
//                   </Grid.Col>
//                   <Grid.Col span={6}>
//                     <NumberInput
//                       label="Total Fuel Cost "
//                       placeholder="Enter total fuel cost"
//                       value={editRecord.totalCost}
//                       onChange={(value) => setEditRecord({ ...editRecord, totalCost: value })}
//                       min={0}
//                       decimalScale={2}
//                       required
//                     />
//                   </Grid.Col>
//                   <Grid.Col span={6}>
//                     <TextInput
//                       label="Fuel Station Name "
//                       placeholder="Enter fuel station name"
//                       value={editRecord.fuelStation}
//                       onChange={(e) => setEditRecord({ ...editRecord, fuelStation: e.target.value })}
//                       required
//                     />
//                   </Grid.Col>
//                   <Grid.Col span={6}>
//                     <Select
//                       label="Driver "
//                       placeholder="Select driver"
//                       value={editRecord.driverId}
//                       onChange={(value) => setEditRecord({ ...editRecord, driverId: value })}
//                       data={driverOptions}
//                       required
//                     />
//                   </Grid.Col>
//                   <Grid.Col span={6}>
//                     <FileInput
//                       label="Fuel Station Document"
//                       placeholder="Upload fuel station document"
//                       value={editRecord.fuelStationDocument?.[0] && typeof editRecord.fuelStationDocument[0] === 'string' ? null : editRecord.fuelStationDocument?.[0]}
//                       onChange={(file) => setEditRecord({ ...editRecord, fuelStationDocument: file ? [file] : [] })}
//                       accept="application/pdf,image/*"
//                     />
//                   </Grid.Col>
//                   <Grid.Col span={6}>
//                     <FileInput
//                       label="Per KM Document"
//                       placeholder="Upload per KM document"
//                       value={editRecord.perKmDocument?.[0] && typeof editRecord.perKmDocument[0] === 'string' ? null : editRecord.perKmDocument?.[0]}
//                       onChange={(file) => setEditRecord({ ...editRecord, perKmDocument: file ? [file] : [] })}
//                       accept="application/pdf,image/*"
//                     />
//                   </Grid.Col>
//                 </Grid>
//                 <Flex justify="end" gap="sm" mt="md">
//                   <Button variant="light" onClick={closeEdit}>
//                     Cancel
//                   </Button>
//                   <Button color="blue" onClick={handleEditSubmit}>
//                     Submit
//                   </Button>
//                 </Flex>
//               </Stack>
//             )}
//           </Modal>

//           {/* Delete confirmation */}
//           <Modal
//             opened={deleteModalOpen}
//             onClose={closeDeleteModal}
//             title="Confirm Delete"
//             centered
//             withCloseButton={false}
//           >
//             <Text>Are you sure you want to delete this fuel record?</Text>
//             <Flex justify="end" mt="md" gap="sm">
//               <Button variant="light" onClick={closeDeleteModal}>
//                 Cancel
//               </Button>
//               <Button color="red" variant="filled" onClick={handleDelete}>
//                 Confirm
//               </Button>
//             </Flex>
//           </Modal>
//         </>
//       )}
//     </Container>
//   );
// }