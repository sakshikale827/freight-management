import React, { useState, useMemo, useEffect } from "react";
import {
  Table,
  Paper,
  Pagination,
  TextInput,
  Select,
  Flex,
  Button,
  Modal,
  Text,
  Title,
  Grid,
  Divider,
  Badge,
  Tooltip,
  ActionIcon,
  FileInput,
  Textarea,
} from "@mantine/core";
import {
  Group,
  Stack,
  Anchor,
  ThemeIcon,
} from "@mantine/core";
import {
  IconShieldCheck,
  IconFileText,
  IconCurrencyRupee,
  IconEdit,
} from "@tabler/icons-react";
import { IconEye, IconPencil, IconTrash } from "@tabler/icons-react";
import { notifications, showNotification } from "@mantine/notifications";
import axios from 'axios'; // Import axios for making API calls

const InsurancePolicyTable = ({ initialPolicies }) => {
  const [activePage, setPage] = useState(1); // State for the current page in pagination
  const [search, setSearch] = useState(""); // State for the search input value
  const [sortBy, setSortBy] = useState(""); // State for the column to sort by
  const [filterStatus, setFilterStatus] = useState(""); // State for filtering by status
  const [modalOpen, setModalOpen] = useState(false); // State to control the full details modal
  const [deleteModalOpen, setDeleteModalOpen] = useState(false); // State to control the delete confirmation modal
  const [selectedPolicy, setSelectedPolicy] = useState(null); // State to store the currently selected policy object
  const [policiesData, setPoliciesData] = useState(initialPolicies || []); // State to hold the insurance policy data, initialized with prop or empty array
  const [formValues, setFormValues] = useState({ // State to manage form values for editing
    vehicleNumber: "",
    policyNumber: "",
    insuranceProvider: "",
    policyType: "",
    startDate: "",
    endDate: "",
    renewalDate: "",
    coverageDetails: "",
    premium: "",
    status: "",
    claimStatus: "",
    document: "",
    holderName: ""
  });
  const [editModalOpen, setEditModalOpen] = useState(false); // State to control the edit modal
  const [isDeleting, setIsDeleting] = useState(false); // State to indicate if a delete/save operation is in progress
  const [loading, setLoading] = useState(true); // State to indicate if data is being fetched
  const rowsPerPage = 5; // Number of rows to display per page

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [sendingOtp, setSendingOtp] = useState(false);
  const [verifyingOtp, setVerifyingOtp] = useState(false);
  // const token = "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ2aWthc3JhdGhvZC5jb21wQGdtYWlsLmNvbSIsInVzZXJJZCI6MSwicm9sZSI6IkNBUlJJRVIiLCJpYXQiOjE3NDYyNzc2MjgsImV4cCI6MTc0NjM2NDAyOH0.78-LMxKTiz0twRlT-epEiWCRymXZ_GJYOjCyRaTWIc0";
  const TOKEN = localStorage.getItem('authToken');
 
  const handleSendOtp = async () => {
    if (!email) {
      // alert("Please enter an email address.");
      notifications.show({
        message: 'Please enter an email address.',
        color: 'red',
      });
      return;
    }

    setSendingOtp(true);

    try {
      const policyId = formValues.policyId || 3;
      const response = await fetch(`http://localhost:9090/carrier/insurance/${policyId}/send-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // Authorization: `Bearer ${token}`,
          Authorization: `Bearer ${TOKEN}`,
        },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) throw new Error("Failed to send OTP");

      // alert("OTP sent successfully");
      notifications.show({
        message: 'OTP sent successfully',
        color: 'Green',
      });
    } catch (error) {
      console.error("Error sending OTP:", error);
      // alert("Failed to send OTP");
      notifications.show({
        message: 'Failed to send OTP',
        color: 'red',
      });
    } finally {
      setSendingOtp(false);
    }
  };


  const handleVerifyOtp = async () => {
    if (!email || !otp) {
      // alert("Please enter both email and OTP.");
      notifications.show({
        message: 'Please enter both email and OTP.',
        color: 'red',
      });
      return;
    }

    setVerifyingOtp(true);

    try {
      const policyId = formValues.policyId || 103;
      const url = `http://localhost:9090/carrier/insurance/${policyId}/verify-otp?email=${encodeURIComponent(email)}&otp=${otp}`;

      const response = await fetch(url, {
        method: "POST",
        headers: {
          // Authorization: `Bearer ${token}`,
          Authorization: `Bearer ${TOKEN}`,
        },
      });

      if (!response.ok) throw new Error("OTP verification failed");

      // alert("OTP verified successfully");
      notifications.show({
        message: 'OTP verified successfully',
        color: 'green',
      });
    } catch (error) {
      console.error("Error verifying OTP:", error);
      // alert("Invalid OTP or server error");
      notifications.show({
        message: 'Invalid OTP or server error',
        color: 'red',
      });
    } finally {
      setVerifyingOtp(false);
    }
  };


  useEffect(() => {
    axios.get('http://localhost:9090/carrier/insurance/all',{
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      })
      .then((response) => {
        const data = response.data;
        if (data.length > 0 && data[0].vehicleAcquisitionDisposal?.carrierDTO?.email) {
          setEmail(data[0].vehicleAcquisitionDisposal.carrierDTO.email);
        }
      })
      .catch((error) => {
        console.error('Failed to fetch email:', error);
      });
  }, []);
  const fetchPolicies = async () => {
    setLoading(true); // Set loading to true before fetching data
    try {
      const response = await axios.get('http://localhost:9090/carrier/insurance/all',{
           headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      }); 
      setPoliciesData(response.data); // Update the policiesData state with the fetched data
    } catch (error) {
      console.error("Error fetching policies:", error); // Log any errors during the fetch
      showNotification({ // Display an error notification to the user
        title: 'Error',
        message: 'Failed to load insurance policies.',
        color: 'red',
      });
    } finally {
      setLoading(false); // Set loading to false after the fetch is complete (success or error)
    }
  };

  useEffect(() => {
    fetchPolicies(); // Call fetchPolicies when the component mounts (runs once)
  }, []); // Empty dependency array ensures it runs only on the initial render

  const filteredPolicies = useMemo(() => {
    let currentPolicies = [...policiesData]; // Start with the fetched data

    if (search) {
      currentPolicies = currentPolicies.filter((policy) =>
        policy.vehicleAcquisitionDisposal?.vehicleNumber?.toLowerCase().includes(search.toLowerCase()) // Filter by vehicle number
      );
    }

    if (filterStatus) {
      currentPolicies = currentPolicies.filter(
        (policy) => policy.currentStatus === filterStatus // Filter by policy status
      );
    }

    if (sortBy) {
      currentPolicies = [...currentPolicies].sort((a, b) =>
        (a[sortBy] || "").localeCompare(b[sortBy] || "")
      );
    }

    return currentPolicies; // Return the filtered and sorted policies
  }, [policiesData, search, sortBy, filterStatus]);

  const startIndex = (activePage - 1) * rowsPerPage; // Calculate the starting index for the current page
  const paginatedPolicies = filteredPolicies.slice(startIndex, startIndex + rowsPerPage); // Slice the data for the current page

  const getShortText = (text) => {
    const words = text.split(" "); // Split the text into words
    if (words.length <= 3) return text; // If 3 or fewer words, return the whole text
    return words.slice(0, 3).join(" ") + " ..."; // Otherwise, return the first 3 words with ellipsis
  };

  const handleDelete = async () => {
    setIsDeleting(true); // Set deleting state to true to show loading on the button
    try {
      if (!selectedPolicy?.policyId) { // Check if a policy is selected and has an ID
        console.error("Error: policyId is missing for deletion.");
        showNotification({
          title: 'Error',
          message: 'Could not determine the policy ID for deletion.',
          color: 'red',
        });
        return;
      }

      const deleteApiUrl = `http://localhost:9090/carrier/insurance/${selectedPolicy.policyId}`; // Construct the delete API URL with the policy ID
      await axios.delete(deleteApiUrl); // Make the DELETE request to the backend

      await fetchPolicies(); // Re-fetch the policies after successful deletion to update the UI

      showNotification({ // Show a success notification
        title: 'Policy Deleted',
        message: `Policy with ID ${selectedPolicy.policyId} has been deleted successfully`,
        color: 'green',
      });
    } catch (error) {
      console.error("Error deleting policy:", error); // Log any errors during deletion
      showNotification({ // Show an error notification if deletion fails
        title: 'Error',
        message: 'Failed to delete policy. Please try again.',
        color: 'red',
      });
    } finally {
      setIsDeleting(false); // Reset the deleting state
      setDeleteModalOpen(false); // Close the delete confirmation modal
      setSelectedPolicy(null); // Clear the selected policy
    }
  };

  const handleInputChange = (field, value) => {
    setFormValues((prev) => ({ ...prev, [field]: value })); // Update form values on input change
  };

  const handleSaveEdit = async () => {
    setIsDeleting(true);
    try {
      if (!selectedPolicy?.policyId) {
        console.error("Error: policyId is missing for editing.");
        showNotification({
          title: 'Error',
          message: 'Could not determine the policy ID for editing.',
          color: 'red',
        });
        return;
      }

      const editApiUrl = `http://localhost:9090/carrier/insurance/${selectedPolicy.policyId}`;
      const formData = new FormData();

      const insuranceData = {
        policyNumber: formValues.policyNumber,
        insuranceProvider: formValues.insuranceProvider,
        policyType: formValues.policyType,
        policyStartDate: formValues.startDate,
        policyExpirationDate: formValues.endDate,
        policyRenewalDate: formValues.renewalDate,
        coverageDetails: formValues.coverageDetails,
        premiumAmount: parseFloat(formValues.premium?.replace('₹', '').replace(',', '') || 0),
        currentStatus: formValues.status,
        claimStatus: formValues.claimStatus,
        vehicleAcquisitionDisposal: {
          vehicleNumber: formValues.vehicleNumber,
        },
      };

      formData.append('insurance', JSON.stringify(insuranceData)); // Append the insurance data as a JSON string

      // Handle the document file if a new one was selected
      const documentInput = document.querySelector('input[type="file"][name="document"]');
      if (documentInput?.files?.length > 0) {
        formData.append('insuranceDocument', documentInput.files[0]); // Append the new file
      }

      const response = await axios.put(editApiUrl, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.status === 200) {
        await fetchPolicies();
        showNotification({
          title: 'Policy Updated',
          message: `Policy with ID ${selectedPolicy.policyId} has been updated successfully`,
          color: 'green',
        });
        setEditModalOpen(false);
      } else {
        showNotification({
          title: 'Error',
          message: 'Failed to update policy.',
          color: 'red',
        });
      }
    } catch (error) {
      console.error("Error updating policy:", error);
      showNotification({
        title: 'Error',
        message: 'Failed to update policy. Please try again.',
        color: 'red',
      });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div>
      {loading ? ( // Show loading indicator while fetching data
        <Text align="center" size="lg" mt="md">Loading policies...</Text>
      ) : (
        <Paper radius="md" style={{ padding: "20px 0 0 0" }}>
          <Flex mb="md" justify="space-between" align="center">
            <TextInput
              placeholder="Search by Vehicle Number"
              value={search}
              onChange={(e) => setSearch(e.currentTarget.value)}
              style={{ flex: "0 0 55%" }}
            />
            <Select
              placeholder="Sort by"
              data={[
                { value: "vehicleAcquisitionDisposal.vehicleNumber", label: "Vehicle Number" },
                { value: "insuranceProvider", label: "Insurance Provider" },
                { value: "policyType", label: "Policy Type" },
                { value: "policyStartDate", label: "Start Date" },
                { value: "policyExpirationDate", label: "End Date" },
                { value: "policyRenewalDate", label: "Renewal Date" },
                { value: "premiumAmount", label: "Premium Amount" },
                { value: "currentStatus", label: "Status" },
                { value: "claimStatus", label: "Claim Status" },
              ]}
              value={sortBy}
              onChange={setSortBy}
              clearable
              style={{ flex: "0 0 20%" }}
            />
            <Select
              placeholder="Filter by Status"
              data={["Active", "Expired", "Pending Renewal"]}
              value={filterStatus}
              onChange={setFilterStatus}
              clearable
              style={{ flex: "0 0 20%" }}
            />
          </Flex>

          <Table
            striped highlightOnHover withTableBorder withColumnBorders mt={'40px'}
          >
            <Table.Thead>
              <Table.Tr>
                <Table.Th >Vehicle Number</Table.Th>
                <Table.Th >Policy Number</Table.Th>
                <Table.Th >Insurance Provider</Table.Th>
                <Table.Th >Policy Type</Table.Th>
                <Table.Th >Start Date</Table.Th>
                <Table.Th >End Date</Table.Th>
                <Table.Th >Renewal Date</Table.Th>
                <Table.Th >Coverage Details</Table.Th>
                <Table.Th >Actions</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {paginatedPolicies.map((policy, index) => (
                <Table.Tr
                  key={index}
                >
                  <Table.Td >{policy.vehicleAcquisitionDisposal?.vehicleNumber}</Table.Td>
                  <Table.Td >{policy.policyNumber}</Table.Td>
                  <Table.Td >{policy.insuranceProvider}</Table.Td>
                  <Table.Td >{policy.policyType}</Table.Td>
                  <Table.Td >{policy.policyStartDate}</Table.Td>
                  <Table.Td >{policy.policyExpirationDate}</Table.Td>
                  <Table.Td >{policy.policyRenewalDate}</Table.Td>
                  <Table.Td >
                    <Tooltip label={policy.coverageDetails}>
                      <span>{getShortText(policy.coverageDetails)}</span>
                    </Tooltip>
                  </Table.Td>
                  <Table.Td >
                    <Tooltip
                      label="Edit Policy"
                      position="top"
                      arrowOffset={50}
                      arrowSize={6}
                      withArrow>
                      <ActionIcon
                        size={30}
                        variant="light"
                        mr={10}
                        onClick={() => {
                          setSelectedPolicy(policy);
                          setFormValues({
                            vehicleNumber: policy.vehicleAcquisitionDisposal?.vehicleNumber || '',
                            policyNumber: policy.policyNumber || '',
                            insuranceProvider: policy.insuranceProvider || '',
                            policyType: policy.policyType || '',
                            startDate: policy.policyStartDate || '',
                            endDate: policy.policyExpirationDate || '',
                            renewalDate: policy.policyRenewalDate || '',
                            coverageDetails: policy.coverageDetails || '',
                            premium: policy.premiumAmount ? `₹${policy.premiumAmount}` : '',
                            status: policy.currentStatus || '',
                            claimStatus: policy.claimStatus || '',
                            document: policy.document || '',
                            holderName: policy.vehicleAcquisitionDisposal?.vendorName || '',
                          });
                          setEditModalOpen(true);
                        }}
                      >
                        <IconEdit stroke={2} />
                      </ActionIcon>
                    </Tooltip>
                    <Tooltip label="View Policy Details"
                      position="top"
                      arrowOffset={50}
                      arrowSize={6}
                      withArrow>
                      <ActionIcon
                        size={30}
                        variant="light"
                        mr={10}
                        onClick={() => {
                          setSelectedPolicy(policy);
                          setModalOpen(true);
                        }}
                      >
                        <IconEye stroke={2} />
                      </ActionIcon>
                    </Tooltip>
                    <Tooltip label="Delete Policy" position="top"
                      arrowOffset={50}
                      arrowSize={6}
                      withArrow>
                      <ActionIcon
                        size={30}
                        color="red"
                        variant="light"
                        loading={isDeleting && selectedPolicy?.policyId === policy.policyId}
                        onClick={() => {
                          setSelectedPolicy(policy);
                          setDeleteModalOpen(true);
                        }}
                      >
                        <IconTrash stroke={2} />
                      </ActionIcon>
                    </Tooltip>
                  </Table.Td>
                </Table.Tr>
              ))}
              {paginatedPolicies.length === 0 && !loading && (
                <Table.Tr>
                  <Table.Td colSpan={10} align="center">
                    No policies found
                  </Table.Td>
                </Table.Tr>
              )}
            </Table.Tbody>
          </Table>

          <Flex justify="center" p="md">
            <Pagination
              total={Math.ceil(filteredPolicies.length / rowsPerPage)}
              value={activePage}
              onChange={setPage}
              size="md"
              siblings={1}
              boundaries={1}
              radius="sm"
            />
          </Flex>
        </Paper>
      )}

      <Modal
        opened={modalOpen}
        onClose={() => setModalOpen(false)}
        title={
          <Group spacing="xs">
            <ThemeIcon variant="light" radius="xl" size="lg" color="indigo">
              <IconShieldCheck size={20} />
            </ThemeIcon>
            <Title order={4}>Insurance Policy Details</Title>
          </Group>
        }
        size="xl"
        overlayProps={{ backgroundOpacity: 0.55, blur: 3 }}
        centered
        padding="lg"
      >
        {selectedPolicy && (
          <Paper p="xl" withBorder>
            <Stack spacing="xl">
              <Grid gutter="md">
                <Grid.Col span={6}>
                  <Text size="sm" c="dimmed">Vehicle Number</Text>
                  <Text fw={600}>{selectedPolicy.vehicleAcquisitionDisposal?.vehicleNumber}</Text>
                </Grid.Col>
                <Grid.Col span={6}>
                  <Text size="sm" c="dimmed">Policy Number</Text>
                  <Text fw={600}>{selectedPolicy.policyNumber}</Text>
                </Grid.Col>
                <Grid.Col span={6}>
                  <Text size="sm" c="dimmed">Insurance Provider</Text>
                  <Text fw={600}>{selectedPolicy.insuranceProvider}</Text>
                </Grid.Col>
                <Grid.Col span={6}>
                  <Text size="sm" c="dimmed">Policy Type</Text>
                  <Badge color="blue" variant="light">{selectedPolicy.policyType}</Badge>
                </Grid.Col>
              </Grid>

              <Divider label="Coverage Dates" labelPosition="center" />

              <Grid gutter="md">
                <Grid.Col span={4}>
                  <Text size="sm" c="dimmed">Start Date</Text>
                  <Text fw={500}>{selectedPolicy.policyStartDate}</Text>
                </Grid.Col>
                <Grid.Col span={4}>
                  <Text size="sm" c="dimmed">End Date</Text>
                  <Text fw={500}>{selectedPolicy.policyExpirationDate}</Text>
                </Grid.Col>
                <Grid.Col span={4}>
                  <Text size="sm" c="dimmed">Renewal Date</Text>
                  <Text fw={500}>{selectedPolicy.policyRenewalDate}</Text>
                </Grid.Col>
              </Grid>

              <Divider label="Coverage & Status" labelPosition="center" />

              <Grid gutter="md">
                <Grid.Col span={12}>
                  <Text size="sm" c="dimmed">Coverage Details</Text>
                  <Text>{selectedPolicy.coverageDetails}</Text>
                </Grid.Col>
                <Grid.Col span={6}>
                  <Text size="sm" c="dimmed">Premium</Text>
                  <Group spacing="xs">
                    <IconCurrencyRupee size={16} color="green" />
                    <Text fw={600} c="green">{selectedPolicy.premiumAmount}</Text>
                  </Group>
                </Grid.Col>
                <Grid.Col span={6}>
                  <Text size="sm" c="dimmed">Status</Text>
                  <Badge
                    color={selectedPolicy.currentStatus === "Active" ? "green" : (selectedPolicy.currentStatus === "Expired" ? "red" : "yellow")}
                    variant="filled"
                  >
                    {selectedPolicy.currentStatus}
                  </Badge>
                </Grid.Col>
                <Grid.Col span={6}>
                  <Text size="sm" c="dimmed">Claim Status</Text>
                  <Text fw={600}>{selectedPolicy.claimStatus}</Text>
                </Grid.Col>
                <Grid.Col span={6}>
                  <Text size="sm" c="dimmed">Document</Text>
                  {selectedPolicy.document ? (
                    <Anchor href={selectedPolicy.document} target="_blank" rel="noopener noreferrer">
                      <Group spacing="xs">
                        <ThemeIcon color="orange" variant="light">
                          <IconFileText size={18} />
                        </ThemeIcon>
                        <Text>View Document</Text>
                      </Group>
                    </Anchor>
                  ) : (
                    <Text c="dimmed">No document uploaded</Text>
                  )}
                </Grid.Col>
              </Grid>

              <Divider label="Policy Holder" labelPosition="center" />

              <Grid>
                <Grid.Col span={12}>
                  <Text size="sm" c="dimmed">Holder Name</Text>
                  <Text fw={600}>{selectedPolicy.vehicleAcquisitionDisposal?.vendorName}</Text>
                </Grid.Col>
              </Grid>
            </Stack>
          </Paper>
        )}
      </Modal>

      <Modal
        opened={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title={<Title order={4}>Are you sure you want to delete?</Title>}
        size="sm"
        centered
        overlayProps={{ backgroundOpacity: 0.55, blur: 3 }}
      >
        <Flex gap="20px" align="center">
          <Button variant="outline" onClick={() => setDeleteModalOpen(false)}>
            No
          </Button>
          <Button
            color="red"
            loading={isDeleting}
            onClick={handleDelete}
            disabled={isDeleting}
          >
            Yes, Delete
          </Button>
        </Flex>
      </Modal>

      {/* <Modal
        opened={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        title="Edit Insurance Policy"
        size="xl"
        centered
        overlayProps={{ backgroundOpacity: 0.55, blur: 3 }}
      >
        <Grid>
          <Grid.Col span={6}>
            <TextInput
              label="Vehicle Number"
              value={formValues.vehicleNumber}
              onChange={(e) => handleInputChange("vehicleNumber", e.target.value)}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Policy Number"
              value={formValues.policyNumber}
              readOnly
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Insurance Provider"
              value={formValues.insuranceProvider}
              onChange={(e) => handleInputChange("insuranceProvider", e.target.value)}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Policy Type"
              value={formValues.policyType}
              onChange={(e) => handleInputChange("policyType", e.target.value)}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Start Date"
              type="date"
              value={formValues.startDate}
              onChange={(e) => handleInputChange("startDate", e.target.value)}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="End Date"
              type="date"
              value={formValues.endDate}
              onChange={(e) => handleInputChange("endDate", e.target.value)}
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <TextInput
              label="Renewal Date"
              type="date"
              value={formValues.renewalDate}
              onChange={(e) => handleInputChange("renewalDate", e.target.value)}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <Textarea
              label="Coverage Details"
              value={formValues.coverageDetails}
              placeholder="Enter Coverage Details"
              onChange={(e) => handleInputChange("coverageDetails", e.target.value)}
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <TextInput
              label="Premium Amount"
              value={formValues.premium}
              placeholder="Enter Premium Amount"
              onChange={(e) => handleInputChange("premium", e.target.value)}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <Select
              label="Current Status"
              data={["Active", "Expired", "Pending Renewal"]}
              value={formValues.status}
              placeholder="Select Current Status"
              onChange={(value) => handleInputChange("status", value)}
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <Select
              label="Claim Status"
              data={["Pending", "Ongoing", "Resolved", "No Claim"]}
              value={formValues.claimStatus}
              placeholder="Select Claim Status"
              onChange={(value) => handleInputChange("claimStatus", value)}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <FileInput
              name="document"
              label="Upload Insurance Document"
              placeholder="Upload File"
              onChange={(file) => handleInputChange("document", file?.name || formValues.document)}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Holder Name"
              value={formValues.holderName}
              onChange={(e) => handleInputChange("holderName", e.target.value)}
            />
          </Grid.Col>

          <Grid.Col span={12} mt="md">
            <Button loading={isDeleting} onClick={handleSaveEdit}>
              Save Changes
            </Button>
          </Grid.Col>
        </Grid>
      </Modal> */}


      <Modal
        opened={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        title="Edit Insurance Policy"
        size="xl"
        centered
        overlayProps={{ backgroundOpacity: 0.55, blur: 3 }}
      >
        <Grid>
          <Grid.Col span={6}>
            <TextInput
              label="Vehicle Number"
              value={formValues.vehicleNumber}
              onChange={(e) => handleInputChange("vehicleNumber", e.target.value)}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput label="Policy Number" value={formValues.policyNumber} readOnly />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Insurance Provider"
              value={formValues.insuranceProvider}
              onChange={(e) => handleInputChange("insuranceProvider", e.target.value)}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Policy Type"
              value={formValues.policyType}
              onChange={(e) => handleInputChange("policyType", e.target.value)}
            />
          </Grid.Col>

          <Grid.Col span={3}>
            <TextInput
              label="Email"
              placeholder="rahul.sharma@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled
              required
            />
          </Grid.Col>
          <Grid.Col span={3}>
            <Button fullWidth variant="outline" mt={24} loading={sendingOtp} onClick={handleSendOtp}>
              Send OTP
            </Button>
          </Grid.Col>
          <Grid.Col span={3}>
            <TextInput
              label="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
            />
          </Grid.Col>
          <Grid.Col span={3}>
            <Button fullWidth variant="light" color="green" mt={22} loading={verifyingOtp} onClick={handleVerifyOtp}>
              Verify OTP
            </Button>
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput label="Phone Number" placeholder="+91 98765 43210" />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Start Date"
              type="date"
              value={formValues.startDate}
              onChange={(e) => handleInputChange("startDate", e.target.value)}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="End Date"
              type="date"
              value={formValues.endDate}
              onChange={(e) => handleInputChange("endDate", e.target.value)}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Renewal Date"
              type="date"
              value={formValues.renewalDate}
              onChange={(e) => handleInputChange("renewalDate", e.target.value)}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <Textarea
              label="Coverage Details"
              value={formValues.coverageDetails}
              placeholder="Enter Coverage Details"
              onChange={(e) => handleInputChange("coverageDetails", e.target.value)}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Premium Amount"
              value={formValues.premium}
              placeholder="Enter Premium Amount"
              onChange={(e) => handleInputChange("premium", e.target.value)}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <Select
              label="Current Status"
              data={["Active", "Expired", "Pending Renewal"]}
              value={formValues.status}
              placeholder="Select Current Status"
              onChange={(value) => handleInputChange("status", value)}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <Select
              label="Claim Status"
              data={["Pending", "Ongoing", "Resolved", "No Claim"]}
              value={formValues.claimStatus}
              placeholder="Select Claim Status"
              onChange={(value) => handleInputChange("claimStatus", value)}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <FileInput
              name="document"
              label="Upload Insurance Document"
              placeholder="Upload File"
              onChange={(file) => handleInputChange("document", file?.name || formValues.document)}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Holder Name"
              value={formValues.holderName}
              onChange={(e) => handleInputChange("holderName", e.target.value)}
            />
          </Grid.Col>

          <Grid.Col span={12} mt="md">
            <Button loading={isDeleting} onClick={handleSaveEdit}>
              Save Changes
            </Button>
          </Grid.Col>
        </Grid>
      </Modal>
    </div>
  );
};

export default InsurancePolicyTable;