// import { Button, Container, Flex, Title, Group, ScrollArea, Table, Text, TextInput, UnstyledButton, Badge, ActionIcon, Tooltip } from '@mantine/core';
// import { Drawer } from '@mantine/core';
// import React, { useState } from 'react';
// import { IconSearch, IconEye, IconDownload } from '@tabler/icons-react';
// import { useDisclosure } from '@mantine/hooks';
// import PageHeader from '../../Components/PageHeader/PageHeader';
// import jsPDF from 'jspdf';
// import html2canvas from 'html2canvas';
// import DownloadShipperInvoice from '../../Components/Forms/ShipperModule/DownloadShipperInvoice';


// const data = [
//   {
//     name: "Athena Weissnat",
//     carrier: "Little - Rippin",
//     email: "Elouise.Prohaska@yahoo.com",
//     status: "Pending",
//   },
//   {
//     name: "Deangelo Runolfsson",
//     carrier: "Greenfelder - Krajcik",
//     email: "Kadin_Trantow87@yahoo.com",
//     status: "Paid",
//   },
//   {
//     name: "Danny Carter",
//     carrier: "Kohler and Sons",
//     email: "Marina3@hotmail.com",
//     status: "Overdue",
//   },
// ];

// function Th({ children, reversed, sorted, onSort }) {
//   return (
//     <Table.Th>
//       <UnstyledButton onClick={onSort}>
//         <Group justify="space-between">
//           <Text fw={600} fz="sm">
//             {children}
//           </Text>
//         </Group>
//       </UnstyledButton>
//     </Table.Th>
//   );
// }

// export default function CustomerInvoice() {
//   const [modalOpened, setModalOpened] = useState(false);
//   const [search, setSearch] = useState("");
//   const [opened, { open, close }] = useDisclosure(false);

//   // Function to download invoice as PDF
//   const downloadInvoice = async (invoiceId) => {
//     const invoiceElement = document.getElementById(`invoice-${invoiceId}`);
//     if (!invoiceElement) return;

//     const canvas = await html2canvas(invoiceElement);
//     const imgData = canvas.toDataURL("image/png");

//     const pdf = new jsPDF("p", "mm", "a4");
//     pdf.addImage(imgData, "PNG", 10, 10, 190, 280);
//     pdf.save(`Invoice-${invoiceId}.pdf`);
//   };

//   // Function to get badge based on status
//   const getStatusBadge = (status) => {
//     switch (status) {
//       case "Pending":
//         return <Badge color="yellow">Pending</Badge>;
//       case "Paid":
//         return <Badge color="green">Paid</Badge>;
//       case "Overdue":
//         return <Badge color="red">Overdue</Badge>;
//       default:
//         return <Badge>Unknown</Badge>;
//     }
//   };

//   return (
//     <Container w="100%" fluid style={{ marginTop: "30px" }}>
//       <PageHeader title="Invoices" withActions={true} />

//             {/* Search & Add Invoice */}
//             <Flex mt={'lg'} justify={'space-between'} gap="md">
//                 <TextInput
//                     placeholder="Search invoices..."
//                     mt="md"
//                     leftSection={<IconSearch size={16} stroke={1.5} />}
//                     w={'50%'}
//                     value={search}
//                     onChange={(e) => setSearch(e.target.value)}
//                 />
//                 {/* <ShipperInvoiceForm modalOpened={modalOpened} setModalOpened={setModalOpened} /> */}

//             </Flex>

