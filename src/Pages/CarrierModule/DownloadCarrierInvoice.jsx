// import React, { useEffect, useState } from 'react';
// import { ActionIcon, Text } from '@mantine/core';
// import { IconDownload } from '@tabler/icons-react';
// import jsPDF from 'jspdf';
// import html2canvas from 'html2canvas';

// const DownloadCarrierInvoice = ({ invoice, carrierId }) => {
//   const [carrierUser, setCarrierUser] = useState(null);

//   useEffect(() => {
//     if (!carrierId) return; // Avoid API call if no ID

//     fetch(`http://localhost:9090/user/${carrierId}`)
//       .then((response) => {
//         if (!response.ok) {
//           throw new Error("Failed to fetch user details");
//         }
//         return response.json();
//       })
//       .then((data) => {
//         setCarrierUser(data);
//       })
//       .catch((err) => {
//         console.log("❌ Error fetching shipper details:", err);
//       });
//   }, [carrierId]);

//   if (!invoice || !carrierUser) return null;
//   // Ensure data is an array; if not, convert to array or handle empty case
//   if (!invoice) return null;
//   const contentId = `invoice-content-${invoice.id}`;

//   const downloadInvoice = async () => {
//     const invoiceElement = document.getElementById(contentId);
//     if (!invoiceElement) {
//       console.error(`Element with ID ${contentId} not found`);
//       return;
//     }

//     const canvas = await html2canvas(invoiceElement);
//     const imgData = canvas.toDataURL("image/png");

//     const pdf = new jsPDF("p", "mm", "a4");
//     const imgProps = pdf.getImageProperties(imgData);
//     const pdfWidth = pdf.internal.pageSize.getWidth();
//     const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

//     pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
//     pdf.save(`invoice_${invoice.id}.pdf`);
//   };

