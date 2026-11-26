// import React, { useEffect, useState } from "react";
// import {
//   Table,
//   Container,
//   Title,
//   Loader,
//   Pagination,
//   Center,
//   ActionIcon,
//   Tooltip,
// } from "@mantine/core";
// import { IconEye, IconEdit, IconTrash } from "@tabler/icons-react";

// const WarehouseAddressTable = () => {
//   const [warehouseAddresses, setWarehouseAddresses] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [currentPage, setCurrentPage] = useState(1);
//   const pageSize = 6;

//   useEffect(() => {
//     // Dummy data to simulate fetched data
//     const dummyData = [
//       {
//         warehouseName: "Warehouse A",
//         companyName: "LogiCorp Pvt Ltd",
//         address: "123 Alpha Street",
//         pin: "411001",
//         city: "Pune",
//         district: "Pune",
//         state: "Maharashtra",
//       },
//       {
//         warehouseName: "Warehouse B",
//         companyName: "FreightX Ltd",
//         address: "456 Beta Avenue",
//         pin: "560076",
//         city: "Bangalore",
//         district: "Bangalore Urban",
//         state: "Karnataka",
//       },
//       {
//         warehouseName: "Warehouse C",
//         companyName: "ShipHub Inc",
//         address: "789 Gamma Road",
//         pin: "400001",
//         city: "Mumbai",
//         district: "Mumbai",
//         state: "Maharashtra",
//       },
//       {
//         warehouseName: "Warehouse D",
//         companyName: "DeliveryPros",
//         address: "21 Delta Lane",
//         pin: "600001",
//         city: "Chennai",
//         district: "Chennai",
//         state: "Tamil Nadu",
//       },
//       {
//         warehouseName: "Warehouse E",
//         companyName: "QuickShip",
//         address: "11 Epsilon Nagar",
//         pin: "110001",
//         city: "Delhi",
//         district: "New Delhi",
//         state: "Delhi",
//       },
//       {
//         warehouseName: "Warehouse F",
//         companyName: "SwiftHaul",
//         address: "31 Omega Street",
//         pin: "380001",
//         city: "Ahmedabad",
//         district: "Ahmedabad",
//         state: "Gujarat",
//       },
//       {
//         warehouseName: "Warehouse G",
//         companyName: "GlobalShippers",
//         address: "16 Zeta Plaza",
//         pin: "700001",
//         city: "Kolkata",
//         district: "Kolkata",
//         state: "West Bengal",
//       },
//     ];

//     setTimeout(() => {
//       setWarehouseAddresses(dummyData);
//       setLoading(false);
//     }, 1000); // simulate loading
//   }, []);

//   const totalPages = Math.ceil(warehouseAddresses.length / pageSize);
//   const startIndex = (currentPage - 1) * pageSize;
//   const paginatedAddresses = warehouseAddresses.slice(startIndex, startIndex + pageSize);

//   return (
//     <Container w="100%" fluid>
//       <Title order={3} mb="md">Warehouse Address List</Title>
//       {loading ? (
//         <Loader size="md" />
//       ) : (
//         <>
//           <Table striped highlightOnHover withTableBorder withColumnBorders>
//             <Table.Thead>
//               <Table.Tr>
//                 <Table.Th>Warehouse Name</Table.Th>
//                 <Table.Th>Company Name</Table.Th>
//                 <Table.Th>Address</Table.Th>
//                 <Table.Th>PIN Code</Table.Th>
//                 <Table.Th>City</Table.Th>
//                 <Table.Th>District</Table.Th>
//                 <Table.Th>State</Table.Th>
//                 <Table.Th>Actions</Table.Th>
//               </Table.Tr>
//             </Table.Thead>
//             <Table.Tbody>
//               {paginatedAddresses.length > 0 ? (
//                 paginatedAddresses.map((addr, index) => (
//                   <Table.Tr key={index}>
//                     <Table.Td>{addr.warehouseName}</Table.Td>
//                     <Table.Td>{addr.companyName}</Table.Td>
//                     <Table.Td>{addr.address}</Table.Td>
//                     <Table.Td>{addr.pin}</Table.Td>
//                     <Table.Td>{addr.city}</Table.Td>
//                     <Table.Td>{addr.district}</Table.Td>
//                     <Table.Td>{addr.state}</Table.Td>
//                     <Table.Td>