//             {/* Invoice Table */}
//             <ScrollArea mt="40px">
//                 <Table striped highlightOnHover withTableBorder withColumnBorders>
//                     <Table.Thead>
//                         <Table.Tr>
//                             <Th>Invoice #</Th>
//                             <Th>Shipper Name</Th>
//                             <Th>Date</Th>
//                             <Th>Due Date</Th>
//                             <Th>Amount (₹)</Th>
//                             <Th>Email</Th>
//                             <Th>Status</Th>
//                             <Th>Actions</Th>
//                             <Th>Payment</Th>
//                         </Table.Tr>
//                     </Table.Thead>
//                     <Table.Tbody>
//                         {data.length > 0 ? (
//                             data.map((row, index) => (
//                                 <Table.Tr key={index}>
//                                     <Table.Td>INV-00{index + 1}</Table.Td>
//                                     <Table.Td>{row.carrier}</Table.Td>
//                                     <Table.Td>03-01-2025</Table.Td>
//                                     <Table.Td>03-15-2025</Table.Td>
//                                     <Table.Td>₹20,250</Table.Td>
//                                     <Table.Td>{row.email}</Table.Td>
//                                     <Table.Td>{getStatusBadge(row.status)}</Table.Td>
//                                     <Table.Td>
//                                         <Group>
//                                             {/* <Tooltip label="Preview">
//                                                 <ActionIcon color="blue" variant="light" onClick={open}>
//                                                     <IconEye size={18} />
//                                                 </ActionIcon>
//                                             </Tooltip> */}
//                                             <Tooltip label="Download">
//                                                 <ActionIcon color="green" variant="light" onClick={() => downloadInvoice(index)}>
//                                                     <IconDownload size={18} />
//                                                 </ActionIcon>
//                                             </Tooltip>
//                                             <DownloadShipperInvoice
//                                                 invoiceId={index}
//                                                 data={{
//                                                     invoiceNumber: `24-25-008G`,
//                                                     name: 'SAR Custom Solutions',
//                                                     date: '01-Oct-24',
//                                                     product: 'Laptop',
//                                                     quantity: '3 Nos',
//                                                     price: '₹6,300.00',
//                                                     gst: '₹1,134.00',
//                                                     total: '₹7,434.00',
//                                                 }}
//                                             />
//                                         </Group>
//                                     </Table.Td>
//                                     <Table.Td>
//                                         <Button
//                                             size="xs"
//                                             variant="outline"
//                                             color="blue"
//                                             disabled={row.status === 'Paid'}
//                                         >
//                                             Pay Now
//                                         </Button>
//                                     </Table.Td>
//                                 </Table.Tr>
//                             ))
//                         ) : (
//                             <Table.Tr>
//                                 <Table.Td colSpan={9}>
//                                     <Text fw={500} ta="center">🚫 No invoices found</Text>
//                                 </Table.Td>
//                             </Table.Tr>
//                         )}
//                     </Table.Tbody>
//                 </Table>
//             </ScrollArea>

//             {/* Drawer to show invoice preview */}
//             <Drawer opened={opened} onClose={close} title="Preview invoice" position="right" size="xl">
//                 <div id="invoice-preview">
//                     <div id={`invoice-${0}`}>
//                         {/* Simulated invoice structure based on your image */}
//                         <div style={{ padding: '20px', fontSize: '14px' }}>
//                             <h2 style={{ textAlign: 'center' }}>Tax Invoice</h2>
//                             <p><strong>Invoice No:</strong> 24-25-0087G</p>
//                             <p><strong>Date:</strong> 01-Oct-24</p>
//                             <p><strong>Bill To:</strong> SAR Custom Solutions</p>
//                             <p><strong>Ship To:</strong> SAR Custom Solutions</p>
//                             <p><strong>Product:</strong> Laptop</p>
//                             <p><strong>Quantity:</strong> 3 Nos</p>
//                             <p><strong>Price:</strong> ₹6,300.00</p>
//                             <p><strong>GST:</strong> ₹1,134.00</p>
//                             <p><strong>Total:</strong> ₹7,434.00</p>
//                         </div>
//                     </div>
//                 </div>
//             </Drawer>
//             <Drawer opened={opened} onClose={close} title="Preview invoice" position="right" size="xl">
//                 <div id="invoice-preview">
//                     <div id={`invoice-${0}`}>
//                         <div style={{ padding: '20px', fontSize: '14px' }}>
//                             <h2 style={{ textAlign: 'center' }}>Tax Invoice</h2>
//                             <p><strong>Invoice No:</strong> 24-25-0087G</p>
//                             <p><strong>Date:</strong> 01-Oct-24</p>
//                             <p><strong>Bill To:</strong> SAR Custom Solutions</p>
//                             <p><strong>Ship To:</strong> SAR Custom Solutions</p>
//                             <p><strong>Product:</strong> Laptop</p>
//                             <p><strong>Quantity:</strong> 3 Nos</p>
//                             <p><strong>Price:</strong> ₹6,300.00</p>
//                             <p><strong>GST:</strong> ₹1,134.00</p>
//                             <p><strong>Total:</strong> ₹7,434.00</p>
//                         </div>
//                     </div>
//                 </div>
//             </Drawer>
//             {/* Hidden Invoice Render */}
//             {/* <div style={{ position: 'absolute', top: '-9999px', left: '-9999px' }}>
//                 <div id="invoice-0">
//                     <div style={{ padding: '20px', fontSize: '14px', width: '210mm', background: '#fff' }}>
//                         <h2 style={{ textAlign: 'center' }}>Tax Invoice</h2>
//                         <p><strong>Invoice No:</strong> 24-25-0087G</p>
//                         <p><strong>Date:</strong> 01-Oct-24</p>
//                         <p><strong>Bill To:</strong> SAR Custom Solutions</p>
//                         <p><strong>Ship To:</strong> SAR Custom Solutions</p>
//                         <p><strong>Product:</strong> Laptop</p>
//                         <p><strong>Quantity:</strong> 3 Nos</p>
//                         <p><strong>Price:</strong> ₹6,300.00</p>
//                         <p><strong>GST:</strong> ₹1,134.00</p>
//                         <p><strong>Total:</strong> ₹7,434.00</p>
//                     </div>
//                 </div>
//             </div> */}

