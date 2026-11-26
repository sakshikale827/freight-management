import { Container, Title, Text, Card, Stack, Button, Flex } from "@mantine/core";
import { useEffect, useState } from "react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import BidQuatation from "../../Components/Cards/Shipments/BidQuatation";
import { useNavigate, useParams } from "react-router-dom"; // For the Back button
import { IconCalendar } from "@tabler/icons-react";

export default function ViewBidDetailsPage() {

  const { id } = useParams();
  const [bid, setBid] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate(); // For navigation

  useEffect(() => {
    const fetchBidDetails = async () => {
      try {
        const response = await fetch(`http://localhost:9090/carrier/bids/${id}`);
        if (!response.ok) throw new Error("Bid not found");
        const data = await response.json();
        const costBreakdown = [
          {
            srNumber: 1,
            name: "Fuel Cost",
            Description: "Cost of fuel for the shipment",
            Qty: 1,
            unitPrice: data.fuelCost || 0,
          },
          {
            srNumber: 2,
            name: "Toll Charges",
            Description: "Toll fees incurred during transit",
            Qty: 1,
            unitPrice: data.tollCharges || 0,
          },
          {
            srNumber: 3,
            name: "Driver Charges",
            Description: "Driver's service charges",
            Qty: 1,
            unitPrice: data.driverCharges || 0,
          },
          {
            srNumber: 4,
            name: "Loading/Unloading Cost",
            Description: "Cost for loading and unloading goods",
            Qty: 1,
            unitPrice: data.loadingUnloadingCost || 0,
          },
          {
            srNumber: 5,
            name: "Maintenance Cost",
            Description: "Vehicle maintenance expenses",
            Qty: 1,
            unitPrice: data.maintenanceCost || 0,
          },
        ];
        setBid({
          id: data.id,
          shipmentId: data.shipmentId.toString(),
          shipperId: data.shipmentDetails.shipperId,
          carrierName: data.carrierDetails?.fullName || "Unknown Carrier",
          carrierPhone: data.carrierDetails?.phone || "N/A",
          carrierEmail: data.carrierDetails?.email || "N/A",
          amount: data.bidAmount.toString(),
          pickUpDate: data.pickupDate,
          estimatedDate: data.deliveryDate,
          status: data.status,
          fuelCost: data.fuelCost || 0,
          tollCharges: data.tollCharges || 0,
          driverCharges: data.driverCharges || 0,
          totalCost: data.totalCost || 0,
          loadingUnloadingCost: data.loadingUnloadingCost || 0,
          maintenanceCost: data.maintenanceCost || 0,
          estimatedCost: data.estimatedCost || 0,
          tax: data.tax || 0,
          driverName: data.driver?.driverName || "Unknown Driver",
          driverPhone: data.driver?.phoneNumber || "N/A",
          driverEmail: data.driver.email || "N/A",
          vehicleNumber: data.vehicle.vehicleNumber || "Unknown",
          vehicleName: data.vehicle.vehicleName || "Unknown Vehicle",
          vehicleType: data.vehicle.vehicleType || "Unknown Type",
          vehicleCapacity: data.vehicle.vehicleCapacity || "Unknown",
          costBreakdown, // Add costBreakdown to bid state
          quotationNo: `QT${data.id}`, // Dynamic quotation number
          quotationDate: new Date().toISOString().split("T")[0], // Current date
          companyName: data.carrierDetails?.companyName || "XYZ Logistics", // Dynamic company name
          companyAddress: data.carrierDetails?.address || "Pune, India",
          companyEmail: data.carrierDetails?.email || "example@xyz.com",
          companyPhone: data.carrierDetails?.phone || "+91 9876544322",
        });
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };
    fetchBidDetails();
  }, [id]);

  if (loading) return <Container>Loading...</Container>;
  if (error) return <Container>Error: {error}</Container>;
  if (!bid) return <Container>Bid not found</Container>;

  return (
    <Container fluid w={'80%'} mt={30}>
      <Title order={2} align="center" mb={30}>Bid Details</Title>

      <Card shadow="sm" padding="lg" radius="md" withBorder>
        <Stack spacing="md">
          <Flex justify={'space-between'}>
            <Text size="lg" weight={500}><b>Shipment ID:</b> {bid.shipmentId}</Text>
            <Text size="lg" weight={500}><b>Bid ID:</b> {bid.id}</Text>
          </Flex>
          <Text size="md"><IconCalendar size={18} /> <b>Pickup Date:</b> {bid.pickUpDate}</Text>
          <Text size="md"><IconCalendar size={18} /> <b>Delivery Date:</b> {bid.estimatedDate}</Text>
          <Text size="md"><b>Fuel Cost (₹):</b> {bid.fuelCost}</Text>
          <Text size="md"><b>Toll Charges (₹):</b> {bid.tollCharges}</Text>
          <Text size="md"><b>Driver Charges (₹):</b> {bid.driverCharges}</Text>
          <Text size="md"><b>Loading/Unloading Cost (₹):</b> {bid.loadingUnloadingCost}</Text>
          <Text size="md"><b>Maintenance Cost (₹):</b> {bid.maintenanceCost}</Text>
          <Text size="md"><b>Estimated Cost (₹):</b> {bid.estimatedCost}</Text>
          <Text size="md"><b>Tax (₹):</b> {bid.tax}</Text>
          <Text size="md"><b>Total Cost (₹):</b> {bid.totalCost}</Text>
        </Stack>
      </Card>

      {/* Carrier Details */}
      <Card shadow="sm" padding="lg" radius="md" withBorder mt={20}>
        <Title order={4} mb={20}>Carrier Details</Title>
        <Stack spacing="md">
          <Text><b>Name:</b> {bid.carrierName}</Text>
          <Text><b>Phone:</b> {bid.carrierPhone}</Text>
        </Stack>
      </Card>

      {/* Driver Details */}
      <Card shadow="sm" padding="lg" radius="md" withBorder mt={20}>
        <Title order={4} mb={20}>Driver Details</Title>
        <Stack spacing="md">
          <Text><b>Name:</b> {bid.driverName}</Text>
          <Text><b>Phone:</b> {bid.driverPhone}</Text>
          <Text><b>Email:</b> {bid.driverEmail}</Text>
        </Stack>
      </Card>

      {/* Vehicle Details */}
      <Card shadow="sm" padding="lg" radius="md" withBorder mt={20}>
        <Title order={4} mb={20}>Vehicle Details</Title>
        <Stack spacing="md">
          <Text><b>Vehicle Number:</b> {bid.vehicleNumber}</Text>
          <Text><b>Name:</b> {bid.vehicleName}</Text>
          <Text><b>Type:</b> {bid.vehicleType}</Text>
          <Text><b>Capacity:</b> {bid.vehicleCapacity}</Text>
        </Stack>
      </Card>

      {/* Back Button */}
      <Button variant="outline" mt={20} onClick={() => navigate(-1)}>
        Back to Bids
      </Button>

      {/* PDF Download Link */}
      <PDFDownloadLink document={<BidQuatation bid={bid} />} fileName={`BidQuatation_${bid.id}.pdf`}>
        {({ loading }) => <Button ml={20} mt={20} >{loading ? "Loading Quote..." : "Download Quote"}</Button>}
      </PDFDownloadLink>
    </Container>
  );
}
