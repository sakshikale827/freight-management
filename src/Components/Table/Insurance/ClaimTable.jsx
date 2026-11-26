// import React, { useState, useEffect } from 'react';
// import { Modal, Button, Text, Card, Grid } from '@mantine/core';
// import CollapseTable from '../CollapseTable/CollapseTable';
// import EditClaimForm from '../../Forms/Insurance/EditClaimForm';
// import { notifications } from '@mantine/notifications';
// import { IconCheck, IconX } from "@tabler/icons-react";

// const ClaimTable = ({ elements }) => {
//   const [viewModal, setViewModal] = useState(false);
//   const [selectedRecord, setSelectedRecord] = useState(null);
//   const [editModalOpened, setEditModalOpened] = useState(false);
//   const [sortedData, setSortedData] = useState(elements);
//   const [sortField, setsortField] = useState("vehicleNumber");

//   const columns = [
//     { label: "Vehicle Number", accessor: "vehicleNumber" },
//     { label: "Policy Number", accessor: "policyNumber" },
//     { label: "Claim Number", accessor: "claimNumber" },
//     { label: "Claim Date", accessor: "claimDate" },
//     { label: "Claim Amount", accessor: "claimAmount" },
//     { label: "Claim Status", accessor: "claimStatus" },
//     { label: "Settlement Date", accessor: "settlementDate" },
//     {
//       label: "Claim Document",
//       accessor: "document",
//       render: (row) => (
//         row ? (
//           <Button variant="outline" onClick={() => window.open(row, "_blank")}>
//             View Document
//           </Button>
//         ) : "No Document"
//       ),
//     },
//     {
//       label: "Actions",
//       accessor: "actions",
//       showView: true,
//       showEdit: true,
//       showDelete: true,
//     },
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

//   const handleEditSubmit = (updatedRecord) => {
//     notifications.show({
//       title: 'Success',
//       message: 'Claim record updated successfully',
//       icon: <IconCheck />, 
//       classNames: Noticlasses,
//     });
//     setEditModalOpened(false);
//     setSelectedRecord(null);
//   };

//   const handleDelete = (record) => {
//     notifications.show({
//       title: 'Deleted',
//       message: 'Claim record deleted successfully',
//       icon: <IconCheck />, 
//       classNames: Noticlasses,
//     });
//   };

//   return (
//     <>
//       <CollapseTable
//         elements={sortedData}
//         columns={columns}
//         onViewDetails={handleViewDetails}
//         onEdit={handleEditClick}
//         onDelete={handleDelete}
//       />

//       <Modal opened={viewModal} size="lg" onClose={handleCloseModal} title="Claim Details">
//         {selectedRecord && (
//           <Card withBorder padding="sm">
//             <Grid>
//               <Grid.Col span={6}><Text size="sm">Vehicle Number: {selectedRecord.vehicleNumber}</Text></Grid.Col>
//               <Grid.Col span={6}><Text size="sm">Claim Number: {selectedRecord.claimNumber}</Text></Grid.Col>
//               <Grid.Col span={6}><Text size="sm">Claim Status: {selectedRecord.claimStatus}</Text></Grid.Col>
//               <Grid.Col span={6}><Text size="sm">Settlement Date: {selectedRecord.settlementDate}</Text></Grid.Col>
//             </Grid>
//           </Card>
//         )}
//       </Modal>

//       <Modal opened={editModalOpened} size="lg" onClose={() => setEditModalOpened(false)} title="Edit Claim">
//         {selectedRecord && <EditClaimForm record={selectedRecord} onSubmit={handleEditSubmit} />}
//       </Modal>
//     </>
//   );
// };

// export default ClaimTable;

// import React, { useState, useEffect } from 'react';
// import { Modal, Button, Text, Card, Grid } from '@mantine/core';
// import CollapseTable from '../CollapseTable/CollapseTable';
// import EditClaimForm from '../../Forms/Insurance/EditClaimForm';
// import axios from 'axios';
// import { notifications } from '@mantine/notifications';
// import { IconCheck, IconX } from "@tabler/icons-react";

