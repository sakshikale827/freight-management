import React, { useState, useEffect } from "react";
import {
  Table,
  TextInput,
  Container,
  Button,
  Center,
  Pagination,
  Select,
} from "@mantine/core";
import axios from "axios";
import PageHeader from "../../Components/PageHeader/PageHeader";

const PAGE_SIZE = 8;

const AcceptedShipments = () => {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [filterByGoodsType, setFilterByGoodsType] = useState("");
  const [page, setPage] = useState(1);
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const token = localStorage.getItem("authToken");

  useEffect(() => {
    const fetchShipments = async () => {
      try {
        const response = await axios.get( "http://localhost:9090/carrier/bids/accepted/shipment",
        // const response = await axios.get( "http://localhost:9090/carrier/bids/accepted/shipment/all",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setShipments(response.data);
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch shipments");
        setLoading(false);
      }
    };
    fetchShipments();
  }, []);

  const filteredData = shipments
    .filter((shipment) =>
      shipment.shipmentDetails.pickupAddress.addressLine1
        .toLowerCase()
        .includes(search.toLowerCase())
    )
    .filter((shipment) =>
      filterByGoodsType
        ? shipment.shipmentDetails.goodsType === filterByGoodsType
        : true
    )
    .sort((a, b) => {
      if (sortBy === "Delivery Date") {
        return (
          new Date(a.deliveryDate) - new Date(b.deliveryDate)
        );
      } else if (sortBy === "Price") {
        return a.totalCost - b.totalCost;
      } else if (sortBy === "Quantity") {
        return (
          (a.shipmentDetails.quantity || 0) -
          (b.shipmentDetails.quantity || 0)
        );
      }
      return 0;
    });

  const totalPages = Math.ceil(filteredData.length / PAGE_SIZE);
  const paginatedData = filteredData.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  const handlePrint = (shipment) => {
    const subtotal = shipment.totalCost;
    const cgst = subtotal * 0.09;
    const sgst = subtotal * 0.09;
    const finalTotal = subtotal + cgst + sgst;

    const currentDate = new Date().toLocaleDateString("en-GB");

    const printWindow = window.open("", "", "width=800,height=900");
    printWindow.document.write(`
      <html>
        <head>
          <title>Shipment Details</title>
          <style>
            body {
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
              background: #f5f7fa;
              margin: 0;
              padding: 40px;
            }
  
            .invoice-box {
              max-width: 800px;
              margin: auto;
              background: #fff;
              padding: 30px 50px;
              border-radius: 12px;
              box-shadow: 0 0 10px rgba(0,0,0,0.15);
              color: #333;
            }
  
            .header {
              display: flex;
              justify-content: space-between;
              flex-wrap: wrap;
              margin-bottom: 30px;
              border-bottom: 2px solid #eee;
              padding-bottom: 20px;
            }
  
            .company-info h1 {
              font-size: 22px;
              margin: 0;
              color: #1e88e5;
            }
  
            .company-info p {
              margin: 4px 0;
              font-size: 14px;
              color: #555;
            }
  
            .invoice-meta {
              text-align: right;
            }
  
            .invoice-meta h2 {
              margin: 0;
              font-size: 20px;
              color: #1e88e5;
            }
  
            .invoice-meta p {
              margin: 4px 0;
              font-size: 14px;
              color: #555;
            }
  
            .address-row {
              display: flex;
              justify-content: space-between;
              margin-bottom: 30px;
              gap: 130px;
            }
  
            .address {
              width: 48%;
            }
  
            .address-label {
              font-weight: 600;
              font-size: 16px;
              color: #1e88e5;
              margin-bottom: 8px;
              display: block;
              text-transform: uppercase;
            }
  
            .table {
              width: 100%;
              border-collapse: collapse;
              margin-top: 20px;
              margin-bottom: 30px;
            }
  
            .table th {
              background: #f79009;
              color: white;
              text-align: left;
              padding: 12px 10px;
              font-size: 14px;
            }
  
            .table td {
              padding: 10px;
              font-size: 14px;
              border-bottom: 1px solid #eaeaea;
            }
  
            .table tr:nth-child(even) {
              background-color: #fdf3e7;
            }
  
            .totals {
              width: 100%;
              max-width: 300px;
              margin-left: auto;
              margin-top: 10px;
              font-size: 15px;
              line-height: 1.4;
            }
  
            .totals div {
              display: flex;
              justify-content: space-between;
              margin-bottom: 6px;
              color: #333;
            }
  
            .total-amount {
              font-weight: bold;
              font-size: 17px;
              color: #d84315;
              border-top: 2px dashed #ccc;
              padding-top: 8px;
              margin-top: 10px;
            }
  
            .shipment-info {
              margin-top: 40px;
              padding-top: 20px;
              background-color: #f9f9f9;
              padding: 20px;
              border-radius: 8px;
            }
  
            .shipment-info h3 {
              font-size: 20px;
              font-weight: bold;
              margin-bottom: 15px;
              color: #1e88e5;
              border-bottom: 2px solid #1e88e5;
              padding-bottom: 5px;
            }
  
            .shipment-details {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 15px 30px;
              font-size: 14px;
            }
  
            .shipment-detail {
              display: flex;
              justify-content: space-between;
              padding: 6px 0;
              border-bottom: 1px solid #eee;
            }
  
            .shipment-detail strong {
              color: #333;
              font-weight: bold;
            }
  
            .shipment-detail span {
              color: #555;
            }
  
            .footer {
              text-align: center;
              margin-top: 50px;
              font-size: 13px;
              color: #777;
              border-top: 1px solid #ddd;
              padding-top: 10px;
            }
  
            .print-button {
              display: block;
              margin: 40px auto 0;
              padding: 10px 20px;
              background-color: #1e88e5;
              color: white;
              border: none;
              border-radius: 6px;
              font-size: 16px;
              cursor: pointer;
            }
  
            @media print {
              .print-button {
                display: none;
              }
            }
          </style>
        </head>
        <body>
          <div class="invoice-box">
            <div class="header">
              <div class="company-info">
                <h1>Your Awesome Company</h1>
                <p>123 Business Park, Anytown<br>
                State, Postal Code<br>
                Email: info@yourcompany.com<br>
                Phone: +91 9876543210</p>
              </div>
              <div class="invoice-meta">
                <h2>Shipment Details</h2>
                <p><strong>Date:</strong> ${currentDate}</p>
                <p><strong>Status:</strong> ${shipment.status}</p>
              </div>
            </div>
  
            <div class="address-row">
              <div class="address">
                <span class="address-label">Pickup Address:</span>
                <p>
                  ${shipment.carrierDetails.fullName}<br>
                  ${shipment.shipmentDetails.pickupAddress.addressLine1}<br>
                  ${shipment.carrierDetails.phone}
                </p>
              </div>
              <div class="address">
                <span class="address-label">Delivery Address:</span>
                <p>
                  ${shipment.shipmentDetails.deliveryAddress.addressLine1}<br>
                  ${shipment.shipmentDetails.deliveryAddress.district}, ${shipment.shipmentDetails.deliveryAddress.state}<br>
                  ${shipment.carrierDetails.phone}
                </p>
              </div>
            </div>
  
            <div class="shipment-info">
              <h3>Shipment Information</h3>
              <div class="shipment-details">
                <div class="shipment-detail"><strong>Shipment ID:</strong><span>${shipment.id}</span></div>
                <div class="shipment-detail"><strong>Type:</strong><span>${shipment.shipmentDetails.shipmentType}</span></div>
                <div class="shipment-detail"><strong>Goods:</strong><span>${shipment.shipmentDetails.goodsType || "N/A"}</span></div>
                <div class="shipment-detail"><strong>Quantity:</strong><span>${shipment.shipmentDetails.quantity || "N/A"}</span></div>
                <div class="shipment-detail"><strong>Weight:</strong><span>${shipment.shipmentDetails.weight || "N/A"}</span></div>
                <div class="shipment-detail"><strong>Delivery Date:</strong><span>${shipment.deliveryDate}</span></div>
                <div class="shipment-detail"><strong>Shipper Name:</strong><span>${shipment.carrierDetails.fullName}</span></div>
                <div class="shipment-detail"><strong>Contact:</strong><span>${shipment.carrierDetails.phone}</span></div>
                <div class="shipment-detail"><strong>Insurance Required:</strong><span>${shipment.shipmentDetails.insuranceRequired ? "Yes" : "No"}</span></div>
              </div>
            </div>
            
            <table class="table">
              <thead>
                <tr>
                  <th>Bid Amount</th>
                  <th>CGST (9%)</th>
                  <th>SGST (9%)</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>₹${subtotal.toFixed(2)}</td>
                  <td>₹${cgst.toFixed(2)}</td>
                  <td>₹${sgst.toFixed(2)}</td>
                  <td>₹${finalTotal.toFixed(2)}</td>
                </tr>
              </tbody>
            </table>
  
            <div class="totals">
              <div><span>Subtotal :</span> <span>₹${subtotal.toFixed(2)}</span></div>
              <div><span>CGST (9%) :</span> <span>₹${cgst.toFixed(2)}</span></div>
              <div><span>SGST (9%) :</span> <span>₹${sgst.toFixed(2)}</span></div>
              <div class="total-amount"><span>Total:</span> <span>₹${finalTotal.toFixed(2)}</span></div>
            </div>
  
            <div class="footer">
              Thank you for your business! If you have any questions, contact our support team.
            </div>
  
            <button class="print-button" onclick="window.print()">Print</button>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <Container w="100%" fluid style={{ marginTop: "30px", width: "100%" }}>
      <PageHeader title="Accepted Shipments" withActions={true} />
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
          data={["Delivery Date", "Price", "Quantity"]}
          w={250}
        />
        <Select
          placeholder="Filter by Goods Type"
          value={filterByGoodsType}
          // onChange= {setFilterBy}
          data={[...new Set(shipments.map((item) => item.shipmentDetails.goodsType).filter(Boolean))]}
          clearable
          w={250}
        />
      </div>

      <Table
        striped
        highlightOnHover
        withTableBorder
        withColumnBorders
        mt="40px"
      >
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Shipment ID</Table.Th>
            <Table.Th>Shipment Type</Table.Th>
            <Table.Th style={{ whiteSpace: "nowrap" }}>Contact</Table.Th>
            <Table.Th>Goods Type</Table.Th>
            <Table.Th>Quantity</Table.Th>
            <Table.Th>Price (₹)</Table.Th>
            <Table.Th>Delivery Date</Table.Th>
            <Table.Th>Pickup Address</Table.Th>
            <Table.Th>Delivery Address</Table.Th>
            <Table.Th>Weight</Table.Th>
            <Table.Th>Action</Table.Th>
          </Table.Tr>
        </Table.Thead>

        <Table.Tbody>
          {paginatedData.map((shipment) => (
            <Table.Tr key={shipment.id}>
              <Table.Td>{shipment.shipmentId}</Table.Td>
              <Table.Td>{shipment.shipmentDetails.shipmentType}</Table.Td>
              <Table.Td style={{ whiteSpace: "nowrap" }}>
                {shipment.carrierDetails.phone}
              </Table.Td>
              <Table.Td>{shipment.shipmentDetails.goodsType || "N/A"}</Table.Td>
              <Table.Td>{shipment.shipmentDetails.quantity || "N/A"}</Table.Td>
              <Table.Td>₹{shipment.totalCost}</Table.Td>
              <Table.Td>{shipment.deliveryDate}</Table.Td>
              <Table.Td>{shipment.shipmentDetails.pickupAddress.addressLine1}</Table.Td>
              <Table.Td>{shipment.shipmentDetails.deliveryAddress.addressLine1}</Table.Td>
              <Table.Td>{shipment.shipmentDetails.weight || "N/A"}</Table.Td>
              <Table.Td>
                <Button
                  size="xs"
                  onClick={() => handlePrint(shipment)}
                >
                  Print
                </Button>
              </Table.Td>
            </Table.Tr>
          ))}
        </Table.Tbody>
      </Table>

      <Center>
        <Pagination
          total={totalPages}
          page={page}
          onChange={setPage}
          mt="20px"
          position="center"
        />
      </Center>
    </Container>
  );
};

export default AcceptedShipments;