//         </Container>
//     );
// }


// import { Button, Container, Flex, Title, Group, ScrollArea, Table, Text, TextInput, UnstyledButton, Badge, ActionIcon, Tooltip } from '@mantine/core';
// import { Drawer } from '@mantine/core';
// import React, { useState, useEffect } from 'react';
// import { IconSearch, IconEye, IconDownload } from '@tabler/icons-react';
// import { useDisclosure } from '@mantine/hooks';
// import PageHeader from '../../Components/PageHeader/PageHeader';
// import axios from 'axios';
// import jsPDF from 'jspdf';
// import html2canvas from 'html2canvas';

// function Th({ children, reversed, sorted, onSort }) {
//   return (
//     <Table.Th>
//       <UnstyledButton onClick={onSort}>
//         <Group justify="space-between">
//           <Text fw={600} fz="sm">
//             {children}
//           </Text>
//         </Group>
//       </UnstyledButton>
//     </Table.Th>
//   );
// }

// export default function CustomerInvoice() {
//   const [search, setSearch] = useState("");
//   const [invoices, setInvoices] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [opened, { open, close }] = useDisclosure(false);
//   const [selectedInvoice, setSelectedInvoice] = useState(null);

//   useEffect(() => {
//     const fetchInvoices = async () => {
//       try {
//         const token = localStorage.getItem("authToken");
//         const response = await axios.get("http://localhost:9090/invoices/customer", {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });
//         setInvoices(response.data);
//         setLoading(false);
//       } catch (err) {
//         setError("Failed to fetch invoices");
//         setLoading(false);
//       }
//     };
//     fetchInvoices();
//   }, []);

//   const downloadInvoice = async (invoice) => {
//     const invoiceElement = document.getElementById(`invoice-${invoice.id}`);
//     if (!invoiceElement) return;

//     const canvas = await html2canvas(invoiceElement);
//     const imgData = canvas.toDataURL("image/png");

//     const pdf = new jsPDF("p", "mm", "a4");
//     pdf.addImage(imgData, "PNG", 10, 10, 190, 280);
//     pdf.save(`Invoice-${invoice.id}.pdf`);
//   };

//   const getStatusBadge = (dueDate) => {
//     const today = new Date();
//     const due = new Date(dueDate);
//     if (due < today) return <Badge color="red">Overdue</Badge>;
//     return <Badge color="yellow">Pending</Badge>;
//   };

//   const handlePreview = (invoice) => {
//     setSelectedInvoice(invoice);
//     open();
//   };

//   const filteredInvoices = invoices.filter((invoice) =>
//     invoice.customerName.toLowerCase().includes(search.toLowerCase())
//   );

//   if (loading) return <div>Loading...</div>;
//   if (error) return <div>{error}</div>;

//   return (
//     <Container w="100%" fluid style={{ marginTop: "30px" }}>
//       <PageHeader title="Invoices" withActions={true} />

//       <Flex mt={'lg'} justify={'space-between'} gap="md">
//         <TextInput
//           placeholder="Search by customer name..."
//           mt="md"
//           leftSection={<IconSearch size={16} stroke={1.5} />}
//           w={'50%'}
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />
//       </Flex>

