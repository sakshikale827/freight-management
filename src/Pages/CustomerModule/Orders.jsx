import { useState } from 'react';
import {
  Button,
  Container,
  Flex,
  Table,
  TextInput,
  Title,
  Modal,
  Text,
  Badge,
  ScrollArea,
  Select,
  Tooltip,
  ActionIcon,
  Paper,
  Group,
  Divider,
  Pagination,
} from '@mantine/core';
import { IconEye, IconSearch } from '@tabler/icons-react';
import PageHeader from '../../Components/PageHeader/PageHeader';

const orders = [
  { id: 'ORD001', customer: 'John Doe', status: 'Delivered', amount: '₹1,200', date: '2025-04-03' },
  { id: 'ORD002', customer: 'Jane Smith', status: 'In Transit', amount: '₹850', date: '2025-04-02' },
  { id: 'ORD003', customer: 'Mike Johnson', status: 'Pending', amount: '₹1,500', date: '2025-04-01' },
  { id: 'ORD004', customer: 'Alice Walker', status: 'Delivered', amount: '₹700', date: '2025-03-28' },
  { id: 'ORD005', customer: 'David Lee', status: 'Pending', amount: '₹2,300', date: '2025-03-25' },
  { id: 'ORD006', customer: 'Emily Davis', status: 'In Transit', amount: '₹600', date: '2025-03-20' },
  { id: 'ORD007', customer: 'Mark Allen', status: 'Delivered', amount: '₹1,000', date: '2025-03-18' },
];

const statusColors = {
  Delivered: 'green',
  'In Transit': 'blue',
  Pending: 'orange',
};

const Orders = () => {
  const [search, setSearch] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [activePage, setActivePage] = useState(1);
  const rowsPerPage = 6;

  const filteredOrders = orders.filter(order =>
    order.customer.toLowerCase().includes(search.toLowerCase())
  );

  const paginatedOrders = filteredOrders.slice(
    (activePage - 1) * rowsPerPage,
    activePage * rowsPerPage
  );
  return (
    <Container w={'100%'} fluid mt="lg">
      <PageHeader title="My Orders" withActions />

        <Flex justify="space-between" mt={'xl'} align="flex-end" wrap="wrap" gap="md">
          <TextInput
            placeholder="Search by customer name..."
            leftSection={<IconSearch size={16} />}
            w="100%"
            maw={400}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Select
            w={200}
            size="sm"
            placeholder="Filter by Status"
            data={["All", "Pending", "In Transit", "Delivered"]}
            clearable
          />
        </Flex>

        <ScrollArea mt="lg" offsetScrollbars>
          <Table striped highlightOnHover withTableBorder withColumnBorders verticalSpacing="sm">
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Order ID</Table.Th>
                <Table.Th>Customer</Table.Th>
                <Table.Th>Status</Table.Th>
                <Table.Th>Amount (₹)</Table.Th>
                <Table.Th>Date</Table.Th>
                <Table.Th textAlign="center">Actions</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {paginatedOrders.length === 0 ? (
                <Table.Tr>
                  <Table.Td colSpan={6}>
                    <Text align="center" color="dimmed">
                      No orders found.
                    </Text>
                  </Table.Td>
                </Table.Tr>
              ) : (
                paginatedOrders.map(order => (
                  <Table.Tr key={order.id}>
                    <Table.Td>{order.id}</Table.Td>
                    <Table.Td>{order.customer}</Table.Td>
                    <Table.Td>
                      <Badge color={statusColors[order.status]} variant="light">
                        {order.status}
                      </Badge>
                    </Table.Td>
                    <Table.Td>{order.amount}</Table.Td>
                    <Table.Td>{order.date}</Table.Td>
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
                          onClick={() => setSelectedOrder(order)}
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
        {filteredOrders.length > rowsPerPage && (
          <Flex justify="center" mt="md">
            <Pagination
              total={Math.ceil(filteredOrders.length / rowsPerPage)}
              value={activePage}
              onChange={setActivePage}
            />
          </Flex>
        )}
      {/* Order Detail Modal */}
      {selectedOrder && (
        <Modal
          opened
          onClose={() => setSelectedOrder(null)}
          title="Order Details"
          centered
          size="md"
          radius="md"
        >
          <Paper p="md" radius="md" shadow="xs" withBorder>
            <Group position="apart" mb="sm">
              <Text size="md"><b>Order ID:</b></Text>
              <Text>{selectedOrder.id}</Text>
            </Group>
            <Divider />
            <Group position="apart" mt="sm">
              <Text size="md"><b>Customer:</b></Text>
              <Text>{selectedOrder.customer}</Text>
            </Group>
            <Group position="apart" mt="sm">
              <Text size="md"><b>Status:</b></Text>
              <Badge color={statusColors[selectedOrder.status]} variant="filled">
                {selectedOrder.status}
              </Badge>
            </Group>
            <Group position="apart" mt="sm">
              <Text size="md"><b>Amount:</b></Text>
              <Text>{selectedOrder.amount}</Text>
            </Group>
            <Group position="apart" mt="sm">
              <Text size="md"><b>Date:</b></Text>
              <Text>{selectedOrder.date}</Text>
            </Group>
          </Paper>
        </Modal>
      )}
    </Container>
  );
};

export default Orders;
