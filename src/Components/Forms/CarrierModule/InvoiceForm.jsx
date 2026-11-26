// import { useState } from "react";
// import {
//     Container,
//     Table,
//     Button,
//     Modal,
//     Text,
//     Badge,
//     TextInput,
//     NumberInput,
//     Select,
//     Group,
//     Textarea,
//     Stack,
//     Title
// } from "@mantine/core";
// function InvoiceForm({ modalOpened, setModalOpened }) {
//     const [invoices, setInvoices] = useState([]);
//     //   const [opened, setOpened] = useState(false);
//     //   const [selectedInvoice, setSelectedInvoice] = useState(null);
//     const [form, setForm] = useState({
//         invoiceNumber: `INV-${Date.now()}`,
//         invoiceDate: new Date(),
//         dueDate: new Date(),
//         paymentTerms: "Net 30",
//         carrierName: "",
//         carrierAddress: "",
//         carrierContact: "",
//         shipperName: "",
//         shipperAddress: "",
//         consigneeName: "",
//         consigneeAddress: "",
//         shipmentId: "",
//         pickupDate: new Date(),
//         deliveryDate: new Date(),
//         origin: "",
//         destination: "",
//         freightClass: "",
//         weight: 0,
//         packages: 0,
//         baseFreightCharges: 0,
//         fuelSurcharge: 0,
//         accessorialCharges: 0,
//         discount: 0,
//         tax: 0,
//         totalAmount: 0,
//         paymentMethod: "Bank Transfer",
//         notes: "",
//     });
//     const openModal = () => {
//         setModalOpened(true);
//     };

//     // Close the modal
//     const closeModal = () => {
//         setModalOpened(false);
//     };
//     const handleGenerateInvoice = () => {
//         const total =
//             form.baseFreightCharges +
//             form.fuelSurcharge +
//             form.accessorialCharges -
//             form.discount +
//             form.tax;

//         const newInvoice = { ...form, totalAmount: total };
//         setInvoices([...invoices, newInvoice]);
//     };

//     return (
//         <>
//             <Stack spacing="lg">
//                 {/* Create Shipment Button */}
//                 <Button onClick={openModal} fullWidth>
//                     New Invoice
//                 </Button>
//             </Stack>
//             <Modal
//                 opened={modalOpened}
//                 onClose={closeModal}
//                 title={<Title>Create Invoice</Title>}
//                 size={'70%'}
//             >
//                 <Container>