//   console.log("Carrier Id: ", carrierUser);
//   return (
//     <>
//       <ActionIcon
//         color="green"
//         variant="light"
//         size="lg"
//         onClick={downloadInvoice}
//       >
//         <IconDownload size={18} />
//       </ActionIcon>
//       {/* Hidden Invoice Section */}
//       <div
//         id={contentId}
//         style={{
//           width: '794px', // 210mm in pixels at 96dpi
//           minHeight: '1123px', // 297mm in pixels at 96dpi
//           padding: '40px',
//           fontFamily: 'Roboto, sans-serif',
//           fontSize: '12px',
//           lineHeight: 1.5,
//           color: '#000',
//           backgroundColor: '#fff',
//           position: 'absolute',
//           top: '-9999px',
//           left: '-9999px',
//         }}
//       >
//         <div style={{ border: '1px solid #000', padding: '20px' }}>
//           {/* Logo */}
//           <div style={{ height: '100px', objectFit: 'contain' }}>
//             <img
//               src="/N-WB-png.png"
//               alt="Logo"
//               style={{ width: '150px', height: '100%' }}
//               crossOrigin="anonymous"
//             />
//           </div>
//           {/* Header Details */}
//           <div style={{ display: 'flex', justifyContent: 'space-between' }}>
//             <div>
//               <div>
//                 <Text style={{ fontSize: "18px", fontWeight: 700 }}>
//                   {carrierUser.carrier.companyName}
//                 </Text>
//                 <Text style={{ fontSize: "12px" }}>
//                   {carrierUser.shipmentDetails.deliveryAddress},{" "}
//                   {carrierUser.shipmentDetails.pickupAddress}
//                 </Text>
//                 {/* <Text style={{ fontSize: "12px" }}>
//                   {shipperUser.address.city}, {shipperUser.address.state} -{" "}
//                   {shipperUser.address.pinCode}
//                 </Text> */}
//                 <Text style={{ fontSize: "12px" }}>
//                   Email: {carrierUser.carrier.email}
//                 </Text>
//                 <Text style={{ fontSize: "12px" }}>
//                   Phone: {carrierUser.carrier.phone}
//                 </Text>
//               </div>
//             </div>
//             <div style={{ textAlign: 'right' }}>
//               <Text style={{ fontSize: '13px', fontWeight: 600 }}>Invoice No: {invoice.id}</Text>
//               <Text style={{ fontSize: '13px' }}>Dated: {invoice.pickupDate}</Text>
//               <Text style={{ fontSize: '13px' }}>Payment Mode: {invoice.paymentMethod}</Text>
//               <Text style={{ fontSize: '13px' }}>Due Date: {invoice.dueDate}</Text>
//             </div>
//           </div>
//           <hr />
//           Customer Details
//           <div style={{ marginBottom: '10px' }}>
//             <Text style={{ fontSize: '18px', fontWeight: 700 }}>{invoice.customerName}</Text>
//             <Text style={{ fontSize: '12px' }}>Contact: {invoice.customerContact}</Text>
//             <Text style={{ fontSize: '12px' }}>{invoice.customerAddress}</Text>
//             <Text style={{ fontSize: '12px' }}>
//               <strong>Comments:</strong> {invoice.comments}
//             </Text>
//           </div>
//           {/* Table of Products */}
//           <table
//             border="1"
//             cellPadding="10"
//             style={{
//               width: '100%',
//               borderCollapse: 'collapse',
//               fontSize: '12px',
//               marginTop: '15px',
//             }}
//           >
//             <thead style={{ backgroundColor: '#f0f0f0', fontWeight: 'bold' }}>
//               <tr>
//                 <th>Sr No.</th>
//                 <th>Description of Goods</th>
//                 <th>Quantity</th>
//                 <th>Rate</th>
//                 <th>Per</th>
//                 <th>Disc. %</th>
//                 <th>Amount</th>
//               </tr>
//             </thead>
//             <tbody>
//               <tr>
//                 <td>1</td>
//                 <td>
//                   {invoice.productName}
//                   <br />
//                   {invoice.quantity} Units x ₹{invoice.productRate} = ₹
//                   {invoice.quantity * invoice.productRate}
//                   <br />
//                   From {invoice.pickupDate} to {invoice.deliveryDate}
//                   <br />
//                   {/* CGST@{invoice.cgst}% & SGST@{invoice.sgst}% */}
//                 </td>
//                 <td>{invoice.quantity} Nos</td>
//                 <td>{invoice.productRate}</td>
//                 <td>Nos</td>
//                 <td>-</td>
//                 <td>{invoice.quantity * invoice.productRate}</td>
//               </tr>
//               {/* Additional Charges */}
//               {/* <tr style={{ height: '40px' }}>
//                       <td>2</td>
//                       <td>
//                         Base Freight Charges
//                         <br />
//                         From {invoice.pickupDate} to {invoice.deliveryDate}
//                       </td>
//                       <td>1</td>
//                       <td>{invoice.baseFreightCharges}</td>
//                       <td>Nos</td>
//                       <td>-</td>
//                       <td>{invoice.baseFreightCharges}</td>
//                     </tr>
//                     <tr style={{ height: '40px' }}>
//                       <td>3</td>
//                       <td>
//                         Delivery Charges
//                         <br />
//                         From {invoice.pickupDate} to {invoice.deliveryDate}
//                       </td>
//                       <td>1</td>
//                       <td>{invoice.deliveryCharges}</td>
//                       <td>Nos</td>
//                       <td>-</td>
//                       <td>{invoice.deliveryCharges}</td>
//                     </tr> */}
//               {/* Base Freight Charges */}
//               <tr>
//                 <td>2</td>
//                 <td>
//                   Base Freight Charges
//                   <br />
//                   From {invoice.pickupDate} to {invoice.deliveryDate}
//                 </td>
//                 <td>1</td>
//                 <td>{invoice.baseFreightCharges}</td>
//                 <td>Nos</td>
//                 <td>-</td>
//                 <td>{invoice.baseFreightCharges}</td>
//               </tr>

