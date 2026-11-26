// import { Button, Container, Flex, Title, Center, Group, ScrollArea, Table, Text, TextInput, UnstyledButton } from '@mantine/core'
// import React, { useState } from 'react'
// import { IconChevronDown, IconChevronUp, IconSearch, IconSelector } from '@tabler/icons-react';
// import classes from './TableSort.module.css';
// import InvoiceForm from '../Forms/CarrierModule/InvoiceForm';
// const data = [
//   { name: 'Athena Weissnat', company: 'Little - Rippin', email: 'Elouise.Prohaska@yahoo.com' },
//   { name: 'Deangelo Runolfsson', company: 'Greenfelder - Krajcik', email: 'Kadin_Trantow87@yahoo.com' },
//   { name: 'Danny Carter', company: 'Kohler and Sons', email: 'Marina3@hotmail.com' },
//   { name: 'Trace Tremblay PhD', company: 'Crona, Aufderhar and Senger', email: 'Antonina.Pouros@yahoo.com' },
// ];
// function Th({ children, reversed, sorted, onSort }) {
//   const Icon = sorted ? (reversed ? IconChevronUp : IconChevronDown) : IconSelector;
//   return (
//     <Table.Th className={classes.th}>
//       <UnstyledButton onClick={onSort} className={classes.control}>
//         <Group justify="space-between">
//           <Text fw={500} fz="sm">{children}</Text>
//           {/* <Center className={classes.icon}>
//             <Icon size={16} stroke={1.5} />
//           </Center> */}
//         </Group>
//       </UnstyledButton>
//     </Table.Th>
//   );
// }
// function filterData(data, search) {
//   const query = search.toLowerCase().trim();
//   return data.filter((item) =>
//     Object.keys(item).some((key) => item[key].toLowerCase().includes(query))
//   );
// }

// function sortData(data, { sortBy, reversed, search }) {
//   if (!sortBy) return filterData(data, search);

//   return filterData(
//     [...data].sort((a, b) =>
//       reversed ? b[sortBy].localeCompare(a[sortBy]) : a[sortBy].localeCompare(b[sortBy])
//     ),
//     search
//   );
// }

// export default function InvoiceModule() {
//   const [modalOpened, setModalOpened] = useState(false);

//   return (
//     <Container w={'100%'} fluid>
//       <Title>Invoices</Title>
//       <Flex mt={'lg'} justify={'space-between'}>
//         <TextInput
//           placeholder="Search by any field"
//           mt="md"
//           leftSection={<IconSearch size={16} stroke={1.5} />}
//           w={'50%'}
//         />
//         <InvoiceForm  modalOpened={modalOpened} setModalOpened={setModalOpened}/>
//       </Flex>



//         <Table striped highlightOnHover withTableBorder withColumnBorders mt={'40px'}>
//           <Table.Thead>
//             <Table.Tr>
//               <Th>Invoice #</Th>
//               {/* <Th>Customer</Th> */}
//               <Th>Company Name</Th>
//               <Th>Date</Th>
//               <Th>Due Date</Th>
//               <Th>Ammount ($)</Th>

//               {/* <Th sorted={sortBy === 'name'} reversed={reverseSortDirection} onSort={() => setSorting('name')}>Name</Th> */}
//               <Th>Email</Th>
//               <Th>Status</Th>
//               <Th>Actions</Th>
//               {/* <Th sorted={sortBy === 'company'} reversed={reverseSortDirection} onSort={() => setSorting('company')}>Company</Th> */}
//             </Table.Tr>
//           </Table.Thead>
//           <Table.Tbody>
//             {data.length > 0 ? (
//               data.map((row) => (
//                 <Table.Tr key={row.name}>
//                   <Table.Td>INV-001</Table.Td>
//                   {/* <Table.Td>{row.name}</Table.Td> */}
//                   <Table.Td>{row.company}</Table.Td>
//                   <Table.Td>		3/1/2025	</Table.Td>
//                   <Table.Td>	3/15/2025	</Table.Td>
//                   <Table.Td>	2025$	</Table.Td>
//                   <Table.Td>{row.email}</Table.Td>
//                   <Table.Td>	Pending</Table.Td>
//                   <Table.Td>
//                   <Group grow>
//                     <Button>Preview</Button>
//                     <Button>Download</Button>
//                   </Group>
//                   </Table.Td>
//                 </Table.Tr>
//               ))
//             ) : (
//               <Table.Tr>
//                 <Table.Td colSpan={3}>
//                   <Text fw={500} ta="center">Nothing found</Text>
//                 </Table.Td>
//               </Table.Tr>
//             )}
//           </Table.Tbody>
//         </Table>
//     </Container>
//   )
// }


