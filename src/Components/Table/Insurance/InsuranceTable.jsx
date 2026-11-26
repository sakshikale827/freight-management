// import React, { useState, useEffect } from 'react';
// import { Box, Modal, Button, Text, Card, Grid } from '@mantine/core';
// import CollapseTable from '../CollapseTable/CollapseTable';
// import EditInsurancePolicyForm from '../../../Components/Forms/Insurance/EditInsurancePolicyForm';

// const InsuranceTable = ({ elements }) => {
//   const [viewModal, setViewModal] = useState(false);
//   const [editModalOpened, setEditModalOpened] = useState(false);
//   const [selectedRecord, setSelectedRecord] = useState(null);
//   const [sortedData, setSortedData] = useState(elements);
//   const [sortField, setsortField] = useState("vehicleNumber");
  
//   const columns = [
//     { label: "Vehicle Number", accessor: "vehicleNumber" },
//     { label: "Policy Number", accessor: "policyNumber" },
//     { label: "Policy Start Date", accessor: "policyStartDate" },
//     { label: "Policy End Date", accessor: "policyExpirationDate" },
//     { label: "Policy Renewal Date", accessor: "policyRenewalDate" },
//     { label: "Premium Amount", accessor: "premiumAmount" },
//     { label: "Current Status", accessor: "currentStatus" },
//     { label: "Claim Status", accessor: "claimStatus" },
//     {
//       label: "Insurance Document",
//       accessor: "insuranceDoc",
//       render: (row) => row ? (
//         <Button variant="outline" onClick={() => window.open(row, "_blank")}>
//           View Document
//         </Button>
//       ) : "No Document",
//     },
//     { label: "Actions", accessor: "actions", showView: true, showEdit: true, showDelete: true }
//   ];

//   useEffect(() => {
//     setSortedData(elements);
//   }, [elements]);

//   const handleCloseModal = () => {
//     setViewModal(false);
//     setSelectedRecord(null);
//   };

//   const handleViewDetails = (record) => {
//     setSelectedRecord(record);
//     setViewModal(true);
//   };

//   const handleEditClick = (record) => {
//     setSelectedRecord(record);
//     setEditModalOpened(true);
//   };

//   const filterOptions = [
//     { value: 'vehicleNumber', label: 'Vehicle Number' },
//     { value: 'policyNumber', label: 'Policy Number' },
//     { value: 'currentStatus', label: 'Current Status' },
//   ];

//   return (
//     <>
//       <CollapseTable elements={sortedData} columns={columns} onViewDetails={handleViewDetails} onEdit={handleEditClick} />
      
//       <Modal opened={viewModal} size={"lg"} onClose={handleCloseModal} title="Policy Details">
//         {selectedRecord && (
//           <Card withBorder style={{ marginBottom: '20px', padding: '8px' }}>
//             <Grid gutter="xs">
//               <Grid.Col span={6}><Text size="sm">Vehicle Number</Text><Text size="sm" style={{ fontWeight: 500 }}>{selectedRecord.vehicleNumber || "N/A"}</Text></Grid.Col>
//               <Grid.Col span={6}><Text size="sm">Policy Number</Text><Text size="sm" style={{ fontWeight: 500 }}>{selectedRecord.policyNumber}</Text></Grid.Col>
//               <Grid.Col span={6}><Text size="sm">Policy Start Date</Text><Text size="sm" style={{ fontWeight: 500 }}>{selectedRecord.policyStartDate}</Text></Grid.Col>
//               <Grid.Col span={6}><Text size="sm">Policy End Date</Text><Text size="sm" style={{ fontWeight: 500 }}>{selectedRecord.policyExpirationDate}</Text></Grid.Col>
//               <Grid.Col span={6}><Text size="sm">Premium Amount</Text><Text size="sm" style={{ fontWeight: 500 }}>{selectedRecord.premiumAmount}</Text></Grid.Col>
//             </Grid>
//           </Card>
//         )}
//       </Modal>
//     </>
//   );
// };