//                       <Tooltip label="Edit" withArrow>
//                         <ActionIcon size={30} variant="light" ml="sm">
//                           <IconEdit stroke={2} />
//                         </ActionIcon>
//                       </Tooltip>
//                       <Tooltip label="View" withArrow>
//                         <ActionIcon size={30} variant="light" ml="sm">
//                           <IconEye stroke={2} />
//                         </ActionIcon>
//                       </Tooltip>
//                       <Tooltip label="Delete" withArrow>
//                         <ActionIcon size={30} variant="light" ml="sm" color="red">
//                           <IconTrash stroke={2} />
//                         </ActionIcon>
//                       </Tooltip>
//                     </Table.Td>
//                   </Table.Tr>
//                 ))
//               ) : (
//                 <Table.Tr>
//                   <Table.Td colSpan={8} align="center">
//                     No Data Available
//                   </Table.Td>
//                 </Table.Tr>
//               )}
//             </Table.Tbody>
//           </Table>

//           {totalPages > 1 && (
//             <Center>
//               <Pagination
//                 total={totalPages}
//                 page={currentPage}
//                 onChange={setCurrentPage}
//                 mt="md"
//               />
//             </Center>
//           )}
//         </>
//       )}
//     </Container>
//   );
// };

// export default WarehouseAddressTable;