//                     <Group grow>
//                         <TextInput label="Invoice Number" value={form.invoiceNumber} disabled />
//                         <TextInput type="date" label="Invoice Date" value={form.invoiceDate} onChange={(val) => setForm({ ...form, invoiceDate: val })} />
//                         <TextInput type="date" label="Due Date" value={form.dueDate} onChange={(val) => setForm({ ...form, dueDate: val })} />
//                         <Select label="Payment Terms" data={["Net 30", "Net 45", "COD"]} value={form.paymentTerms} onChange={(val) => setForm({ ...form, paymentTerms: val })} />
//                     </Group>
//                     <Group grow>
//                         <TextInput label="Carrier Name" placeholder="Enter carrier name" onChange={(e) => setForm({ ...form, carrierName: e.target.value })} />
//                         <TextInput label="Carrier Address" placeholder="Enter carrier address" onChange={(e) => setForm({ ...form, carrierAddress: e.target.value })} />
//                         <TextInput label="Carrier Contact" placeholder="Enter carrier contact" onChange={(e) => setForm({ ...form, carrierContact: e.target.value })} />
//                     </Group>
//                     <Group grow>
//                         <TextInput label="Shipper Name" placeholder="Enter shipper name" onChange={(e) => setForm({ ...form, shipperName: e.target.value })} />
//                         <TextInput label="Shipper Address" placeholder="Enter shipper address" onChange={(e) => setForm({ ...form, shipperAddress: e.target.value })} />
//                     </Group>
//                     <Group grow>
//                         <TextInput label="Consignee Name" placeholder="Enter consignee name" onChange={(e) => setForm({ ...form, consigneeName: e.target.value })} />
//                         <TextInput label="Consignee Address" placeholder="Enter consignee address" onChange={(e) => setForm({ ...form, consigneeAddress: e.target.value })} />
//                     </Group>
//                     <Group grow>
//                         <TextInput label="Shipment ID" placeholder="Enter shipment ID" onChange={(e) => setForm({ ...form, shipmentId: e.target.value })} />
//                         <TextInput type="date" label="Pickup Date" value={form.pickupDate} onChange={(val) => setForm({ ...form, pickupDate: val })} />
//                         <TextInput type="date" label="Delivery Date" value={form.deliveryDate} onChange={(val) => setForm({ ...form, deliveryDate: val })} />
//                     </Group>
//                     <Group grow>
//                         <NumberInput label="Weight (lbs/Kgs)" placeholder="Enter weight" onChange={(val) => setForm({ ...form, weight: val })} />
//                         <NumberInput label="Packages" placeholder="Enter number of packages" onChange={(val) => setForm({ ...form, packages: val })} />
//                     </Group>
//                     <Group grow>
//                         <NumberInput label="Base Freight Charges" placeholder="$" onChange={(val) => setForm({ ...form, baseFreightCharges: val })} />
//                         <NumberInput label="Fuel Surcharge" placeholder="$" onChange={(val) => setForm({ ...form, fuelSurcharge: val })} />
//                         <NumberInput label="Accessorial Charges" placeholder="$" onChange={(val) => setForm({ ...form, accessorialCharges: val })} />
//                     </Group>
//                     <Group grow>
//                         <NumberInput label="Discount" placeholder="$" onChange={(val) => setForm({ ...form, discount: val })} />
//                         <NumberInput label="Tax" placeholder="$" onChange={(val) => setForm({ ...form, tax: val })} />
//                     </Group>
//                     <Group grow>
//                         <Select label="Payment Method" data={["Bank Transfer", "Credit Card", "PayPal"]} value={form.paymentMethod} onChange={(val) => setForm({ ...form, paymentMethod: val })} />
//                     </Group>
//                     <Textarea label="Notes / Comments" placeholder="Enter any special instructions" onChange={(e) => setForm({ ...form, notes: e.target.value })} />
//                     <Button onClick={handleGenerateInvoice} color="blue" mt={20}>Generate Invoice</Button>
//                 </Container>
//             </Modal>
//         </>
//     );
// }
// export default InvoiceForm;

// import { useState, useEffect } from "react";
// import {
//     Container,
//     Button,
//     Modal,
//     TextInput,
//     NumberInput,
//     Select,
//     Group,
//     Textarea,
//     Stack,
//     Title
// } from "@mantine/core";
// import { notifications } from "@mantine/notifications";


// function InvoiceForm({ modalOpened, setModalOpened }) {
//     const [invoices, setInvoices] = useState([]);
//     const [form, setForm] = useState({
//         invoiceNumber: `INV-${Date.now()}`,
//         invoiceDate: new Date(),
//         dueDate: new Date(),
//         paymentTerms: "Net 30",
//         carrierName: "",
//         carrierAddress: "",
//         carrierContact: "",
//         shipperName: "",
//         shipperAddress: "",
//         consigneeName: "",
//         consigneeAddress: "",
//         shipmentId: "",
//         pickupDate: new Date(),
//         deliveryDate: new Date(),
//         origin: "",
//         destination: "",
//         freightClass: "",
//         weight: 0,
//         packages: 0,
//         baseFreightCharges: 0,
//         fuelSurcharge: 0,
//         accessorialCharges: 0,
//         discount: 0,
//         productName: "",
//         productRate: 0,
//         quantity: 0,
//         cgst: 0,
//         sgst: 0,
//         totalAmount: 0,
//         paymentMethod: "Bank Transfer",
//         notes: "",
//         accountHolderName: "",
//         bankName: "",
//         accountNumber: "",
//         branch: "",
//         ifscCode: "",
//         bidId: "",
//         bidAmount: 0,
//         bidAcceptanceDate: new Date()
//     });