// export default InsuranceTable;

// import React, { useState, useEffect } from 'react';
// import { Box, Modal, Button, Text, Card, Grid } from '@mantine/core';
// import CollapseTable from '../CollapseTable/CollapseTable';
// import axios from 'axios';
// import { notifications } from '@mantine/notifications';

// const InsuranceTable = () => {
//   const [viewModal, setViewModal] = useState(false);
//   const [sortedData, setSortedData] = useState([]);
//   const [selectedRecord, setSelectedRecord] = useState(null);
//   const [sortField, setSortField] = useState("vehicleNumber");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const columns = [
//     { label: "Vehicle Number", accessor: "vehicleNumber" },
//     { label: "Policy Number", accessor: "policyNumber" },
//     { label: "Policy Start Date", accessor: "policyStartDate" },
//     { label: "Policy End Date", accessor: "policyExpirationDate" },
//     { label: "Policy Renewal Date", accessor: "policyRenewalDate" },
//     { label: "Premium Amount", accessor: "premiumAmount" },
//     { label: "Current Status", accessor: "currentStatus" },
//     { label: "Claim Status", accessor: "claimStatus" },
//     {
//       label: "Insurance Document",
//       accessor: "insuranceDoc",
//       render: (row) =>
//         row ? (
//           <Button variant="outline" onClick={() => window.open(row, "_blank")}>
//             View Document
//           </Button>
//         ) : (
//           "No Document"
//         ),
//     },
//     { label: "Actions", accessor: "actions", showView: true, showEdit: false, showDelete: true },
//   ];

//   // Function to fetch insurance policies from API
//   const fetchInsurancePolicies = async () => {
//     setLoading(true);
//     setError(null);
//     try {
//       const response = await axios.get("http://localhost:9090/carrier/insurance");
//       setSortedData(response.data);
//     } catch (err) {
//       setError("Failed to fetch insurance policies. Please try again.");
//       notifications.show({
//         title: "Error",
//         message: "Failed to fetch insurance policies.",
//         color: "red",
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Fetch data on component mount
//   useEffect(() => {
//     fetchInsurancePolicies();
//   }, []);

//   // Placeholder for insurance form submission
//   const handleInsuranceFormSubmit = () => {
//     // Assuming this is called when the insurance form is submitted
//     fetchInsurancePolicies(); // Refetch policies after form submission
//   };

//   const handleCloseModal = () => {
//     setViewModal(false);
//     setSelectedRecord(null);
//   };

//   const handleViewDetails = (record) => {
//     setSelectedRecord(record);
//     setViewModal(true);
//   };

//   const handleDeleteClick = async (record) => {
//     setLoading(true);
//     const id = notifications.show({
//       loading: true,
//       title: "Loading",
//       message: "Deleting insurance policy...",
//       autoClose: false,
//       withCloseButton: false,
//     });