//               {/* Delivery Charges */}
//               <tr>
//                 <td>3</td>
//                 <td>
//                   Delivery Charges
//                   <br />
//                   From {invoice.pickupDate} to {invoice.deliveryDate}
//                 </td>
//                 <td>1</td>
//                 <td>{invoice.deliveryCharges}</td>
//                 <td>Nos</td>
//                 <td>-</td>
//                 <td>{invoice.deliveryCharges}</td>
//               </tr>
//             </tbody>
//           </table>
// <br />
//           {/* Tax Table */}
//           <table
//             border="1"
//             cellPadding="8"
//             style={{
//               width: '100%',
//               borderCollapse: 'collapse',
//               fontSize: '12px',
//               marginTop: '15px',
//             }}
//           >
//             <thead style={{ backgroundColor: '#f0f0f0', fontWeight: 'bold' }}>
//               <tr>
//                 <th>Taxable Value</th>
//                 <th>Central Tax Rate</th>
//                 <th>Central Tax Amount</th>
//                 <th>State Tax Rate</th>
//                 <th>State Tax Amount</th>
//                 <th>Total Tax Amount</th>
//               </tr>
//             </thead>
//             <tbody>
//               <tr>
//                 {/* <td>{(invoice.quantity * invoice.productRate).toFixed(2)}</td> */}
//                 <td>{invoice.cgst}%</td>
//                 {/* <td>{((invoice.quantity * invoice.productRate * invoice.cgst) / 100).toFixed(2)}</td> */}
//                 <td>{invoice.sgst}%</td>
//                 {/* <td>{((invoice.quantity * invoice.productRate * invoice.sgst) / 100).toFixed(2)}</td> */}
//                 {/* <td>
//                   {(
//                     (invoice.quantity * invoice.productRate * invoice.cgst) / 100 +
//                     (invoice.quantity * invoice.productRate * invoice.sgst) / 100
//                   ).toFixed(2)}
//                 </td> */}
//               </tr>
//             </tbody>
//           </table>
//           {/* <Text style={{ fontSize: '12px', marginTop: '5px' }}>
//             <strong>Tax Amount (in words):</strong> INR{' '}
//             {numberToWords(
//               Math.round(
//                 (invoice.shipmentDetails.quantity * invoice.productRate * invoice.cgst) / 100 +
//                 (invoice.shipmentDetails.quantity * invoice.productRate * invoice.sgst) / 100
//               )
//             )}{' '}
//             Only
//           </Text> */}
//           <Text style={{ fontSize: '12px', marginTop: '5px' }}>
//             <strong>Amount Chargeable (in words):</strong> INR{' '}
//             {numberToWords(Math.round(invoice.totalAmount))} Only
//           </Text>

//           <div style={{ textAlign: 'right', marginTop: '10px', fontSize: '14px', fontWeight: 600 }}>
//             Total: ₹{invoice.totalAmount}
//           </div>
          

//           {/* Bank Details */}
//           <Text mt={10} style={{ fontSize: '13px', fontWeight: 600 }}>
//             Company's Bank Details
//             <br />
//             <Text style={{ fontSize: '13px' }}>A/c Holder's Name: {invoice.accountHolderName}</Text>
//             <Text style={{ fontSize: '13px' }}>Bank Name: {invoice.bankName}</Text>
//             <Text style={{ fontSize: '13px' }}>A/c No: {invoice.accountNumber}</Text>
//             <Text style={{ fontSize: '13px' }}>
//               Branch: {invoice.branch}
//             </Text>
//             <Text style={{ fontSize: '13px' }}>
//               IFSC Code: {invoice.ifscCode}
//             </Text>
//           </Text>
//           {/* Footer Note */}
//           <div style={{ marginTop: '40px', fontSize: '11px', paddingTop: '10px', display: 'flex', justifyContent: 'end' }}>
//             <Text mb={'xl'}>Authorized Signatory</Text>
//           </div>
//         </div>
//       </div>
//     </>
//   );