// const ClaimTable = () => {
//   const [viewModal, setViewModal] = useState(false);
//   const [selectedRecord, setSelectedRecord] = useState(null);
//   const [editModalOpened, setEditModalOpened] = useState(false);
//   const [sortedData, setSortedData] = useState([]);
//   const [sortField, setSortField] = useState("vehicleNumber");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const columns = [
//     { label: "Vehicle Number", accessor: "vehicleNumber" },
//     { label: "Policy Number", accessor: "policyNumber" },
//     { label: "Claim Number", accessor: "claimNumber" },
//     { label: "Claim Date", accessor: "claimDate" },
//     { label: "Claim Amount", accessor: "claimAmount" },
//     { label: "Claim Status", accessor: "claimStatus" },
//     { label: "Settlement Date", accessor: "settlementDate" },
//     {
//       label: "Claim Document",
//       accessor: "document",
//       render: (row) =>
//         row ? (
//           <Button variant="outline" onClick={() => window.open(row, "_blank")}>
//             View Document
//           </Button>
//         ) : (
//           "No Document"
//         ),
//     },
//     {
//       label: "Actions",
//       accessor: "actions",
//       showView: true,
//       showEdit: true,
//       showDelete: true,
//     },
//   ];

//   // Function to fetch claims from API
//   const fetchClaims = async () => {
//     setLoading(true);
//     setError(null);
//     try {
//       const response = await axios.get("http://localhost:9090/carrier/claims");
//       setSortedData(response.data);
//     } catch (err) {
//       setError("Failed to fetch claims. Please try again.");
//       notifications.show({
//         title: "Error",
//         message: "Failed to fetch claims.",
//         color: "red",
//         icon: <IconX />,
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Fetch data on component mount
//   useEffect(() => {
//     fetchClaims();
//   }, []);

//   // Placeholder for insurance form submission
//   const handleInsuranceFormSubmit = () => {
//     // Assuming this is called when the insurance form is submitted
//     fetchClaims(); // Refetch claims after form submission
//   };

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

//   const handleEditSubmit = (updatedRecord) => {
//     setSortedData((prev) =>
//       prev.map((item) =>
//         item.id === updatedRecord.id ? { ...item, ...updatedRecord } : item
//       )
//     );
//     notifications.show({
//       title: 'Success',
//       message: 'Claim record updated successfully',
//       color: "green",
//       icon: <IconCheck />,
//     });
//     setEditModalOpened(false);
//     setSelectedRecord(null);
//   };

//   const handleDelete = async (record) => {
//     setLoading(true);
//     const id = notifications.show({
//       loading: true,
//       title: "Loading",
//       message: "Deleting claim record...",
//       autoClose: false,
//       withCloseButton: false,
//     });

//     try {
//       // Assuming DELETE method; adjust to axios.get if API requires GET
//       await axios.delete(`http://localhost:9090/carrier/claims/${record.id}`);
//       setSortedData((prev) => prev.filter((item) => item.id !== record.id));
//       notifications.update({
//         id,
//         title: "Deleted",
//         message: "Claim record deleted successfully",
//         color: "green",
//         icon: <IconCheck />,
//         autoClose: 1500,
//         loading: false,
//       });
//     } catch (err) {
//       notifications.update({
//         id,
//         title: "Error",
//         message: "Failed to delete claim record.",
//         color: "red",
//         icon: <IconX />,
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
//     { value: 'claimNumber', label: 'Claim Number' },
//     { value: 'claimStatus', label: 'Claim Status' },
//   ];

//   return (
//     <>
//       {error && <Text color="red" mb="md">{error}</Text>}
//       <CollapseTable
//         elements={sortedData}
//         columns={columns}
//         onViewDetails={handleViewDetails}
//         onEdit={handleEditClick}
//         onDelete={handleDelete}
//         filterOptions={filterOptions}
//         sortField={sortField}
//         setSortField={setSortField}
//         loading={loading}
//       />