// import {
//   Button, Container, Flex, Title, Group, ScrollArea, Table,
//   Text, TextInput, UnstyledButton, Badge, ActionIcon, Tooltip
// } from '@mantine/core';
// import { Drawer } from '@mantine/core';
// import React, { useState } from 'react';
// import { IconChevronDown, IconChevronUp, IconSearch, IconSelector, IconEye, IconDownload, IconTrash } from '@tabler/icons-react';
// import classes from './TableSort.module.css';
// import InvoiceForm from '../../Components/Forms/CarrierModule/InvoiceForm';
// import { useDisclosure } from '@mantine/hooks';
// import PageHeader from '../../Components/PageHeader/PageHeader';
// import DownloadShipperInvoice from '../../Components/Forms/ShipperModule/DownloadShipperInvoice';

// const data = [
//   { name: 'Athena Weissnat', company: 'Little - Rippin', email: 'Elouise.Prohaska@yahoo.com', status: 'Pending' },
//   { name: 'Deangelo Runolfsson', company: 'Greenfelder - Krajcik', email: 'Kadin_Trantow87@yahoo.com', status: 'Paid' },
//   { name: 'Danny Carter', company: 'Kohler and Sons', email: 'Marina3@hotmail.com', status: 'Overdue' },
// ];

// function Th({ children, reversed, sorted, onSort }) {
//   const Icon = sorted ? (reversed ? IconChevronUp : IconChevronDown) : IconSelector;
//   return (
//     <Table.Th className={classes.th}>
//       <UnstyledButton onClick={onSort} className={classes.control}>
//         <Group justify="space-between">
//           <Text fw={600} fz="sm">{children}</Text>
//           {/* <Icon size={16} stroke={1.5} /> */}
//         </Group>
//       </UnstyledButton>
//     </Table.Th>
//   );
// }

// export default function InvoiceModule() {
//   const [modalOpened, setModalOpened] = useState(false);
//   const [search, setSearch] = useState('');
//   const [opened, { open, close }] = useDisclosure(false);

//   const getStatusBadge = (status) => {
//     switch (status) {
//       case 'Pending': return <Badge color="yellow">Pending</Badge>;
//       case 'Paid': return <Badge color="green">Paid</Badge>;
//       case 'Overdue': return <Badge color="red">Overdue</Badge>;
//       default: return <Badge>Unknown</Badge>;
//     }
//   };

//   return (
//     <Container w="100%" fluid style={{ marginTop: '30px', width: '100%' }}>
//       <PageHeader title="Invoices" withActions={true} />

//       {/* Search & Add Invoice */}
//       <Flex mt={'lg'} justify={'space-between'} gap="md">
//         <TextInput
//           placeholder="Search invoices..."
//           mt="md"
//           leftSection={<IconSearch size={16} stroke={1.5} />}
//           w={'50%'}
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />
//         <InvoiceForm modalOpened={modalOpened} setModalOpened={setModalOpened} />
//       </Flex>

