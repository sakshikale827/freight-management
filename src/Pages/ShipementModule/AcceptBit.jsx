import { ActionIcon, Badge, Center, Container, Flex, Input, Modal, Select, Table, Title, Tooltip, Text, Button, Group, Pagination } from "@mantine/core";
import { useState, useEffect } from "react";
import { IconCheck, IconSearch, IconTrash, IconEye } from "@tabler/icons-react";
import { notifications } from "@mantine/notifications";
import PageHeader from "../../Components/PageHeader/PageHeader";
import { useNavigate } from "react-router-dom";
import axios from "axios";

// import { jwtDecode } from 'jwt-decode';
export default function AcceptBid() {
    const navigate = useNavigate();
    const token = localStorage.getItem('authToken');
    const shipperId = localStorage.getItem('userId');
    // useEffect(() => {

    //     try {
    //         const decoded = jwtDecode(token);
    //         // Store userId in localStorage
    //         localStorage.setItem('userId', decoded.userId);
    //     } catch (error) {
    //         console.error('Invalid token', error);
    //     }
    // }, []);

    


    // State for bids fetched from API
    const [bids, setBids] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Modal states
    const [modalOpened, setModalOpened] = useState(false);
    const [selectedBid, setSelectedBid] = useState(null);

    // Static accepted bids (unchanged)
    const [acceptedBids, setAcceptedBids] = useState([]);

    // Search and filter states
    const [searchTerm, setSearchTerm] = useState(""); // Renamed from searchedBids
    const [filterType, setFilterType] = useState("All");

    const [currentPageBids, setCurrentPageBids] = useState(1);
    const [currentPageAccepted, setCurrentPageAccepted] = useState(1);
    const itemsPerPage = 5;

    // Fetch bids by shipment ID
    const fetchBidsByShipmentId = async () => {
        try {
            const response = await fetch(`http://localhost:9090/carrier/bids/shipment/${searchTerm}`);
            if (!response.ok) {
                throw new Error('Failed to fetch bids');
            }
            const data = await response.json();

            // Map API data to table structure
            const mappedBids = data.map(bid => ({
                id: bid.id,
                shipmentId: bid.shipmentId.toString(),
                carrier: bid.carrierDetails.fullName || 'Unknown Carrier',
                phone: bid.carrierDetails.phone || 'N/A',
                amount: bid.bidAmount.toString(),
                pickUpDate: bid.pickupDate,
                estimatedDate: bid.deliveryDate,
                status: bid.status
            }));

            // Apply filtering: if any bid is accepted, exclude pending bids
            const hasAccepted = mappedBids.some(bid => bid.status.toLowerCase() === 'accepted');
            const finalBids = hasAccepted
                ? mappedBids.filter(bid => bid.status.toLowerCase() === 'accepted')
                : mappedBids;

            setBids(finalBids);
            setLoading(false);
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    };

    // Fetch accepted bids
    const fetchBids = async () => {
        try {
            const response = await fetch(`http://localhost:9090/shipments/${shipperId}/bid-history`);
            if (!response.ok) {
                throw new Error("Failed to fetch accepted bids");
            }
            const data = await response.json();

            // Extract accepted bids from all shipments
            const mappedAcceptedBids = [];
            data.forEach((shipment) => {
                shipment.bidHistory.forEach((bid) => {
                    if (bid.bidStatus === "ACCEPTED") {
                        mappedAcceptedBids.push({
                            id: bid.bidId,
                            shipmentId: shipment.shipmentId.toString(),
                            carrierName: bid.carrierName || "N/A",
                            carrierPhone: bid.carrierContact || "N/A",
                            amount: bid.bidAmount.toString(),
                            pickUpDate: bid.pickupDate,
                            estimatedDate: bid.deliveryDate,
                            status: bid.bidStatus,
                        });
                    }
                });
            });

            setAcceptedBids(mappedAcceptedBids);
        } catch (error) {
            console.error("Error fetching accepted bids:", error);
            setError(error.message);
        }
    };

    // Handle search by shipment ID
    const handleSearch = async () => {
        if (!searchTerm.trim()) {
            // If search term is empty, reset to initial bids
            setLoading(true);
            await fetchBidsByShipmentId();
            setLoading(false);
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const response = await axios.get(`http://localhost:9090/carrier/bids/shipment/${searchTerm}`);
            if (response.status !== 200) {
                throw new Error('No bids found for this shipment ID');
            }

            const data = response.data;
            const mappedBids = data.map(bid => ({
                id: bid.id,
                shipmentId: bid.shipmentId.toString(),
                carrier: bid.carrierDetails.fullName || 'Unknown Carrier',
                phone: bid.carrierDetails.phone || 'N/A',
                amount: bid.bidAmount.toString(),
                pickUpDate: bid.pickupDate,
                estimatedDate: bid.deliveryDate,
                status: bid.status
            }));

            // Apply filtering: if any bid is accepted, exclude pending bids
            const hasAccepted = mappedBids.some(bid => bid.status.toLowerCase() === 'accepted');
            const finalBids = hasAccepted
                ? mappedBids.filter(bid => bid.status.toLowerCase() === 'accepted')
                : mappedBids;

            setBids(finalBids);
        } catch (err) {
            setError('No bids found for this shipment ID or an error occurred.');
            setBids([]);
            console.log(err);

        } finally {
            setLoading(false);
        }
    };

    // Fetch data on mount
    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            await Promise.all([fetchBidsByShipmentId(), fetchBids()]);
            setLoading(false);
        };
        fetchData();
    }, []);

    // Filter bids based on search term and filter type
    const filteredBids = bids
        .filter(bid => bid.status !== "REJECTED")
        .filter((bid) => {
            const matchesSearch = searchTerm ? bid.shipmentId.includes(searchTerm) : true;
            if (filterType === "All" || !filterType) return matchesSearch;
            switch (filterType) {
                case "Pending":
                case "Accepted":
                    return matchesSearch && bid.status === filterType;
                case "Pickup Date":
                    return matchesSearch && new Date(bid.pickUpDate) <= new Date();
                case "Delivery Date":
                    return matchesSearch && new Date(bid.estimatedDate) <= new Date();
                case "Bid Amount":
                    return matchesSearch && parseInt(bid.amount) > 500;
                default:
                    return matchesSearch;
            }
        });

    const paginatedBids = filteredBids.slice((currentPageBids - 1) * itemsPerPage, currentPageBids * itemsPerPage);

    // Pagination for second table
    const paginatedAcceptedBids = acceptedBids.slice(
        (currentPageAccepted - 1) * itemsPerPage,
        currentPageAccepted * itemsPerPage
    );

    // Open modal for confirmation
    const handleAcceptClick = (bid) => {
        setSelectedBid(bid);
        setModalOpened(true);
    };

    const handleBidClick = (bidId) => {
        navigate(`/bids/${bidId}`);
    };

    // Confirm accept action
    const confirmAccept = async () => {
        if (!selectedBid) return;

        try {
            const response = await fetch(`http://localhost:9090/carrier/bids/${selectedBid.id}/accept`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
            });

            if (!response.ok) {
                throw new Error('Failed to accept the bid');
            }

            // Update UI
            setBids(prevBids => {
                return prevBids
                    .filter(bid => bid.shipmentId !== selectedBid.shipmentId || bid.id === selectedBid.id)
                    .map(bid => bid.id === selectedBid.id ? { ...bid, status: 'ACCEPTED' } : bid);
            });

            // Refresh both tables
            await Promise.all([fetchBidsByShipmentId(), fetchBids()]);
            notifications.show({
                message: `BidID : ${selectedBid.id} Accepted Successfully! 🌟`,
                position: 'top-right',
                color: 'green'
            });
        } catch (error) {
            console.error(error);
            notifications.show({
                message: 'Failed to accept the bid!',
                position: 'top-right',
                color: 'red'
            });
        } finally {
            setModalOpened(false);
            setSelectedBid(null);
        }
    };

    if (loading) {
        return <Container>Loading bids...</Container>;
    }

    return (
        <Container w="100%" fluid style={{ marginTop: '30px' }}>
            {/* Page Header */}
            <PageHeader title="Accepted Bids" withActions={true} />

            {/* Search and Filter */}
            <Flex justify={'space-between'} align={'center'} mt={30}>
                <Group>
                    <Input
                        w={'500px'}
                        size="sm"
                        placeholder="Enter Shipment By ID"
                        rightSectionWidth={42}
                        leftSection={<IconSearch size={18} stroke={1.5} />}
                        value={searchTerm}
                        onChange={(event) => setSearchTerm(event.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    />
                    <Button size="sm" onClick={handleSearch}>Search</Button>
                </Group>

                <Select
                    w={200}
                    size="sm"
                    placeholder="Filter by"
                    data={["All", "Pickup Date", "Delivery Date", "Pending", "Accepted"]}
                    value={filterType}
                    onChange={setFilterType}
                    clearable
                />
            </Flex>

            {/* Confirmation Modal */}
            <Modal opened={modalOpened} onClose={() => setModalOpened(false)} title="Accept Bid" centered>
                <Text>Are you sure you want to accept this bid from {selectedBid?.carrier} for ₹{selectedBid?.amount}?</Text>
                <Group justify="flex-end" mt={10}>
                    <Button variant="outline" onClick={() => setModalOpened(false)}>Cancel</Button>
                    <Button color="green" onClick={confirmAccept}>Confirm</Button>
                </Group>
            </Modal>

            {/* ========== First Table - Active Bids ========== */}
            <Title order={4} mt={40} mb={20}>Bids</Title>
            {paginatedBids.length === 0 ? (
                <Center mt={50}>
                <Text>No bids available for this shipment. Try another one.</Text>
                </Center>
            ) : (
                <Table striped highlightOnHover withTableBorder withColumnBorders>
                    <Table.Thead>
                        <Table.Tr>
                            <Table.Th>Bid ID</Table.Th>
                            <Table.Th>Shipment ID</Table.Th>
                            <Table.Th>Carrier</Table.Th>
                            <Table.Th>Phone</Table.Th>
                            <Table.Th>Bid Amount (₹)</Table.Th>
                            <Table.Th>Pickup Date</Table.Th>
                            <Table.Th>Delivery Date</Table.Th>
                            <Table.Th>Bid Status</Table.Th>
                            <Table.Th>Actions</Table.Th>
                        </Table.Tr>
                    </Table.Thead>
                    <Table.Tbody>
                        {paginatedBids.length > 0 ? (
                            paginatedBids.map((bid) => (
                                <Table.Tr key={bid.id}>
                                    <Table.Td style={{ cursor: "pointer", color: "blue", textDecoration: "underline" }} onClick={() => handleBidClick(bid.id)}>
                                        BID{bid.id}
                                    </Table.Td>
                                    <Table.Td>{bid.shipmentId}</Table.Td>
                                    <Table.Td>{bid.carrier}</Table.Td>
                                    <Table.Td>{bid.phone}</Table.Td>
                                    <Table.Td>₹{bid.amount}</Table.Td>
                                    <Table.Td>{bid.pickUpDate}</Table.Td>
                                    <Table.Td>{bid.estimatedDate}</Table.Td>
                                    <Table.Td>
                                        <Badge color={bid.status === "Accepted" ? "green" : "orange"}>
                                            {bid.status}
                                        </Badge>
                                    </Table.Td>
                                    <Table.Td>
                                        <Button size="xs" onClick={() => handleAcceptClick(bid)} disabled={bid.status === 'ACCEPTED'}>Confirm</Button>
                                    </Table.Td>
                                </Table.Tr>
                            ))
                        ) : (
                            <Table.Tr>
                                <Table.Td colSpan={9} style={{ textAlign: "center" }}>
                                    No bids available
                                </Table.Td>
                            </Table.Tr>
                        )}
                    </Table.Tbody>
                </Table>
            )}
            {/* Pagination for First Table */}
            {filteredBids.length > itemsPerPage && (
                <Center mt="lg">
                    <Pagination
                        value={currentPageBids}
                        onChange={setCurrentPageBids}
                        total={Math.ceil(filteredBids.length / itemsPerPage)}
                    />
                </Center>
            )}

            {/* ========== Second Table - Accepted Bids (Static Table) ========== */}
            <Title order={4} mt={60} mb={20}>Shipment Bid History</Title>
            <Table striped highlightOnHover withTableBorder withColumnBorders>
                <Table.Thead>
                    <Table.Tr>
                        <Table.Th>Bid ID</Table.Th>
                        <Table.Th>Shipment ID</Table.Th>
                        <Table.Th>Carrier Name</Table.Th>
                        <Table.Th>Carrier Phone</Table.Th>
                        <Table.Th>Bid Amount (₹)</Table.Th>
                        <Table.Th>Pickup Date</Table.Th>
                        <Table.Th>Delivery Date</Table.Th>
                        <Table.Th>Status</Table.Th>
                        <Table.Th>Actions</Table.Th>
                    </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                    {paginatedAcceptedBids.length > 0 ? (
                        paginatedAcceptedBids.map((bid) => (
                            <Table.Tr key={bid.id}>
                                <Table.Td>BID{bid.id}</Table.Td>
                                <Table.Td>{bid.shipmentId}</Table.Td>
                                <Table.Td>{bid.carrierName}</Table.Td>
                                <Table.Td>{bid.carrierPhone}</Table.Td>
                                <Table.Td>₹{bid.amount}</Table.Td>
                                <Table.Td>{bid.pickUpDate}</Table.Td>
                                <Table.Td>{bid.estimatedDate}</Table.Td>
                                <Table.Td>
                                    <Badge color="green">{bid.status}</Badge>
                                </Table.Td>
                                <Table.Td>
                                    <Tooltip label="View Details" position="top" withArrow>
                                        <ActionIcon
                                            variant="light"
                                            color="blue"
                                            onClick={() => handleBidClick(bid.id)}
                                        >
                                            <IconEye size={18} />
                                        </ActionIcon>
                                    </Tooltip>
                                </Table.Td>
                            </Table.Tr>
                        ))
                    ) : (
                        <Table.Tr>
                            <Table.Td colSpan={9} style={{ textAlign: "center" }}>
                                No accepted bids available
                            </Table.Td>
                        </Table.Tr>
                    )}
                </Table.Tbody>
            </Table>
            {/* Pagination for Second Table */}
            {acceptedBids.length > itemsPerPage && (
                <Center mt="lg">
                    <Pagination
                        value={currentPageAccepted}
                        onChange={setCurrentPageAccepted}
                        total={Math.ceil(acceptedBids.length / itemsPerPage)}
                    />
                </Center>
            )}
        </Container>
    );
}