//     useEffect(() => {
//         const {
//             baseFreightCharges,
//             fuelSurcharge,
//             accessorialCharges,
//             productRate,
//             quantity,
//             bidAmount,
//             discount,
//             cgst,
//             sgst,
//         } = form;

//         const freight = parseFloat(baseFreightCharges) || 0;
//         const fuel = parseFloat(fuelSurcharge) || 0;
//         const accessorial = parseFloat(accessorialCharges) || 0;
//         const productCost =
//             (parseFloat(productRate) || 0) * (parseFloat(quantity) || 0);
//         const bid = parseFloat(bidAmount) || 0; // Include if bid amount needs to be part of cost
//         const totalDiscount = parseFloat(discount) || 0;

//         // Sum all applicable charges
//         const subtotal =
//             freight + fuel + accessorial + productCost + bid - totalDiscount;

//         const cgstAmount = (subtotal * (parseFloat(cgst) || 0)) / 100;
//         const sgstAmount = (subtotal * (parseFloat(sgst) || 0)) / 100;

//         const total = subtotal + cgstAmount + sgstAmount;

//         setForm((prevForm) => ({
//             ...prevForm,
//             totalAmount: parseFloat(total.toFixed(2)),
//         }));
//     }, [
//         form.baseFreightCharges,
//         form.fuelSurcharge,
//         form.accessorialCharges,
//         form.productRate,
//         form.quantity,
//         form.bidAmount,
//         form.discount,
//         form.cgst,
//         form.sgst,
//     ]);


//     const openModal = () => {
//         setModalOpened(true);
//     };

//     //Close the modal
//     const closeModal = () => {
//         setModalOpened(false);
//     };
//     // const handleGenerateInvoice = () => {
//     //     const total =
//     //         form.baseFreightCharges +
//     //         form.fuelSurcharge +
//     //         form.accessorialCharges -
//     //         form.discount +
//     //         form.tax;

//     //     const newInvoice = { ...form, totalAmount: total };
//     //     setInvoices([...invoices, newInvoice]);
//     // };

//     const handleGenerateInvoice = async () => {
//         const formatDate = (date) => {
//             if (!date) return "";
//             const d = new Date(date);
//             return d.toISOString().split("T")[0];
//         };

//         const payload = {
//             shipmentId: parseInt(form.shipmentId) || 1,
//             bidId: "",
//             bidAmount: parseFloat(form.baseFreightCharges) || 0,
//             cgst: parseFloat((form.tax || 0) / 2),
//             sgst: parseFloat((form.tax || 0) / 2),
//             totalAmount: parseFloat(form.totalAmount || 0),
//             dueDate: formatDate(form.dueDate),
//             bidAcceptanceDate: formatDate(new Date()), // or provide an input
//             shipperName: form.shipperName || "",
//             shipperAddress: form.shipperAddress || "",
//             shipperContact: "", // not present in form
//             pickupDate: formatDate(form.pickupDate),
//             deliveryDate: formatDate(form.deliveryDate),
//             accountHolderName: form.shipperName || "",
//             accountNumber: "", // not present in form
//             branch: "", // not present in form
//             bankName: "", // not present in form
//             ifscCode: "", // not present in form
//             paymentMethod: form.paymentMethod || "Bank Transfer",
//             notesOrComments: form.notes || "",
//         };

//         try {
//             const response = await fetch("http://localhost:9090/carrier/invoices", {
//                 method: "POST",
//                 headers: {
//                     "Content-Type": "application/json",
//                 },
//                 body: JSON.stringify(payload),
//             });