//       <Modal opened={viewModal} size="lg" onClose={handleCloseModal} title="Claim Details">
//         {selectedRecord && (
//           <Card withBorder padding="sm">
//             <Grid>
//               <Grid.Col span={6}>
//                 <Text size="sm">Vehicle Number: {selectedRecord.vehicleNumber || "N/A"}</Text>
//               </Grid.Col>
//               <Grid.Col span={6}>
//                 <Text size="sm">Claim Number: {selectedRecord.claimNumber}</Text>
//               </Grid.Col>
//               <Grid.Col span={6}>
//                 <Text size="sm">Claim Status: {selectedRecord.claimStatus}</Text>
//               </Grid.Col>
//               <Grid.Col span={6}>
//                 <Text size="sm">Settlement Date: {selectedRecord.settlementDate || "N/A"}</Text>
//               </Grid.Col>
//             </Grid>
//           </Card>
//         )}
//       </Modal>

//       <Modal opened={editModalOpened} size="lg" onClose={() => setEditModalOpened(false)} title="Edit Claim">
//         {selectedRecord && <EditClaimForm record={selectedRecord} onSubmit={handleEditSubmit} />}
//       </Modal>
//     </>
//   );
// };

// export default ClaimTable;

// import React, { useState, useEffect } from 'react';
// import { Modal, Button, Text, Card, Grid, TextInput, Group } from '@mantine/core';
// import CollapseTable from '../CollapseTable/CollapseTable';
// import EditClaimForm from '../../Forms/Insurance/EditClaimForm';
// import axios from 'axios';
// import { notifications } from '@mantine/notifications';
// import { IconCheck, IconX } from "@tabler/icons-react";

// const ClaimTable = () => {
//   const [viewModal, setViewModal] = useState(false);
//   const [selectedRecord, setSelectedRecord] = useState(null);
//   const [editModalOpened, setEditModalOpened] = useState(false);
//   const [sortedData, setSortedData] = useState([]);
//   const [sortField, setSortField] = useState("vehicleNumber");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [formData, setFormData] = useState({ dummyField: '' }); // Placeholder for form

//   const columns = [
//     { label: "Vehicle Number", accessor: "vehicleNumber" },
//     { label: "Policy Number", accessor: "policyNumber" },
//     { label: "Claim Number", accessor: "claimNumber" },
//     { label: "Claim Date", accessor: "claimDate" },
//     { label: "Claim Amount", accessor: "claimAmount" },
//     { label: "Claim Status", accessor: "claimStatus" },
//     { label: "Settlement Date", accessor: "settlementDate" },
//     {
//       label: "Claim Document",
//       accessor: "document",
//       render: (row) =>
//         row ? (
//           <Button variant="outline" onClick={() => window.open(row, "_blank")}>
//             View Document
//           </Button>
//         ) : (
//           "No Document"
//         ),
//     },
//     {
//       label: "Actions",
//       accessor: "actions",
//       showView: true,
//       showEdit: true,
//       showDelete: true,
//     },
//   ];

//   // Function to fetch claims from API
//   const fetchClaims = async () => {
//     setLoading(true);
//     setError(null);
//     try {
//       const response = await axios.get("http://localhost:9090/carrier/claims");
//       console.log("API Response:", response.data); // Debug: Log API response
//       setSortedData(response.data);
//     } catch (err) {
//       console.error("API Error:", err.response || err.message); // Debug: Log error details
//       setError(`Failed to fetch claims: ${err.message}. Please check the server.`);
//       notifications.show({
//         title: "Error",
//         message: "Failed to fetch claims.",
//         color: "red",
//         icon: <IconX />,
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Fetch data on component mount
//   useEffect(() => {
//     fetchClaims();
//   }, []);

