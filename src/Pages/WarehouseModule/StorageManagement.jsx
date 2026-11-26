import { useState, useEffect } from "react";
import {
  Table,
  Button,
  Select,
  TextInput,
  Modal,
  Group,
  Badge,
  Container,
  Title,
  Card,
  ScrollArea,
  Stack,
  SimpleGrid,
  Text,
  Flex,
  Tooltip,
  ActionIcon,
  Pagination,
  Center,
  Image,
  Grid,
  Anchor,
  Divider,
  Tabs,
} from "@mantine/core";
import {
  IconArrowLeft,
  IconCalendar,
  IconCheck,
  IconClipboardCheck,
  IconCube,
  IconEdit,
  IconEye,
  IconInfoCircle,
  IconPackage,
  IconTrash,
  IconTruck,
  IconUser,
  IconX,
} from "@tabler/icons-react";
import AddProduct from "../../Components/Forms/AddProduct/AddProduct";
import DriverViewForm from "../../Components/Forms/DriverManagementForm/DriverViewForm";
import PageHeader from "../../Components/PageHeader/PageHeader";
import EditProduct from "../../Components/Forms/AddProduct/EditProductForm";
import { notifications } from "@mantine/notifications";

// Priority badge function
const priorityBadge = (priority) => {
  const colors = {
    High: "red",
    Medium: "yellow",
    Low: "green",
  };
  return <Badge color={colors[priority] || "gray"}>{priority || "N/A"}</Badge>;
};
import { jwtDecode } from 'jwt-decode';
export default function StorageManagement() {
  const [requests, setRequests] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [page, setPage] = useState(1);
  const [invPage, setInvPage] = useState(1);
  const itemsPerPage = 5;
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [viewProduct, setViewProduct] = useState(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);


  const token = localStorage.getItem('authToken');
  useEffect(() => {

    try {
      const decoded = jwtDecode(token);
      // Store userId in localStorage
      localStorage.setItem('userId', decoded.userId);
      localStorage.setItem('role', decoded.role);
    } catch (error) {
      console.error('Invalid token', error);
    }
  }, []);
  
  const wareHouseUserId = localStorage.getItem('userId');
  const handleDeleteClick = (item) => {
    setProductToDelete(item);
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!productToDelete) return;

    try {
      const response = await fetch(`http://localhost:9090/warehouse/products/${productToDelete.id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        notifications.show({
          position: 'top-right',
          message: 'Product Deleted Successfully! 🌟',
        });
        fetchProducts();
      } else {
        throw new Error('Failed to delete');
      }
    } catch (error) {
      console.error('Error deleting:', error);
      notifications.show({
        position: 'top-right',
        message: 'Failed to delete Product. Please try again.',
      });
    } finally {
      setDeleteModalOpen(false);
      setProductToDelete(null);
    }
  };

  const warehouseID = 1;

  // Fetch requests from API
  const fetchRequests = async () => {
    try {
      const response = await fetch(`http://localhost:9090/warehouse-request/${wareHouseUserId}/manager`);
      if (!response.ok) {
        throw new Error("Failed to fetch requests");
      }
      const data = await response.json();
      const mappedData = data.map((request) => ({
        requestId: `REQ${request.id.toString().padStart(3, '0')}`,
        id: request.id,
        date: request.date.split('T')[0],
        carrierName: request.carrierName,
        carrierContact: request.carrierContact,
        carrieremail: request.carrierEmail,
        vehicleType: request.vehicleType || "N/A",
        vehicleLicense: request.vehicleLicense || "N/A",
        materialName: request.materialDetails[0]?.materialType || "Unknown",
        materialType: request.materialDetails[0]?.materialType || "Unknown",
        materialQuantity: request.materialDetails[0]?.materialQuantity || 0,
        materialCategory: request.materialDetails[0]?.materialCategory || "N/A",
        materialWeight: request.materialDetails[0]?.materialWeight || "N/A",
        unitOfMeasurement: request.materialDetails[0]?.unitOfMeasurement || "N/A",
        materialPackaging: request.materialDetails[0]?.materialPackagingType || "N/A",
        materialCondition: request.materialDetails[0]?.materialCondition || "N/A",
        temperatureRequirements: request.materialDetails[0]?.temperatureRequirements || "N/A",
        hazardousMaterial: request.materialDetails[0]?.hazardousMaterial || false,
        priority: request.materialDetails[0]?.priority || "Medium",
        shipmentStatus: request.status,
        managerName: request.managerName,
        managerPhoneno: request.managerPhoneNo,
        manageremail: request.managerEmail,
        managerdesignation: request.managerDesignation,
      }));
      setRequests(mappedData);
    } catch (error) {
      console.error("Error fetching requests:", error);
      setRequests([]);
    }
  };

  // Fetch products from API
  const fetchProducts = async () => {
    try {
      const response = await fetch(
        `http://localhost:9090/warehouse/products/warehouse/${warehouseID}`
      );
      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }
      const data = await response.json();
      const mappedData = data.map((product) => ({
        id: product.id?.toString() || "",
        name: product.materialName || "Unknown",
        type: product.type,
        category: product.productCategory || "Uncategorized",
        location: `${product.aisle || "N/A"}, ${product.rackNumber || "N/A"}, ${product.binLocation || "N/A"}`,
        quantity: product.quantity || 0,
        priority: product.priority || '',
        dimensions: product.dimensions || '',
        weightPerUnit: product.weightPerUnit || '',
        totalMaterialWeight: product.weight || '',
        packagingType: product.packagingType || '',
        dateAdded: product.manufacturingDate || "",
        supplierName: product.supplierName || "Unknown",
        status: product.quantity <= (product.reorderLevel || 0) ? "Low Stock" : "In Stock",
        description: product.materialDescription || "",
        brand: product.electronicsDetails?.brandName || "N/A",
        unit: product.unitOfMeasurement || "",
        expiryDate: product.expiryDate || "",
        reorderLevel: product.reorderLevel || 0,
        costPrice: product.costPrice || 0,
        warehouse: product.warehouseName || "",
        binLocation: product.binLocation || "",
        rackNumber: product.rackNumber || "",
        aisle: product.aisle || "",
        zoneType: product.zoneType || "",
        supplierContact: product.supplierContact || "",
        poNumber: product.purchaseOrderNumber || "",
        batchNumber: product.batchNumber || "",
        weight: product.totalWeight || 0,
        manufacturingDate: product.manufacturingDate || "",
        fragileDetails: product.fragileDetails || {
          itemName: "",
          goodsType: "",
          materialSensitivity: "",
          breakageRiskLevel: "",
        },
        perishableDetails: product.perishableDetails || {
          itemName: "",
          goodsType: "",
          expirationDate: "",
          shelfLifeDays: "",
          storageCondition: "",
          sensitivityLevel: "",
        },
        electronicsDetails: product.electronicsDetails || {
          itemName: "",
          goodsType: "",
          brandName: "",
          modelNumber: "",
          serialNumber: "",
          powerRequirement: "",
          batteryType: "",
          batteryCapacity: "",
        },
        chemicalDetails: product.chemicalDetails || {
          itemName: "",
          goodsType: "",
          casNumber: "",
          unNumber: "",
          hazardClass: "",
          chemicalComposition: "",
          physicalState: "",
          purityLevel: "",
          pHValue: "",
          flashPoint: "",
          boilingPoint: "",
          meltingPoint: "",
          density: "",
        },
        liquidProductDetails: product.liquidProductDetails || {
          itemName: "",
          goodsType: "",
          viscosityLevel: "",
          density: "",
          pHLevel: "",
          flashPoint: "",
          boilingPoint: "",
          meltingFreezingPoint: "",
          evaporationRate: "",
          odorLevel: "",
        },
        solidDetails: product.solidDetails || {
          itemName: "",
          goodsType: "",
          physicalForm: "",
          density: "",
          meltingPoint: "",
          boilingPoint: "",
          hardnessLevel: "",
          electricalConductivity: "",
          thermalConductivity: "",
          magneticProperties: "",
          corrosionResistance: "",
        },
      }));
      setInventory(mappedData);
    } catch (error) {
      console.error("Error fetching products:", error);
      setInventory([]);
    }
  };

  useEffect(() => {
    fetchRequests();
    fetchProducts();
  }, [warehouseID]);

  const handleEditProduct = (product) => {
    setSelectedProduct(product);
    setEditModalOpen(true);
  };

  const handleSaveProduct = () => {
    setInventory((prev) =>
      prev.map((item) =>
        item.id === selectedProduct.id ? selectedProduct : item
      )
    );
    setEditModalOpen(false);
  };

  const paginatedRequests = requests.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );
  const paginatedInventory = inventory.slice(
    (invPage - 1) * itemsPerPage,
    invPage * itemsPerPage
  );

  const handleAction = (id, quantity) => {
    setRequests((prev) =>
      prev.map((req) => (req.id === id ? { ...req, quantity } : req))
    );
    setModalOpen(false);
  };

  const openModal = (request) => {
    setSelectedRequest(request);
    setModalOpen(true);
  };

  const updateStatus = async (newStatus) => {
    try {
      const response = await fetch(`http://localhost:9090/warehouse-request/${selectedRequest.id}/confirm`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error('Failed to confirm request');
      }

      // Update local state
      setRequests(
        requests.map((req) =>
          req.id === selectedRequest.id ? { ...req, shipmentStatus: newStatus } : req
        )
      );
      setSelectedRequest(null); // Close the request details view
      notifications.show({
        position: 'top-right',
        message: 'Request Confirmed Successfully! 🌟',
      });

      // Optionally refresh the requests list
      fetchRequests();
    } catch (error) {
      console.error('Error confirming request:', error);
      notifications.show({
        position: 'top-right',
        message: 'Failed to confirm request. Please try again.',
      });
    }
  };

  return (
    <Container w="100%" fluid style={{ marginTop: "30px", width: "100%" }}>
      <PageHeader title="Storage Management" withActions={true} />
      {!selectedRequest && (
        <Card shadow="sm" padding="lg" mb="lg" withBorder mt={40}>
          <Title order={3} mb="md">
            Stock Verification Requests
          </Title>
          <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
            <TextInput
              placeholder="Search requests..."
              value={search}
              style={{ flex: 1 }}
            />
            <Select
              data={[
                { value: "newest", label: "Newest" },
                { value: "oldest", label: "Oldest" },
                { value: "datewise", label: "Date-wise" },
                { value: "atoz", label: "A to Z" },
              ]}
              placeholder="Sort By"
            />
          </div>
          <ScrollArea>
            <Table striped highlightOnHover withTableBorder withColumnBorders>
              <Table.Thead>
                <Table.Tr>
                  {[
                    "Request ID",
                    "Date",
                    "Shipper Name",
                    "Product name",
                    "Quantity",
                    "Priority",
                    "Status",
                    "Action",
                  ].map((header) => (
                    <Table.Th
                      key={header}
                      style={{
                        fontWeight: "bold",
                        padding: "10px",
                        fontSize: "16px",
                      }}
                    >
                      {header}
                    </Table.Th>
                  ))}
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {paginatedRequests.map((request) => (
                  <Table.Tr key={request.id}>
                    <Table.Td>{request.requestId}</Table.Td>
                    <Table.Td>{request.date}</Table.Td>
                    <Table.Td>{request.managerName}</Table.Td>
                    <Table.Td>{request.materialName}</Table.Td>
                    <Table.Td>{request.materialQuantity}</Table.Td>
                    <Table.Td>{priorityBadge(request.priority)}</Table.Td>
                    <Table.Td>{request.shipmentStatus}</Table.Td>
                    <Table.Td>
                      {request.shipmentStatus === "CONFIRMED" ? (
                        <Tooltip
                          label="View Request"
                          position="top"
                          arrowOffset={50}
                          arrowSize={6}
                          withArrow
                        >
                          <Button onClick={() => setSelectedRequest(request)}>
                            View
                          </Button>
                        </Tooltip>
                      ) : (
                        <Tooltip
                          label="Confirm Request"
                          position="top"
                          arrowOffset={50}
                          arrowSize={6}
                          withArrow
                        >
                          <Button onClick={() => setSelectedRequest(request)}>
                            Confirm
                          </Button>
                        </Tooltip>
                      )}
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </ScrollArea>
          <Center>
            <Pagination
              page={page}
              onChange={setPage}
              total={Math.ceil(requests.length / itemsPerPage)}
              mt="md"
            />
          </Center>
        </Card>
      )}

      {!selectedRequest && (
        <Card withBorder padding="lg" mb={10}>
          <Flex justify={"space-between"}>
            <Title order={3} mb="md">
              Products & Stock Management
            </Title>
            <AddProduct update={fetchProducts} />
          </Flex>
          <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
            <TextInput
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ flex: 1 }}
            />
            <Select
              data={[
                { value: "newest", label: "Newest" },
                { value: "oldest", label: "Oldest" },
                { value: "datewise", label: "Date-wise" },
                { value: "atoz", label: "A to Z" },
              ]}
              placeholder="Sort By"
            />
          </div>
          <ScrollArea>
            <Table striped highlightOnHover withTableBorder withColumnBorders>
              <Table.Thead>
                <Table.Tr>
                  {[
                    "Product ID",
                    "Product Name",
                    "Current Stock Quantity",
                    "Location",
                    "Last Updated Date",
                    "Stock Status",
                    "Action",
                  ].map((header) => (
                    <Table.Th
                      key={header}
                      style={{
                        fontWeight: "bold",
                        padding: "10px",
                        fontSize: "16px",
                      }}
                    >
                      {header}
                    </Table.Th>
                  ))}
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {paginatedInventory.map((item) => (
                  <Table.Tr key={item.id}>
                    <Table.Td>{item.id}</Table.Td>
                    <Table.Td>{item.name}</Table.Td>
                    <Table.Td>{item.quantity}</Table.Td>
                    <Table.Td>{item.location}</Table.Td>
                    <Table.Td>{item.dateAdded}</Table.Td>
                    <Table.Td>
                      <Badge
                        color={
                          item.status === "In Stock"
                            ? "green"
                            : item.status === "Low Stock"
                              ? "yellow"
                              : "red"
                        }
                      >
                        {item.status}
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
                            onClick={() => handleEditProduct(item)}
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
                            onClick={() => {
                              setViewProduct(item);
                              setViewModalOpen(true);
                            }}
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
                          <ActionIcon size={30} color="red" variant="light" onClick={() => handleDeleteClick(item)}>
                            <IconTrash stroke={2} />
                          </ActionIcon>
                        </Tooltip>
                      </Group>
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </ScrollArea>
          <Center>
            <Pagination
              page={invPage}
              onChange={setInvPage}
              total={Math.ceil(inventory.length / itemsPerPage)}
              mt="md"
            />
          </Center>
        </Card>
      )}

      <Modal
        opened={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Confirm Deletion"
        centered
      >
        <p>Are you sure you want to delete <strong>{productToDelete?.name}</strong>?</p>
        <Group position="right" mt="md">
          <Button variant="default" onClick={() => setDeleteModalOpen(false)}>Cancel</Button>
          <Button color="red" onClick={confirmDelete}>Delete</Button>
        </Group>
      </Modal>

      <Modal
        opened={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Confirm Action"
      >
        <p>
          Are you sure you want to{" "}
          {selectedRequest?.status === "Pending"
            ? "approve or reject"
            : "update"}{" "}
          this request?
        </p>
        <Group position="right">
          <Button
            color="green"
            onClick={() => handleAction(selectedRequest.id, "Approved")}
          >
            Accept
          </Button>
          <Button
            color="red"
            onClick={() => handleAction(selectedRequest.id, "Rejected")}
          >
            Reject
          </Button>
        </Group>
      </Modal>

      {selectedRequest && (
        <Card
          mt={40}
          withBorder
          padding="xl"
          style={{
            margin: "0 auto",
          }}
        >
          <Stack spacing="lg">
            <Group position="apart" align="center" justify="space-between">
              <Title order={3} style={{ color: "#1d4ed8" }}>
                <IconInfoCircle style={{ marginRight: 8 }} />
                Request Details
              </Title>
              <Badge size="lg" variant="light">
                ID: {selectedRequest.requestId}
              </Badge>
            </Group>
            <Text size="sm">
              <IconCalendar style={{ marginRight: 8 }} />
              {selectedRequest.date}
            </Text>
            <Card withBorder p="md" mt={"md"}>
              <Title order={4} style={{ marginBottom: 12 }}>
                <IconTruck style={{ marginRight: 8 }} />
                Carrier Information
              </Title>
              <SimpleGrid cols={2} spacing="sm">
                <Text><strong>Name<br /></strong> {selectedRequest.carrierName}</Text>
                <Text><strong>Contact<br /></strong> {selectedRequest.carrierContact}</Text>
                <Text><strong>Email<br /></strong> {selectedRequest.carrieremail}</Text>
                <Text><strong>Vehicle<br /></strong> {selectedRequest.vehicleType}</Text>
                <Text><strong>License<br /></strong> {selectedRequest.vehicleLicense}</Text>
              </SimpleGrid>
            </Card>
            <Card withBorder p="md" mt={"md"}>
              <Title order={4} style={{ marginBottom: 12 }}>
                <IconPackage style={{ marginRight: 8 }} />
                Material Information
              </Title>
              <hr style={{ border: '1px solid #d1d5db', margin: '16px 0' }} />
              <Title order={5} style={{ color: "#4b5563" }}>Product 1 :</Title>
              <SimpleGrid cols={2} spacing="sm">
                <Text><strong>Name<br /></strong> {selectedRequest.materialName}</Text>
                <Text><strong>Type<br /></strong> {selectedRequest.materialType}</Text>
                <Text><strong>Category<br /></strong> {selectedRequest.materialCategory}</Text>
                <Text><strong>Weight<br /></strong> {selectedRequest.materialWeight} {selectedRequest.unitOfMeasurement}</Text>
                <Text><strong>Packaging<br /></strong> {selectedRequest.materialPackaging}</Text>
                <Text><strong>Condition<br /></strong> {selectedRequest.materialCondition}</Text>
                <Text><strong>Temp<br /></strong> {selectedRequest.temperatureRequirements}</Text>
                <Text>
                  <strong>Hazardous<br /></strong>
                  <Badge color={selectedRequest.hazardousMaterial ? "red" : "green"} ml={4}>
                    {selectedRequest.hazardousMaterial ? "Yes" : "No"}
                  </Badge>
                </Text>
                <Text><strong>Status </strong> <br />{selectedRequest.shipmentStatus} </Text>
              </SimpleGrid>
            </Card>
            <Card withBorder p="md" mt={"md"}>
              <Title order={4} style={{ marginBottom: 12 }}>
                <IconUser style={{ marginRight: 8 }} />
                Manager Details
              </Title>
              <SimpleGrid cols={2} spacing="sm">
                <Text><strong>Name<br /></strong> {selectedRequest.managerName}</Text>
                <Text><strong>Phone<br /></strong> {selectedRequest.managerPhoneno}</Text>
                <Text><strong>Email<br /></strong> {selectedRequest.manageremail}</Text>
                <Text><strong>Role<br /></strong> {selectedRequest.managerdesignation}</Text>
              </SimpleGrid>
            </Card>
            <Group position="right" mt="md">
              {selectedRequest.shipmentStatus === "CONFIRMED" || (
                <Button
                  leftIcon={<IconCheck />}
                  color="green"
                  variant="light"
                  onClick={() => {
                    updateStatus("CONFIRMED");
                  }}
                  style={{ transition: "all 0.2s" }}
                >
                  Confirm
                </Button>
              )}
              <Button
                leftIcon={<IconX />}
                color="gray"
                variant="light"
                onClick={() => setSelectedRequest(null)}
                style={{ transition: "all 0.2s" }}
              >
                Close
              </Button>
            </Group>
          </Stack>
        </Card>
      )}

      <Modal
        opened={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        title="Edit Product"
        centered
        size="xl"
      >
        {editModalOpen && selectedProduct && (
          <EditProduct
            productId={selectedProduct.id}
            productData={selectedProduct}
            setFormData={setSelectedProduct}
            onSave={handleSaveProduct}
            onCancel={() => setEditModalOpen(false)}
            update={fetchProducts}
          />
        )}
      </Modal>

      <Modal
        opened={viewModalOpen}
        onClose={() => setViewModalOpen(false)}
        title={<Title order={3}>Product Details</Title>}
        size="xl"
        radius="md"
      >
        <Container size="lg" h={"100vh"}>
          <Card withBorder radius="md" shadow="sm" padding="lg" mb="md">
            <Grid align="center">
              <Grid.Col span={{ base: 12, md: 10 }}>
                <Title order={3}>{viewProduct?.name}</Title>
                <Text size="sm" color="dimmed" mt={4}>
                  <b>Product ID:</b> {viewProduct?.id}
                </Text>
                <Text size="sm" mt={4}>
                  {viewProduct?.description}
                </Text>
                <Flex mt="sm" gap="md" wrap="wrap">
                  <Text size="sm"><b>Brand/Manufacturer:</b> {viewProduct?.brand}</Text>
                  <Text size="sm"><b>Category: </b> {viewProduct?.category}</Text>
                  <Text size="sm"><b>Quantity: </b> {viewProduct?.quantity}</Text>
                  <Text size="sm"><b>Expiry Date:</b> {viewProduct?.expiryDate}</Text>
                  <Text size="sm"><b>Reorder Level:</b> {viewProduct?.reorderLevel}</Text>
                  <Text size="sm"><b>Cost Price:</b> ₹{viewProduct?.costPrice}</Text>
                </Flex>
              </Grid.Col>
            </Grid>
          </Card>
          <Tabs defaultValue="productDetails" variant="outline" radius="md">
            <Tabs.List>
              <Tabs.Tab value="productDetails">Product Details</Tabs.Tab>
              <Tabs.Tab value="location">Location</Tabs.Tab>
              <Tabs.Tab value="supplier">Supplier</Tabs.Tab>
            </Tabs.List>
            <Tabs.Panel value="productDetails" pt="md">
              <Grid>
                <Grid.Col md={6}>
                  <Title order={5} mb="sm">Basic Information</Title>
                  <Text><b>Product ID:</b> {viewProduct?.id}</Text>
                  <Text><b>Product Name:</b> {viewProduct?.name}</Text>
                  <Text><b>Category:</b> {viewProduct?.category}</Text>
                  <Text><b>Brand/Manufacturer:</b> {viewProduct?.brand}</Text>
                  <Text><b>Description:</b> {viewProduct?.description}</Text>
                  <Divider my="sm" />
                  <Title order={5} mt="sm">Dates & Thresholds</Title>
                  <Text><b>Manufacturing Date:</b> {viewProduct?.manufacturingDate}</Text>
                  <Text><b>Expiry Date:</b> {viewProduct?.expiryDate}</Text>
                  <Text><b>Reorder Level:</b> {viewProduct?.reorderLevel}</Text>
                  <Divider my="sm" />
                  <Title order={5} mb="sm">Inventory Details</Title>
                  <Text><b>Quantity:</b> {viewProduct?.quantity}</Text>
                  <Text><b>Unit of Measure:</b> {viewProduct?.unit}</Text>
                  <Text><b>Batch Number:</b> {viewProduct?.batchNumber}</Text>
                  <Text><b>Weight (kg):</b> {viewProduct?.weight} {viewProduct?.unit}</Text>
                  <Text><b>Cost Price:</b> ₹{viewProduct?.costPrice}</Text>
                </Grid.Col>
              </Grid>
            </Tabs.Panel>
            <Tabs.Panel value="location" pt="md">
              <Text><b>Warehouse Name:</b> {viewProduct?.warehouse}</Text>
              <Text><b>Bin Location:</b> {viewProduct?.binLocation}</Text>
              <Text><b>Rack Number:</b> {viewProduct?.rackNumber}</Text>
              <Text><b>Aisle:</b> {viewProduct?.aisle}</Text>
              <Text><b>Zone Type:</b> {viewProduct?.zoneType}</Text>
            </Tabs.Panel>
            <Tabs.Panel value="supplier" pt="md">
              <Text><b>Supplier Name:</b> {viewProduct?.supplierName}</Text>
              <Text><b>Supplier Contact:</b> {viewProduct?.supplierContact}</Text>
              <Text><b>Purchase Order Number:</b> {viewProduct?.poNumber}</Text>
            </Tabs.Panel>
          </Tabs>
        </Container>
      </Modal>
    </Container>
  );
}