//       <ScrollArea mt="40px">
//         <Table striped highlightOnHover withTableBorder withColumnBorders>
//           <Table.Thead>
//             <Table.Tr>
//               <Th>Invoice #</Th>
//               <Th>Customer Name</Th>
//               <Th>Date</Th>
//               <Th>Due Date</Th>
//               <Th>Amount (₹)</Th>
//               <Th>Email</Th>
//               <Th>Status</Th>
//               <Th>Actions</Th>
//               <Th>Payment</Th>
//             </Table.Tr>
//           </Table.Thead>
//           <Table.Tbody>
//             {filteredInvoices.length > 0 ? (
//               filteredInvoices.map((invoice) => (
//                 <Table.Tr key={invoice.id}>
//                   <Table.Td>INV-{invoice.id.toString().padStart(3, '0')}</Table.Td>
//                   <Table.Td>{invoice.customerName}</Table.Td>
//                   <Table.Td>{invoice.pickupDate}</Table.Td>
//                   <Table.Td>{invoice.dueDate}</Table.Td>
//                   <Table.Td>₹{invoice.totalAmount.toFixed(2)}</Table.Td>
//                   <Table.Td>{invoice.customerContact}</Table.Td>
//                   <Table.Td>{getStatusBadge(invoice.dueDate)}</Table.Td>
//                   <Table.Td>
//                     <Group>
//                       <Tooltip label="Preview">
//                         <ActionIcon color="blue" variant="light" onClick={() => handlePreview(invoice)}>
//                           <IconEye size={18} />
//                         </ActionIcon>
//                       </Tooltip>
//                       <Tooltip label="Download">
//                         <ActionIcon color="green" variant="light" onClick={() => downloadInvoice(invoice)}>
//                           <IconDownload size={18} />
//                         </ActionIcon>
//                       </Tooltip>
//                     </Group>
//                   </Table.Td>
//                   <Table.Td>
//                     <Button
//                       size="xs"
//                       variant="outline"
//                       color="blue"
//                       disabled={new Date(invoice.dueDate) < new Date()}
//                     >
//                       Pay Now
//                     </Button>
//                   </Table.Td>
//                 </Table.Tr>
//               ))
//             ) : (
//               <Table.Tr>
//                 <Table.Td colSpan={9}>
//                   <Text fw={500} ta="center">🚫 No invoices found</Text>
//                 </Table.Td>
//               </Table.Tr>
//             )}
//           </Table.Tbody>
//         </Table>
//       </ScrollArea>

//       <Drawer opened={opened} onClose={close} title="Preview Invoice" position="right" size="xl">
//         {selectedInvoice && (
//           <div id="invoice-preview">
//             <div id={`invoice-${selectedInvoice.id}`}>
//               <div style={{ padding: '20px', fontSize: '14px' }}>
//                 <h2 style={{ textAlign: 'center' }}>Tax Invoice</h2>
//                 <p><strong>Invoice No:</strong> INV-{selectedInvoice.id.toString().padStart(3, '0')}</p>
//                 <p><strong>Date:</strong> {selectedInvoice.pickupDate}</p>
//                 <p><strong>Bill To:</strong> {selectedInvoice.customerName}</p>
//                 <p><strong>Ship To:</strong> {selectedInvoice.customerAddress}</p>
//                 <p><strong>Product:</strong> {selectedInvoice.productName}</p>
//                 <p><strong>Quantity:</strong> {selectedInvoice.quantity} Nos</p>
//                 <p><strong>Price:</strong> ₹{selectedInvoice.productRate.toFixed(2)}</p>
//                 <p><strong>CGST ({selectedInvoice.cgst}%):</strong> ₹{(selectedInvoice.productRate * selectedInvoice.quantity * (selectedInvoice.cgst / 100)).toFixed(2)}</p>
//                 <p><strong>SGST ({selectedInvoice.sgst}%):</strong> ₹{(selectedInvoice.productRate * selectedInvoice.quantity * (selectedInvoice.sgst / 100)).toFixed(2)}</p>
//                 <p><strong>Total:</strong> ₹{selectedInvoice.totalAmount.toFixed(2)}</p>
//               </div>
//             </div>
//           </div>
//         )}
//       </Drawer>