//       {/* Invoice Table */}
//       <ScrollArea mt="40px">
//         <Table striped highlightOnHover withTableBorder withColumnBorders>
//           <Table.Thead>
//             <Table.Tr>
//               <Th>Invoice #</Th>
//               <Th>Company</Th>
//               <Th>Date</Th>
//               <Th>Due Date</Th>
//               <Th>Amount ($)</Th>
//               <Th>Email</Th>
//               <Th>Status</Th>
//               <Th>Actions</Th>
//             </Table.Tr>
//           </Table.Thead>
//           <Table.Tbody>
//             {data.length > 0 ? (
//               data.map((row, index) => (
//                 <Table.Tr key={index}>
//                   <Table.Td>INV-00{index + 1}</Table.Td>
//                   <Table.Td>{row.company}</Table.Td>
//                   <Table.Td>03-01-2025</Table.Td>
//                   <Table.Td>03-15-2025</Table.Td>
//                   <Table.Td>$2025</Table.Td>
//                   <Table.Td>{row.email}</Table.Td>
//                   <Table.Td>{getStatusBadge(row.status)}</Table.Td>
//                   <Table.Td>
//                     <Group>
//                       {/* <Tooltip label="Preview">
//                         <ActionIcon color="blue" variant="light" onClick={open}><IconEye size={18} /></ActionIcon>
//                       </Tooltip> */}
//                       <DownloadShipperInvoice
//                         invoiceId={index}
//                         data={{
//                           invoiceNumber: `24-25-008G`,
//                           name: 'SAR Custom Solutions',
//                           date: '01-Oct-24',
//                           product: 'Laptop',
//                           quantity: '3 Nos',
//                           price: '₹6,300.00',
//                           gst: '₹1,134.00',
//                           total: '₹7,434.00',
//                         }}
//                       />
//                       {/* <Tooltip label="Delete">
//                         <ActionIcon color="red" variant="light"><IconTrash size={18} /></ActionIcon>
//                       </Tooltip> */}
//                     </Group>
//                   </Table.Td>
//                 </Table.Tr>
//               ))
//             ) : (
//               <Table.Tr>
//                 <Table.Td colSpan={8}>
//                   <Text fw={500} ta="center">🚫 No invoices found</Text>
//                 </Table.Td>
//               </Table.Tr>
//             )}
//           </Table.Tbody>
//         </Table>
//       </ScrollArea>
//       {/* <Drawer opened={opened} onClose={close} title="Preview invoice" position="right" size="xl">
//       Preview invoice
//       </Drawer> */}


//     </Container>
//   );
// }



// import {
//   Container, Flex, Text, TextInput, UnstyledButton, Badge,
//   Group, ScrollArea, Table, ActionIcon, Tooltip
// } from '@mantine/core';
// import { IconChevronDown, IconChevronUp, IconSearch, IconSelector } from '@tabler/icons-react';
// import React, { useState, useEffect } from 'react';
// import classes from './TableSort.module.css';
// import InvoiceForm from '../../Components/Forms/CarrierModule/InvoiceForm';
// import PageHeader from '../../Components/PageHeader/PageHeader';
// //import DownloadShipperInvoice from '../../Components/Forms/ShipperModule/DownloadShipperInvoice';
// import { useDisclosure } from '@mantine/hooks';
// import DownloadCarrierInvoice from './DownloadCarrierInvoice';

// function Th({ children, reversed, sorted, onSort }) {
//   const Icon = sorted ? (reversed ? IconChevronUp : IconChevronDown) : IconSelector;
//   return (
//     <Table.Th className={classes.th}>
//       <UnstyledButton onClick={onSort} className={classes.control}>
//         <Group justify="space-between">
//           <Text fw={600} fz="sm">{children}</Text>
//         </Group>
//       </UnstyledButton>
//     </Table.Th>
//   );
// }

// export default function InvoiceModule() {
//   const [modalOpened, setModalOpened] = useState(false);
//   const [search, setSearch] = useState('');
//   const [invoices, setInvoices] = useState([]);
//   const [opened, { open, close }] = useDisclosure(false);
//   const [carrierId, setCarrierId] = useState(null);
  

//   useEffect(() => {
//     fetch('http://localhost:9090/carrier/invoices')
//       .then(response => response.json())
//       .then(data => {
//         console.log('Fetched Invoices:', data);
//         setInvoices(data);
//       })
//       .catch(error => console.error('Error fetching invoices:', error));
//   }, []);

//   useEffect(() => {
//     fetch("http://localhost:9090/carrier/invoices")
//       .then((res) => {
//         if (!res.ok) throw new Error("Failed to fetch carrier invoices");
//         return res.json();
//       })
//       .then((invoices) => {
//         console.log("📦 Carrier Invoices fetched from API:", invoices);
//         setInvoices(invoices);
  
//         if (invoices.length > 0 && invoices[0].carrier) {
//           const carrierId = invoices[0].carrier.id;
//           console.log("🚚 Carrier ID:", carrierId);
//           setCarrierId(carrierId);
  
//           // Log only invoices with matching carrierId
//           const carrierSpecificInvoices = invoices.filter(
//             (invoice) => invoice.carrier?.id === carrierId
//           );
//           console.log("🧾 Invoices for Carrier ID", carrierId, ":", carrierSpecificInvoices);
//         }
//       })
//       .catch((err) => console.error("❌ Error fetching carrier invoices:", err));
//   }, []);
  

