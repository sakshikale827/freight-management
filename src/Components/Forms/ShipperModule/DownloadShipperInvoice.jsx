import React, { useEffect, useState } from "react";
import { ActionIcon, Flex, Grid, Group, Text } from "@mantine/core";
import { IconDownload } from "@tabler/icons-react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import "jspdf-autotable"; // Import autoTable plugin
const DownloadShipperInvoice = ({ invoice, shipperId }) => {
  const [shipperUser, setShipperUser] = useState(null);
  const numberToWords = (num) => {
    const a = [
      '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
      'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen',
      'Seventeen', 'Eighteen', 'Nineteen'
    ];
    const b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

    if ((num = num.toString()).length > 9) return 'Overflow';
    let n = ('000000000' + num).substr(-9).match(/^(\d{2})(\d{2})(\d{2})(\d{1})(\d{2})$/);
    if (!n) return;

    let str = '';
    str += n[1] != 0 ? (a[Number(n[1])] || b[n[1][0]] + ' ' + a[n[1][1]]) + ' Crore ' : '';
    str += n[2] != 0 ? (a[Number(n[2])] || b[n[2][0]] + ' ' + a[n[2][1]]) + ' Lakh ' : '';
    str += n[3] != 0 ? (a[Number(n[3])] || b[n[3][0]] + ' ' + a[n[3][1]]) + ' Thousand ' : '';
    str += n[4] != 0 ? (a[Number(n[4])] || b[n[4][0]] + ' ' + a[n[4][1]]) + ' Hundred ' : '';
    str += n[5] != 0
      ? (str != '' ? 'and ' : '') + (a[Number(n[5])] || b[n[5][0]] + ' ' + a[n[5][1]]) + ' '
      : '';
    return str.trim() + 'Rupees';
  };

  useEffect(() => {
    if (!shipperId) return;

    fetch(`http://localhost:9090/user/${shipperId}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("authToken")}`,
      },
    })
      .then((response) => {
        if (!response.ok) throw new Error("Failed to fetch user details");
        return response.json();
      })
      .then((data) => setShipperUser(data))
      .catch((err) => console.error("❌ Error fetching shipper details:", err));
  }, [shipperId]);

  if (!invoice) return null;

  const contentId = `invoice-content-${invoice.id || invoice.shipmentId || Date.now()}`;

  const downloadInvoice = async () => {
    const invoiceElement = document.getElementById(contentId);
    if (!invoiceElement) {
      console.error(`Element with ID ${contentId} not found`);
      return;
    }

    const canvas = await html2canvas(invoiceElement, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`invoice_${invoice.id || invoice.shipmentId || "unknown"}.pdf`);
  };

  // Calculate taxable value and taxes
  const items = Array.isArray(invoice.items) ? invoice.items : [];
  const taxableValue = items.reduce(
    (sum, item) => sum + (item.quantity * item.productRate || 0),
    0)
  //  + (invoice.baseFreightCharges || 0) + (invoice.deliveryCharges || 0);
  const cgstAmount = (taxableValue * (invoice.cgst || 0)) / 100;
  const sgstAmount = (taxableValue * (invoice.sgst || 0)) / 100;
  const totalTaxAmount = cgstAmount + sgstAmount;
  const totalTaxAmountInWords = numberToWords(Math.round(totalTaxAmount));

  return (
    <>
      <ActionIcon color="green" variant="light" size="lg" onClick={downloadInvoice}>
        <IconDownload size={18} />
      </ActionIcon>
      {/* Hidden Invoice Section */}
      <div
        id={contentId}
        style={{
          width: "794px", // A4 width in pixels (210mm at 96dpi)
          minHeight: "1123px", // A4 height in pixels (297mm at 96dpi)
          padding: "20px",
          fontFamily: "Arial, sans-serif",
          fontSize: "12px",
          lineHeight: 1.5,
          color: "#000",
          backgroundColor: "#fff",
          position: "absolute",
          top: "-9999px",
          left: "-9999px",
          boxSizing: "border-box",
        }}
      >
        <div style={{ border: "1px solid #000", padding: "20px" }}>
          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <img
                src="/N-WB-png.png"
                alt="Logo"
                style={{ width: "150px", height: "100px", border: "1px solid grey" }}
                crossOrigin="anonymous"
                onError={() => console.error("Logo failed to load")}
              />
              <Text style={{ fontSize: "18px", fontWeight: 700, marginTop: "10px" }}>
                {shipperUser?.companyName || "N/A"}
              </Text>
              <Text style={{ fontSize: "12px" }}>{shipperUser?.address?.addressLine || "N/A"}</Text>
              <Text style={{ fontSize: "12px" }}>
                {shipperUser?.address?.city || "N/A"}, {shipperUser?.address?.state || "N/A"} -{" "}
                {shipperUser?.address?.pinCode || "N/A"}
              </Text>
              <Text style={{ fontSize: "12px" }}>Email: {shipperUser?.email || "N/A"}</Text>
              <Text style={{ fontSize: "12px" }}>Phone: {shipperUser?.phone || "N/A"}</Text>
            </div>
            <div style={{ textAlign: "right" }}>
              <Text style={{ fontSize: "13px", fontWeight: 600 }}>Invoice #{invoice.id || "N/A"}</Text>
              {/* <Text style={{ fontSize: '13px' }}>Shipment ID: {invoice.shipmentId || "N/A"}</Text> */}
              {/* <Text style={{ fontSize: '13px' }}>Customer ID: {invoice.customerId || "N/A"}</Text> */}
              <Text style={{ fontSize: '13px' }}>Invoice Date: {invoice.pickupDate || "N/A"}</Text>
              <Text style={{ fontSize: '13px' }}>Due Date: {invoice.dueDate || "N/A"}</Text>
              <Text style={{ fontSize: '13px' }}>Payment Method: {invoice.paymentMethod || "N/A"}</Text>
            </div>
          </div>

          <hr style={{ margin: "20px 0" }} />

          {/* Customer Details */}
          <div style={{ marginBottom: "20px" }}>
            <Text style={{ fontSize: "14px", fontWeight: 700 }}>Bill To:</Text>
            <Text style={{ fontSize: '18px', fontWeight: 700 }}>{invoice.customerName || "N/A"}</Text>
            <Text style={{ fontSize: '12px' }}>{invoice.customerAddress || "N/A"}</Text>
            <Text style={{ fontSize: '12px' }}>Contact: {invoice.customerContact || "N/A"}</Text>
            {/* <Text style={{ fontSize: '12px' }}>Comments: {invoice.comments || "N/A"}</Text> */}
          </div>

          {/* Items Table */}
          <table
            border="1"
            cellPadding="8"
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: "12px",
              marginBottom: "20px",
            }}
          >
            <thead style={{ backgroundColor: "#f5f5f5" }}>
              <tr>
                <th style={{ width: "5%" }}>Sr No.</th>
                <th style={{ width: "40%" }}>Description</th>
                <th style={{ width: "15%" }}>Quantity</th>
                <th style={{ width: "20%" }}>Rate</th>
                <th style={{ width: "20%" }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {items.length > 0 ? (
                items.map((item, index) => (
                  <tr key={item.id || index}>
                    <td>{index + 1}</td>
                    <td>
                      {item.productName || "N/A"}
                      <br />
                      Period: {invoice.pickupDate || "N/A"} to {invoice.deliveryDate || "N/A"}
                    </td>
                    <td>{item.quantity || 0}</td>
                    <td>₹{item.productRate?.toFixed(2) || 0}</td>
                    <td>₹{(item.quantity * item.productRate || 0).toFixed(2)}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" style={{ textAlign: "center" }}>
                    No items available
                  </td>
                </tr>
              )}
              <tr>
                <td>{items.length + 1}</td>
                <td>Base Freight Charges</td>
                <td>1</td>
                <td>₹{invoice.baseFreightCharges?.toFixed(2) || 0}</td>
                <td>₹{invoice.baseFreightCharges?.toFixed(2) || 0}</td>
              </tr>
              <tr>
                <td>{items.length + 2}</td>
                <td>Delivery Charges</td>
                <td>1</td>
                <td>₹{invoice.deliveryCharges?.toFixed(2) || 0}</td>
                <td>₹{invoice.deliveryCharges?.toFixed(2) || 0}</td>
              </tr>
            </tbody>
          </table>

          {/* Tax Table */}
          <table
            border="1"
            cellPadding="8"
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: "12px",
              marginBottom: "20px",
            }}
          >
            <thead style={{ backgroundColor: "#f5f5f5" }}>
              <tr>
                <th>Taxable Value</th>
                <th>CGST (%)</th>
                <th>CGST Amount</th>
                <th>SGST (%)</th>
                <th>SGST Amount</th>
                <th>Total Tax</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>₹{taxableValue.toFixed(2)}</td>
                <td>{invoice.cgst || 0}%</td>
                <td>₹{cgstAmount.toFixed(2)}</td>
                <td>{invoice.sgst || 0}%</td>
                <td>₹{sgstAmount.toFixed(2)}</td>
                <td>₹{totalTaxAmount.toFixed(2)}</td>
              </tr>
            </tbody>
          </table>

          {/* Total Amount */}

          {/* Tax and Total Amount in Words */}
          <Text style={{ fontSize: '12px', marginTop: '5px' }}>
            <Text style={{ fontSize: '13px', marginBottom: '5px' }}>
              <strong>Tax Amount (in words):</strong> {totalTaxAmountInWords || 'N/A'} Only
            </Text>
          </Text>
          <Text style={{ fontSize: '14px', fontWeight: 600 }}>
            Total: ₹{invoice.totalAmount.toFixed(2)}
          </Text>
          <Text style={{ fontSize: '13px' }}>
            <strong>Amount Chargeable (in words):</strong> {invoice.totalAmountInWords || 'N/A'} Only
          </Text>




          {/* Bank Details */}
          {/* <div style={{ marginBottom: "20px" }}> */}
          <Text mt={10} style={{ fontSize: "13px", fontWeight: 600 }}>Bank Details:</Text>
          <Text style={{ fontSize: '13px' }}>Account Holder: {invoice.accountHolderName || "N/A"}</Text>
          <Text style={{ fontSize: '13px' }}>Bank Name: {invoice.bankName || "N/A"}</Text>
          <Text style={{ fontSize: '13px' }}>Account Number: {invoice.accountNumber || "N/A"}</Text>
          <Text style={{ fontSize: '13px' }}>Branch: {invoice.branch || "N/A"}</Text>
          <Text style={{ fontSize: '13px' }}>IFSC Code: {invoice.ifscCode || "N/A"}</Text>
          {/* </div> */}

          {/* Footer */}
          <div style={{ textAlign: "right", marginTop: "40px" }}>
            <Text style={{ fontSize: "12px" }}>Authorized Signatory</Text>
          </div>
        </div>
      </div>
    </>
  );
};

export default DownloadShipperInvoice;