//             if (response.ok) {
//                 notifications.show({
//                     message: "Invoice submitted successfully!",
//                     color: "green",
//                 });
//                 setModalOpened(false);
//                 setInvoices([...invoices, { ...form, totalAmount }]);
//             } else {
//                 const errData = await response.json();
//                 console.error("Failed to submit invoice:", errData);
//                 notifications.show({
//                     message: "Failed to submit invoice. Check console for details.",
//                     color: "red",
//                 });
//             }
//         } catch (error) {
//             console.error("Error:", error);
//             notifications.show({
//                 message: "An error occurred while submitting the invoice.",
//                 color: "red",
//             });
//         }
//     };


//     return (
//         <>
//             <Stack spacing="lg">
//                 <Button onClick={openModal} fullWidth>
//                     New Invoice
//                 </Button>
//             </Stack>

//             <Modal
//                 opened={modalOpened}
//                 onClose={closeModal}
//                 title={<Title>Create Invoice</Title>}
//                 size={"70%"}
//             >
//                 <Container>
//                     <Group grow>
//                         <TextInput label="Invoice Number" value={form.invoiceNumber} disabled />
//                         <TextInput
//                             type="date"
//                             label="Invoice Date"
//                             value={form.invoiceDate.toISOString().split("T")[0]}
//                             onChange={(e) => setForm({ ...form, invoiceDate: new Date(e.target.value) })}
//                         />
//                         <TextInput
//                             type="date"
//                             label="Due Date"
//                             value={form.dueDate.toISOString().split("T")[0]}
//                             onChange={(e) => setForm({ ...form, dueDate: new Date(e.target.value) })}
//                         />
//                         <Select label="Payment Terms" data={["Net 30", "Net 45", "COD"]} value={form.paymentTerms} onChange={(val) => setForm({ ...form, paymentTerms: val })} />
//                     </Group>

//                     {/* Added Bid Fields */}
//                     <Group grow>
//                         <TextInput
//                             label="Bid ID"
//                             placeholder="Enter Bid ID"
//                             onChange={(e) => setForm({ ...form, bidId: e.target.value })}
//                         />

//                         <TextInput
//                             type="date"
//                             label="Bid Acceptance Date"
//                             onChange={(e) =>
//                                 setForm({ ...form, bidAcceptanceDate: e.target.value })
//                             }
//                         />
//                     </Group>

//                     <Group grow>
//                         <NumberInput
//                             label="Bid Amount"
//                             placeholder="Enter Bid Amount"
//                             onChange={(val) => setForm({ ...form, bidAmount: val })}
//                         />
//                         <NumberInput
//                             label="SGST (%)"
//                             placeholder="Enter SGST"
//                             value={form.sgst}
//                             onChange={(val) => setForm({ ...form, sgst: val })}
//                         />
//                     </Group>

//                     <Group grow>
//                         <NumberInput
//                             label="CGST (%)"
//                             placeholder="Enter CGST"
//                             value={form.cgst}
//                             onChange={(val) => setForm({ ...form, cgst: val })}
//                         />
//                         <NumberInput
//                             label="Total Amount"
//                             value={form.totalAmount}
//                             disabled
//                         />
//                     </Group>


//                     <Group grow>
//                         <TextInput label="Shipment ID" placeholder="Enter shipment ID" onChange={(e) => setForm({ ...form, shipmentId: e.target.value })} />

//                         <TextInput
//                             type="date"
//                             label="Pickup Date"
//                             onChange={(e) =>
//                                 setForm({ ...form, pickupDate: e.target.value })
//                             }
//                         />
//                         <TextInput
//                             type="date"
//                             label="Delivery Date"
//                             onChange={(e) =>
//                                 setForm({ ...form, deliveryDate: e.target.value })
//                             }
//                         />
//                     </Group>

//                     <Group grow>
//                         <NumberInput
//                             label="Base Freight Charges"
//                             placeholder="$"
//                             onChange={(val) =>
//                                 setForm({ ...form, baseFreightCharges: val })
//                             }
//                         />
//                         <NumberInput
//                             label="Delivery Charges/Carrier Charges"
//                             placeholder="$"
//                             onChange={(val) => setForm({ ...form, fuelSurcharge: val })}
//                         />
//                     </Group>

