import React, { useEffect, useState } from "react";
import { Document, Page, Text, View, StyleSheet, Image } from "@react-pdf/renderer";
import { MantineProvider } from "@mantine/core";
const styles = StyleSheet.create({
  page: { padding: 30, fontSize: 12, backgroundColor: "#fff" },
  title: { fontSize: 22, textAlign: "center", fontWeight: "bold" },
  section: { marginBottom: 10, padding: 10, borderColor: "#ddd" },
  sectionHeader: { fontSize: 14, fontWeight: "bold", marginBottom: 8, color: "#333" },
  text: { fontSize: 12, marginBottom: 6, color: "#555" },
  label: { fontWeight: "bold", color: "#333" },
  info: { color: "#555" },
  infoColor: { color: "#4A90E2", textDecoration: "underline" },
  quotation: { display: "flex", justifyContent: "space-between", width: "100%" },
  quotationLeft: { width: "100%" },
  quotationRight: { width: "100%", textAlign: "right" },
  table: { display: "table", width: "100%", marginTop: 20, marginBottom: 20, borderWidth: 0.2, borderColor: "#000", borderStyle: "solid" },
  tableRow: { flexDirection: "row", width: "100%" },
  tableColSrNo: { width: "6%" },
  tableCol: { padding: 6, borderWidth: 0.2, borderColor: "#000", display: "flex", justifyContent: "center" },
  tableColHeader: { backgroundColor: "#f0f0f0", fontWeight: "bold" },
  tableColName: { width: "30%" },
  tableColDescription: { width: "20%" },
  tableColQty: { width: "10%" },
  tableColUnitPrice: { width: "10%" },
  tableColAmount: { width: "12%" },
  tableColTax: { width: "10%" },
  logo: { width: 140, height: 140 },
  footer: { position: "absolute", bottom: 20, left: 0, right: 0, textAlign: "center", fontSize: 10, color: "#777" },
});

