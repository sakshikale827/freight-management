import React, { useEffect, useState } from "react";
import {
  ActionIcon,
  Button,
  ScrollArea,
  Select,
  Table,
  TextInput,
  Tooltip,
  Pagination,
  Center,
  FileInput,
} from "@mantine/core";
import { IconEye, IconEdit, IconTrash } from "@tabler/icons-react";
import { useDisclosure } from "@mantine/hooks";
import {
  Modal,
  Paper,
  Grid,
  Text,
  Badge,
  Divider,
  Group,
  Anchor,
  Image,
  Stack,
  ThemeIcon,
} from "@mantine/core";
import { IconFileText, IconTruckDelivery } from "@tabler/icons-react";
import axios from "axios";
import { notifications } from "@mantine/notifications";

const VehicleDisposalTable = () => {
  const [data, setData] = useState([]);
  const [sortedData, setSortedData] = useState([]);
  const [editModalOpened, { open: openEditModal, close: closeEditModal }] = useDisclosure(false);
  const [viewDataModalOpened, { open: openViewDataModal, close: closeViewDataModal }] = useDisclosure(false);
  const [viewDocumentModalOpened, { open: openViewDocumentModal, close: closeViewDocumentModal }] = useDisclosure(false);
  const [deleteConfirmationModalOpened, { open: openDeleteConfirmationModal, close: closeDeleteConfirmationModal }] = useDisclosure(false);

  const [selectedDocument, setSelectedDocument] = useState(null);
  const [currentEditData, setCurrentEditData] = useState(null);
  const [currentDeleteId, setCurrentDeleteId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isOtpVerified, setIsOtpVerified] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [sortKey, setSortKey] = useState("");
  const [filterVehicleType, setFilterVehicleType] = useState("");
  const [activePage, setPage] = useState(1);
  const pageSize = 5;
  const TOKEN = localStorage.getItem('authToken');
  // const token = "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJzYWtzaGlrYWxlODI3QGdtYWlsLmNvbSIsInVzZXJJZCI6MSwicm9sZSI6IkNBUlJJRVIiLCJpYXQiOjE3NDY0Mzg5MDUsImV4cCI6MTc0NjUyNTMwNX0.tyOSwDMeYXha8OAik0uX0lxnhUKRRgF6uIYA1lNFPUk";

  // Function to fetch vehicle disposals from API
  const fetchVehicleDisposals = async () => {
    setLoading(true);
    setError(null);
    try {
      // const response = await axios.get("http://localhost:9090/carrier/vehicle-disposals", {
      const response = await axios.get("http://localhost:9090/carrier/vehicle-disposals/all", {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      });
      // Map the email from vehicleAcquisitionDisposal.carrierDTO.email
      const mappedData = response.data.map(item => ({
        ...item,
        email: item.vehicleAcquisitionDisposal?.carrierDTO?.email || "",
      }));
      setData(mappedData);
      setSortedData(mappedData);
    } catch (err) {
      setError("Failed to fetch vehicle disposals. Please try again.");
      notifications.show({
        title: "Error",
        message: "Failed to fetch vehicle disposals.",
        color: "red",
      });
    } finally {
      setLoading(false);
    }
  };

  // Fetch data on component mount
  useEffect(() => {
    fetchVehicleDisposals();
  }, []);

  // Filtering and sorting logic
  useEffect(() => {
    let filteredData = [...data];

    if (searchTerm) {
      filteredData = filteredData.filter((item) =>
        item.vehicleAcquisitionDisposal.vehicleNumber.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterVehicleType) {
      filteredData = filteredData.filter(
        (item) =>
          item.vehicleAcquisitionDisposal.vehicleType?.toLowerCase() === filterVehicleType.toLowerCase()
      );
    }

    if (sortKey) {
      filteredData.sort((a, b) => {
        const aValue = sortKey === "vehicleNumber"
          ? a.vehicleAcquisitionDisposal.vehicleNumber
          : sortKey === "vehicleName"
          ? a.vehicleAcquisitionDisposal.vehicleName
          : sortKey === "vehicleType"
          ? a.vehicleAcquisitionDisposal.vehicleType
          : a[sortKey];
        const bValue = sortKey === "vehicleNumber"
          ? b.vehicleAcquisitionDisposal.vehicleNumber
          : sortKey === "vehicleName"
          ? b.vehicleAcquisitionDisposal.vehicleName
          : sortKey === "vehicleType"
          ? b.vehicleAcquisitionDisposal.vehicleType
          : b[sortKey];
        return aValue.toString().localeCompare(bValue.toString());
      });
    }

    setSortedData(filteredData);
  }, [searchTerm, sortKey, filterVehicleType, data]);

  const paginatedData = sortedData.slice(
    (activePage - 1) * pageSize,
    activePage * pageSize
  );

  const handleEdit = (id) => {
    const recordToEdit = data.find((item) => item.disposalId === id);
    setCurrentEditData({
      ...recordToEdit,
      email: recordToEdit.email || "",
      otp: "",
      disposalDocument: null, // Initialize with null for new file uploads
    });
    setIsOtpVerified(false);
    openEditModal();
  };

  const handleViewData = (record) => {
    setCurrentEditData(record);
    openViewDataModal();
  };

  const handleDelete = (id) => {
    setCurrentDeleteId(id);
    openDeleteConfirmationModal();
  };

  const handleDeleteConfirmed = async () => {
    if (!currentDeleteId) {
      notifications.show({
        title: "Error",
        message: "No valid ID provided for deletion.",
        color: "red",
      });
      closeDeleteConfirmationModal();
      return;
    }

    setLoading(true);
    const id = notifications.show({
      loading: true,
      title: "Loading",
      message: "Deleting vehicle disposal...",
      autoClose: false,
      withCloseButton: false,
    });

    try {
      const response = await axios.delete(
        `http://localhost:9090/carrier/vehicle-disposals/${currentDeleteId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      setData((prev) => prev.filter((item) => item.disposalId !== currentDeleteId));
      notifications.update({
        id,
        title: "Deleted!",
        message: "Vehicle disposal deleted successfully",
        color: "green",
        autoClose: 1500,
        loading: false,
      });
      closeDeleteConfirmationModal();
    } catch (err) {
      let errorMessage = "Failed to delete vehicle disposal.";
      if (err.response) {
        if (err.response.status === 500) {
          errorMessage = "Server error: Unable to delete the vehicle disposal due to an internal issue. Please contact support or try again later.";
        } else if (err.response.status === 404) {
          errorMessage = "Vehicle disposal not found.";
        } else if (err.response.data?.message) {
          errorMessage = err.response.data.message;
        }
      }
      notifications.update({
        id,
        title: "Error",
        message: errorMessage,
        color: "red",
        autoClose: 3000,
        loading: false,
      });
    } finally {
      setLoading(false);
      setCurrentDeleteId(null);
    }
  };

  const handleViewDocument = (documentUrl) => {
    setSelectedDocument(documentUrl);
    openViewDocumentModal();
  };

  const handleSendOtp = async () => {
    if (!currentEditData.email) {
      notifications.show({
        title: "Error",
        message: "Please enter an email address.",
        color: "red",
      });
      return;
    }
    try {
      await axios.post(
        `http://localhost:9090/carrier/vehicle-disposals/${currentEditData.disposalId}/send-otp`,
        null,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      notifications.show({
        title: "Success",
        message: "OTP sent to your email.",
        color: "green",
      });
    } catch (err) {
      notifications.show({
        title: "Error",
        message: err.response?.data?.message || "Failed to send OTP.",
        color: "red",
      });
    }
  };

  const handleVerifyOtp = async () => {
    if (!currentEditData.email || !currentEditData.otp) {
      notifications.show({
        title: "Error",
        message: "Please enter both email and OTP.",
        color: "red",
      });
      return;
    }
    try {
      await axios.post(
        `http://localhost:9090/carrier/vehicle-disposals/${currentEditData.disposalId}/verify-otp?email=${encodeURIComponent(currentEditData.email)}&otp=${currentEditData.otp}`,
        null,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setIsOtpVerified(true);
      notifications.show({
        title: "Success",
        message: "OTP verified successfully.",
        color: "green",
      });
    } catch (err) {
      setIsOtpVerified(false);
      notifications.show({
        title: "Error",
        message: err.response?.data?.message || "Invalid OTP.",
        color: "red",
      });
    }
  };

  const handleSaveChanges = async () => {
    if (!isOtpVerified) {
      notifications.show({
        title: "Error",
        message: "Please verify OTP before saving changes.",
        color: "red",
      });
      return;
    }

    setLoading(true);
    const id = notifications.show({
      loading: true,
      title: "Loading",
      message: "Updating vehicle disposal...",
      autoClose: false,
      withCloseButton: false,
    });

    try {
      // Format disposalDate to include time (LocalDateTime format: YYYY-MM-DDThh:mm:ss)
      const formattedDisposalDate = `${currentEditData.disposalDate}T14:00:00`;

      // Prepare disposal object
      const disposalData = {
        vehicleAcquisitionDisposal: {
          vehicleNumber: currentEditData.vehicleAcquisitionDisposal.vehicleNumber,
        },
        disposalDate: formattedDisposalDate,
        sellingPrice: parseFloat(currentEditData.sellingPrice),
        vendorName: currentEditData.vendorName,
        disposalReason: currentEditData.disposalReason,
      };

      // Prepare FormData
      const formData = new FormData();
      formData.append("disposal", JSON.stringify(disposalData));
      if (currentEditData.disposalDocument instanceof File) {
        formData.append("disposalDocument", currentEditData.disposalDocument);
      }

      // Make the PUT request to update the vehicle disposal
      const response = await axios.put(
        `http://localhost:9090/carrier/vehicle-disposals/${currentEditData.disposalId}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      // Update local state with the response data
      setData((prev) =>
        prev.map((item) =>
          item.disposalId === currentEditData.disposalId
            ? {
                ...item,
                ...disposalData,
                document: response.data.document || item.document, // Update document URL if provided
              }
            : item
        )
      );

      notifications.update({
        id,
        title: "Updated!",
        message: "Vehicle disposal details updated successfully",
        color: "green",
        autoClose: 1500,
        loading: false,
      });

      closeEditModal();
    } catch (err) {
      let errorMessage = "Failed to update vehicle disposal.";
      if (err.response) {
        if (err.response.status === 500) {
          errorMessage = "Server error: Unable to update the vehicle disposal due to an internal issue. Please contact support or try again later.";
        } else if (err.response.status === 404) {
          errorMessage = "Vehicle disposal not found.";
        } else if (err.response.data?.message) {
          errorMessage = err.response.data.message;
        }
      }
      notifications.update({
        id,
        title: "Error",
        message: errorMessage,
        color: "red",
        autoClose: 3000,
        loading: false,
      });
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      label: "Vehicle Number",
      accessor: "vehicleNumber",
      render: (item) => item.vehicleAcquisitionDisposal.vehicleNumber,
    },
    {
      label: "Vehicle Name",
      accessor: "vehicleName",
      render: (item) => item.vehicleAcquisitionDisposal.vehicleName,
    },
    {
      label: "Vehicle Type",
      accessor: "vehicleType",
      render: (item) => item.vehicleAcquisitionDisposal.vehicleType,
    },
    { label: "Disposal Date", accessor: "disposalDate" },
    { label: "Selling Price", accessor: "sellingPrice" },
    { label: "Vendor Name", accessor: "vendorName" },
    { label: "Disposal Reason", accessor: "disposalReason" },
    {
      label: "Document",
      accessor: "document",
      render: (doc) => (
        <Button
          size="xs"
          variant="light"
          onClick={() => handleViewDocument(doc.document)}
        >
          View
        </Button>
      ),
    },
  ];

  const sortOptions = [
    { label: "Vehicle Number", value: "vehicleNumber" },
    { label: "Vehicle Name", value: "vehicleName" },
    { label: "Disposal Date", value: "disposalDate" },
  ];

  const vehicleTypes = Array.from(
    new Set(data.map((e) => e.vehicleAcquisitionDisposal.vehicleType).filter(Boolean))
  ).map((type) => ({ label: type, value: type }));

  return (
    <Paper shadow="md" p="md" mt={20} radius="md">
      <Grid mb="md" gutter="md">
        <Grid.Col span={8}>
          <TextInput
            placeholder="Search by Vehicle Number"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </Grid.Col>
        <Grid.Col span={2}>
          <Select
            placeholder="Sort By"
            data={sortOptions}
            value={sortKey}
            onChange={setSortKey}
            clearable
          />
        </Grid.Col>
        <Grid.Col span={2}>
          <Select
            placeholder="Filter by Vehicle Type"
            data={vehicleTypes}
            value={filterVehicleType}
            onChange={setFilterVehicleType}
            clearable
          />
        </Grid.Col>
      </Grid>

      {error && <Text color="red" mb="md">{error}</Text>}

      <ScrollArea>
        <Table striped highlightOnHover withTableBorder withColumnBorders>
          <Table.Thead>
            <Table.Tr>
              {columns.map((col) => (
                <Table.Th key={col.accessor}>{col.label}</Table.Th>
              ))}
              <Table.Th>Actions</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {loading ? (
              <Table.Tr>
                <Table.Td
                  colSpan={columns.length + 1}
                  style={{ textAlign: "center" }}
                >
                  Loading...
                </Table.Td>
              </Table.Tr>
            ) : paginatedData.length > 0 ? (
              paginatedData.map((item) => (
                <Table.Tr key={item.disposalId}>
                  {columns.map((col) => (
                    <Table.Td key={col.accessor}>
                      {col.render
                        ? col.render(item)
                        : item[col.accessor]}
                    </Table.Td>
                  ))}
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
                        onClick={() => handleEdit(item.disposalId)}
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
                        onClick={() => handleViewData(item)}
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
                        onClick={() => handleDelete(item.disposalId)}
                      >
                        <IconTrash stroke={2} />
                      </ActionIcon>
                    </Tooltip>
                  </Table.Td>
                </Table.Tr>
              ))
            ) : (
              <Table.Tr>
                <Table.Td
                  colSpan={columns.length + 1}
                  style={{ textAlign: "center" }}
                >
                  No data available
                </Table.Td>
              </Table.Tr>
            )}
          </Table.Tbody>
        </Table>
      </ScrollArea>

      <Center mt="md">
        <Pagination
          value={activePage}
          onChange={setPage}
          total={Math.ceil(sortedData.length / pageSize)}
          radius="sm"
          size="md"
        />
      </Center>

      {/* Delete Confirmation Modal */}
      <Modal
        opened={deleteConfirmationModalOpened}
        onClose={closeDeleteConfirmationModal}
        title="Confirm Deletion"
        centered
      >
        <Text>Are you sure you want to delete this record?</Text>
        <Group position="right" mt="md">
          <Button variant="outline" onClick={closeDeleteConfirmationModal}>
            Cancel
          </Button>
          <Button color="red" loading={loading} onClick={handleDeleteConfirmed}>
            Delete
          </Button>
        </Group>
      </Modal>

      {/* View Details Modal */}
      <Modal
        opened={viewDataModalOpened}
        onClose={closeViewDataModal}
        title={
          <Group spacing="xs">
            <ThemeIcon variant="light" radius="xl" size="lg" color="blue">
              <IconTruckDelivery size={20} />
            </ThemeIcon>
            <Text fw={700} size="lg">
              Vehicle Disposal Details
            </Text>
          </Group>
        }
        size="xl"
        centered
        padding="lg"
      >
        {currentEditData && (
          <Paper p="xl" withBorder>
            <Stack spacing="xl">
              <Grid>
                <Grid.Col span={6}>
                  <Text size="sm" c="dimmed">
                    Vehicle Number
                  </Text>
                  <Text fw={600}>{currentEditData.vehicleAcquisitionDisposal.vehicleNumber}</Text>
                </Grid.Col>
                <Grid.Col span={6}>
                  <Text size="sm" c="dimmed">
                    Vehicle Name
                  </Text>
                  <Text fw={600}>{currentEditData.vehicleAcquisitionDisposal.vehicleName}</Text>
                </Grid.Col>
                <Grid.Col span={6}>
                  <Text size="sm" c="dimmed">
                    Vehicle Type
                  </Text>
                  <Badge variant="light" color="blue">
                    {currentEditData.vehicleAcquisitionDisposal.vehicleType}
                  </Badge>
                </Grid.Col>
                <Grid.Col span={6}>
                  <Text size="sm" c="dimmed">
                    Disposal Date
                  </Text>
                  <Text fw={600}>{currentEditData.disposalDate}</Text>
                </Grid.Col>
              </Grid>

              <Divider label="Disposal Details" labelPosition="center" />

              <Grid>
                <Grid.Col span={6}>
                  <Text size="sm" c="dimmed">
                    Selling Price
                  </Text>
                  <Text fw={700} c="green">
                    ₹ {currentEditData.sellingPrice}
                  </Text>
                </Grid.Col>
                <Grid.Col span={6}>
                  <Text size="sm" c="dimmed">
                    Vendor Name
                  </Text>
                  <Text fw={600}>{currentEditData.vendorName}</Text>
                </Grid.Col>
                <Grid.Col span={12}>
                  <Text size="sm" c="dimmed">
                    Reason for Disposal
                  </Text>
                  <Text>{currentEditData.disposalReason}</Text>
                </Grid.Col>
              </Grid>

              <Divider label="Supporting Document" labelPosition="center" />

              {currentEditData.document ? (
                currentEditData.document.endsWith(".pdf") ? (
                  <Anchor
                    href={currentEditData.document}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Group spacing="xs">
                      <ThemeIcon color="orange" variant="light">
                        <IconFileText size={18} />
                      </ThemeIcon>
                      <Text>View Document (PDF)</Text>
                    </Group>
                  </Anchor>
                ) : (
                  <Image
                    src={currentEditData.document}
                    alt="Disposal Document"
                    radius="md"
                    withPlaceholder
                    caption="Disposal Attachment"
                    fit="contain"
                    maw={300}
                  />
                )
              ) : (
                <Text c="dimmed" size="sm">
                  No document uploaded.
                </Text>
              )}
            </Stack>
          </Paper>
        )}
      </Modal>

      {/* View Document Modal */}
      <Modal
        opened={viewDocumentModalOpened}
        onClose={closeViewDocumentModal}
        title="View Document"
        size="lg"
        centered
      >
        {selectedDocument ? (
          selectedDocument.endsWith(".pdf") ? (
            <iframe
              src={selectedDocument}
              style={{ width: "100%", height: "500px" }}
              title="Document Preview"
            />
          ) : (
            <Image
              src={selectedDocument}
              alt="Document"
              radius="md"
              fit="contain"
              maw={500}
            />
          )
        ) : (
          <Text>No document available.</Text>
        )}
      </Modal>

      {/* Edit Modal */}
      <Modal
        opened={editModalOpened}
        onClose={closeEditModal}
        title="Edit Vehicle Disposal"
        size="xl"
        centered
      >
        {currentEditData && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSaveChanges();
            }}
          >
            <Grid gutter="md">
              <Grid.Col span={{ base: 12, md: 6 }}>
                <TextInput
                  label="Vehicle Number"
                  value={currentEditData.vehicleAcquisitionDisposal.vehicleNumber}
                  disabled
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, md: 6 }}>
                <TextInput
                  label="Vehicle Name"
                  value={currentEditData.vehicleAcquisitionDisposal.vehicleName}
                  disabled
                />
              </Grid.Col>
              <Grid.Col span={12}>
                <Group grow>
                  <TextInput
                    label="Email"
                    required
                    value={currentEditData.email || ""}
                    onChange={(e) =>
                      setCurrentEditData((prev) => ({
                        ...prev,
                        email: e.target.value,
                      }))
                    }
                  />
                  <Button
                    variant="outline"
                    mt={22}
                    onClick={handleSendOtp}
                    disabled={!currentEditData.email}
                  >
                    Send OTP
                  </Button>
                  <TextInput
                    label="Enter OTP"
                    placeholder="Enter the OTP"
                    value={currentEditData.otp || ""}
                    onChange={(e) =>
                      setCurrentEditData((prev) => ({
                        ...prev,
                        otp: e.target.value,
                      }))
                    }
                  />
                  <Button
                    variant="light"
                    color="green"
                    mt={22}
                    onClick={handleVerifyOtp}
                    disabled={!currentEditData.email || !currentEditData.otp}
                  >
                    Verify OTP
                  </Button>
                </Group>
              </Grid.Col>
              <Grid.Col span={{ base: 12, md: 6 }}>
                <TextInput
                  label="Vehicle Type"
                  value={currentEditData.vehicleAcquisitionDisposal.vehicleType}
                  disabled
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, md: 6 }}>
                <TextInput
                  label="Disposal Date"
                  type="date"
                  value={currentEditData.disposalDate}
                  onChange={(e) =>
                    setCurrentEditData((prev) => ({
                      ...prev,
                      disposalDate: e.target.value,
                    }))
                  }
                  required
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, md: 6 }}>
                <TextInput
                  label="Selling Price"
                  type="number"
                  value={currentEditData.sellingPrice}
                  onChange={(e) =>
                    setCurrentEditData((prev) => ({
                      ...prev,
                      sellingPrice: e.target.value,
                    }))
                  }
                  required
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, md: 6 }}>
                <TextInput
                  label="Vendor Name"
                  value={currentEditData.vendorName}
                  onChange={(e) =>
                    setCurrentEditData((prev) => ({
                      ...prev,
                      vendorName: e.target.value,
                    }))
                  }
                  required
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, md: 6 }}>
                <TextInput
                  label="Disposal Reason"
                  value={currentEditData.disposalReason}
                  onChange={(e) =>
                    setCurrentEditData((prev) => ({
                      ...prev,
                      disposalReason: e.target.value,
                    }))
                  }
                  required
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, md: 6 }}>
                <FileInput
                  label="Upload Disposal Document"
                  placeholder={
                    currentEditData.document && typeof currentEditData.document === 'string'
                      ? currentEditData.document.split("/").pop().split("?")[0]
                      : "Choose a File"
                  }
                  value={currentEditData.disposalDocument instanceof File ? currentEditData.disposalDocument : null}
                  onChange={(file) =>
                    setCurrentEditData((prev) => ({
                      ...prev,
                      disposalDocument: file,
                    }))
                  }
                  accept="application/pdf,image/*"
                />
              </Grid.Col>
            </Grid>
            <Button
              mt="md"
              type="submit"
              variant="filled"
              disabled={!isOtpVerified}
              loading={loading}
            >
              Save Changes
            </Button>
          </form>
        )}
      </Modal>
    </Paper>
  );
};

export default VehicleDisposalTable;