// };

// // Helper function to convert number to words
// const numberToWords = (num) => {
//   const units = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
//   const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
//   const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
//   const thousands = ['', 'Thousand', 'Million', 'Billion'];

//   if (num === 0) return 'Zero';

//   let words = [];
//   let chunkCount = 0;

//   while (num > 0) {
//     let chunk = num % 1000;
//     if (chunk) {
//       let chunkWords = [];
//       let hundreds = Math.floor(chunk / 100);
//       let remainder = chunk % 100;
//       let tensVal = Math.floor(remainder / 10);
//       let unitsVal = remainder % 10;

//       if (hundreds) {
//         chunkWords.push(`${units[hundreds]} Hundred`);
//       }

//       if (remainder < 10 && remainder > 0) {
//         chunkWords.push(units[unitsVal]);
//       } else if (remainder >= 10 && remainder < 20) {
//         chunkWords.push(teens[remainder - 10]);
//       } else if (remainder >= 20) {
//         chunkWords.push(tens[tensVal]);
//         if (unitsVal) chunkWords.push(units[unitsVal]);
//       }

//       if (chunkWords.length) {
//         words.unshift(`${chunkWords.join(' ')} ${thousands[chunkCount]}`.trim());
//       }
//     }
//     num = Math.floor(num / 1000);
//     chunkCount++;
//   }

//   return words.join(' ');
// };

// export default DownloadCarrierInvoice;




// import React, { useEffect, useState } from 'react';
// import { ActionIcon, Text } from '@mantine/core';
// import { IconDownload } from '@tabler/icons-react';
// import jsPDF from 'jspdf';
// import html2canvas from 'html2canvas';

// const DownloadCarrierInvoice = ({invoice}) => {
//   const [carrierUser, setCarrierUser] = useState(null);
//   useEffect(() => {
//     const carrierId = invoice?.carrier?.id;

// const DownloadCarrierInvoice = ({ invoice, carrierId }) => {
//   const [carrierUser, setCarrierUser] = useState(null);
//   useEffect(() => {

//     if (!carrierId) return; // Avoid API call if no ID

//     fetch(`http://localhost:9090/user/${carrierId}`)
//       .then((response) => {
//         if (!response.ok) {
//           throw new Error("Failed to fetch user details");
//         }
//         return response.json();
//       })
//       .then((data) => {
//         setCarrierUser(data);
//       })
//       .catch((err) => {
//         console.log("❌ Error fetching shipper details:", err);
//       });
//   }, [carrierId]);

//   if (!invoice || !carrierUser) return null;
//   // Ensure data is an array; if not, convert to array or handle empty case
//   if (!invoice) return null;
//   const contentId = `invoice-content-${invoice.id}`;

//   const downloadInvoice = async () => {
//     const invoiceElement = document.getElementById(contentId);
//     if (!invoiceElement) {
//       console.error(`Element with ID ${contentId} not found`);
//       return;
//     }

//     const canvas = await html2canvas(invoiceElement);
//     const imgData = canvas.toDataURL("image/png");

//     const pdf = new jsPDF("p", "mm", "a4");
//     const imgProps = pdf.getImageProperties(imgData);
//     const pdfWidth = pdf.internal.pageSize.getWidth();
//     const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

//     pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
//     pdf.save(`invoice_${invoice.id}.pdf`);
//   };