//       <div style={{ position: 'absolute', top: '-9999px', left: '-9999px' }}>
//         {invoices.map((invoice) => (
//           <div key={invoice.id} id={`invoice-${invoice.id}`}>
//             <div style={{ padding: '20px', fontSize: '14px', width: '210mm', background: '#fff' }}>
//               <h2 style={{ textAlign: 'center' }}>Tax Invoice</h2>
//               <p><strong>Invoice No:</strong> INV-{invoice.id.toString().padStart(3, '0')}</p>
//               <p><strong>Date:</strong> {invoice.pickupDate}</p>
//               <p><strong>Bill To:</strong> {invoice.customerName}</p>
//               <p><strong>Ship To:</strong> {invoice.customerAddress}</p>
//               <p><strong>Product:</strong> {invoice.productName}</p>
//               <p><strong>Quantity:</strong> {invoice.quantity} Nos</p>
//               <p><strong>Price:</strong> ₹{invoice.productRate.toFixed(2)}</p>
//               <p><strong>CGST ({invoice.cgst}%):</strong> ₹{(invoice.productRate * invoice.quantity * (invoice.cgst / 100)).toFixed(2)}</p>
//               <p><strong>SGST ({invoice.sgst}%):</strong> ₹{(invoice.productRate * invoice.quantity * (invoice.sgst / 100)).toFixed(2)}</p>
//               <p><strong>Total:</strong> ₹{invoice.totalAmount.toFixed(2)}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </Container>
//   );
// }

import { Button, Container, Flex, Title, Group, ScrollArea, Table, Text, TextInput, UnstyledButton, Badge, ActionIcon, Tooltip } from '@mantine/core';
import { Drawer } from '@mantine/core';
import React, { useState, useEffect } from 'react';
import { IconSearch, IconEye } from '@tabler/icons-react';
import { useDisclosure } from '@mantine/hooks';
import PageHeader from '../../Components/PageHeader/PageHeader';
import axios from 'axios';
import DownloadCustomerInvoice from './DownloadCustomerInvoice'; // Adjust the path based on your project structure
import { jwtDecode } from 'jwt-decode';