import React, { useEffect, useState } from "react";
import {
  Table,
  Container,
  Title,
  Loader,
  Pagination,
  Center,
  ActionIcon,
  Tooltip,
  Modal,
  Text,
  Group,
  TextInput,
  Button,
} from "@mantine/core";
import { IconEye, IconEdit, IconTrash } from "@tabler/icons-react";
import {
  Paper,
  Stack,
  Divider,
  ThemeIcon,
} from "@mantine/core";
import {
  IconBuildingWarehouse,
  IconBuildingFactory2,
  IconMapPin,
  IconLocation,
  IconMap,
  IconBuildingCommunity,
  IconRoad,
} from "@tabler/icons-react";
import {
  Grid,
  FileInput,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";


const WarehouseAddressTable = ({refreshTrigger }) => {
  const [warehouseAddresses, setWarehouseAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editFormData, setEditFormData] = useState(null);

  const [otpSent, setOtpSent] = useState(false);
  const [enteredOtp, setEnteredOtp] = useState("");
  const [otpVerified, setOtpVerified] = useState(false);
  const [refreshToggle, setRefreshToggle] = useState(false);
  const [deleteModalOpened, setDeleteModalOpened] = useState(false);

  const pageSize = 6;
  const TOKEN = localStorage.getItem('authToken');

  // const token =
  //   "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJkb2lmcHJpeWFua2ExMjM0QGdtYWlsLmNvbSIsInVzZXJJZCI6MTMsInJvbGUiOiJXQVJFSE9VU0VfTUFOQUdFUiIsImlhdCI6MTc0NjQyNjYxOSwiZXhwIjoxNzQ2NTEzMDE5fQ.lDURiTYNp-p886FvITg6ldc1I8Yg_OZupehVXpWfnbM";

  const refreshTableData = () => {
    setRefreshToggle(prev => !prev); // triggers useEffect to refetch
  };
    const fetchAddresses = async () => {
      setLoading(true);
      try {
        const response = await fetch("http://localhost:9090/warehouse/address", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${TOKEN}`, // ✅ use variable
          },
        });

        if (!response.ok) {
          throw new Error("Failed to fetch warehouse addresses");
        }

        const data = await response.json();
        console.log("Fetched warehouse data:", data); // 🐛 Add this line
        setWarehouseAddresses(data);
      } catch (error) {
        console.log("Error fetching data:", error.message);
      } finally {
        setLoading(false);
      }
    };


  useEffect(() => {
    fetchAddresses();
  }, [TOKEN,refreshToggle,refreshTrigger ]);

  

  const totalPages = Math.ceil(warehouseAddresses.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedAddresses = warehouseAddresses.slice(
    startIndex,
    startIndex + pageSize
  );

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`http://localhost:9090/warehouse/address/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      });

      if (!response.ok) throw new Error("Failed to delete address");

      notifications.show({
        message: "Address deleted successfully!",
        color: 'green',
      });
      // Update state to remove deleted item from the list
      setRefreshToggle(prev => !prev);
      setWarehouseAddresses((prev) => prev.filter((item) => item.id !== id));
      setDeleteModalOpened(false);
    } catch (error) {
      console.error("Delete error:", error);
      notifications.show({
        message: "Failed to delete address",
        color: 'red',
      });
    }
  };


  const handleViewClick = async (addressId) => {
    try {
      const response = await fetch(`http://localhost:9090/warehouse/address/${addressId}`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch address details");
      }

      const data = await response.json();
      console.log("Fetched single address:", data);
      setSelectedAddress(data);
      setViewModalOpen(true);
    } catch (error) {
      console.error("View error:", error);
      notifications.show({
        message: "Failed to load address details",
        color: 'red',
      });
    }
  };


  const handleSendOtp = async () => {

    try {
      const response = await fetch(
        `http://localhost:9090/user/send-otp?email=${editFormData.email}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${TOKEN}`,
          },
        }
      );

      if (response.ok) {
        setOtpSent(true);
        setOtpVerified(false);
        setEnteredOtp("");
        notifications.show({
          message: "OTP sent to your email",
          color: 'green',
        });
      } else {
        alert("Failed to send OTP");
        notifications.show({
          message: "Failed to send OTP",
          color: 'red',
        });
      }
    } catch (error) {
      console.error("Error sending OTP:", error);
      notifications.show({
        message: "Something went wrong. Please try again!",
        color: 'red',
      });
    }

  };

  const handleVerifyOtp = async () => {

    if (!enteredOtp || !editFormData.email) {
      notifications.show({
        message: "Please enter both email and OTP!",
        color: 'green',
      });
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:9090/user/verify-otp?email=${editFormData.email}&otp=${enteredOtp}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${TOKEN}`,
          },
        }
      );

      const resultText = await response.text();
      console.log(resultText);
      notifications.show({
        message: "OTP verified!",
        color: 'green',
      });
      setOtpVerified(resultText.trim() === "OTP Verified");
    } catch (error) {
      console.error("Verify OTP Error:", error);

      notifications.show({
        message: "Failed to verify OTP!",
        color: 'red',
      });
      setOtpVerified(false);
    }


  };


  return (

    <Container w="100%" fluid>
      <Title order={3} mb="md">
        Warehouse Address List
      </Title>

      {loading ? (
        <Loader size="md" />
      ) : (
        <>
          <Table striped highlightOnHover withTableBorder withColumnBorders>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Warehouse Name</Table.Th>
                <Table.Th>Company Name</Table.Th>
                <Table.Th>Address</Table.Th>
                <Table.Th>PIN Code</Table.Th>
                <Table.Th>City</Table.Th>
                <Table.Th>District</Table.Th>
                <Table.Th>State</Table.Th>
                <Table.Th>Actions</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {paginatedAddresses.length > 0 ? (
                paginatedAddresses.map((addr, index) => (
                  <Table.Tr key={index}>
                    <Table.Td>{addr.warehouseName}</Table.Td>
                    <Table.Td>{addr.warehouseCompanyName}</Table.Td>
                    <Table.Td>{addr.addressLine1 + ', ' + addr.addressLine2}</Table.Td>
                    <Table.Td>{addr.pinCode}</Table.Td>
                    <Table.Td>{addr.city}</Table.Td>
                    <Table.Td>{addr.district}</Table.Td>
                    <Table.Td>{addr.state}</Table.Td>
                    <Table.Td>
                      <Tooltip label="Edit" withArrow>
                        <ActionIcon
                          size={30}
                          variant="light"
                          ml="sm"
                          onClick={() => {
                            setEditFormData(addr);
                            setEditModalOpen(true);
                            
                          }}
                        >
                          <IconEdit stroke={2} />
                        </ActionIcon>
                      </Tooltip>

                      <Tooltip label="View" withArrow>
                        <ActionIcon
                          size={30}
                          variant="light"
                          ml="sm"
                          onClick={() => handleViewClick(addr.id)}
                        >
                          <IconEye stroke={2} />
                        </ActionIcon>
                      </Tooltip>

                      <Tooltip label="Delete" withArrow>
                        <ActionIcon
                          size={30}
                          variant="light"
                          ml="sm"
                          color="red"
                         //onClick={() => handleDelete(addr.id) }// call the delete function
                         onClick={() => {
                            setSelectedAddress(addr); // Set the selected entry for delete action
                            setDeleteModalOpened(true); // Open the delete confirmation modal
                          }}
                        >
                          <IconTrash stroke={2} />
                        </ActionIcon>
                      </Tooltip>

                    </Table.Td>
                  </Table.Tr>
                ))
              ) : (
                <Table.Tr>
                  <Table.Td colSpan={8} align="center">
                    No Data Available
                  </Table.Td>
                </Table.Tr>
              )}
            </Table.Tbody>
          </Table>

          {totalPages > 1 && (
            <Center>
              <Pagination
                total={totalPages}
                page={currentPage}
                onChange={setCurrentPage}
                mt="md"
              />
            </Center>
          )}
        </>
      )}

       {/* Delete Modal */}
            <Modal
              opened={deleteModalOpened}
              onClose={() => setDeleteModalOpened(false)}
              title="Are you sure?"
              centered
            >
              <Text>
                Are you sure you want to delete this entry? This action cannot be undone.
              </Text>
              <Group position="right" mt="md">
                <Button variant="default" onClick={() => setDeleteModalOpened(false)}>
                  Cancel
                </Button>
                <Button color="red" onClick={() => handleDelete(selectedAddress.id)}>
                  Delete
                </Button>
      
              </Group>
            </Modal>

      {/* View Modal */}

      <Modal
        opened={viewModalOpen}
        onClose={() => setViewModalOpen(false)}
        title="Warehouse Details"
        centered
        size="xl"
        overlayProps={{ backgroundOpacity: 0.55, blur: 3 }}
        padding="lg"
      >
        {selectedAddress && (
          <Paper p="lg" withBorder >
            <Stack spacing="md">
              <Group align="flex-start">
                <ThemeIcon variant="light" color="blue" radius="xl">
                  <IconBuildingWarehouse size={18} />
                </ThemeIcon>
                <div>
                  <Text size="sm" c="dimmed">Warehouse Name</Text>
                  <Text fw={600}>{selectedAddress.warehouseName}</Text>
                </div>
              </Group>

              <Group align="flex-start">
                <ThemeIcon variant="light" color="grape" radius="xl">
                  <IconBuildingFactory2 size={18} />
                </ThemeIcon>
                <div>
                  <Text size="sm" c="dimmed">Company Name</Text>
                  <Text fw={600}>{selectedAddress.warehouseCompanyName}</Text>
                </div>
              </Group>

              <Divider label="Location" labelPosition="center" />

              <Group align="flex-start">
                <ThemeIcon variant="light" color="green" radius="xl">
                  <IconMapPin size={18} />
                </ThemeIcon>
                <div>
                  <Text size="sm" c="dimmed">Address</Text>
                  <Text>{selectedAddress.addressLine1}, {selectedAddress.addressLine2}</Text>
                </div>
              </Group>

              <Group align="flex-start">
                <ThemeIcon variant="light" color="orange" radius="xl">
                  <IconRoad size={18} />
                </ThemeIcon>
                <div>
                  <Text size="sm" c="dimmed">PIN Code</Text>
                  <Text>{selectedAddress.pinCode}</Text>
                </div>
              </Group>

              <Group align="flex-start">
                <ThemeIcon variant="light" color="cyan" radius="xl">
                  <IconMap size={18} />
                </ThemeIcon>
                <div>
                  <Text size="sm" c="dimmed">City</Text>
                  <Text>{selectedAddress.city}</Text>
                </div>
              </Group>

              <Group align="flex-start">
                <ThemeIcon variant="light" color="violet" radius="xl">
                  <IconBuildingCommunity size={18} />
                </ThemeIcon>
                <div>
                  <Text size="sm" c="dimmed">District</Text>
                  <Text>{selectedAddress.district}</Text>
                </div>
              </Group>

              <Group align="flex-start">
                <ThemeIcon variant="light" color="teal" radius="xl">
                  <IconLocation size={18} />
                </ThemeIcon>
                <div>
                  <Text size="sm" c="dimmed">State</Text>
                  <Text>{selectedAddress.state}</Text>
                </div>
              </Group>
            </Stack>
          </Paper>
        )}
      </Modal>

      <Modal
        opened={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        title="Edit Warehouse Address"
        centered
        size={'lg'}
      >
        {editFormData && (
          <form
            onSubmit={async (e) => {
              e.preventDefault();

              try {
                const formData = new FormData();
                const dataToSend = {
                  warehouseName: editFormData.warehouseName,
                  warehouseCompanyName: editFormData.warehouseCompanyName,
                  addressLine1: editFormData.addressLine1,
                  addressLine2: editFormData.addressLine2,
                  city: editFormData.city,
                  district: editFormData.district,
                  state: editFormData.state,
                  pinCode: editFormData.pinCode,
                  country: editFormData.country || "India",
                };

                formData.append("data", JSON.stringify(dataToSend));

                if (editFormData.document) {
                  formData.append("document", editFormData.document);
                }

                const response = await fetch(`http://localhost:9090/warehouse/address/${editFormData.id}`, {
                  method: "PUT",
                  headers: {
                    Authorization: `Bearer ${TOKEN}`,
                  },
                  body: formData,
                });

                if (response.ok) {
                  notifications.show({
                    message: "Warehouse details updated successfully!",
                    color: 'green',
                  });
                  setRefreshToggle(prev => !prev);
                  setEditModalOpen(false);

                } else {
                  const error = await response.text();
                  console.log(`Failed to update: ${error}`);
                  notifications.show({
                    message: "Failed to update",
                    color: 'red',
                  });
                }
              } catch (error) {
                notifications.show({
                  message: "error occured",
                  color: 'red',
                });
                console.error(error);
              }
            }}


          >
            <Grid>
              <Grid.Col span={6}>
                <TextInput
                  label="Warehouse Name"
                  value={editFormData.warehouseName}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, warehouseName: e.target.value })
                  }
                  required
                 mt="sm"
                />
              </Grid.Col>
              <Grid.Col span={6}>
                <TextInput
                  label="Company Name"
                  value={editFormData.warehouseCompanyName}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, warehouseCompanyName: e.target.value })
                  }
                  mt="sm"
                  required
                />
              </Grid.Col>
            </Grid>

            <TextInput
              label="Address Line 1"
              value={editFormData.addressLine1}
              onChange={(e) =>
                setEditFormData({ ...editFormData, addressLine1: e.target.value })
              }
              mt="sm"
              required
            />
            <TextInput
              label="Address Line 2"
              value={editFormData.addressLine2}
              onChange={(e) =>
                setEditFormData({ ...editFormData, addressLine2: e.target.value })
              }
              mt="sm"
            />
            <Grid>
              <Grid.Col span={6}>
                <TextInput
                  label="PIN Code"
                  value={editFormData.pinCode}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, pinCode: e.target.value })
                  }
                  mt="sm"
                  required
                />
              </Grid.Col>
              <Grid.Col span={6}>
                <TextInput
                  label="City"
                  value={editFormData.city}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, city: e.target.value })
                  }
                  mt="sm"
                  required
                />
              </Grid.Col>
            </Grid>

            <Grid>
              <Grid.Col span={6}>
                <TextInput
                  label="District"
                  value={editFormData.district}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, district: e.target.value })
                  }
                  mt="sm"
                  required
                />
              </Grid.Col>
              <Grid.Col span={6}>
                <TextInput
                  label="State"
                  value={editFormData.state}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, state: e.target.value })
                  }
                  mt="sm"
                  required
                />
              </Grid.Col>
             </Grid>
               <Grid>
              <Grid.Col span={12}>
                <FileInput
                  label="Document"
                  placeholder="Upload Document"
                  type="file"
                  accept="application/pdf,image/*"
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, document: e.target.files[0] })
                  }
                  required
                />
              </Grid.Col>
            </Grid>

            <Grid>
              <Grid.Col span={6}>
                <TextInput
                  label="Email (for OTP verification)"
                   placeholder="email"
                  value={editFormData.email || ""}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, email: e.target.value })
                  }
                  required
                />
              </Grid.Col>
              <Grid.Col span={6} style={{ display: "flex", alignItems: "flex-end" }}>
                {!otpSent ? (
                  <Button size="sm" onClick={handleSendOtp}>
                    Send OTP
                  </Button>
                ) : (
                  <>
                    <Button size="sm" mr="xs" onClick={handleSendOtp}>
                      Resend OTP
                    </Button>
                  </>
                )}
              </Grid.Col>
            </Grid>

            {otpSent && (
              <Grid>
                <Grid.Col span={6}>
                  <TextInput
                    label="Enter OTP"
                    placeholder="Enter the OTP sent to your email"
                    value={enteredOtp}
                    onChange={(e) => setEnteredOtp(e.target.value)}
                    required
                  />
                </Grid.Col>
                <Grid.Col span={6} style={{ display: "flex", alignItems: "flex-end" }}>
                  <Button size="sm" onClick={handleVerifyOtp}>
                    Verify OTP
                  </Button>
                </Grid.Col>
              </Grid>
            )}

            <Group mt="lg" position="right">
              <Button type="submit" color="blue" variant="filled">
                Save
              </Button>
            </Group>
          </form>
        )}
      </Modal>
      
    </Container>

  );
};

export default WarehouseAddressTable;