const currentDate = new Date().toISOString().split("T")[0]; // "YYYY-MM-DD"
// Function to calculate CGST, SGST, and Final Amount
const calculateTaxesAndTotal = (unitPrice, qty) => {
  const totalAmount = unitPrice * qty;
  const cgst = totalAmount * 0.09; // 9% CGST
  const sgst = totalAmount * 0.09; // 9% SGST
  const finalAmount = totalAmount + cgst + sgst;
  return { cgst, sgst, finalAmount, totalAmount };
};
// Function to calculate the Grand Total for all rows
// Function to calculate the Grand Total for all rows
const calculateGrandTotal = (costBreakdown) => {
  return costBreakdown.reduce(
    (totals, item) => {
      const { cgst, sgst, finalAmount, totalAmount } = calculateTaxesAndTotal(item.unitPrice, item.Qty);
      totals.amount += totalAmount;
      totals.cgst += cgst;
      totals.sgst += sgst;
      totals.finalAmount += finalAmount;
      return totals;
    },
    { amount: 0, cgst: 0, sgst: 0, finalAmount: 0 }
  );
};
export default function BidQuotation({ bid }) {
  const grandTotal = calculateGrandTotal(bid.costBreakdown);
  console.log('shipperID: ', bid.shipperId);
  const [shipperDetails, setShipperDetails] = useState(null);
  useEffect(() => {
    if (bid?.shipperId) {
      fetchShipperDetails(bid.shipperId);
    }
  }, [bid?.shipperId]);
  const fetchShipperDetails = async (shipperId) => {
    try {
      const response = await fetch(`http://localhost:9090/user/${shipperId}`);
      if (!response.ok) {
        throw new Error('Failed to fetch shipper details');
      }
      const data = await response.json();

      setShipperDetails(data);
    } catch (err) {
      console.error('Error fetching shipper details:', err.message);
    }
  };
  // Function to format address from shipperDetails
  const formatAddress = (address) => {
    if (!address) return '';
    const { addressLine,city, state, pinCode } = address;
    return `${addressLine}, ${city}, ${state}, - ${pinCode}`;
  };
  return (
    <MantineProvider>
      <Document>
        <Page style={styles.page}>
          <Text style={styles.title}>Quotation</Text>
          <Image
            src='/N-WB-png.png'
            style={styles.logo} />

          <View style={styles.quotation}>
            <View style={styles.quotationRight}>
              <Text style={styles.label}>Quotation No: <Text style={styles.info}>{bid.id}</Text></Text>
              <Text style={styles.label}>Date: <Text style={styles.info}>{currentDate}</Text></Text>
              <br />
            </View>
            <View style={styles.quotationLeft}>
              <Text style={styles.label}>
                Company Name: <Text style={styles.info}>{shipperDetails?.companyName || 'Loading...'}</Text>
              </Text>
              <Text style={styles.label}>
                Address: <Text style={styles.info}>{shipperDetails ? formatAddress(shipperDetails.address) : 'Loading...'}</Text>
              </Text>
              <Text style={styles.label}>
                Email: <Text style={styles.infoColor}>{shipperDetails?.email || 'Loading...'}</Text>
              </Text>
              <Text style={styles.label}>
                Phone: <Text style={styles.info}>{shipperDetails?.phone || 'Loading...'}</Text>
              </Text>
            </View>
          </View>
          <View style={styles.table}>
            {/* Header Row */}
            <View style={styles.tableRow}>
              <Text style={[styles.tableCol, styles.tableColSrNo, styles.tableColHeader]}>Sr. No.</Text>
              <Text style={[styles.tableCol, styles.tableColName, styles.tableColHeader]}>Name</Text>
              <Text style={[styles.tableCol, styles.tableColDescription, styles.tableColHeader]}>Description</Text>
              <Text style={[styles.tableCol, styles.tableColQty, styles.tableColHeader]}>Qty</Text>
              <Text style={[styles.tableCol, styles.tableColUnitPrice, styles.tableColHeader]}>Unit Price (Rs)</Text>
              <Text style={[styles.tableCol, styles.tableColAmount, styles.tableColHeader]}>Amount (Rs)</Text>
              <Text style={[styles.tableCol, styles.tableColTax, styles.tableColHeader]}>CGST (9%)</Text>
              <Text style={[styles.tableCol, styles.tableColTax, styles.tableColHeader]}>SGST (9%)</Text>
              <Text style={[styles.tableCol, styles.tableColAmount, styles.tableColHeader]}>Final Amount (Rs)</Text>
            </View>
            {/* Data Rows */}
            {bid.costBreakdown.map((item, index) => {
              const { cgst, sgst, finalAmount, totalAmount } = calculateTaxesAndTotal(item.unitPrice, item.Qty);
              return (
                <View style={styles.tableRow} key={index}>
                  <Text style={[styles.tableCol, styles.tableColSrNo]}>{item.srNumber}</Text>
                  <Text style={[styles.tableCol, styles.tableColName]}>{item.name}</Text>
                  <Text style={[styles.tableCol, styles.tableColDescription]}>{item.Description}</Text>
                  <Text style={[styles.tableCol, styles.tableColQty]}>{item.Qty}</Text>
                  <Text style={[styles.tableCol, styles.tableColUnitPrice]}>{item.unitPrice}</Text>
                  <Text style={[styles.tableCol, styles.tableColAmount]}>{totalAmount}</Text>
                  <Text style={[styles.tableCol, styles.tableColTax]}>{cgst.toFixed(2)}</Text>
                  <Text style={[styles.tableCol, styles.tableColTax]}>{sgst.toFixed(2)}</Text>
                  <Text style={[styles.tableCol, styles.tableColAmount]}>{finalAmount.toFixed(2)}</Text>
                </View>
              );
            })}
            {/* Grand Total Row */}
            <View style={styles.tableRow}>
              <Text style={[styles.tableCol, styles.tableColSrNo, styles.tableColHeader]}>-</Text>
              <Text style={[styles.tableCol, styles.tableColName, styles.tableColHeader]}>Grand Total</Text>
              <Text style={[styles.tableCol, styles.tableColDescription, styles.tableColHeader]}>-</Text>
              <Text style={[styles.tableCol, styles.tableColQty, styles.tableColHeader]}>-</Text>
              <Text style={[styles.tableCol, styles.tableColUnitPrice, styles.tableColHeader]}>-</Text>
              <Text style={[styles.tableCol, styles.tableColAmount, styles.tableColHeader]}>{grandTotal.amount.toFixed(2)}</Text>
              <Text style={[styles.tableCol, styles.tableColTax, styles.tableColHeader]}>{grandTotal.cgst.toFixed(2)}</Text>
              <Text style={[styles.tableCol, styles.tableColTax, styles.tableColHeader]}>{grandTotal.sgst.toFixed(2)}</Text>
              <Text style={[styles.tableCol, styles.tableColAmount, styles.tableColHeader]}>{grandTotal.finalAmount.toFixed(2)}</Text>
            </View>
          </View>
          <View style={styles.footer}>
            <Text>This is a computer-generated quotation.</Text>
          </View>
        </Page>
        <Page style={styles.page}>
          <View style={styles.section}>
            <Text style={styles.sectionHeader}>Payment Terms*</Text>
            <Text style={styles.text}>• Full payment must be made before delivery. Partial payments or credit terms are not applicable unless agreed upon in writing.</Text>
            <Text style={styles.text}>• Goods must be checked upon receipt. Any discrepancies or damages must be reported within 24 hours of delivery. Failure to report may waive the right to claim compensation.</Text>
            <Text style={styles.text}>• No cancellations are allowed after order confirmation. Refunds are only applicable in case of non-delivery due to unforeseen circumstances or failure to meet agreed specifications.</Text>
            <Text style={styles.text}>• Offer valid until <Text style={{ fontWeight: '700' }}>2025-07-10</Text> . Prices and terms may be subject to change after this period. A revised quote will be provided if the terms change.</Text>
            <Text style={styles.text}>• Late payments incur a 2% penalty per week on overdue invoices. Non-payment may result in suspension of future shipments or account cancellation.</Text>
            <Text style={styles.sectionHeader}>Conditions*</Text>
            <Text style={styles.text}>• The shipper is responsible for creating accurate shipment details, including addresses, package specifications, and any special instructions.</Text>
            <Text style={styles.text}>• Carriers are responsible for submitting accurate bids that include pricing, delivery time frame, and conditions. The shipper reserves the right to reject or accept any bid based on these factors.</Text>
            <Text style={styles.text}>• Upon bid acceptance, a formal quote will be generated and sent to the carrier, including agreed prices, delivery terms, and any other related conditions.</Text>
            <Text style={styles.text}>• The carrier must ensure the safe transport of goods and adhere to the agreed delivery timeline. Any delays must be communicated promptly to the shipper.</Text>
            <Text style={styles.text}>• The shipper must ensure that the goods are properly packaged and ready for transport. Any failure to do so may result in delays or additional charges.</Text>
            <Text style={styles.text}>• In case of disputes, both parties agree to resolve the issue through negotiation. If unresolved, the dispute will be subject to arbitration according to the laws of the shipment's origin jurisdiction.</Text>
          </View>
          <View style={styles.section}>
            <Text style={styles.sectionHeader}>Generated By</Text>
            <Text style={styles.label}>Name: <Text style={styles.info}>{bid.carrierName}</Text></Text>
            <Text style={styles.label}>Email: <Text style={styles.infoColor}>{bid.carrierEmail}</Text></Text>
            <Text style={styles.label}>Phone: <Text style={styles.info}>{bid.carrierPhone}</Text></Text>
          </View>
          <View style={styles.footer}>
            <Text>This is a computer-generated quotation, no signature required.</Text>
          </View>
        </Page>
      </Document>
    </MantineProvider>
  );
}