//   console.log("Carrier Id: ", carrierUser);
//   return (
//     <>
//       <ActionIcon
//         color="green"
//         variant="light"
//         size="lg"
//         onClick={downloadInvoice}
//       >
//         <IconDownload size={18} />
//       </ActionIcon>
//       {/* Hidden Invoice Section */}
//       <div
//         id={contentId}
//         style={{
//           width: '794px', // 210mm in pixels at 96dpi
//           minHeight: '1123px', // 297mm in pixels at 96dpi
//           padding: '40px',
//           fontFamily: 'Roboto, sans-serif',
//           fontSize: '12px',
//           lineHeight: 1.5,
//           color: '#000',
//           backgroundColor: '#fff',
//           position: 'absolute',
//           top: '-9999px',
//           left: '-9999px',
//         }}
//       >
//         <div style={{ border: '1px solid #000', padding: '20px' }}>
//           {/* Logo */}
//           <div style={{ height: '100px', objectFit: 'contain' }}>
//             <img
//               src="/N-WB-png.png"
//               alt="Logo"
//               style={{ width: '150px', height: '100%' }}
//               crossOrigin="anonymous"
//             />
//           </div>
//           {/* Header Details */}
//           <div style={{ display: 'flex', justifyContent: 'space-between' }}>
//             <div>
//               <div>
//                               <Text style={{ fontSize: "18px", fontWeight: 700 }}>
//                               {invoice.carrier?.companyName}
                                 
//                               </Text>
//                               <Text style={{ fontSize: "12px" }}>
//                                   {invoice.shipmentDetails?.deliveryAddress?.addressLine1}, {invoice.shipmentDetails?.deliveryAddress?.addressLine2}
//                               </Text>
//                               <Text style={{ fontSize: "12px" }}>
//                                   {invoice.shipmentDetails?.pickupAddress?.addressLine1}, {invoice.shipmentDetails?.pickupAddress?.addressLine2}
//                               </Text>
//                               <Text style={{ fontSize: "12px" }}>
//                                   Email: {carrierUser.email}
//                               </Text>
//                               <Text style={{ fontSize: "12px" }}>
//                                   Phone: {carrierUser.phone}
//                               </Text>
//               </div>
//             </div>
//             <div style={{ textAlign: 'right' }}>
//                           <Text style={{ fontSize: '13px', fontWeight: 600 }}>Invoice No: {invoice.id}</Text>
//                           <Text style={{ fontSize: '13px' }}>Dated: {invoice.pickupDate}</Text>
//                           <Text style={{ fontSize: '13px' }}>Payment Mode: {invoice.paymentMethod}</Text>
//                           <Text style={{ fontSize: '13px' }}>Due Date: {invoice.dueDate}</Text>
//             </div>
//           </div>
//           <hr />
//           Customer Details
//           <div style={{ marginBottom: '10px' }}>
//                       <Text style={{ fontSize: '18px', fontWeight: 700 }}>{invoice.shipperName}</Text>
//                       <Text style={{ fontSize: '12px' }}>Contact: {invoice.shipperContact}</Text>
//                       <Text style={{ fontSize: '12px' }}>{invoice.shipperAddress}</Text>
//                       <Text style={{ fontSize: '12px' }}>
//                           <strong>Comments:</strong> {invoice.notesOrComments}
//                       </Text>
//           </div>
//                   {/* Tax Table */}
//                   <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px', marginTop: '15px' }}>
//                       <thead style={{ backgroundColor: '#f0f0f0', fontWeight: 'bold' }}>
//                           <tr>
//                               <th>Taxable Value</th>
//                               <th>Central Tax Rate</th>
//                               <th>Central Tax Amount</th>
//                               <th>State Tax Rate</th>
//                               <th>State Tax Amount</th>
//                               <th>Total Tax Amount</th>
//                           </tr>
//                       </thead>
//                       <tbody>
//                           <tr>
//                               <td>₹{invoice.totalAmount - (invoice.cgst + invoice.sgst)}</td>
//                               <td>{((invoice.cgst / invoice.totalAmount) * 100).toFixed(2)}%</td>
//                               <td>₹{invoice.cgst}</td>
//                               <td>{((invoice.sgst / invoice.totalAmount) * 100).toFixed(2)}%</td>
//                               <td>₹{invoice.sgst}</td>
//                               <td>₹{invoice.cgst + invoice.sgst}</td>
//                           </tr>
//                       </tbody>
//                   </table>
//           <Text style={{ fontSize: '12px', marginTop: '5px' }}>
//             <strong>Amount Chargeable (in words):</strong> INR{' '}
//             {numberToWords(Math.round(invoice.totalAmount))} Only
//           </Text>

