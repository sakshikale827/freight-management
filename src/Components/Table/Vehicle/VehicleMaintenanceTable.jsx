import { useState, useMemo, useEffect } from "react";
import { useDisclosure, useViewportSize } from "@mantine/hooks";
import {
  Table,
  Paper,
  Container,
  Grid,
  ScrollArea,
  Text,
  Group,
  ActionIcon,
  Tooltip,
  Modal,
  Button,
  Center,
  Pagination,
  TextInput,
  Select,
  Box,
  ThemeIcon,
  Divider,
  Badge,
  Stack,
  Card,
  Flex,
} from "@mantine/core";
import { IconEdit, IconEye, IconTrash, IconCheck } from "@tabler/icons-react";
import { notifications } from "@mantine/notifications";
import axios from "axios";
import SearchFilterSort from "../../SearchAndFilters/SearchAndFilters";
import EditVehicleMaintenanceTable from "../../Forms/Vehicle/EditVehicleMaintenanceTable";

const VehicleMaintenanceTable = () => {
  const { width } = useViewportSize();
  const contentWidth = width > 768 ? null : width - 40;

  const [sortedData, setSortedData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;
  const [DelId, setDelId] = useState(null);
  const [deleteModal, { open: openDelete, close: closeDelete }] = useDisclosure(false);
  const [editModal, { open: openEdit, close: closeEdit }] = useDisclosure(false);
  const [viewModal, { open: openView, close: closeView }] = useDisclosure(false);
  const [loading, setLoading] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [editData, setEditData] = useState({});
  const [error, setError] = useState(null);

  const TOKEN = localStorage.getItem('authToken');
  // const token = "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJzYWtzaGlrYWxlODI3QGdtYWlsLmNvbSIsInVzZXJJZCI6MSwicm9sZSI6IkNBUlJJRVIiLCJpYXQiOjE3NDY0Mzg5MDUsImV4cCI6MTc0NjUyNTMwNX0.tyOSwDMeYXha8OAik0uX0lxnhUKRRgF6uIYA1lNFPUk";
  // Function to fetch all vehicles from API
  const fetchVehicles = async () => {
    setLoading(true);
    try {
      // const response = await axios.get("http://localhost:9090/carrier/vehicles", {
      const response = await axios.get("http://localhost:9090/carrier/vehicles/all", {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      });
      setSortedData(response.data);
      setError(null);
    } catch (err) {
      setError("Failed to fetch vehicles. Please try again.");
      notifications.show({
        title: "Error",
        message: "Failed to fetch vehicles.",
        color: "red",
      });
    } finally {
      setLoading(false);
    }
  };

  // Function to fetch vehicle details by ID
  const fetchVehicleById = async (id) => {
    setLoading(true);
    try {
      const response = await axios.get(`http://localhost:9090/carrier/vehicles/${id}`, {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      });
      const vehicleData = response.data;
      setEditData({
        acquisitionId: vehicleData.acquisitionId,
        vehicleNumber: vehicleData.vehicleNumber,
        vehicleName: vehicleData.vehicleName,
        vehicleType: vehicleData.vehicleType,
        vehicleCapacity: vehicleData.vehicleCapacity,
        yearOfManufacture: vehicleData.yearOfManufacture,
        purchaseDate: vehicleData.purchaseDate,
        status: vehicleData.status,
        vendorName: vehicleData.vendorName,
        warrantyPeriod: vehicleData.warrantyPeriod,
        purchasePrice: vehicleData.purchasePrice,
        totalKmDriven: vehicleData.totalKmDriven,
        vehicleDocument: vehicleData.document,
        email: vehicleData.carrierDTO?.email || "",
        otp: vehicleData.otp || "",
      });
      setSelectedVehicle(vehicleData);
      setError(null);
    } catch (err) {
      setError("Failed to fetch vehicle details. Please try again.");
      notifications.show({
        title: "Error",
        message: "Failed to fetch vehicle details.",
        color: "red",
      });
    } finally {
      setLoading(false);
    }
  };

  // Fetch vehicles on component mount
  useEffect(() => {
    fetchVehicles();
  }, []);

  // Handle edit button click
  const handleEdit = (item) => {
    fetchVehicleById(item.acquisitionId); // Fetch vehicle details by ID
    openEdit();
  };

  const handleView = (item) => {
    setSelectedVehicle(item);
    openView();
  };

  const handleDelete = (item) => {
    setDelId(item.acquisitionId);
    openDelete();
  };

  const deleteVehicle = async () => {
    setLoading(true);
    const id = notifications.show({
      loading: true,
      title: "Loading",
      message: "Deleting Vehicle...",
      autoClose: false,
      withCloseButton: false,
    });

    try {
      await axios.delete(
        `http://localhost:9090/carrier/vehicles/${DelId}`,
        {
          headers: {
            Authorization: `Bearer ${TOKEN}`,
          },
        }
      );

      notifications.update({
        id,
        title: "Deleted!",
        message: "Vehicle deleted successfully",
        icon: <IconCheck size={18} />,
        autoClose: 1500,
        loading: false,
      });

      setSortedData((prev) => prev.filter((v) => v.acquisitionId !== DelId));
      closeDelete();
    } catch (err) {
      notifications.update({
        id,
        title: "Error",
        message: "Failed to delete vehicle.",
        color: "red",
        autoClose: 1500,
        loading: false,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = async (values) => {
    setLoading(true);
    try {
      const formData = new FormData();

      // Prepare vehicle data (excluding document, email, and otp)
      const {
        vehicleDocument,
        email,
        otp,
        ...vehicleData
      } = values;

      formData.append("vehicle", JSON.stringify(vehicleData));

      // Append file only if it's a File (not a URL string)
      if (vehicleDocument instanceof File) {
        formData.append("vehicleDocument", vehicleDocument);
      }

      // Append email and otp separately
      formData.append("email", email || "");
      formData.append("otp", otp || "");

      const response = await axios.put(
        `http://localhost:9090/carrier/vehicles/${values.acquisitionId}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${TOKEN}`,
          },
        }
      );

      notifications.show({
        title: "Updated",
        message: "Vehicle details updated successfully",
        icon: <IconCheck size={18} />,
      });

      setSortedData((prev) =>
        prev.map((v) =>
          v.acquisitionId === values.acquisitionId ? values : v
        )
      );
      closeEdit();
    } catch (error) {
      console.error("Update Error:", error.response?.data || error.message);
      notifications.show({
        title: "Error",
        message:
          error.response?.data?.message ||
          "Failed to update vehicle details.",
        color: "red",
      });
    } finally {
      setLoading(false);
    }
  };

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return sortedData.slice(startIndex, startIndex + itemsPerPage);
  }, [sortedData, currentPage]);

  const columns = [
    { label: "ID", accessor: "acquisitionId" },
    { label: "Vehicle No", accessor: "vehicleNumber" },
    { label: "Vehicle Name", accessor: "vehicleName" },
    { label: "Vehicle Type", accessor: "vehicleType" },
    { label: "Capacity", accessor: "vehicleCapacity" },
    { label: "Purchase Date", accessor: "purchaseDate" },
    { label: "Status", accessor: "status" },
    { label: "Vendor", accessor: "vendorName" },
    { label: "Warranty", accessor: "warrantyPeriod" },
    { label: "Price", accessor: "purchasePrice" },
    { label: "Actions", accessor: "actions" },
  ];

  return (
    <div>
      <Paper shadow="xs" p="md" pt={20}>
        <Container pb={30} size="md" style={{ maxWidth: "100%" }}>
          {error && <Text color="red" mb="md">{error}</Text>}
          <SearchFilterSort
            elements={sortedData}
            setSortedData={setSortedData}
            filterOptions={[
              { value: "vehicleNumber", label: "Vehicle No" },
              { value: "vehicleName", label: "Vehicle Name" },
              { value: "vehicleType", label: "Vehicle Type" },
              { value: "status", label: "Status" },
            ]}
            sortField="vehicleNumber"
          />

          <ScrollArea w={contentWidth}>
            <Table
              striped
              highlightOnHover
              withTableBorder
              withColumnBorders
              mt="md"
            >
              <Table.Thead>
                <Table.Tr>
                  {columns.map((col) => (
                    <Table.Th key={col.accessor}>{col.label}</Table.Th>
                  ))}
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {loading ? (
                  <Table.Tr>
                    <Table.Td colSpan={columns.length} align="center">
                      Loading...
                    </Table.Td>
                  </Table.Tr>
                ) : paginatedData.length === 0 ? (
                  <Table.Tr>
                    <Table.Td colSpan={columns.length} align="center">
                      No vehicles found
                    </Table.Td>
                  </Table.Tr>
                ) : (
                  paginatedData.map((item) => (
                    <Table.Tr key={item.acquisitionId}>
                      <Table.Td>{item.acquisitionId}</Table.Td>
                      <Table.Td>{item.vehicleNumber}</Table.Td>
                      <Table.Td>{item.vehicleName}</Table.Td>
                      <Table.Td>{item.vehicleType}</Table.Td>
                      <Table.Td>{item.vehicleCapacity}</Table.Td>
                      <Table.Td>{item.purchaseDate}</Table.Td>
                      <Table.Td>{item.status}</Table.Td>
                      <Table.Td>{item.vendorName}</Table.Td>
                      <Table.Td>{item.warrantyPeriod}</Table.Td>
                      <Table.Td>{item.purchasePrice}</Table.Td>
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
                            mr={10}
                            onClick={() => handleEdit(item)}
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
                            onClick={() => handleDelete(item)}
                          >
                            <IconTrash stroke={2} />
                          </ActionIcon>
                        </Tooltip>
                      </Table.Td>
                    </Table.Tr>
                  ))
                )}
              </Table.Tbody>
            </Table>

            <Center mt="md">
              <Pagination
                total={Math.ceil(sortedData.length / itemsPerPage)}
                value={currentPage}
                onChange={setCurrentPage}
              />
            </Center>
          </ScrollArea>
        </Container>
      </Paper>

      {/* Delete Modal */}
      <Modal
        opened={deleteModal}
        onClose={closeDelete}
        title="Delete Vehicle"
        centered
        size="sm"
      >
        <Text>Are you sure you want to delete this vehicle?</Text>
        <Group position="right" mt="md">
          <Button variant="outline" onClick={closeDelete}>
            Cancel
          </Button>
          <Button color="red" loading={loading} onClick={deleteVehicle}>
            Delete
          </Button>
        </Group>
      </Modal>

      {/* Edit Modal */}
      <Modal
        opened={editModal}
        onClose={closeEdit}
        title="Vehicle Maintenance"
        centered
        size="lg"
        withCloseButton={true}
        scrollAreaComponent={ScrollArea.Autosize}
      >
        <EditVehicleMaintenanceTable
          selectedRecord={editData}
          onSubmit={handleFormSubmit}
          btnLoading={loading}
        />
      </Modal>

      {/* View Modal */}
      <Modal
        opened={viewModal}
        onClose={closeView}
        title={
          <Group spacing="xs">
            <ThemeIcon variant="light" radius="xl" size="lg" color="blue">
              🚚
            </ThemeIcon>
            <Text fw={700} size="lg">Vehicle Details</Text>
          </Group>
        }
        centered
        size="xl"
        withCloseButton
        overlayProps={{ blur: 4, opacity: 0.55 }}
        padding="lg"
      >
        {selectedVehicle && (
          <Card p="lg" withBorder>
            <Stack spacing="xl">
              <Flex justify={'space-between'} spacing="xl">
                <Box>
                  <Text size="sm" c="dimmed">Vehicle No</Text>
                  <Text fw={600}>{selectedVehicle.vehicleNumber}</Text>
                </Box>
                <Box>
                  <Text size="sm" c="dimmed">Name</Text>
                  <Text fw={600}>{selectedVehicle.vehicleName}</Text>
                </Box>
                <Box>
                  <Text size="sm" c="dimmed">Type</Text>
                  <Badge color="blue" variant="light">{selectedVehicle.vehicleType}</Badge>
                </Box>
              </Flex>

              <Divider label="Specifications" labelPosition="center" />

              <Grid gutter="md">
                <Grid.Col span={6}>
                  <Text size="sm" c="dimmed">Capacity</Text>
                  <Text fw={500}>{selectedVehicle.vehicleCapacity}</Text>
                </Grid.Col>
                <Grid.Col span={6}>
                  <Text size="sm" c="dimmed">Purchase Date</Text>
                  <Text fw={500}>{selectedVehicle.purchaseDate}</Text>
                </Grid.Col>
                <Grid.Col span={6}>
                  <Text size="sm" c="dimmed">Vendor</Text>
                  <Text fw={500}>{selectedVehicle.vendorName}</Text>
                </Grid.Col>
                <Grid.Col span={6}>
                  <Text size="sm" c="dimmed">Warranty</Text>
                  <Text fw={500}>{selectedVehicle.warrantyPeriod}</Text>
                </Grid.Col>
              </Grid>

              <Divider label="Financial & Status" labelPosition="center" />

              <Grid>
                <Grid.Col span={6}>
                  <Text size="sm" c="dimmed">Status</Text>
                  <Badge
                    color={selectedVehicle.status === "Active" ? "green" : "red"}
                    variant="filled"
                  >
                    {selectedVehicle.status}
                  </Badge>
                </Grid.Col>
                <Grid.Col span={6}>
                  <Text size="sm" c="dimmed">Price</Text>
                  <Text fw={700} c="teal">
                    ₹ {selectedVehicle.purchasePrice}
                  </Text>
                </Grid.Col>
              </Grid>
            </Stack>
          </Card>
        )}
      </Modal>
    </div>
  );
};


export default VehicleMaintenanceTable;