function Th({ children, reversed, sorted, onSort }) {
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

export default function CustomerInvoice() {
  const [search, setSearch] = useState("");
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [opened, { open, close }] = useDisclosure(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);

    const token = localStorage.getItem('authToken');

    useEffect(() => {
      try {
        const decoded = jwtDecode(token);
        // Store userId in localStorage

        if (decoded.userId) {
          localStorage.setItem('userId', decoded.userId);
        }

        // Store role
        if (decoded.role) {
          localStorage.setItem('role', decoded.role);
        }
      } catch (error) {
        console.error('Invalid token', error);
      }
    }, [token]);

  useEffect(() => {
    const fetchInvoices = async () => {
      try {
        const response = await axios.get("http://localhost:9090/invoices/customer", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setInvoices(response.data);
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch invoices");
        setLoading(false);
      }
    };
    fetchInvoices();
  }, []);

  const getStatusBadge = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    if (due < today) return <Badge color="red">Overdue</Badge>;
    return <Badge color="yellow">Pending</Badge>;
  };

  const handlePreview = (invoice) => {
    setSelectedInvoice(invoice);
    open();
  };

  const filteredInvoices = invoices.filter((invoice) =>
    invoice.customerName.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <Container w="100%" fluid style={{ marginTop: "30px" }}>
      <PageHeader title="Invoices" withActions={true} />

      <Flex mt={'lg'} justify={'space-between'} gap="md">
        <TextInput
          placeholder="Search by customer name..."
          mt="md"
          leftSection={<IconSearch size={16} stroke={1.5} />}
          w={'50%'}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </Flex>

      <ScrollArea mt="40px">
        <Table striped highlightOnHover withTableBorder withColumnBorders>
          <Table.Thead>
            <Table.Tr>
              <Th>Invoice #</Th>
              <Th>Customer Name</Th>
              <Th>Date</Th>
              <Th>Due Date</Th>
              <Th>Amount (₹)</Th>
              <Th>Email</Th>
              <Th>Status</Th>
              <Th>Actions</Th>
              <Th>Payment</Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {filteredInvoices.length > 0 ? (
              filteredInvoices.map((invoice) => (
                <Table.Tr key={invoice.id}>
                  <Table.Td>INV-{invoice.id.toString().padStart(3, '0')}</Table.Td>
                  <Table.Td>{invoice.customerName}</Table.Td>
                  <Table.Td>{invoice.pickupDate}</Table.Td>
                  <Table.Td>{invoice.dueDate}</Table.Td>
                  <Table.Td>₹{invoice.totalAmount.toFixed(2)}</Table.Td>
                  <Table.Td>{invoice.customerContact}</Table.Td>
                  <Table.Td>{getStatusBadge(invoice.dueDate)}</Table.Td>
                  <Table.Td>
                    <Group>
                      {/* <Tooltip label="Preview">
                        <ActionIcon color="blue" variant="light" onClick={() => handlePreview(invoice)}>
                          <IconEye size={18} />
                        </ActionIcon>
                      </Tooltip> */}
                      <Tooltip label="Download">
                        <DownloadCustomerInvoice invoice={invoice} customerId={invoice.customerId} />
                      </Tooltip>
                    </Group>
                  </Table.Td>
                  <Table.Td>
                    <Button
                      size="xs"
                      variant="outline"
                      color="blue"
                      disabled={new Date(invoice.dueDate) < new Date()}
                    >
                      Pay Now
                    </Button>
                  </Table.Td>
                </Table.Tr>
              ))
            ) : (
              <Table.Tr>
                <Table.Td colSpan={9}>
                  <Text fw={500} ta="center">🚫 No invoices found</Text>
                </Table.Td>
              </Table.Tr>
            )}
          </Table.Tbody>
        </Table>
      </ScrollArea>

      <Drawer opened={opened} onClose={close} title="Preview Invoice" position="right" size="xl">
        {selectedInvoice && (
          <div id="invoice-preview">
            <div id={`invoice-${selectedInvoice.id}`}>
              <div style={{ padding: '20px', fontSize: '14px' }}>
                <h2 style={{ textAlign: 'center' }}>Tax Invoice</h2>
                <p><strong>Invoice No:</strong> INV-{selectedInvoice.id.toString().padStart(3, '0')}</p>
                <p><strong>Date:</strong> {selectedInvoice.pickupDate}</p>
                <p><strong>Bill To:</strong> {selectedInvoice.customerName}</p>
                <p><strong>Ship To:</strong> {selectedInvoice.customerAddress}</p>
                <p><strong>Product:</strong> {selectedInvoice.productName}</p>
                <p><strong>Quantity:</strong> {selectedInvoice.quantity} Nos</p>
                <p><strong>Price:</strong> ₹{selectedInvoice.productRate.toFixed(2)}</p>
                <p><strong>CGST ({selectedInvoice.cgst}%):</strong> ₹{(selectedInvoice.productRate * selectedInvoice.quantity * (selectedInvoice.cgst / 100)).toFixed(2)}</p>
                <p><strong>SGST ({selectedInvoice.sgst}%):</strong> ₹{(selectedInvoice.productRate * selectedInvoice.quantity * (selectedInvoice.sgst / 100)).toFixed(2)}</p>
                <p><strong>Total:</strong> ₹{selectedInvoice.totalAmount.toFixed(2)}</p>
              </div>
            </div>
          </div>
        )}
      </Drawer>

      <div style={{ position: 'absolute', top: '-9999px', left: '-9999px' }}>
        {invoices.map((invoice) => (
          <div key={invoice.id} id={`invoice-${invoice.id}`}>
            <div style={{ padding: '20px', fontSize: '14px', width: '210mm', background: '#fff' }}>
              <h2 style={{ textAlign: 'center' }}>Tax Invoice</h2>
              <p><strong>Invoice No:</strong> INV-{invoice.id.toString().padStart(3, '0')}</p>
              <p><strong>Date:</strong> {invoice.pickupDate}</p>
              <p><strong>Bill To:</strong> {invoice.customerName}</p>
              <p><strong>Ship To:</strong> {invoice.customerAddress}</p>
              <p><strong>Product:</strong> {invoice.productName}</p>
              <p><strong>Quantity:</strong> {invoice.quantity} Nos</p>
              <p><strong>Price:</strong> ₹{invoice.productRate}</p>
              <p><strong>CGST ({invoice.cgst}%):</strong> ₹{(invoice.productRate * invoice.quantity * (invoice.cgst / 100)).toFixed(2)}</p>
              <p><strong>SGST ({invoice.sgst}%):</strong> ₹{(invoice.productRate * invoice.quantity * (invoice.sgst / 100)).toFixed(2)}</p>
              <p><strong>Total:</strong> ₹{invoice.totalAmount.toFixed(2)}</p>
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
}