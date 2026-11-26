import React, { useState, useEffect } from "react";
import {
  Table,
  Button,
  TextInput,
  Container,
  Modal,
  NumberInput,
  Select,
  Grid,
  Pagination,
  Center,
  Group,
  Loader,
  Notification,
} from "@mantine/core";
import { DateInput } from "@mantine/dates";
import PageHeader from "../../Components/PageHeader/PageHeader";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { notifications } from "@mantine/notifications";
import { jwtDecode } from 'jwt-decode';


const AvailableShipments = () => {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [opened, setOpened] = useState(false);
  const [selectedShipment, setSelectedShipment] = useState(null);
  const [bidData, setBidData] = useState({
    estCost: 0,
    fuelCost: 0,
    tollCharge: 0,
    driverCharge: 0,
    loadingCost: 0,
    maintenanceCost: 0,
    sgst: 0,
    cgst: 0,
    pickupDate: null,
    deliveryDate: null,
  });
  const [driverId, setDriverId] = useState(null);
  const [vehicleId, setVehicleId] = useState(null);
  const [showVehicle, setShowVehicle] = useState(false);
  const [showDriver, setShowDriver] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [drivers, setDrivers] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [shipments, setShipments] = useState([]);
  const [biddedShipments, setBiddedShipments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const [activePage, setActivePage] = useState(1);
  const itemsPerPage = 8;
  const [driverGender, setDriverGender] = useState('');
  const [driverPhone, setDriverPhone] = useState('');
  const [driverEmail, setDriverEmail] = useState('');
  const [vehicleName, setVehicleName] = useState('');
  const [vehicleType, setVehicleType] = useState('');
  const handleDriverChange = (value) => {
    setDriverId(value);
    const selected = drivers.find((d) => d.value === value);
    if (selected) {
      setDriverGender(selected.gender || '');
      setDriverPhone(selected.phoneNumber || '');
      setDriverEmail(selected.email || '');
    } else {
      setDriverGender('');
      setDriverPhone('');
      setDriverEmail('');
    }
  };

  const TOKEN = localStorage.getItem('authToken');

  const handleVehicleChange = (value) => {
    setVehicleId(value);
    const selected = vehicles.find((v) => v.value === value);
    if (selected) {
      setVehicleName(selected.name || '');
      setVehicleType(selected.type || '');
    } else {
      setVehicleName('');
      setVehicleType('');
    }
  };

  // Fetch shipments from API
  // useEffect(() => {
  //   const fetchShipments = async () => {
  //     setLoading(true);
  //     try {
  //       const response = await axios.get("http://localhost:9090/shipments/available")
  //       const mappedShipments = response.data.map((shipment) => ({
  //         id: shipment.id,
  //         shipmentType: shipment.shipmentType,
  //         dateOfDelivery: shipment.deadLine,
  //         goodsType: shipment.goods
  //           .map(
  //             (g) =>
  //               `${g.goodsType}: ${g.quantity} quantities, ${g.volume || "N/A"} `
  //           )
  //           .join("; "),
  //         quantity: shipment.goods.reduce((sum, g) => sum + parseInt(g.quantity), 0),
  //         budget: `₹${shipment.estimatedCost.toFixed(2)}`,
  //         pickup: `${shipment.pickupAddress.addressLine1}, ${shipment.pickupAddress.district}, ${shipment.pickupAddress.state}, ${shipment.pickupAddress.country}`,
  //         destination: `${shipment.deliveryAddress.addressLine1}, ${shipment.deliveryAddress.district}, ${shipment.deliveryAddress.state}, ${shipment.deliveryAddress.country}`,
  //         cargo: shipment.goods.map((g) => g.description).join(", "),
  //         weight: shipment.goods
  //           .reduce((sum, g) => {
  //             const weight = parseFloat(g.weight) || 0;
  //             return sum + weight;
  //           }, 0)
  //           .toFixed(2) + "kg",
  //         status: shipment.status.toLowerCase() === "created" ? "available" : shipment.status,
  //       }));
  //       setShipments(mappedShipments);
  //       setError(null);
  //     } catch (err) {
  //       setError("Failed to fetch shipments. Please try again later.");
  //       console.error(err);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };
  //   fetchShipments();
  // }, []);
  useEffect(() => {
    const fetchShipments = async () => {
      setLoading(true);
      try {
        const response = await axios.get("http://localhost:9090/shipments/available", {
          headers: {
            Authorization: `Bearer ${TOKEN}`,
          },
        });
        console.log("Raw API Response:", response.data);
        const mappedShipments = response.data.map((shipment) => ({
          id: shipment.id,
          shipmentType: shipment.shipmentType,
          dateOfDelivery: shipment.deadLine,
          goodsType: shipment.goods
            .map(
              (g) =>
                `${g.goodsType}: ${g.quantity} quantities, ${g.volume || "N/A"}`
            )
            .join("; "),
          quantity: shipment.goods.reduce((sum, g) => sum + parseInt(g.quantity), 0),
          budget: `₹${shipment.estimatedCost.toFixed(2)}`,
          pickup: `${shipment.pickupAddress.addressLine1}, ${shipment.pickupAddress.district}, ${shipment.pickupAddress.state}, ${shipment.pickupAddress.country}`,
          destination: `${shipment.deliveryAddress.addressLine1}, ${shipment.deliveryAddress.district}, ${shipment.deliveryAddress.state}, ${shipment.deliveryAddress.country}`,
          cargo: shipment.goods.map((g) => g.description).join(", "),
          weight: shipment.goods
            .reduce((sum, g) => {
              const weight = parseFloat(g.weight) || 0;
              return sum + weight;
            }, 0)
            .toFixed(2) + "kg",
          status: shipment.shipmentStatus.toLowerCase() === "created" ? "available" : shipment.shipmentStatus.toLowerCase(),
        }));

        console.log("Mapped Shipments:", mappedShipments);
        setShipments(mappedShipments);
        setError(null);
      } catch (err) {
        setError("Failed to fetch shipments. Please try again later.");
        console.error("Fetch Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchShipments();
  }, []);

  // Fetch drivers and vehicles
  useEffect(() => {
    const fetchDrivers = async () => {
      try {
        const response = await axios.get("http://localhost:9090/carrier/drivers", {
        // const response = await axios.get("http://localhost:9090/carrier/drivers/all", {
          headers: {
            Authorization: `Bearer ${TOKEN}`,
          },
        });
        setDrivers(
          response.data.map((driver) => ({
            value: driver.id.toString(),
            label: driver.driverName,
            gender: driver.gender,
            phoneNumber: driver.phoneNumber,
            email: driver.email,
          }))
        );

      } catch (err) {
        console.error("Failed to fetch drivers:", err);
        notifications.show({
          message: "Failed to load drivers.",
          color: "red",
        });
        setDrivers([
          { value: "1", label: "John Doe" },
          { value: "2", label: "Jane Smith" },
          { value: "3", label: "Alex Kumar" },
        ]);
      }
    };

    const fetchVehicles = async () => {
      try {
        const response = await axios.get("http://localhost:9090/carrier/vehicles", {
        // const response = await axios.get("http://localhost:9090/carrier/vehicles/all", {
          headers: {
            Authorization: `Bearer ${TOKEN}`,
          },
        });
        setVehicles(
          response.data.map((vehicle) => ({
            value: vehicle.acquisitionId.toString(),
            label: vehicle.vehicleNumber, // dropdown shows vehicle number
            name: vehicle.vehicleName,
            type: vehicle.vehicleType,
            number: vehicle.vehicleNumber,
          }))
        );
      } catch (err) {
        console.error("Failed to fetch vehicles:", err);
        notifications.show({
          message: "Failed to load vehicles.",
          color: "red",
        });
        setVehicles([
          { value: "3", label: "Tata Nexon" },
          { value: "4", label: "Mahindra Bolero" },
          { value: "5", label: "Maruti Ertiga" },
          { value: "6", label: "Toyota Innova" },
        ]);
      }
    };

    fetchDrivers();
    fetchVehicles();
  }, []);

  const handleViewDetails = (id) => {
    console.log("Navigating to shipment ID:", id);
    if (!id) return;
    navigate(`/shipments/${id}`);
  };

  let filteredShipments = shipments.filter(
    (shipment) =>
      shipment.status === "available" &&
      shipment.pickup.toLowerCase().includes(search.toLowerCase())
  );

  if (filterStatus) {
    filteredShipments = filteredShipments.filter(
      (shipment) => shipment.shipmentType === filterStatus
    );
  }

  if (sortBy === "date") {
    filteredShipments.sort(
      (a, b) => new Date(a.dateOfDelivery) - new Date(b.dateOfDelivery)
    );
  } else if (sortBy === "budget") {
    filteredShipments.sort(
      (a, b) =>
        parseFloat(a.budget.replace("₹", "")) -
        parseFloat(b.budget.replace("₹", ""))
    );
  }

  const paginatedShipments = filteredShipments.slice(
    (activePage - 1) * itemsPerPage,
    activePage * itemsPerPage
  );

  const handleCreateBid = (shipment) => {
    setSelectedShipment(shipment);
    setOpened(true);
  };

  const formatDate = (date) => {
    if (!date) return "";
    const d = new Date(date);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
      d.getDate()
    ).padStart(2, "0")}`;
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const subtotal =
        (Number(bidData.fuelCost) || 0) +
        (Number(bidData.tollCharge) || 0) +
        (Number(bidData.driverCharge) || 0) +
        (Number(bidData.loadingCost) || 0) +
        (Number(bidData.maintenanceCost) || 0) +
        (Number(bidData.estCost) || 0);

      const sgstAmount = (subtotal * (Number(bidData.sgst) || 0)) / 100;
      const cgstAmount = (subtotal * (Number(bidData.cgst) || 0)) / 100;
      const totalCost = subtotal + sgstAmount + cgstAmount;
      const tax = sgstAmount + cgstAmount;

      const payload = {
        bidAmount: totalCost,
        pickupDate: formatDate(bidData.pickupDate),
        deliveryDate: formatDate(bidData.deliveryDate),
        fuelCost: Number(bidData.fuelCost) || 0,
        tollCharges: Number(bidData.tollCharge) || 0,
        driverCharges: Number(bidData.driverCharge) || 0,
        loadingUnloadingCost: Number(bidData.loadingCost) || 0,
        maintenanceCost: Number(bidData.maintenanceCost) || 0,
        estimatedCost: Number(bidData.estCost) || 0,
        tax: tax,
        totalCost: totalCost,
        carrierId: 1,
        shipmentId: selectedShipment.id,
        driver: {
          id: driverId ? parseInt(driverId) : null,
        },
        vehicle: {
          acquisitionId: vehicleId ? parseInt(vehicleId) : null,
        },
      };

      console.log("Submitting payload:", payload);

      const response = await axios.post(
        "http://localhost:9090/carrier/bids",
        payload,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${TOKEN}`,
          },
        }
      );

      console.log("API Response:", response.data);
      notifications.show({
        message: "Bid created successfully!",
        color: "green",
      });

      setBiddedShipments((prev) => [...prev, selectedShipment.id]);

      setBidData({
        estCost: 0,
        fuelCost: 0,
        tollCharge: 0,
        driverCharge: 0,
        loadingCost: 0,
        maintenanceCost: 0,
        sgst: 0,
        cgst: 0,
        pickupDate: null,
        deliveryDate: null,
      });
      setDriverId(null);
      setVehicleId(null);
      setShowDriver(false);
      setShowVehicle(false);
      setOpened(false);
    } catch (error) {
      console.error("Submission Error:", error.response?.data || error.message);
      notifications.show({
        message:
          error.response?.data?.message ||
          "Failed to create bid. Please try again.",
        color: "red",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Container w="100%" fluid style={{ marginTop: "30px", width: "100%" }}>
      <PageHeader title="Available Shipments" withActions={true} />

      {loading && (
        <Center>
          <Loader mt="md" />
        </Center>
      )}

      {error && (
        <Notification color="red" title="Error" mt="md" onClose={() => setError(null)}>
          {error}
        </Notification>
      )}

      {!loading && (
        <>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: "40px",
            }}
          >
            <TextInput
              placeholder="Search by Pickup Location..."
              value={search}
              onChange={(event) => setSearch(event.currentTarget.value)}
              w="55%"
            />
            <Select
              placeholder="Sort By"
              value={sortBy}
              onChange={setSortBy}
              data={[
                { value: "date", label: "Date" },
                { value: "budget", label: "Budget" },
              ]}
              w={250}
            />
            <Select
              placeholder="Filter by Shipment Type"
              value={filterStatus}
              onChange={setFilterStatus}
              data={[
                { value: "EXPRESS", label: "Express" },
                { value: "STANDARD", label: "Standard" },
              ]}
              w={250}
            />
          </div>

          <Table
            striped
            highlightOnHover
            withTableBorder
            withColumnBorders
            mt={"40px"}
          >
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Shipment ID</Table.Th>
                <Table.Th>Shipment Type</Table.Th>
                <Table.Th>Goods Type</Table.Th>
                <Table.Th>Quantity</Table.Th>
                <Table.Th>Budget</Table.Th>
                <Table.Th>Date Of Delivery</Table.Th>
                <Table.Th>Pickup Address</Table.Th>
                <Table.Th>Delivery Address</Table.Th>
                <Table.Th>Weight</Table.Th>
                <Table.Th>Action</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {paginatedShipments.map((shipment) => (
                <Table.Tr key={shipment.id}>
                  <Table.Td
                    style={{
                      cursor: "pointer",
                      textDecoration: "underline",
                    }}
                    onClick={() => handleViewDetails(shipment.id)}
                  >
                    SH00{shipment.id}
                  </Table.Td>
                  <Table.Td>{shipment.shipmentType}</Table.Td>
                  <Table.Td>{shipment.goodsType}</Table.Td>
                  <Table.Td>{shipment.quantity}</Table.Td>
                  <Table.Td>{shipment.budget}</Table.Td>
                  <Table.Td>{shipment.dateOfDelivery}</Table.Td>
                  <Table.Td>{shipment.pickup}</Table.Td>
                  <Table.Td>{shipment.destination}</Table.Td>
                  <Table.Td>{shipment.weight}</Table.Td>
                  <Table.Td>
                    <Button
                      size="xs"
                      onClick={() => handleCreateBid(shipment)}
                      disabled={biddedShipments.includes(shipment.id)}
                    >
                      Create Bid
                    </Button>
                  </Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>

          <Center>
            <Pagination
              total={Math.ceil(filteredShipments.length / itemsPerPage)}
              value={activePage}
              onChange={setActivePage}
              mt="md"
              position="center"
            />
          </Center>
        </>
      )}

      <Modal
        size={"lg"}
        opened={opened}
        onClose={() => setOpened(false)}
        title="Create Bid"
      >
        <Grid gutter="md">
          <Grid.Col span={6}>
            <DateInput
              label="Pickup Date"
              value={bidData.pickupDate ? new Date(bidData.pickupDate) : null}
              onChange={(value) => setBidData({ ...bidData, pickupDate: value })}
              placeholder="Select pickup date"
              required
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <DateInput
              label="Delivery Date"
              value={bidData.deliveryDate ? new Date(bidData.deliveryDate) : null}
              onChange={(value) => setBidData({ ...bidData, deliveryDate: value })}
              placeholder="Select delivery date"
              required
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <NumberInput
              label="Petrol/Diesel Cost (₹)"
              value={bidData.fuelCost}
              onChange={(value) => setBidData({ ...bidData, fuelCost: value })}
              placeholder="Enter fuel cost"
              min={0}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <NumberInput
              label="Toll Charges (₹)"
              value={bidData.tollCharge}
              onChange={(value) => setBidData({ ...bidData, tollCharge: value })}
              placeholder="Enter toll charges"
              min={0}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <NumberInput
              label="Driver Charges (₹)"
              value={bidData.driverCharge}
              onChange={(value) => setBidData({ ...bidData, driverCharge: value })}
              placeholder="Enter driver cost"
              min={0}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <NumberInput
              label="Loading/Unloading Cost (₹)"
              value={bidData.loadingCost}
              onChange={(value) => setBidData({ ...bidData, loadingCost: value })}
              placeholder="Enter loading/unloading cost"
              min={0}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <NumberInput
              label="Maintenance Cost (₹)"
              value={bidData.maintenanceCost}
              onChange={(value) => setBidData({ ...bidData, maintenanceCost: value })}
              placeholder="Enter maintenance charges"
              min={0}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <NumberInput
              label="Estimated Cost (₹)"
              value={bidData.estCost}
              onChange={(value) => setBidData({ ...bidData, estCost: value })}
              placeholder="Enter total estimated cost"
              min={0}
              required
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <NumberInput
              label="SGST (%)"
              value={bidData.sgst}
              onChange={(value) => setBidData({ ...bidData, sgst: value })}
              placeholder="Enter SGST in %"
              min={0}
              max={100}
              required
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <NumberInput
              label="CGST (%)"
              value={bidData.cgst}
              onChange={(value) => setBidData({ ...bidData, cgst: value })}
              placeholder="Enter CGST in %"
              min={0}
              max={100}
              required
            />
          </Grid.Col>
          <Grid.Col span={12}>
            <NumberInput
              label="Total Cost (₹)"
              value={(() => {
                const subtotal =
                  (Number(bidData.fuelCost) || 0) +
                  (Number(bidData.tollCharge) || 0) +
                  (Number(bidData.driverCharge) || 0) +
                  (Number(bidData.loadingCost) || 0) +
                  (Number(bidData.maintenanceCost) || 0) +
                  (Number(bidData.estCost) || 0);

                const sgstAmount = (subtotal * (Number(bidData.sgst) || 0)) / 100;
                const cgstAmount = (subtotal * (Number(bidData.cgst) || 0)) / 100;

                return subtotal + sgstAmount + cgstAmount;
              })()}
              readOnly
              placeholder="Total cost will be calculated automatically"
              required
            />
          </Grid.Col>
        </Grid>

        <Grid>
          <Grid.Col span={6} mt={10}>
            <Button
              variant="outline"
              onClick={() => setShowDriver(!showDriver)}
            >
              {showDriver ? "Hide Driver" : "Driver"}
            </Button>
          </Grid.Col>
        </Grid>

        {showDriver && (
          <div style={{ marginTop: 20 }}>
            <h3>Driver Information</h3>
            <Grid gutter="md">
              <Grid.Col span={12}>
                <Select
                  label="Name"
                  placeholder="Select Driver Name"
                  data={drivers}
                  value={driverId}
                  onChange={handleDriverChange}
                  required
                  searchable
                />
              </Grid.Col>
              <Grid.Col span={6}>
                <Select
                  label="Gender"
                  placeholder="Select Gender"
                  data={["Male", "Female", "Other"]}
                  value={driverGender}
                  disabled
                />
              </Grid.Col>
              <Grid.Col span={6}>
                <TextInput
                  label="Phone Number"
                  value={driverPhone}
                  disabled
                />
              </Grid.Col>
              <Grid.Col span={6}>
                <TextInput
                  label="Email"
                  value={driverEmail}
                  disabled
                />
              </Grid.Col>

            </Grid>
          </div>
        )}

        <Grid>
          <Grid.Col span={6} mt={20}>
            <Button
              variant="outline"
              onClick={() => setShowVehicle(!showVehicle)}
            >
              {showVehicle ? "Hide Vehicle" : "Vehicle"}
            </Button>
          </Grid.Col>
        </Grid>

        {showVehicle && (
          <div style={{ marginTop: 20 }}>
            <h3>Vehicle Information</h3>
            <Grid gutter="md">
              <Grid.Col span={12}>
                <Select
                  label="Vehicle Number"
                  placeholder="Select Vehicle Number"
                  data={vehicles}
                  value={vehicleId}
                  onChange={handleVehicleChange}
                  required
                  searchable
                />
              </Grid.Col>
              <Grid.Col span={6}>
                <TextInput label="Name" value={vehicleName} disabled />
              </Grid.Col>
              <Grid.Col span={6}>
                <TextInput label="Type" value={vehicleType} disabled />
              </Grid.Col>
            </Grid>
          </div>
        )}


        <Button mt="md" onClick={handleSubmit} disabled={submitting}>
          {submitting ? "Submitting..." : "Submit Bid"}
        </Button>
      </Modal>
    </Container>
  );
};

export default AvailableShipments;