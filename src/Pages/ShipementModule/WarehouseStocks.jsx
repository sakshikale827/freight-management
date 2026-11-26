import React, { useState, useEffect } from "react";
import {
  Table,
  Badge,
  ScrollArea,
  Container,
  Button,
  Title,
  Card,
  Center,
  Pagination,
  TextInput,
  Select,
  Tooltip,
  ActionIcon,
  Modal,
  Grid,
  Image,
  Flex,
  Tabs,
  Divider,
  Text,
} from "@mantine/core";
import WareHouseStockDetails from "../../Components/Forms/ShipperModule/WareHouseStockDetails";
import PageHeader from "../../Components/PageHeader/PageHeader";
import { useNavigate } from "react-router-dom";
import { IconEye } from "@tabler/icons-react";
import axios from "axios";



const WarehouseStockTable = () => {
  const [requests, setRequests] = useState([]);
  const [inventoryData, setInventoryData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [viewProduct, setViewProduct] = useState(null);
  const pageSize = 5; // Number of rows per page for the second table
  const [page, setPage] = useState(1);
  const itemsPerPage = 5; // For the first table
  const [requestSearch, setRequestSearch] = useState("");
  const [inventorySearch, setInventorySearch] = useState("");
  const [requestFilter, setRequestFilter] = useState("newest");
  const [inventoryFilter, setInventoryFilter] = useState("newest");
  const navigate = useNavigate();

  console.log(requests);

  const shipperId = localStorage.getItem('userId');
  const token = localStorage.getItem('authToken');
  const fetchRequestData = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `http://localhost:9090/warehouse-request/shipper/${shipperId}`
      );
      setRequests(response.data);
    } catch (error) {
      console.error("Error fetching request data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequestData();
  }, []);
  // Fetch inventory data from the API

  useEffect(() => {
    const fetchInventoryData = async () => {
      setLoading(true);
      try {
        const response = await axios.get(
          `http://localhost:9090/warehouse/products/shipper`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setInventoryData(response.data);
      } catch (error) {
        console.error("Error fetching inventory data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchInventoryData();
  }, []);

  const handleViewProduct = async (item) => {

    try {
      const response = await axios.get(`http://localhost:9090/warehouse/products/${item.id}`, {
      });
      setViewProduct(response.data); // populate modal
      setViewModalOpen(true);        // open modal
    } catch (error) {
      console.error("Error fetching product details:", error);
    }
  };

  // Sorting logic for requests
  const sortedRequests = [...requests].sort((a, b) => {
    switch (requestFilter) {
      case "newest":
        return new Date(b.date) - new Date(a.date);
      case "oldest":
        return new Date(a.date) - new Date(b.date);
      case "datewise":
        return new Date(a.expectedDeliveryDate) - new Date(b.expectedDeliveryDate);
      case "atoz":
        return a.managerName.localeCompare(b.managerName);
      default:
        return 0;
    }
  });

  // Sorting logic for inventory
  const sortedInventory = [...inventoryData].sort((a, b) => {
    switch (inventoryFilter) {
      case "newest":
        return new Date(b.manufacturingDate) - new Date(a.manufacturingDate);
      case "oldest":
        return new Date(a.manufacturingDate) - new Date(b.manufacturingDate);
      case "datewise":
        return new Date(a.expiryDate) - new Date(b.expiryDate);
      case "atoz":
        return a.materialName.localeCompare(b.materialName);
      default:
        return 0;
    }
  });


  // Filter requests based on search query
  const filteredRequests = sortedRequests.filter((request) =>
    request.managerName.toLowerCase().includes(requestSearch.toLowerCase())
  );

  // Paginate requests
  const totalRequestPages = Math.ceil(filteredRequests.length / itemsPerPage);
  const paginatedRequests = filteredRequests.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  // Filter inventory based on search query
  // Filter inventory
  const filteredInventory = sortedInventory.filter((item) =>
    item.materialName.toLowerCase().includes(inventorySearch.toLowerCase()) ||
    item.warehouseName.toLowerCase().includes(inventorySearch.toLowerCase()) ||
    item.city.toLowerCase().includes(inventorySearch.toLowerCase()) ||
    item.state.toLowerCase().includes(inventorySearch.toLowerCase()) ||
    item.type.toLowerCase().includes(inventorySearch.toLowerCase())

  );

  // Paginate inventory data
  const totalPages = Math.ceil(filteredInventory.length / pageSize);
  const paginatedData = filteredInventory.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );


  // Handle confirm for requests
  const handleConfirm = (requestId) => {
    navigate(`/request/${requestId}`);
  };

  return (
    <Container w="100%" fluid style={{ marginTop: "30px", width: "100%" }}>
      <PageHeader title="Warehouse Stocks" withActions={true} />
      <WareHouseStockDetails shipperId={shipperId} update={fetchRequestData} />

      {/* First Table: Requests */}
      {/* Requests Table */}
      <Card shadow="sm" padding="lg" mb="lg" withBorder mt={40}>
        <Title order={3} mb="md">
          Requests
        </Title>
        <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
          <TextInput
            placeholder="Search requests..."
            value={requestSearch}
            onChange={(e) => setRequestSearch(e.currentTarget.value)}
            style={{ flex: 1 }}
          />
          <Select
            value={requestFilter}
            onChange={setRequestFilter}
            data={[
              { value: "newest", label: "Newest" },
              { value: "oldest", label: "Oldest" },
              { value: "datewise", label: "Delivery Date" },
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
                  "Manager Name",
                  "Pickup Date",
                  "Delivery Date",
                  "Product Name",
                  "Quantity",
                  "Priority",
                  "Status",
                  "Action",
                ].map((header) => (
                  <Table.Th
                    key={header}
                    style={{ fontWeight: "bold", padding: "10px", fontSize: "16px" }}
                  >
                    {header}
                  </Table.Th>
                ))}
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {loading ? (
                <Table.Tr>
                  <Table.Td colSpan={9}>Loading...</Table.Td>
                </Table.Tr>
              ) : paginatedRequests.length === 0 ? (
                <Table.Tr>
                  <Table.Td colSpan={9}>No requests found</Table.Td>
                </Table.Tr>
              ) : (
                paginatedRequests.map((request) => (
                  <Table.Tr key={request.id}>
                    <Table.Td>{request.id}</Table.Td>
                    <Table.Td>{request.managerName}</Table.Td>
                    <Table.Td>{request.expectedPickupDate}</Table.Td>
                    <Table.Td>{request.expectedDeliveryDate}</Table.Td>
                    <Table.Td>
                      {/* {request.materialDetails[0]?.fragileMaterialDetails?.fragileItemName || "N/A"} */}
                      {request.materialDetails[0]?.chemicalMaterialDetails?.chemicalName ||
                        request.materialDetails[0]?.electronicsMaterialDetails?.electronicItemName ||
                        request.materialDetails[0]?.fragileMaterialDetails?.fragileItemName ||
                        request.materialDetails[0]?.perishableMaterialDetails?.perishableItemName ||
                        request.materialDetails[0]?.liquidMaterial?.liquidItemName ||
                        request.materialDetails[0]?.solidMaterial?.solidItemName ||
                        "N/A"}
                    </Table.Td>
                    <Table.Td>
                      {request.materialDetails[0]?.materialQuantity || "N/A"}
                    </Table.Td>
                    <Table.Td>
                      {(request.materialDetails[0]?.priority)}
                    </Table.Td>
                    <Table.Td>
                      <Badge color="blue">{(request.status)}
                      </Badge>
                    </Table.Td>
                    <Table.Td>
                      <Tooltip
                        label="View Request"
                        position="top"
                        arrowOffset={50}
                        arrowSize={6}
                        withArrow
                      >
                        <ActionIcon
                          size={30}
                          variant="light"
                          onClick={() => handleConfirm(request.id)}
                        >
                          <IconEye stroke={2} />
                        </ActionIcon>
                      </Tooltip>
                    </Table.Td>
                  </Table.Tr>
                ))
              )}
            </Table.Tbody>
          </Table>
        </ScrollArea>
        <Center>
          <Pagination
            page={page}
            onChange={setPage}
            total={totalRequestPages}
            mt="md"
          />
        </Center>
      </Card>

      {/* Second Table: Inventory Management */}
      <Card shadow="sm" padding="lg" mt={"md"} withBorder>
        <Title order={3} mb="md">
          Inventory Management & Storage Details
        </Title>
        <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
          <TextInput
            placeholder="Search inventory..."
            value={inventorySearch}
            onChange={(e) => setInventorySearch(e.currentTarget.value)}
            style={{ flex: 1 }}
          />
          <Select
            value={inventoryFilter}
            onChange={setInventoryFilter}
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
                <Table.Th>Product ID</Table.Th>
                <Table.Th>Product Name</Table.Th>
                <Table.Th>Product Type</Table.Th>
                <Table.Th>Warehouse Name</Table.Th>
                <Table.Th>Warehouse Address</Table.Th>
                {/* <Table.Th>Description</Table.Th> */}
                <Table.Th>Quantity</Table.Th>
                <Table.Th>Last Updated Date</Table.Th>
                {/* <Table.Th>Stock Status</Table.Th> */}
                <Table.Th>Action</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {loading ? (
                <Table.Tr>
                  <Table.Td colSpan={8}>Loading...</Table.Td>
                </Table.Tr>
              ) : paginatedData.length === 0 ? (
                <Table.Tr>
                  <Table.Td colSpan={8}>No data available</Table.Td>
                </Table.Tr>
              ) : (
                paginatedData.map((item) => (
                  <Table.Tr key={item.id}>
                    <Table.Td>{item.id}</Table.Td>
                    <Table.Td>{item.materialName || 'N/A'}</Table.Td>
                    <Table.Td>{item.type}</Table.Td>
                    <Table.Td>{item.warehouseName}</Table.Td>
                    <Table.Td>{`${item.city}, ${item.state}, India – ${item.pinCode}`}</Table.Td>
                    {/* <Table.Td>{item.materialDescription || 'No description'}</Table.Td> */}
                    <Table.Td>{item.quntities}</Table.Td>
                    <Table.Td>{item.updatedAt || 'N/A'}</Table.Td>
                    {/* <Table.Td>{getStatusBadge(item.quantity, item.reorderLevel)}</Table.Td> */}
                    <Table.Td>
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
                          onClick={() => handleViewProduct(item)}
                        >
                          <IconEye stroke={2} />
                        </ActionIcon>
                      </Tooltip>
                    </Table.Td>
                  </Table.Tr>
                ))
              )}
            </Table.Tbody>
          </Table>
        </ScrollArea>
        <Center>
          <Pagination
            mt="md"
            total={totalPages}
            page={currentPage}
            onChange={setCurrentPage}
            position="center"
          />
        </Center>
      </Card>

      {/* View Product Modal */}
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
                  <Text size="sm"><b>Category: </b> {viewProduct?.productCategory}</Text>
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
                  <Text><b>Product Name:</b> {viewProduct?.materialName}</Text>
                  <Text><b>Category:</b> {viewProduct?.productCategory}</Text>
                  <Text><b>Brand/Manufacturer:</b> {viewProduct?.brand}</Text>
                  <Text><b>Description:</b> {viewProduct?.materialDescription}</Text>
                  <Divider my="sm" />
                  <Title order={5} mt="sm">Dates & Thresholds</Title>
                  <Text><b>Manufacturing Date:</b> {viewProduct?.manufacturingDate}</Text>
                  <Text><b>Expiry Date:</b> {viewProduct?.expiryDate}</Text>
                  <Text><b>Reorder Level:</b> {viewProduct?.reorderLevel}</Text>
                  <Divider my="sm" />
                  <Title order={5} mb="sm">Inventory Details</Title>
                  <Text><b>Quantity:</b> {viewProduct?.quantity}</Text>
                  <Text><b>Unit of Measure:</b> {viewProduct?.unitOfMeasurement}</Text>
                  <Text><b>Batch Number:</b> {viewProduct?.batchNumber}</Text>
                  <Text><b>Weight (kg):</b> {viewProduct?.weightPerUnit} {viewProduct?.unit}</Text>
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
              <Text><b>Purchase Order Number:</b> {viewProduct?.purchaseOrderNumber}</Text>
            </Tabs.Panel>
          </Tabs>
        </Container>
      </Modal>
    </Container>
  );
};

export default WarehouseStockTable;