//                     <Group grow>
//                         <TextInput
//                             label="Account Holder Name"
//                             placeholder="Enter account holder name"
//                             onChange={(e) =>
//                                 setForm({ ...form, accountHolderName: e.target.value })
//                             }
//                         />
//                         <TextInput
//                             label="Bank Name"
//                             placeholder="Enter bank name"
//                             onChange={(e) => setForm({ ...form, bankName: e.target.value })}
//                         />
//                     </Group>

//                     <Group grow>
//                         <TextInput
//                             label="Account Number"
//                             placeholder="Enter account number"
//                             onChange={(e) =>
//                                 setForm({ ...form, accountNumber: e.target.value })
//                             }
//                         />
//                         <TextInput
//                             label="Branch"
//                             placeholder="Enter branch name"
//                             onChange={(e) => setForm({ ...form, branch: e.target.value })}
//                         />
//                         <TextInput
//                             label="IFSC Code"
//                             placeholder="Enter IFSC code"
//                             onChange={(e) => setForm({ ...form, ifscCode: e.target.value })}
//                         />
//                     </Group>

//                     <Group grow>
//                         <Select
//                             label="Payment Method"
//                             data={["Bank Transfer", "Credit Card", "PayPal"]}
//                             value={form.paymentMethod}
//                             onChange={(val) => setForm({ ...form, paymentMethod: val })}
//                         />
//                     </Group>

//                     <Textarea
//                         label="Notes / Comments"
//                         placeholder="Enter any special instructions"
//                         onChange={(e) => setForm({ ...form, notes: e.target.value })}
//                     />

//                     <Button onClick={handleGenerateInvoice} color="blue" mt={20}>
//                         Generate Invoice
//                     </Button>
//                 </Container>
//             </Modal>
//         </>
//     );
// }

// export default InvoiceForm;