//           <div style={{ textAlign: 'right', marginTop: '10px', fontSize: '14px', fontWeight: 600 }}>
//             Total: ₹{invoice.totalAmount}
//           </div>
          

//           {/* Bank Details */}
//           <Text mt={10} style={{ fontSize: '13px', fontWeight: 600 }}>
//             Company's Bank Details
//             <br />
//             <Text style={{ fontSize: '13px' }}>A/c Holder's Name: {invoice.accountHolderName}</Text>
//             <Text style={{ fontSize: '13px' }}>Bank Name: {invoice.bankName}</Text>
//             <Text style={{ fontSize: '13px' }}>A/c No: {invoice.accountNumber}</Text>
//             <Text style={{ fontSize: '13px' }}>
//               Branch: {invoice.branch}
//             </Text>
//             <Text style={{ fontSize: '13px' }}>
//               IFSC Code: {invoice.ifscCode}
//             </Text>
//           </Text>
//           {/* Footer Note */}
//           <div style={{ marginTop: '40px', fontSize: '11px', paddingTop: '10px', display: 'flex', justifyContent: 'end' }}>
//             <Text mb={'xl'}>Authorized Signatory</Text>
//           </div>
//         </div>
//       </div>
//     </>
//   );

// };

// //Helper function to convert number to words
// const numberToWords = (num) => {
//   const units = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
//   const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
//   const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
//   const thousands = ['', 'Thousand', 'Million', 'Billion'];

//   if (num === 0) return 'Zero';

//   let words = [];
//   let chunkCount = 0;

//   while (num > 0) {
//     let chunk = num % 1000;
//     if (chunk) {
//       let chunkWords = [];
//       let hundreds = Math.floor(chunk / 100);
//       let remainder = chunk % 100;
//       let tensVal = Math.floor(remainder / 10);
//       let unitsVal = remainder % 10;

//       if (hundreds) {
//         chunkWords.push(`${units[hundreds]} Hundred`);
//       }

//       if (remainder < 10 && remainder > 0) {
//         chunkWords.push(units[unitsVal]);
//       } else if (remainder >= 10 && remainder < 20) {
//         chunkWords.push(teens[remainder - 10]);
//       } else if (remainder >= 20) {
//         chunkWords.push(tens[tensVal]);
//         if (unitsVal) chunkWords.push(units[unitsVal]);
//       }

//       if (chunkWords.length) {
//         words.unshift(`${chunkWords.join(' ')} ${thousands[chunkCount]}`.trim());
//       }
//     }
//     num = Math.floor(num / 1000);
//     chunkCount++;
//   }

//   return words.join(' ');
// };


// export default DownloadCarrierInvoice;

