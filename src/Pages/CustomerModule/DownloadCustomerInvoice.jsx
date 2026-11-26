import React, { useEffect, useState } from 'react';
import { ActionIcon, Text } from '@mantine/core';
import { IconDownload } from '@tabler/icons-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const DownloadCustomerInvoice = ({ invoice, customerId }) => {
  const [customerUser, setCustomerUser] = useState(null);

  useEffect(() => {
    if (!customerId) return; // Avoid API call if no ID

    fetch(`http://localhost:9090/user/${customerId}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch user details");
        }
        return response.json();
      })
      .then((data) => {
        setCustomerUser(data);
      })
      .catch((err) => {
        console.log("❌ Error fetching customer details:", err);
      });
  }, [customerId]);

  if (!invoice || !customerUser) return null;
  const contentId = `invoice-content-${invoice.id}`;

  const downloadInvoice = async () => {
    const invoiceElement = document.getElementById(contentId);
    if (!invoiceElement) {
      console.error(`Element with ID ${contentId} not found`);
      return;
    }

    const canvas = await html2canvas(invoiceElement);
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`invoice_${invoice.id}.pdf`);
  };

  // Calculate tax values based on the invoice data
  const taxableValue = invoice.totalAmount - (invoice.cgst + invoice.sgst);
  const centralTaxRate = ((invoice.cgst / taxableValue) * 100).toFixed(2);
  const stateTaxRate = ((invoice.sgst / taxableValue) * 100).toFixed(2);
  const totalTaxAmount = (invoice.cgst + invoice.sgst).toFixed(2);

  return (
    <>
      <ActionIcon
        color="green"
        variant="light"
        size="lg"
        onClick={downloadInvoice}
      >
        <IconDownload size={18} />
      </ActionIcon>
      {/* Hidden Invoice Section */}
      <div
        id={contentId}
        style={{
          width: '794px', // 210mm in pixels at 96dpi
          minHeight: '1123px', // 297mm in pixels at 96dpi
          padding: '40px',
          fontFamily: 'Arial, sans-serif',
          fontSize: '12px',
          lineHeight: 1.5,
          color: '#000',
          backgroundColor: '#fff',
          position: 'absolute',
          top: '-9999px',
          left: '-9999px',
        }}
      >
        <div style={{ border: '1px solid #000', padding: '20px' }}>
          {/* Header */}
          {/* <div style={{ textAlign: 'center', marginBottom: '10px' }}>
            <Text style={{ fontSize: '24px', fontWeight: 700 }}>
              NFD
            </Text>
            <Text style={{ fontSize: '10px' }}>
              65 GOVERNMENT PRESS SOCIETY DUBEY JAYANT JALITA ROAD NAGPUR, JAYANT JALITA ROAD NAGPUR, MAHARASHTRA - 440036
            </Text>
            <Text style={{ fontSize: '10px' }}>
              EMAIL: {customerUser.email}
            </Text>
            <Text style={{ fontSize: '10px' }}>
              PHONE: {customerUser.phone}
            </Text>
          </div> */}

          {/* Invoice Details */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '10px' }}>
            <div style={{ textAlign: 'right' }}>
              <Text style={{ fontSize: '12px', fontWeight: 600 }}>
                Invoice No: {invoice.id}
              </Text>
              <Text style={{ fontSize: '12px', fontWeight: 600 }}>
                Dated: {invoice.pickupDate}
              </Text>
              <Text style={{ fontSize: '12px', fontWeight: 600 }}>
                Payment Mode: {invoice.paymentMethod}
              </Text>
              <Text style={{ fontSize: '12px', fontWeight: 600 }}>
                Due Date: {invoice.dueDate}
              </Text>
            </div>
          </div>

          {/* Customer Details */}
          <div style={{ marginBottom: '10px' }}>
            <Text style={{ fontSize: '16px', fontWeight: 700 }}>
              {invoice.customerName}
            </Text>
            <Text style={{ fontSize: '12px' }}>
              CONTACT: {invoice.customerContact}
            </Text>
            <Text style={{ fontSize: '12px' }}>
              {invoice.customerAddress}
            </Text>
          </div>

          {/* Comments */}
          <div style={{ marginBottom: '10px' }}>
            <Text style={{ fontSize: '12px', fontWeight: 600 }}>
              Comments:
            </Text>
          </div>

          {/* Goods Table */}
          <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px', marginBottom: '15px' }}>
            <thead style={{ fontWeight: 'bold' }}>
              <tr>
                <th style={{ width: '10%' }}>Sr. No.</th>
                <th style={{ width: '30%' }}>DESCRIPTION OF GOODS</th>
                <th style={{ width: '15%' }}>QUANTITY</th>
                <th style={{ width: '10%' }}>RATE</th>
                <th style={{ width: '10%' }}>Per</th>
                <th style={{ width: '10%' }}>Disc. %</th>
                <th style={{ width: '15%' }}>AMOUNT</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>sddds 3 units x ₹222 = ₹666 From {invoice.pickupDate} to {invoice.dueDate}</td>
                <td>3 Nos</td>
                <td>222</td>
                <td>Nos</td>
                <td>--</td>
                <td>666</td>
              </tr>
              <tr>
                <td>2</td>
                <td>BASE FREIGHT CHARGES From {invoice.pickupDate} to {invoice.dueDate}</td>
                <td>1</td>
                <td>0</td>
                <td>Nos</td>
                <td>--</td>
                <td>0</td>
              </tr>
              <tr>
                <td>3</td>
                <td>DELIVERY CHARGES From {invoice.pickupDate} to {invoice.dueDate}</td>
                <td>1</td>
                <td>0</td>
                <td>Nos</td>
                <td>--</td>
                <td>0</td>
              </tr>
            </tbody>
          </table>

          {/* Tax Table */}
          <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px', marginBottom: '10px' }}>
            <thead style={{ fontWeight: 'bold' }}>
              <tr>
                <th>TAXABLE VALUE</th>
                <th>Central Tax Rate</th>
                <th>CENTRAL AMOUNT</th>
                <th>State Tax Rate</th>
                <th>STATE TAX AMOUNT</th>
                <th>TOTAL TAX AMOUNT</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>₹{taxableValue.toFixed(2)}</td>
                <td>{centralTaxRate}%</td>
                <td>₹{invoice.cgst.toFixed(2)}</td>
                <td>{stateTaxRate}%</td>
                <td>₹{invoice.sgst.toFixed(2)}</td>
                <td>₹{totalTaxAmount}</td>
              </tr>
            </tbody>
          </table>

          {/* Tax and Total Amount in Words */}
          <Text style={{ fontSize: '12px', fontWeight: 600 }}>
            TAX AMOUNT (in words): INR {numberToWords(Math.round(totalTaxAmount))} ONLY
          </Text>
          <Text style={{ fontSize: '12px', fontWeight: 600, marginBottom: '10px' }}>
            AMOUNT CHARGEABLE (in words): INR {numberToWords(Math.round(invoice.totalAmount))} ONLY
          </Text>

          {/* Total Amount */}
          <div style={{ textAlign: 'right', marginBottom: '10px' }}>
            <Text style={{ fontSize: '14px', fontWeight: 700 }}>
              Total: ₹{invoice.totalAmount.toFixed(2)}
            </Text>
          </div>

          {/* Bank Details */}
          <div style={{ marginBottom: '20px' }}>
            <Text style={{ fontSize: '14px', fontWeight: 700 }}>
              COMPANY'S BANK DETAILS
            </Text>
            <Text style={{ fontSize: '12px' }}>
              A/c Holder's Name: {invoice.accountHolderName}
            </Text>
            <Text style={{ fontSize: '12px' }}>
              Bank Name: {invoice.bankName}
            </Text>
            <Text style={{ fontSize: '12px' }}>
              A/c No: {invoice.accountNumber}
            </Text>
            <Text style={{ fontSize: '12px' }}>
              Branch: {invoice.branch}
            </Text>
            <Text style={{ fontSize: '12px' }}>
              IFSC Code: {invoice.ifscCode}
            </Text>
          </div>

          {/* Authorized Signatory */}
          <div style={{ textAlign: 'right' }}>
            <Text style={{ fontSize: '12px', fontWeight: 600 }}>
              AUTHORIZED SIGNATORY
            </Text>
          </div>
        </div>
      </div>
    </>
  );
};

// Helper function to convert number to words
const numberToWords = (num) => {
  const units = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
  const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  const thousands = ['', 'Thousand', 'Million', 'Billion'];

  if (num === 0) return 'Zero';

  let words = [];
  let chunkCount = 0;

  while (num > 0) {
    let chunk = num % 1000;
    if (chunk) {
      let chunkWords = [];
      let hundreds = Math.floor(chunk / 100);
      let remainder = chunk % 100;
      let tensVal = Math.floor(remainder / 10);
      let unitsVal = remainder % 10;

      if (hundreds) {
        chunkWords.push(`${units[hundreds]} Hundred`);
      }

      if (remainder < 10 && remainder > 0) {
        chunkWords.push(units[unitsVal]);
      } else if (remainder >= 10 && remainder < 20) {
        chunkWords.push(teens[remainder - 10]);
      } else if (remainder >= 20) {
        chunkWords.push(tens[tensVal]);
        if (unitsVal) chunkWords.push(units[unitsVal]);
      }

      if (chunkWords.length) {
        words.unshift(`${chunkWords.join(' ')} ${thousands[chunkCount]}`.trim());
      }
    }
    num = Math.floor(num / 1000);
    chunkCount++;
  }

  return words.join(' ');
};

export default DownloadCustomerInvoice;