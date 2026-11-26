import React from "react";
import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";

// Define styles for the PDF
const styles = StyleSheet.create({
  page: {
    padding: 30,
    fontSize: 12,
  },
  title: {
    fontSize: 22,
    textAlign: "center",
    marginBottom: 20,
    fontWeight: "bold",
    color: "#4A90E2",
  },
  section: {
    marginBottom: 15,
  },
  sectionHeader: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#333",
  },
  text: {
    fontSize: 12,
    marginBottom: 6,
    color: "#555",
  },
  label: {
    fontWeight: "bold",
    color: "#333",
  },
  info: {
    color: "#555",
  },
  sectionBox: {
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
    border: "1px solid #ddd",
  },
  address: {
    fontStyle: "italic",
    color: "#777",
  },
  bold: {
    fontWeight: "bold",
  },
});

// PDF Component
const ShipmentDetailsPDF = ({ shipment }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View>
        {/* Title */}
        <Text style={styles.title}>Shipment Details</Text>

        {/* Address Section */}
        <View style={styles.sectionBox}>
          <Text style={styles.sectionHeader}>Address Information</Text>
          <Text style={styles.text}><Text style={styles.label}>Pickup Address:</Text> {shipment.pickupAddress1}, {shipment.pickupAddress2}, {shipment.pickupDistrict}, {shipment.pickupState}, {shipment.pickupPincode}</Text>
          <Text style={styles.text}><Text style={styles.label}>Delivery Address:</Text> {shipment.deliveryAddress1}, {shipment.deliveryAddress2}, {shipment.deliveryDistrict}, {shipment.deliveryState}, {shipment.deliveryPincode}</Text>
        </View>


        {/* Shipment Information Section */}
        <View style={styles.sectionBox}>
          <Text style={styles.sectionHeader}>Shipment Information</Text>
          <Text style={styles.text}><Text style={styles.label}>Shipment ID:</Text> {shipment.id}</Text>
          <Text style={styles.text}><Text style={styles.label}>Type:</Text> {shipment.shipmentType}</Text>
          <Text style={styles.text}><Text style={styles.label}>Goods:</Text> {shipment.goodsType}</Text>
          <Text style={styles.text}><Text style={styles.label}>Quantity:</Text> {shipment.quantity}</Text>
          <Text style={styles.text}><Text style={styles.label}>Budget:</Text> {shipment.budget}</Text>
          <Text style={styles.text}><Text style={styles.label}>Estimated Cost:</Text> {shipment.estimatedCost}</Text>
          <Text style={styles.text}><Text style={styles.label}>Insurance Required:</Text> {shipment.insuranceRequired}</Text>
          <Text style={styles.text}><Text style={styles.label}>Delivery Date:</Text> {shipment.dateOfDelivery}</Text>
        </View>


        {/* Shipment Details Section */}
        <View style={styles.sectionBox}>
          <Text style={styles.sectionHeader}>Shipment Details</Text>
          <Text style={styles.text}><Text style={styles.label}>Weight:</Text> {shipment.weight}</Text>
          <Text style={styles.text}><Text style={styles.label}>Volume:</Text> {shipment.volume}</Text>
          <Text style={styles.text}><Text style={styles.label}>Material Description:</Text> {shipment.materialDescription}</Text>
          <Text style={styles.text}><Text style={styles.label}>Material Condition:</Text> {shipment.materialCondition}</Text>
          <Text style={styles.text}><Text style={styles.label}>Custom Clearance Doc:</Text> {shipment.customClearanceDoc}</Text>
          <Text style={styles.text}><Text style={styles.label}>Deadline:</Text> {shipment.deadline}</Text>
          <Text style={styles.text}><Text style={styles.label}>Status:</Text> {shipment.status}</Text>
        </View>
      </View>
    </Page>
  </Document>
);

export default ShipmentDetailsPDF;
