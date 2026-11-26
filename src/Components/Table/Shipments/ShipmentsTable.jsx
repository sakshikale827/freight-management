import { ActionIcon, Badge, Box, Button, Card, Container, Grid, Group, Input, Modal, Select, Table, Text, TextInput, Title, Tooltip, Pagination, Center, Loader } from '@mantine/core';
import { IconEdit, IconEye, IconSearch, IconTrash } from '@tabler/icons-react';
import { useEffect, useState } from 'react';
import { notifications } from '@mantine/notifications';
import ShipmentForm from '../../Forms/ShipperModule/ShipmentForm';
import { DatePickerInput } from '@mantine/dates';
import PageHeader from '../../PageHeader/PageHeader';
import EditShipmentForm from '../../Forms/ShipperModule/EditShipmentForm';
import axios from 'axios';
import ShipmentDetailsModal from '../../Cards/Shipments/ShipmentDetailsModal';
function ShipmentsTable() {
    const [shipments, setShipments] = useState([]);
    const [opened, setOpened] = useState(false);
    const [selectedShipment, setSelectedShipment] = useState(null);
    const [editModalOpen, setEditModalOpen] = useState(false);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [filterStatus, setFilterStatus] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedDeadline, setSelectedDeadline] = useState(null);
    const pageSize = 8;
    const [searchQuery, setSearchQuery] = useState('');
    const shipperId = localStorage.getItem('userId');
    // ✅ 1. Function to fetch shipments from API
    const fetchShipments = async () => {
        try {
            const response = await axios.get(`http://localhost:9090/shipments/shipper/${shipperId}`);
            const formattedData = response.data.map((item) => ({
                id: item.id,
                shipmentType: item.shipmentType,
                pickupAddress: `${item.pickupAddress.addressLine1}, ${item.pickupAddress.district}`,
                deliveryAddress: `${item.deliveryAddress.addressLine1}, ${item.deliveryAddress.district}`,
                shipmentSize: item.goods?.map(g => g.weight).join(', ') || '',
                estimatedCost: item.estimatedCost,
                quantity: item.goods?.map(g => g.quantity).reduce((acc, q) => acc + parseInt(q), 0) || 0,
                deadline: item.deadLine,
                shipmentStatus: item.shipmentStatus,
                newProduct: item.goods || [],
                customFields: item.customFields || [],
                files: item.documents,
                // ✅ Add these properties
                goodsType: item.goods?.map(g => g.goodsType).join(', ') || 'N/A',
                weight: item.goods?.map(g => g.weight).reduce((acc, w) => acc + parseFloat(w), 0) || 'N/A',
                volume: item.goods?.map(g => g.volume).reduce((acc, v) => acc + parseFloat(v), 0) || 'N/A',
                condition: item.goods?.map(g => g.condition).join(', ') || 'N/A',
                description: item.goods?.map(g => g.description).join(', ') || 'N/A',
            }));
            const sortedData = formattedData.sort((a, b) => a.id - b.id);

            setShipments(sortedData);
            
        } catch (err) {
            console.error(err);
        }
    };

    // ✅ 2. useEffect to fetch data on mount
    useEffect(() => {
        fetchShipments();
    }, []);


    // const handlePageChange = (newPage) => setCurrentPage(newPage);

    // const filteredShipments = filterStatus ? shipments.filter(s => s.status === filterStatus) : shipments;
    // ✅ 3. Filter + Pagination
    const filteredShipments = shipments.filter(s => {
        const matchesStatus = filterStatus ? s.status.toLowerCase() === filterStatus.toLowerCase() : true;
        const matchesDeadline = selectedDeadline
            ? new Date(s.deadline).toDateString() === new Date(selectedDeadline).toDateString()
            : true;
        const matchesSearch = searchQuery
            ? Object.values(s).some(value =>
                typeof value === 'string' && value.toLowerCase().includes(searchQuery.toLowerCase())
            )
            : true;
        return matchesStatus && matchesDeadline && matchesSearch;
    });

    const totalPages = Math.ceil(filteredShipments.length / pageSize);
    const paginatedShipments = filteredShipments.slice(
        (currentPage - 1) * pageSize,
        currentPage * pageSize
    );

    const handleFilterChange = (value) => {
        // setFilterStatus(value === "All" || !value ? "" : value);
        setFilterStatus(value === "All" || !value ? "" : value.trim());
    };
    // Open modal with details
    const handleViewDetails = (shipment) => {
        setSelectedShipment(shipment);
        setOpened(true);
    };
    // Open edit modal
    const handleEditShipment = (shipment) => {
        setSelectedShipment(shipment);
        setEditModalOpen(true);
    };
    const handleDelete = (shipment) => {
        setSelectedShipment(shipment)
        setDeleteModalOpen(true);
    }
    const handlePrint = () => {
        const printWindow = window.open('', '', 'width=600,height=600');
        printWindow.document.write(`
          <html>
          <head>
            <title>Shipment Details</title>
            <style>
              body { font-family: Arial, sans-serif; }
              .invoice-container { padding: 20px; border: 1px solid #ccc; }
              h1 { text-align: center; }
              table { width: 100%; border-collapse: collapse; margin-top: 20px; }
              th, td { border: 1px solid #ccc; padding: 8px; text-align: left; }
              th { background-color: #f0f0f0; }
              .total { font-weight: bold; }
            </style>
          </head>
          <body>
            <div class="invoice-container">
              <h1>Shipment</h1>
              <p><strong>Shipment ID:</strong> ${selectedShipment.id}</p>
              <p><strong>Shipment Type:</strong> ${selectedShipment.shipmentType}</p>
              <p><b>Shipment Size:</b> ${selectedShipment.shipmentSize}</p>
              <p><b>Estimated Cost:</b> ${selectedShipment.estimatedCost}</p>
              <p><b>Quantity:</b> ${selectedShipment.quantity}</p>
              <p><b>Deadline:</b> ${selectedShipment.deadline}</p>
              <p><b>Goods Type:</b> ${selectedShipment.goodsType || 'N/A'}</p>
              <p><b>Weight:</b> ${selectedShipment.weight || 'N/A'}</p>
              <p><b>Volume:</b> ${selectedShipment.volume || 'N/A'}</p>
              <p><b>Condition:</b> ${selectedShipment.condition || 'N/A'}</p>
              <p><b>Description:</b> ${selectedShipment.description || 'N/A'}</p>
              <p><strong>Pickup Address:</strong> ${selectedShipment.pickupAddress}</p>
              <p><strong>Delivery Address:</strong> ${selectedShipment.deliveryAddress}</p>
              <table>
            </div>
            <button onclick="window.print()">Print</button>
          </body>
          </html>
        `);
        printWindow.document.close();
    };

    // Confirm delete shipment
    // console.log(selectedShipment);
    
    const confirmDelete = async () => {
        if (!selectedShipment) return;

        try {
            await axios.delete(`http://localhost:9090/shipments/delete/${selectedShipment.id}`);
            // Remove the deleted shipment from the list
            setShipments(prev => prev.filter(s => s.id !== selectedShipment.id));
            // Close modal and clear selected shipment
            setDeleteModalOpen(false);
            setSelectedShipment(null);
            notifications.show({
                position: 'top-right',
                message: 'Shipment Deleted Successfully! 🌟',
            })
        } catch (err) {
            console.error("Failed to delete shipment", err);
            notifications.show({
                position: 'top-right',
                message: 'Failed to delete shipment. Please try again.',
            })
            // alert("Failed to delete shipment. Please try again.");
        }

    };
    const rows = paginatedShipments.map((shipment) => (
        <Table.Tr key={shipment.id}>
            <Table.Td>{shipment.id}</Table.Td>
            <Table.Td>{shipment.shipmentType}</Table.Td>
            <Table.Td>{shipment.pickupAddress}</Table.Td>
            <Table.Td>{shipment.deliveryAddress}</Table.Td>
            {/* <Table.Td>{shipment.shipmentSize}</Table.Td> */}
            {/* <Table.Td>₹{shipment.estimatedCost}</Table.Td> */}
            {/* <Table.Td>{shipment.quantity}</Table.Td> */}
            <Table.Td>{shipment.deadline}</Table.Td>
            <Table.Td>
                <Badge variant="light">
                    {shipment.shipmentStatus}
                </Badge>
            </Table.Td>
            <Table.Td>
                <Group>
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
                            onClick={() => handleEditShipment(shipment)}
                            disabled={shipment.status === "Accepted"}
                        >
                            <IconEdit stroke={2} />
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
                            onClick={() => handleViewDetails(shipment)}
                        // disabled={shipment.status === "Accepted" || shipment.status === "Delivered" || shipment.status === "In warehouse" || shipment.status === "In transit"}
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
                            onClick={() => handleDelete(shipment)}
                        // disabled={shipment.status === "Accepted" || shipment.status === "Delivered" || shipment.status === "In warehouse" || shipment.status === "In transit"}
                        >
                            <IconTrash stroke={2} />
                        </ActionIcon>
                    </Tooltip>
                </Group>
            </Table.Td>
        </Table.Tr>
    ));
    return (
        <>
            <Container w="100%" fluid style={{ marginTop: '30px', width: '100%' }}>
                <PageHeader title="Shipment Details" withActions={true} />
                <Box style={{ display: "flex", justifyContent: "space-between", marginTop: "20px" }}>
                    <ShipmentForm shipments={fetchShipments} />
                    <Input
                        w={'500px'}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        size="sm"
                        placeholder="Search Shipment"
                        rightSectionWidth={42}
                        leftSection={<IconSearch size={18} stroke={1.5} />}
                    />
                    <Select
                        w={200}
                        size="sm"
                        placeholder="Filter by Status"
                        data={["All", "Raised", "Pending", "Accepted", "In transit", "In warehouse", "Delivered"]}
                        value={filterStatus}
                        onChange={setFilterStatus}
                        clearable
                    />
                    {/* <Select
                    w={200}
                    size="sm"
                    placeholder="Sort"
                    data={["Deadline","Sort A-Z","Sort Z-A","New Data First","Oldest Data First"]}
                    clearable
                /> */}
                    <DatePickerInput
                        clearable
                        // defaultValue={new Date()}
                        placeholder="Pickup DeadLine"
                        w={'15%'}
                        value={selectedDeadline}
                        onChange={setSelectedDeadline}
                    />
                    {/* <Button variant="outline" onClick={() => {
                        setFilterStatus('');
                        setSelectedDeadline(null);
                    }}>
                        Reset Filters
                    </Button> */}
                </Box>
                <Group mt={20} justify='end'>
                    <Group mt={20} justify='end'>
                        <Button variant={filterStatus === 'Raised' ? 'filled' : 'light'} onClick={() => handleFilterChange('Raised')}>Raised</Button>
                        <Button variant={filterStatus === 'Accepted' ? 'filled' : 'light'} onClick={() => handleFilterChange('Accepted')}>Accepted</Button>
                        <Button variant={filterStatus === 'Pending' ? 'filled' : 'light'} onClick={() => handleFilterChange('Pending')}>Pending</Button>
                    </Group>

                </Group>
                {filteredShipments.length === 0 ? (
                    <Center mt="md">
                        <Text>No shipments found for this shipper.</Text>
                    </Center>
                ) : (
                    <Table striped highlightOnHover withTableBorder withColumnBorders mt={'40px'}>
                        <Table.Thead>
                            <Table.Tr>
                                <Table.Th>Shipment ID</Table.Th>
                                <Table.Th>Shipment Type</Table.Th>
                                <Table.Th>Pickup Address</Table.Th>
                                <Table.Th>Delivery Address</Table.Th>
                                {/* <Table.Th>Shipment Size</Table.Th> */}
                                {/* <Table.Th>Estimated Cost (₹)</Table.Th> */}
                                {/* <Table.Th>Quantity</Table.Th> */}
                                <Table.Th>Deadline</Table.Th>
                                <Table.Th>Shipment Status</Table.Th>
                                <Table.Th>Actions</Table.Th>
                            </Table.Tr>
                        </Table.Thead>
                        <Table.Tbody>{rows}</Table.Tbody>
                    </Table>
                )}
                <Center>
                    <Pagination
                        total={totalPages}
                        value={currentPage}
                        onChange={setCurrentPage}
                        mt="md"
                    />
                </Center>
            </Container>
            <ShipmentDetailsModal
                opened={opened}
                onClose={() => setOpened(false)}
                shipment={selectedShipment}
                onPrint={handlePrint}
            />
            {/* Modal for Editing Shipment */}
            {/* Delete Shipment Modal */}
            <Modal
                opened={deleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
                title="Delete Shipment"
                size="sm"
                centered
            >
                <Text>Are you sure you want to delete this shipment?</Text>
                <Group position="right" style={{ marginTop: '20px' }}>
                    <Button variant="outline" onClick={() => setDeleteModalOpen(false)}>
                        Cancel
                    </Button>
                    <Button color="red" onClick={confirmDelete}>
                        Delete
                    </Button>
                </Group>
            </Modal>
            <Modal
                opened={editModalOpen}
                onClose={() => setEditModalOpen(false)}
                title="Edit Shipment"
                size="xl"
                centered
            >
                {selectedShipment && (
                    <EditShipmentForm
                        shipment={selectedShipment}
                        onClose={() => {
                            setEditModalOpen(false);
                            setSelectedShipment(null);
                        }}
                        onUpdate={() => {
                            fetchShipments(); // Refresh data
                            setEditModalOpen(false);
                        }}
                    />
                )}
            </Modal>
        </>
    );
}
export default ShipmentsTable;