//   const getStatusBadge = (status) => {
//     switch (status) {
//       case 'Pending': return <Badge color="yellow">Pending</Badge>;
//       case 'Paid': return <Badge color="green">Paid</Badge>;
//       case 'Overdue': return <Badge color="red">Overdue</Badge>;
//       default: return <Badge>Unknown</Badge>;
//     }
//   };

//   return (
//     <Container w="100%" fluid style={{ marginTop: '30px' }}>
//       <PageHeader title="Invoices" withActions={true} />

//       {/* Search & Add Invoice */}
//       <Flex mt={'lg'} justify={'space-between'} gap="md">
//         <TextInput
//           placeholder="Search invoices..."
//           mt="md"
//           leftSection={<IconSearch size={16} stroke={1.5} />}
//           w={'50%'}
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />
//         <InvoiceForm modalOpened={modalOpened} setModalOpened={setModalOpened} />
//       </Flex>

//       {/* Invoice Table */}
//       <ScrollArea mt="40px">
//         <Table striped highlightOnHover withTableBorder withColumnBorders>
//           <Table.Thead>
//             <Table.Tr>
//               <Th>Invoice #</Th>
//               <Th>Company</Th>
//               <Th>Pickup Date</Th>
//               <Th>Due Date</Th>
//               <Th>Amount</Th>
//               <Th>Email</Th>
//               <Th>Status</Th>
//               <Th>Actions</Th>
//             </Table.Tr>
//           </Table.Thead>
//           <Table.Tbody>
//             {invoices.length > 0 ? (
//               invoices.map((invoice, index) => (
//                 <Table.Tr key={invoice.id}>
//                   <Table.Td>INV-{invoice.id.toString().padStart(3, '0')}</Table.Td>
//                   <Table.Td>{invoice.carrier?.companyName}</Table.Td>
//                   <Table.Td>{invoice.pickupDate}</Table.Td>
//                   <Table.Td>{invoice.dueDate}</Table.Td>
//                   <Table.Td>₹{invoice.totalAmount.toLocaleString()}</Table.Td>
//                   <Table.Td>{invoice.carrier?.email}</Table.Td>
//                   <Table.Td>{getStatusBadge(invoice.shipmentDetails?.status)}</Table.Td>
//                   <Table.Td>
//                     <Group>
//                       <DownloadCarrierInvoice invoice={invoice} carrierId={carrierId}/>
//                     </Group>
//                   </Table.Td>
//                 </Table.Tr>
//               ))
//             ) : (
//               <Table.Tr>
//                 <Table.Td colSpan={8}>
//                   <Text fw={500} ta="center">🚫 No invoices found</Text>
//                 </Table.Td>
//               </Table.Tr>
//             )}
//           </Table.Tbody>
//         </Table>
//       </ScrollArea>
//     </Container>
//   );
// }


import {
  Container, Flex, Text, TextInput, UnstyledButton, Badge,
  Group, ScrollArea, Table, ActionIcon, Tooltip
} from '@mantine/core';
import { IconChevronDown, IconChevronUp, IconDownload, IconSearch, IconSelector } from '@tabler/icons-react';
import React, { useState, useEffect } from 'react';
import classes from './TableSort.module.css';
import InvoiceForm from '../../Components/Forms/CarrierModule/InvoiceForm';
import PageHeader from '../../Components/PageHeader/PageHeader';
//import DownloadShipperInvoice from '../../Components/Forms/ShipperModule/DownloadShipperInvoice';
import { useDisclosure } from '@mantine/hooks';
import DownloadCarrierInvoice from './DownloadCarrierInvoice';

function Th({ children, reversed, sorted, onSort }) {
  const Icon = sorted ? (reversed ? IconChevronUp : IconChevronDown) : IconSelector;
  return (
    <Table.Th className={classes.th}>
      <UnstyledButton onClick={onSort} className={classes.control}>
        <Group justify="space-between">
          <Text fw={600} fz="sm">{children}</Text>
        </Group>
      </UnstyledButton>
    </Table.Th>
  );
}