import { useState, useEffect } from "react";
import {
  Container,
  Button,
  Modal,
  TextInput,
  NumberInput,
  Select,
  Group,
  Textarea,
  Stack,
  Title,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";

function InvoiceForm({ modalOpened, setModalOpened, onSuccess }) {
  const [refreshToggle, setRefreshToggle] = useState(false);
   const TOKEN = localStorage.getItem('authToken');

  const [invoices, setInvoices] = useState({
    invoiceNumber: "",
    shipmentId: "",
    bidId: "",
    bidAmount: "",
    cgst: "",
    sgst: "",
    totalAmount: "",
    dueDate: "",
    bidAcceptanceDate: "",
    shipperName: "",
    shipperAddress: "",
    shipperContact: "",
    pickupDate: "",
    deliveryDate: "",
    accountHolderName: "",
    accountNumber: "",
    branch: "",
    bankName: "",
    ifscCode: "",
    paymentMethod: "",
    notesOrComments: "",
  });

  const getInitialForm = () => ({
    invoiceNumber: `INV-${Date.now()}`,
    shipmentId: "",
    bidId: "",
    bidAmount: 0,
    cgst: 0,
    sgst: 0,
    totalAmount: 0,
    dueDate: "",
    bidAcceptanceDate: "",
    shipperName: "",
    shipperAddress: "",
    shipperContact: "",
    pickupDate: "",
    deliveryDate: "",
    accountHolderName: "",
    accountNumber: "",
    branch: "",
    bankName: "",
    ifscCode: "",
    paymentMethod: "Bank Transfer",
    notesOrComments: "",
  });

  const [form, setForm] = useState(getInitialForm())

  useEffect(() => {
    if (modalOpened) {
      setForm(getInitialForm());
    }
  }, [modalOpened]);

  const handleCalculateTotal = () => {
    const { bidAmount, cgst, sgst } = form;
    const total =
      parseFloat(bidAmount || 0) +
      ((parseFloat(cgst) || 0) + (parseFloat(sgst) || 0));
    setForm((prev) => ({ ...prev, totalAmount: total }));
  };

  const handleGenerateInvoice = async () => {
    handleCalculateTotal();

    const payload = {
      shipmentId: parseInt(form.shipmentId),
      bidId: parseInt(form.bidId),
      bidAmount: parseFloat(form.bidAmount),
      cgst: parseFloat(form.cgst),
      sgst: parseFloat(form.sgst),
      totalAmount: parseFloat(form.totalAmount),
      dueDate: form.dueDate,
      bidAcceptanceDate: form.bidAcceptanceDate,
      shipperName: form.shipperName,
      shipperAddress: form.shipperAddress,
      shipperContact: form.shipperContact,
      pickupDate: form.pickupDate,
      deliveryDate: form.deliveryDate,
      accountHolderName: form.accountHolderName,
      accountNumber: form.accountNumber,
      branch: form.branch,
      bankName: form.bankName,
      ifscCode: form.ifscCode,
      paymentMethod: form.paymentMethod,
      notesOrComments: form.notesOrComments,
    };

    try {
      // const response = await fetch("http://localhost:9090/carrier/invoices", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify(payload),
      // });
      const response = await fetch("http://localhost:9090/carrier/invoices", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${TOKEN}`,
        },
        body: JSON.stringify(payload),
      });


      if (response.ok) {
        notifications.show({
          message: "Invoice submitted successfully!",
          color: "green",
        });

        if (onSuccess) onSuccess(); // refresh the table
        setInvoices({
          invoiceNumber: "",
          shipmentId: "",
          bidId: "",
          bidAmount: "",
          cgst: "",
          sgst: "",
          totalAmount: "",
          dueDate: "",
          bidAcceptanceDate: "",
          shipperName: "",
          shipperAddress: "",
          shipperContact: "",
          pickupDate: "",
          deliveryDate: "",
          accountHolderName: "",
          accountNumber: "",
          branch: "",
          bankName: "",
          ifscCode: "",
          paymentMethod: "",
          notesOrComments: "",
        });
        setModalOpened(false);

      } else {
        const err = await response.json();
        console.error("Backend error:", err);
        notifications.show({
          message: "Submission failed. See console for error.",
          color: "red",
        });
      }
    } catch (err) {
      console.error("Network error:", err);
      notifications.show({
        message: "Network error during submission.",
        color: "red",
      });
    }
  };

  return (
    <>
      <Stack spacing="lg">
        <Button onClick={() => setModalOpened(true)} fullWidth>
          New Invoice
        </Button>
      </Stack>

      <Modal
        opened={modalOpened}
        onClose={() => setModalOpened(false)}
        title={<Title>Create Invoice</Title>}
        size={"70%"}
      >
        <Container>
          <Group grow>
            <TextInput label="Invoice Number" value={form.invoiceNumber} disabled />
            <TextInput label="Shipment ID" placeholder="Enter Shipment ID" onChange={(e) => setForm({ ...form, shipmentId: e.target.value })} required />
            <TextInput label="Bid ID" placeholder="Enter bid ID" onChange={(e) => setForm({ ...form, bidId: e.target.value })} required />
          </Group>

          <Group grow>
            {/* <NumberInput label="Bid Amount"placeholder="Enter Bid Amount" onChange={(val) => setForm({ ...form, bidAmount: val })} required />
            <NumberInput label="CGST (%)" placeholder="Enter CGST" onChange={(val) => setForm({ ...form, cgst: val })} required />
            <NumberInput label="SGST (%)" placeholder="Enter SGST" onChange={(val) => setForm({ ...form, sgst: val })} required /> */}
            <NumberInput
              label="Bid Amount"
              placeholder="Enter Bid Amount"
              value={form.bidAmount}
              onChange={(val) => {
                setForm((prev) => {
                  const updated = { ...prev, bidAmount: val || 0 };
                  return {
                    ...updated,
                    totalAmount: parseFloat(updated.bidAmount || 0) +
                      parseFloat(updated.cgst || 0) +
                      parseFloat(updated.sgst || 0),
                  };
                });
              }}
              required
            />

            <NumberInput
              label="CGST (%)"
              placeholder="Enter CGST"
              value={form.cgst}
              onChange={(val) => {
                setForm((prev) => {
                  const updated = { ...prev, cgst: val || 0 };
                  return {
                    ...updated,
                    totalAmount: parseFloat(updated.bidAmount || 0) +
                      parseFloat(updated.cgst || 0) +
                      parseFloat(updated.sgst || 0),
                  };
                });
              }}
              required
            />

            <NumberInput
              label="SGST (%)"
              placeholder="Enter SGST"
              value={form.sgst}
              onChange={(val) => {
                setForm((prev) => {
                  const updated = { ...prev, sgst: val || 0 };
                  return {
                    ...updated,
                    totalAmount: parseFloat(updated.bidAmount || 0) +
                      parseFloat(updated.cgst || 0) +
                      parseFloat(updated.sgst || 0),
                  };
                });
              }}
              required
            />

          </Group>

          <Group grow>
            <NumberInput label="Total Amount" value={form.totalAmount} disabled mt={10} required />
            <TextInput type="date" label="Due Date" onChange={(e) => setForm({ ...form, dueDate: e.target.value })} required />
            <TextInput type="date" label="Bid Acceptance Date" onChange={(e) => setForm({ ...form, bidAcceptanceDate: e.target.value })} required />
          </Group>

          <Group grow>
            <TextInput label="Shipper Name" placeholder="Enter Shipper Name" onChange={(e) => setForm({ ...form, shipperName: e.target.value })} required />
            <TextInput label="Shipper Address" placeholder="Enter Shipper Address" onChange={(e) => setForm({ ...form, shipperAddress: e.target.value })} required />
            <TextInput label="Shipper Contact" placeholder="Enter Shipper Contact" onChange={(e) => setForm({ ...form, shipperContact: e.target.value })} required />
          </Group>

          <Group grow>
            <TextInput type="date" label="Pickup Date" onChange={(e) => setForm({ ...form, pickupDate: e.target.value })} required />
            <TextInput type="date" label="Delivery Date" onChange={(e) => setForm({ ...form, deliveryDate: e.target.value })} required />
          </Group>

          <Group grow>
            <TextInput label="Account Holder Name" placeholder="Enter Account Holder Name" onChange={(e) => setForm({ ...form, accountHolderName: e.target.value })} required />
            <TextInput label="Account Number" placeholder="Enter Account Number" onChange={(e) => setForm({ ...form, accountNumber: e.target.value })} required />
          </Group>

          <Group grow>
            <TextInput label="Branch" placeholder="Enter Branch Name" onChange={(e) => setForm({ ...form, branch: e.target.value })} required />
            <TextInput label="Bank Name" placeholder="Enter Bank Name" onChange={(e) => setForm({ ...form, bankName: e.target.value })} required />
            <TextInput label="IFSC Code" placeholder="Enter IFSC Code" onChange={(e) => setForm({ ...form, ifscCode: e.target.value })} required />
          </Group>

          <Group grow>
            <Select
              label="Payment Method"
              data={["Bank Transfer", "Credit Card", "PayPal"]}
              value={form.paymentMethod}
              onChange={(val) => setForm({ ...form, paymentMethod: val })}
              required
            />
          </Group>

          <Textarea
            label="Notes / Comments"
            placeholder="Enter any special instructions"
            onChange={(e) => setForm({ ...form, notesOrComments: e.target.value })}
            required
          />

          <Button onClick={handleGenerateInvoice} color="blue" mt={20}>
            Generate Invoice
          </Button>
        </Container>
      </Modal>
    </>
  );
}

export default InvoiceForm;