import React, { useEffect, useState } from 'react';
import { ActionIcon, Text } from '@mantine/core';
import { IconDownload } from '@tabler/icons-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
const DownloadCarrierInvoice = ({ invoice }) => {
  const contentId = `invoice-content-${invoice.id}`;
  const downloadInvoice = async () => {
    const invoiceElement = document.getElementById(contentId);
    if (!invoiceElement) return;
    const canvas = await html2canvas(invoiceElement);
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`invoice_${invoice.id}.pdf`);
  };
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
      {/* Hidden Invoice Content */}
      <div
        id={contentId}
        style={{
          width: '794px',
          minHeight: '1123px',
          padding: '40px',
          fontFamily: 'Roboto, sans-serif',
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
          <div style={{ height: '100px' }}>
            <img
              src="/N-WB-png.png"
              alt="Logo"
              style={{ width: '150px', height: '100%' }}
              crossOrigin="anonymous"
            />
          </div>
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <Text style={{ fontSize: "18px", fontWeight: 700 }}>
                {invoice.carrier?.fullName || "N/A"}
              </Text>
              <Text>Pickup Address : {invoice.shipmentDetails?.pickupAddress?.addressLine1|| 'N/A'}, {invoice.shipmentDetails?.pickupAddress?.addressLine2|| 'N/A'}</Text>
              <Text>DeliveryAddress Address : {invoice.shipmentDetails?.deliveryAddress?.addressLine1}, {invoice.shipmentDetails?.deliveryAddress?.addressLine2|| 'N/A'}</Text>
              <Text>Email: {invoice.carrier?.email || "N/A"}</Text>
              <Text>Phone: {invoice.carrier?.phone || "N/A"}</Text>
            </div>
            <div style={{ textAlign: 'right' }}>
              <Text style={{ fontWeight: 600 }}>Invoice No: {invoice.id|| 'N/A'}</Text>
              <Text>Dated: {invoice.pickupDate|| 'N/A'}</Text>
              <Text>Payment Mode: {invoice.paymentMethod|| 'N/A'}</Text>
              <Text>Due Date: {invoice.dueDate|| 'N/A'}</Text>
            </div>
          </div>
          <hr />
          {/* Customer Info */}
          <Text style={{ fontSize: '18px', fontWeight: 700 }}>Customer Details</Text>
          <Text>{invoice.shipperName|| 'N/A'}</Text>
          <Text>Contact: {invoice.shipperContact|| 'N/A'}</Text>
          <Text>{invoice.shipperAddress|| 'N/A'}</Text>
          <Text><strong>Comments:</strong> {invoice.notesOrComments|| 'N/A'}</Text>
          {/* Tax Table */}
          <table border="1" cellPadding="8" style={{ width: '100%', marginTop: '15px', fontSize: '12px', borderCollapse: 'collapse' }}>
            <thead style={{ backgroundColor: '#F0F0F0' }}>
              <tr>
                <th>Taxable Value</th>
                <th>Central Tax Rate</th>
                <th>Central Tax Amount</th>
                <th>State Tax Rate</th>
                <th>State Tax Amount</th>
                <th>Total Tax Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>₹{invoice.totalAmount - (invoice.cgst + invoice.sgst)}</td>
                <td>{((invoice.cgst / invoice.totalAmount) * 100).toFixed(2)}%</td>
                <td>₹{invoice.cgst}</td>
                <td>{((invoice.sgst / invoice.totalAmount) * 100).toFixed(2)}%</td>
                <td>₹{invoice.sgst}</td>
                <td>₹{invoice.cgst + invoice.sgst}</td>
              </tr>
            </tbody>
          </table>
          <Text style={{ marginTop: '5px' }}>
            <strong>Amount Chargeable (in words):</strong> INR {numberToWords(Math.round(invoice.totalAmount))} Only
          </Text>
          <div style={{ textAlign: 'right', fontWeight: 600, marginTop: '10px' }}>
            Total: ₹{invoice.totalAmount|| 'N/A'}
          </div>
          {/* Bank Info */}
          <Text mt={10} style={{ fontSize: '13px', fontWeight: 600 }}>
            Company's Bank Details
            <br />
            <Text>A/c Holder's Name: {invoice.accountHolderName|| 'N/A'}</Text>
            <Text>Bank Name: {invoice.bankName|| 'N/A'}</Text>
            <Text>A/c No: {invoice.accountNumber|| 'N/A'}</Text>
            <Text>Branch: {invoice.branch|| 'N/A'}</Text>
            <Text>IFSC Code: {invoice.ifscCode || 'N/A'}</Text>
          </Text>
          {/* Footer */}
          <div style={{ textAlign: 'right', marginTop: '40px', fontSize: '11px' }}>
            <Text mb={'xl'}>Authorized Signatory</Text>
          </div>
        </div>
      </div>
    </>
  );
};
// Helper function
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
export default DownloadCarrierInvoice;