//     try {
//       // Assuming DELETE method; adjust to axios.get if API requires GET
//       await axios.delete(`http://localhost:9090/carrier/insurance/${record.id}`);
//       setSortedData((prev) => prev.filter((item) => item.id !== record.id));
//       notifications.update({
//         id,
//         title: "Deleted!",
//         message: "Insurance policy deleted successfully",
//         color: "green",
//         autoClose: 1500,
//         loading: false,
//       });
//     } catch (err) {
//       notifications.update({
//         id,
//         title: "Error",
//         message: "Failed to delete insurance policy.",
//         color: "red",
//         autoClose: 1500,
//         loading: false,
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   const filterOptions = [
//     { value: 'vehicleNumber', label: 'Vehicle Number' },
//     { value: 'policyNumber', label: 'Policy Number' },
//     { value: 'currentStatus', label: 'Current Status' },
//   ];

//   return (
//     <>
//       {error && <Text color="red" mb="md">{error}</Text>}
//       <CollapseTable
//         elements={sortedData}
//         columns={columns}
//         onViewDetails={handleViewDetails}
//         onDelete={handleDeleteClick}
//         filterOptions={filterOptions}
//         sortField={sortField}
//         setSortField={setSortField}
//         loading={loading}
//       />
      
//       <Modal opened={viewModal} size={"lg"} onClose={handleCloseModal} title="Policy Details">
//         {selectedRecord && (
//           <Card withBorder style={{ marginBottom: '20px', padding: '8px' }}>
//             <Grid gutter="xs">
//               <Grid.Col span={6}>
//                 <Text size="sm">Vehicle Number</Text>
//                 <Text size="sm" style={{ fontWeight: 500 }}>
//                   {selectedRecord.vehicleNumber || "N/A"}
//                 </Text>
//               </Grid.Col>
//               <Grid.Col span={6}>
//                 <Text size="sm">Policy Number</Text>
//                 <Text size="sm" style={{ fontWeight: 500 }}>
//                   {selectedRecord.policyNumber}
//                 </Text>
//               </Grid.Col>
//               <Grid.Col span={6}>
//                 <Text size="sm">Policy Start Date</Text>
//                 <Text size="sm" style={{ fontWeight: 500 }}>
//                   {selectedRecord.policyStartDate}
//                 </Text>
//               </Grid.Col>
//               <Grid.Col span={6}>
//                 <Text size="sm">Policy End Date</Text>
//                 <Text size="sm" style={{ fontWeight: 500 }}>
//                   {selectedRecord.policyExpirationDate}
//                 </Text>
//               </Grid.Col>
//               <Grid.Col span={6}>
//                 <Text size="sm">Premium Amount</Text>
//                 <Text size="sm" style={{ fontWeight: 500 }}>
//                   {selectedRecord.premiumAmount}
//                 </Text>
//               </Grid.Col>
//             </Grid>
//           </Card>
//         )}
//       </Modal>
//     </>
//   );
// };

// export default InsuranceTable;



import React, { useState, useEffect } from 'react';
import { Box, Modal, Button, Text, Card, Grid, Loader } from '@mantine/core';
import CollapseTable from '../CollapseTable/CollapseTable';
import axios from 'axios';
import { notifications } from '@mantine/notifications';

const InsuranceTable = () => {
  const [viewModal, setViewModal] = useState(false);
  const [sortedData, setSortedData] = useState([]);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [sortField, setSortField] = useState("vehicleNumber");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const TOKEN = localStorage.getItem('authToken');

  const columns = [
    { label: "Vehicle Number", accessor: "vehicleNumber" },
    { label: "Policy Number", accessor: "policyNumber" },
    { label: "Policy Start Date", accessor: "policyStartDate" },
    { label: "Policy End Date", accessor: "policyExpirationDate" },
    { label: "Policy Renewal Date", accessor: "policyRenewalDate" },
    { label: "Premium Amount", accessor: "premiumAmount" },
    { label: "Current Status", accessor: "currentStatus" },
    { label: "Claim Status", accessor: "claimStatus" },
    {
      label: "Insurance Document",
      accessor: "insuranceDoc",
      render: (docUrl) =>
        docUrl ? (
          <Button
            variant="outline"
            size="xs"
            onClick={() => window.open(docUrl, "_blank")}
          >
            View Document
          </Button>
        ) : (
          <Text size="xs" color="dimmed">No Document</Text>
        ),
    },
    { label: "Actions", accessor: "actions", showView: true, showEdit: false, showDelete: true },
  ];

  const filterOptions = [
    { value: 'vehicleNumber', label: 'Vehicle Number' },
    { value: 'policyNumber', label: 'Policy Number' },
    { value: 'currentStatus', label: 'Current Status' },
  ];

  // Fetch insurance policies from backend
  
  const fetchInsurancePolicies = async () => {
    setLoading(true);
    setError(null);
    try {
      // const response = await axios.get("http://localhost:9090/carrier/insurance");
      const response = await axios.get("http://localhost:9090/carrier/insurance/all",{
         headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      });
      setSortedData(response.data);
    } catch (err) {
      setError("Failed to fetch insurance policies. Please try again.");
      notifications.show({
        title: "Error",
        message: "Failed to fetch insurance policies.",
        color: "red",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInsurancePolicies();
  }, []);

  const handleInsuranceFormSubmit = () => {
    fetchInsurancePolicies();
  };

  const handleCloseModal = () => {
    setViewModal(false);
    setSelectedRecord(null);
  };

  const handleViewDetails = (record) => {
    setSelectedRecord(record);
    setViewModal(true);
  };

  const handleDeleteClick = async (record) => {
    setLoading(true);
    const id = notifications.show({
      loading: true,
      title: "Deleting",
      message: "Deleting insurance policy...",
      autoClose: false,
      withCloseButton: false,
    });

    try {
      await axios.delete(`http://localhost:9090/carrier/insurance/${record.id}`);
      setSortedData((prev) => prev.filter((item) => item.id !== record.id));      
      notifications.update({
        id,
        title: "Deleted",
        message: "Insurance policy deleted successfully.",
        color: "green",
        autoClose: 1500,
        loading: false,
      });
    } catch (err) {
      notifications.update({
        id,
        title: "Error",
        message: "Failed to delete insurance policy.",
        color: "red",
        autoClose: 1500,
        loading: false,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {error && <Text color="red" mb="md">{error}</Text>}

      {/* Main Table */}
      <CollapseTable
        elements={sortedData}
        columns={columns}
        onViewDetails={handleViewDetails}
        onDelete={handleDeleteClick}
        filterOptions={filterOptions}
        sortField={sortField}
        setSortField={setSortField}
        loading={loading}
      />

      {/* View Details Modal */}
      <Modal
        opened={viewModal}
        onClose={handleCloseModal}
        title="Policy Details"
        size="lg"
      >
        {selectedRecord ? (
          <Card withBorder style={{ marginBottom: '20px', padding: '12px' }}>
            <Grid gutter="xs">
              <Grid.Col span={6}>
                <Text size="sm" color="dimmed">Vehicle Number</Text>
                <Text size="sm" weight={500}>{selectedRecord.vehicleNumber || "N/A"}</Text>
              </Grid.Col>
              <Grid.Col span={6}>
                <Text size="sm" color="dimmed">Policy Number</Text>
                <Text size="sm" weight={500}>{selectedRecord.policyNumber}</Text>
              </Grid.Col>
              <Grid.Col span={6}>
                <Text size="sm" color="dimmed">Policy Start Date</Text>
                <Text size="sm" weight={500}>{selectedRecord.policyStartDate}</Text>
              </Grid.Col>
              <Grid.Col span={6}>
                <Text size="sm" color="dimmed">Policy End Date</Text>
                <Text size="sm" weight={500}>{selectedRecord.policyExpirationDate}</Text>
              </Grid.Col>
              <Grid.Col span={6}>
                <Text size="sm" color="dimmed">Policy Renewal Date</Text>
                <Text size="sm" weight={500}>{selectedRecord.policyRenewalDate}</Text>
              </Grid.Col>
              <Grid.Col span={6}>
                <Text size="sm" color="dimmed">Premium Amount</Text>
                <Text size="sm" weight={500}>{selectedRecord.premiumAmount}</Text>
              </Grid.Col>
              <Grid.Col span={6}>
                <Text size="sm" color="dimmed">Current Status</Text>
                <Text size="sm" weight={500}>{selectedRecord.currentStatus}</Text>
              </Grid.Col>
              <Grid.Col span={6}>
                <Text size="sm" color="dimmed">Claim Status</Text>
                <Text size="sm" weight={500}>{selectedRecord.claimStatus}</Text>
              </Grid.Col>
            </Grid>
          </Card>
        ) : (
          <Loader />
        )}
      </Modal>
    </>
  );
};

export default InsuranceTable;