export default function InvoiceModule() {
  const [modalOpened, setModalOpened] = useState(false);
  const [search, setSearch] = useState('');
  const [invoices, setInvoices] = useState([]);
  const [opened, { open, close }] = useDisclosure(false);
  const [carrierId, setCarrierId] = useState(null);
   const TOKEN = localStorage.getItem('authToken');

  // useEffect(() => {
  //   fetch("http://localhost:9090/carrier/invoices")
  //     .then((res) => {
  //       if (!res.ok) throw new Error("Failed to fetch carrier invoices");
  //       return res.json();
  //     })
  //     .then((invoices) => {
  //       console.log("📦 Carrier Invoices fetched from API:", invoices);
  //       setInvoices(invoices);

  //       if (invoices.length > 0 && invoices[0].carrier) {
  //         const carrierId = invoices[0].carrier.id;
  //         console.log("🚚 Carrier ID:", carrierId);
  //         setCarrierId(carrierId);

  //         // Log only invoices with matching carrierId
  //         const carrierSpecificInvoices = invoices.filter(
  //           (invoice) => invoice.carrier?.id === carrierId
  //         );
  //         console.log("🧾 Invoices for Carrier ID", carrierId, ":", carrierSpecificInvoices);
  //       }
  //     })
  //     .catch((err) => console.error("❌ Error fetching carrier invoices:", err));
  // }, []);

  const fetchInvoices = () => {
    fetch('http://localhost:9090/carrier/invoices/all',{
         headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      })
      .then((response) => response.json())
      .then((data) => {
        console.log("Fetched invoices:", data);
        setInvoices(data);
      })
      .catch((error) => console.error("Error fetching invoices:", error));
  };

  useEffect(() => {
   fetchInvoices();
  }, []);         


  const getStatusBadge = (status) => {
    switch (status) {
      case 'CREATED': return <Badge color="yellow">created</Badge>;
      case 'Pending': return <Badge color="purple">Pending</Badge>;
      case 'Paid': return <Badge color="green">Paid</Badge>;
      case 'Overdue': return <Badge color="red">Overdue</Badge>;
      default: return <Badge>Unknown</Badge>;
    }
  };

  return (
    <Container w="100%" fluid style={{ marginTop: '30px' }}>
      <PageHeader title="Invoices" withActions={true} />

      {/* Search & Add Invoice */}
      <Flex mt={'lg'} justify={'space-between'} gap="md">
        <TextInput
          placeholder="Search invoices..."
          mt="md"
          leftSection={<IconSearch size={16} stroke={1.5} />}
          w={'50%'}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <InvoiceForm modalOpened={modalOpened} setModalOpened={setModalOpened} onSuccess={fetchInvoices}/>
      </Flex>

      {/* Invoice Table */}
      <ScrollArea mt="40px">
        <Table striped highlightOnHover withTableBorder withColumnBorders>
          <Table.Thead>
            <Table.Tr>
              <Th>Invoice #</Th>
              <Th>ShipperId</Th>
              <Th>Pickup Date</Th>
              <Th>Delivery Date</Th>
              <Th>Amount</Th>
              <Th>Due Date</Th>
              <Th>Status</Th>
              <Th>Actions</Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {invoices.length > 0 ? (
              invoices.map((invoice, index) => (
                <Table.Tr key={invoice.id}>
                  <Table.Td>INV-{invoice.id.toString().padStart(3, '0')}</Table.Td>
                  <Table.Td>{invoice.shipmentDetails?.shipperId}</Table.Td>
                  <Table.Td>{invoice.pickupDate}</Table.Td>
                  <Table.Td>{invoice.deliveryDate}</Table.Td>
                  <Table.Td>₹{invoice.totalAmount.toLocaleString()}</Table.Td>
                  <Table.Td>{invoice.dueDate}</Table.Td>
                  <Table.Td>{getStatusBadge(invoice.shipmentDetails?.shipmentStatus)}</Table.Td>
                  <Table.Td>
                    <Group>
                    <DownloadCarrierInvoice invoice={invoice} />


                    </Group>
                    {/* <Tooltip label="Download">
                      <ActionIcon color="blue" variant="light">
                        <IconDownload size={18} /></ActionIcon>
                    </Tooltip> */}
                  </Table.Td>
                </Table.Tr>
              ))
            ) : (
              <Table.Tr>
                <Table.Td colSpan={8}>
                  <Text fw={500} ta="center">🚫 No invoices found</Text>
                </Table.Td>
              </Table.Tr>
            )}
          </Table.Tbody>
        </Table>
      </ScrollArea>
    </Container>
  );
}