//   // Handle insurance/claim form submission
//   const handleInsuranceFormSubmit = (e) => {
//     e.preventDefault();
//     console.log("Form Submitted:", formData); // Debug: Log form data
//     fetchClaims(); // Refetch claims after form submission
//   };

//   const handleCloseModal = () => {
//     setViewModal(false);
//     setSelectedRecord(null);
//   };

//   const handleViewDetails = (record) => {
//     console.log("Viewing Record:", record); // Debug: Log viewed record
//     setSelectedRecord(record);
//     setViewModal(true);
//   };

//   const handleEditClick = (record) => {
//     console.log("Editing Record:", record); // Debug: Log edited record
//     setSelectedRecord(record);
//     setEditModalOpened(true);
//   };

//   const handleEditSubmit = (updatedRecord) => {
//     console.log("Updated Record:", updatedRecord); // Debug: Log updated record
//     setSortedData((prev) =>
//       prev.map((item) =>
//         item.id === updatedRecord.id ? { ...item, ...updatedRecord } : item
//       )
//     );
//     notifications.show({
//       title: 'Success',
//       message: 'Claim record updated successfully',
//       color: "green",
//       icon: <IconCheck />,
//     });
//     setEditModalOpened(false);
//     setSelectedRecord(null);
//   };

//   const handleDelete = async (record) => {
//     setLoading(true);
//     const id = notifications.show({
//       loading: true,
//       title: "Loading",
//       message: "Deleting claim record...",
//       autoClose: false,
//       withCloseButton: false,
//     });

//     try {
//       // Use DELETE method; replace with axios.get if API requires GET
//       await axios.delete(`http://localhost:9090/carrier/claims/${record.id}`);
//       console.log("Deleted Record ID:", record.id); // Debug: Log deleted ID
//       setSortedData((prev) => prev.filter((item) => item.id !== record.id));
//       notifications.update({
//         id,
//         title: "Deleted",
//         message: "Claim record deleted successfully",
//         color: "green",
//         icon: <IconCheck />,
//         autoClose: 1500,
//         loading: false,
//       });
//     } catch (err) {
//       console.error("Delete Error:", err.response || err.message); // Debug: Log error
//       notifications.update({
//         id,
//         title: "Error",
//         message: `Failed to delete claim record: ${err.message}`,
//         color: "red",
//         icon: <IconX />,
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
//     { value: 'claimNumber', label: 'Claim Number' },
//     { value: 'claimStatus', label: 'Claim Status' },
//   ];

//   return (
//     <>
//       {/* Placeholder Form for Testing */}
//       <Card withBorder padding="md" mb="md">
//         <form onSubmit={handleInsuranceFormSubmit}>
//           <TextInput
//             label="Dummy Field (for testing)"
//             placeholder="Enter test data"
//             value={formData.dummyField}
//             onChange={(e) => setFormData({ ...formData, dummyField: e.target.value })}
//             mb="md"
//           />
//           <Button type="submit">Submit Form</Button>
//         </form>
//       </Card>

//       {error && <Text color="red" mb="md">{error}</Text>}
//       <CollapseTable
//         elements={sortedData}
//         columns={columns}
//         onViewDetails={handleViewDetails}
//         onEdit={handleEditClick}
//         onDelete={handleDelete}
//         filterOptions={filterOptions}
//         sortField={sortField}
//         setSortField={setSortField}
//         loading={loading}
//       />

//       <Modal opened={viewModal} size="lg" onClose={handleCloseModal} title="Claim Details">
//         {selectedRecord && (
//           <Card withBorder padding="sm">
//             <Grid>
//               <Grid.Col span={6}>
//                 <Text size="sm">Vehicle Number: {selectedRecord.vehicleNumber || "N/A"}</Text>
//               </Grid.Col>
//               <Grid.Col span={6}>
//                 <Text size="sm">Claim Number: {selectedRecord.claimNumber || "N/A"}</Text>
//               </Grid.Col>
//               <Grid.Col span={6}>
//                 <Text size="sm">Claim Status: {selectedRecord.claimStatus || "N/A"}</Text>
//               </Grid.Col>
//               <Grid.Col span={6}>
//                 <Text size="sm">Settlement Date: {selectedRecord.settlementDate || "N/A"}</Text>
//               </Grid.Col>
//             </Grid>
//           </Card>
//         )}
//       </Modal>

