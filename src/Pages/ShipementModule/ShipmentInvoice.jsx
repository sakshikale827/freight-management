import {
  Button,
  Container,
  Flex,
  Title,
  Group,
  ScrollArea,
  Table,
  Text,
  TextInput,
  UnstyledButton,
  Badge,
  ActionIcon,
  Tooltip,
  Pagination,
} from "@mantine/core";
import { Drawer } from "@mantine/core";
import React, { useEffect, useState } from "react";
import {
  IconChevronDown,
  IconChevronUp,
  IconSearch,
  IconSelector,
  IconEye,
  IconDownload,
} from "@tabler/icons-react";
import PageHeader from "../../Components/PageHeader/PageHeader";
import ShipperInvoiceForm from "../../Components/Forms/ShipperModule/ShipperInvoiceForm";
import DownloadShipperInvoice from "../../Components/Forms/ShipperModule/DownloadShipperInvoice";
import { IconTrash } from "@tabler/icons-react";
import { notifications } from "@mantine/notifications";


function Th({ children, onSort }) {
  return (
    <Table.Th>
      <UnstyledButton onClick={onSort}>
        <Group justify="space-between">
          <Text fw={600} fz="sm">
            {children}
          </Text>
        </Group>
      </UnstyledButton>
    </Table.Th>
  );
}
export default function ShipmentInvoice() {
  const [modalOpened, setModalOpened] = useState(false);
  const [search, setSearch] = useState("");
  const [data, setData] = useState([]); // Replaces static data
  const [shipperId, setShipperId] = useState(null);
  // Store token globally in this file
  const token = localStorage.getItem('authToken');
  // const shipperId = localStorage.getItem('userId');
  // ✅ Fetch data from API on component mount
  const [activePage, setActivePage] = useState(1);
  const recordsPerPage = 8;

  const filteredData = data.filter((invoice) =>
    invoice.customerName?.toLowerCase().includes(search.toLowerCase()) ||
    invoice.customerContact?.toLowerCase().includes(search.toLowerCase()) ||
    String(invoice.id).includes(search)
  );

  // Calculate paginated records
  const paginatedData = filteredData.slice(
    (activePage - 1) * recordsPerPage,
    activePage * recordsPerPage
  );

  const fetchInvoices = () => {
    fetch("http://localhost:9090/invoices/shipper", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch invoices");
        return res.json();
      })
      .then((invoices) => {
        console.log("📦 Invoices fetched from API:", invoices);
        setData(invoices);
        if (invoices.length > 0) {
          setShipperId(invoices[0].shipperId);
        }
      })
      .catch((err) => console.error("❌ Error fetching invoices:", err));
  };

  useEffect(() => {
    fetchInvoices();
  }, []);
  console.log(data);
  // const getStatusBadge = (status) => {
  //   switch (status) {
  //     case "Pending":
  //       return <Badge color="yellow">Pending</Badge>;
  //     case "Paid":
  //       return <Badge color="green">Paid</Badge>;
  //     case "Overdue":
  //       return <Badge color="red">Overdue</Badge>;
  //     default:
  //       return <Badge>Unknown</Badge>;
  //   }
  // };
  const handleDeleteInvoice = (invoiceId) => {
    if (window.confirm("Are you sure you want to delete this invoice?")) {
      fetch(`http://localhost:9090/invoices/${invoiceId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      })
        .then((res) => {
          if (!res.ok) throw new Error("Failed to delete invoice");
          // Filter out deleted invoice from state
          setData((prevData) => prevData.filter((invoice) => invoice.id !== invoiceId));
          notifications.show({
            message: "Invoice deleted successfully",
            color: 'green',
          });
        })
        .catch((err) => {
          console.error("❌ Error deleting invoice:", err);
          notifications.show({
            message: "Failed to delete invoice",
            color: 'red',
          });
        });
    }
  };
  return (
    <Container w="100%" fluid style={{ marginTop: "30px" }}>
      <PageHeader title="Invoices" withActions={true} />
      {/* Search & Add Invoice */}
      <Flex mt={"lg"} justify={"space-between"} gap="md">
        <TextInput
          placeholder="Search invoices..."
          mt="md"
          leftSection={<IconSearch size={16} stroke={1.5} />}
          w={"50%"}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <ShipperInvoiceForm
          modalOpened={modalOpened}
          setModalOpened={setModalOpened}
          onInvoiceCreated={fetchInvoices}
        />
      </Flex>
      {/* Invoice Table */}
      <ScrollArea mt="40px">
        <Table striped highlightOnHover withTableBorder withColumnBorders>
          <Table.Thead>
            <Table.Tr>
              <Th>Invoice #</Th>
              <Th>Carrier Name</Th>
              <Th>Pickup Date</Th>
              <Th>Due Date</Th>
              <Th>Amount (₹)</Th>
              <Th>Contact</Th>
              {/* <Th>Status</Th> */}
              <Th>Actions</Th>
              <Th>Payment Status</Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {paginatedData.length > 0 ? (
              paginatedData.map((row, index) => (
                <Table.Tr key={index}>
                  <Table.Td>{row.id || `INV-00${index + 1}`}</Table.Td> {/* Use `id` as invoice number */}
                  <Table.Td>{row.customerName || "-"}</Table.Td> {/* Use `customerName` as carrier */}
                  <Table.Td>{row.pickupDate || "03-01-2025"}</Table.Td> {/* Use `pickupDate` for date */}
                  <Table.Td>{row.dueDate || "03-15-2025"}</Table.Td> {/* Use `dueDate` */}
                  <Table.Td>{row.totalAmount || "₹20,250"}</Table.Td> {/* Use `totalAmount` */}
                  <Table.Td>{row.customerContact || "-"}</Table.Td> {/* Use `customerContact` for email */}
                  {/* <Table.Td>{getStatusBadge(row.status)}</Table.Td> */}
                  <Table.Td>
                    <Group>
                      <DownloadShipperInvoice invoice={row} shipperId={shipperId} />
                      <Tooltip label="Delete Invoice" withArrow>
                        <ActionIcon
                          color="red"
                          variant="light"
                          onClick={() => handleDeleteInvoice(row.id)} // define this handler
                        >
                          <IconTrash size={18} />
                        </ActionIcon>
                      </Tooltip>
                    </Group>
                  </Table.Td>
                  <Table.Td>
                    {row.status || "NA"}
                  </Table.Td>
                </Table.Tr>
              ))
            ) : (
              <Table.Tr>
                <Table.Td colSpan={9}>
                  <Text fw={500} ta="center">
                    🚫 No invoices found
                  </Text>
                </Table.Td>
              </Table.Tr>
            )}
          </Table.Tbody>
        </Table>
        {filteredData.length > recordsPerPage && (
          <Flex justify="center" mt="md">
            <Pagination
              total={Math.ceil(filteredData.length / recordsPerPage)}
              value={activePage}
              onChange={setActivePage}
            />
          </Flex>
        )}

      </ScrollArea>
      {/* Drawer and hidden content remains unchanged */}
      {/* ... */}
    </Container>
  );
}