//       <Modal opened={editModalOpened} size="lg" onClose={() => setEditModalOpened(false)} title="Edit Claim">
//         {selectedRecord && <EditClaimForm record={selectedRecord} onSubmit={handleEditSubmit} />}
//       </Modal>
//     </>
//   );
// };

// export default ClaimTable;


import React, { useState, useEffect } from 'react';
import { Modal, Button, Text, Card, Grid, TextInput, Group } from '@mantine/core';
import CollapseTable from '../CollapseTable/CollapseTable';
import EditClaimForm from '../../Forms/Insurance/EditClaimForm';
import axios from 'axios';
import { notifications } from '@mantine/notifications';
import { IconCheck, IconX } from "@tabler/icons-react";

const ClaimTable = () => {
  const [viewModal, setViewModal] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [editModalOpened, setEditModalOpened] = useState(false);
  const [sortedData, setSortedData] = useState([]);
  const [sortField, setSortField] = useState("vehicleNumber");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({ testField: '' }); // Placeholder for form
  const TOKEN = localStorage.getItem('authToken');

  const columns = [
    { label: "Vehicle Number", accessor: "vehicleNumber" },
    { label: "Policy Number", accessor: "policyNumber" },
    { label: "Claim Number", accessor: "claimNumber" },
    { label: "Claim Date", accessor: "claimDate" },
    { label: "Claim Amount", accessor: "claimAmount" },
    { label: "Claim Status", accessor: "claimStatus" },
    { label: "Settlement Date", accessor: "settlementDate" },
    {
      label: "Claim Document",
      accessor: "document",
      render: (row) =>
        row ? (
          <Button variant="outline" onClick={() => window.open(row, "_blank")}>
            View Document
          </Button>
        ) : (
          "No Document"
        ),
    },
    {
      label: "Actions",
      accessor: "actions",
      showView: true,
      showEdit: true,
      showDelete: true,
    },
  ];
  

  // Function to fetch claims from API
  const fetchClaims = async () => {
    setLoading(true);
    setError(null);
    try {
      console.log("Fetching claims from API...");
      // const response = await axios.get("http://localhost:9090/carrier/claims", {
      const response = await axios.get("http://localhost:9090/carrier/claims/all", {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      });
      console.log("API Response:", response.data);
      if (!Array.isArray(response.data)) {
        throw new Error("API response is not an array");
      }
      setSortedData(response.data);
    } catch (err) {
      console.error("API Error:", err.response?.data || err.message);
      setError(`Failed to fetch claims: ${err.message}. Please check the server.`);
      notifications.show({
        title: "Error",
        message: `Failed to fetch claims: ${err.message}`,
        color: "red",
        icon: <IconX />,
      });
      setSortedData([]); // Clear data on error
    } finally {
      setLoading(false);
    }
  };

  // Fetch data on component mount
  useEffect(() => {
    fetchClaims();
  }, []);

  // Handle insurance/claim form submission
  const handleInsuranceFormSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    fetchClaims(); // Refetch claims after form submission
  };

  const handleCloseModal = () => {
    setViewModal(false);
    setSelectedRecord(null);
  };

  const handleViewDetails = (record) => {
    console.log("Viewing Record:", record);
    setSelectedRecord(record);
    setViewModal(true);
  };

  const handleEditClick = (record) => {
    console.log("Editing Record:", record);
    setSelectedRecord(record);
    setEditModalOpened(true);
  };

  const handleEditSubmit = (updatedRecord) => {
    console.log("Updated Record:", updatedRecord);
    setSortedData((prev) =>
      prev.map((item) =>
        item.id === updatedRecord.id ? { ...item, ...updatedRecord } : item
      )
    );
    notifications.show({
      title: 'Success',
      message: 'Claim record updated successfully',
      color: "green",
      icon: <IconCheck />,
    });
    setEditModalOpened(false);
    setSelectedRecord(null);
  };

  const handleDelete = async (record) => {
    setLoading(true);
    const id = notifications.show({
      loading: true,
      title: "Loading",
      message: "Deleting claim record...",
      autoClose: false,
      withCloseButton: false,
    });

    try {
      // Use DELETE method; uncomment below for GET if required
      await axios.delete(`http://localhost:9090/carrier/claims/${record.id}`);
      // Alternative for GET (uncomment if API requires GET):
      // await axios.get(`http://localhost:9090/carrier/claims/${record.id}`);
      console.log("Deleted Record ID:", record.id);
      setSortedData((prev) => prev.filter((item) => item.id !== record.id));
      notifications.update({
        id,
        title: "Deleted",
        message: "Claim record deleted successfully",
        color: "green",
        icon: <IconCheck />,
        autoClose: 1500,
        loading: false,
      });
    } catch (err) {
      console.error("Delete Error:", err.response?.data || err.message);
      notifications.update({
        id,
        title: "Error",
        message: `Failed to delete claim record: ${err.message}`,
        color: "red",
        icon: <IconX />,
        autoClose: 1500,
        loading: false,
      });
    } finally {
      setLoading(false);
    }
  };

  const filterOptions = [
    { value: 'vehicleNumber', label: 'Vehicle Number' },
    { value: 'policyNumber', label: 'Policy Number' },
    { value: 'claimNumber', label: 'Claim Number' },
    { value: 'claimStatus', label: 'Claim Status' },
  ];

  return (
    <>
      {/* Placeholder Form for Testing */}
      <Card withBorder padding="md" mb="md">
        <form onSubmit={handleInsuranceFormSubmit}>
          <TextInput
            label="Test Field (for testing API fetch)"
            placeholder="Enter test data"
            value={formData.testField}
            onChange={(e) => setFormData({ ...formData, testField: e.target.value })}
            mb="md"
          />
          <Button type="submit">Submit Form</Button>
        </form>
      </Card>

      {error && <Text color="red" mb="md">{error}</Text>}
      {loading && <Text mb="md">Loading claims...</Text>}
      {!loading && sortedData.length === 0 && !error && (
        <Text mb="md">No claims found.</Text>
      )}
      <CollapseTable
        elements={sortedData}
        columns={columns}
        onViewDetails={handleViewDetails}
        onEdit={handleEditClick}
        onDelete={handleDelete}
        filterOptions={filterOptions}
        sortField={sortField}
        setSortField={setSortField}
        loading={loading}
      />

      <Modal opened={viewModal} size="lg" onClose={handleCloseModal} title="Claim Details">
        {selectedRecord && (
          <Card withBorder padding="sm">
            <Grid>
              <Grid.Col span={6}>
                <Text size="sm">Vehicle Number: {selectedRecord.vehicleNumber || "N/A"}</Text>
              </Grid.Col>
              <Grid.Col span={6}>
                <Text size="sm">Claim Number: {selectedRecord.claimNumber || "N/A"}</Text>
              </Grid.Col>
              <Grid.Col span={6}>
                <Text size="sm">Claim Status: {selectedRecord.claimStatus || "N/A"}</Text>
              </Grid.Col>
              <Grid.Col span={6}>
                <Text size="sm">Settlement Date: {selectedRecord.settlementDate || "N/A"}</Text>
              </Grid.Col>
            </Grid>
          </Card>
        )}
      </Modal>

      <Modal opened={editModalOpened} size="lg" onClose={() => setEditModalOpened(false)} title="Edit Claim">
        {selectedRecord && <EditClaimForm record={selectedRecord} onSubmit={handleEditSubmit} />}
      </Modal>
    </>
  );
};

export default ClaimTable;