import { useState, useEffect } from "react";
import { Button, Container, Group, Modal, NumberInput, Select, Stack, TextInput, Textarea, Title } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { toWords } from "number-to-words"; // Ensure this library is installed or implement a custom function
function ShipperInvoiceForm({ modalOpened, setModalOpened, onInvoiceCreated }) {
  const [invoices, setInvoices] = useState([]);

  const shipperId = localStorage.getItem('userId');
  const [form, setForm] = useState({
    shipmentId: "",
    shipperId: shipperId, // Added for API compatibility
    customerName: "",
    customerAddress: "",
    customerContact: "",
    pickupDate: "",
    deliveryDate: "",
    dueDate: "",
    baseFreightCharges: 0,
    deliveryCharges: 0,
    cgst: 0,
    sgst: 0,
    totalAmount: 0,
    accountHolderName: "",
    accountNumber: "",
    bankName: "",
    branch: "",
    ifscCode: "",
    paymentMethod: "Bank Transfer",
    comments: "",
    totalAmountInWords: "",
  });
  const [items, setItems] = useState([
    { id: Date.now(), productName: "", productRate: 0, quantity: 0 },
  ]);
  const addItem = () => {
    setItems([...items, { id: Date.now(), productName: "", productRate: 0, quantity: 0 }]);
  };
  const updateItem = (id, key, value) => {
    setItems(items.map((item) => (item.id === id ? { ...item, [key]: value } : item)));
  };
  const removeItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };
  // Calculate totalAmount and totalAmountInWords
  useEffect(() => {
    const productTotal = items.reduce((acc, item) => {
      const rate = Number(item.productRate || 0);
      const qty = Number(item.quantity || 0);
      return acc + rate * qty;
    }, 0);
    const cgstAmount = (productTotal * (form.cgst || 0)) / 100;
    const sgstAmount = (productTotal * (form.sgst || 0)) / 100;
    const total = productTotal + cgstAmount + sgstAmount + (form.baseFreightCharges || 0) + (form.deliveryCharges || 0);
    const totalInWords = toWords(total) || "Zero";
    setForm((prev) => ({
      ...prev,
      totalAmount: total,
      totalAmountInWords: totalInWords.charAt(0).toUpperCase() + totalInWords.slice(1),
    }));
  }, [items, form.baseFreightCharges, form.deliveryCharges, form.cgst, form.sgst]);
  const closeModal = () => {
    setModalOpened(false);
  };
  const TOKEN = localStorage.getItem("authToken");
  const handleGenerateInvoice = async () => {
    const payload = {
      shipmentId: Number(form.shipmentId) || 1, // Ensure number, fallback to 1
      shipperId: Number(form.shipperId) || 1, // Ensure number, fallback to 1
      cgst: Number(form.cgst) || 0,
      sgst: Number(form.sgst) || 0,
      totalAmount: Number(form.totalAmount) || 0,
      customerName: form.customerName,
      customerAddress: form.customerAddress,
      customerContact: form.customerContact,
      pickupDate: form.pickupDate,
      deliveryDate: form.deliveryDate,
      baseFreightCharges: Number(form.baseFreightCharges) || 0,
      deliveryCharges: Number(form.deliveryCharges) || 0,
      accountHolderName: form.accountHolderName,
      accountNumber: form.accountNumber,
      bankName: form.bankName,
      branch: form.branch,
      ifscCode: form.ifscCode,
      paymentMethod: form.paymentMethod,
      comments: form.comments,
      dueDate: form.dueDate,
      totalAmountInWords: form.totalAmountInWords,
      items: items.map((item) => ({
        productName: item.productName,
        quantity: Number(item.quantity) || 0,
        productRate: Number(item.productRate) || 0,
      })),
    };
    try {
      const response = await fetch("http://localhost:9090/invoices", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${TOKEN}`,
        },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        const errorData = await response.json();
        console.error("Error creating invoice:", errorData);
        notifications.show({
          message: "Failed to create invoice. See console for details.",
          color: "red",
        });
        closeModal();
        return;
      }
      const result = await response.json();
      console.log("Invoice created successfully:", result);
      notifications.show({
        message: "Invoice successfully created!",
        color: "green",
      });
      setInvoices([...invoices, form]);
      closeModal();
      onInvoiceCreated?.();
    } catch (error) {
      console.error("Network or server error:", error);
      notifications.show({
        message: "Network error while creating invoice.",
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
      <Modal opened={modalOpened} onClose={closeModal} title={<Title>Create Invoice</Title>} size="70%">
        <Container>
          <Group grow>
            <TextInput
              label="Shipment ID"
              placeholder="Enter shipment ID"
              value={form.shipmentId}
              onChange={(e) => setForm({ ...form, shipmentId: e.target.value })}
              required
            />
            <TextInput
              type="date"
              label="Due Date"
              value={form.dueDate}
              onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
              required
            />
          </Group>
          <Button size="sm" variant="outline" mt={20} onClick={addItem}>
            + Add Product
          </Button>
          {items.map((item) => (
            <Group key={item.id} mt="md">
              <TextInput
                required
                label="Product Name"
                placeholder="Enter product name"
                value={item.productName}
                onChange={(e) => updateItem(item.id, "productName", e.target.value)}
              />
              <NumberInput
                required
                label="Product Rate"
                placeholder="Rate"
                value={item.productRate}
                onChange={(val) => updateItem(item.id, "productRate", val)}
              />
              <NumberInput
                required
                label="Quantity"
                placeholder="Quantity"
                value={item.quantity}
                onChange={(val) => updateItem(item.id, "quantity", val)}
              />
              <Button color="red" mt={24} variant="outline" onClick={() => removeItem(item.id)}>
                Remove
              </Button>
            </Group>
          ))}
          <Group grow mt="md">
            <NumberInput
              label="CGST (%)"
              placeholder="Enter CGST"
              value={form.cgst}
              onChange={(val) => setForm({ ...form, cgst: val })}
              required
            />
            <NumberInput
              label="SGST (%)"
              placeholder="Enter SGST"
              value={form.sgst}
              onChange={(val) => setForm({ ...form, sgst: val })}
              required
            />
          </Group>
          <Group grow mt="md">
            <NumberInput
              label="Total Amount"
              value={form.totalAmount}
              disabled
              required
            />
            <TextInput
              label="Total Amount in Words"
              value={form.totalAmountInWords}
              disabled
            />
          </Group>
          <Group grow mt="md">
            <TextInput
              label="Customer Name"
              placeholder="Enter customer name"
              value={form.customerName}
              onChange={(e) => setForm({ ...form, customerName: e.target.value })}
              required
            />
            <TextInput
              label="Customer Address"
              placeholder="Enter customer address"
              value={form.customerAddress}
              onChange={(e) => setForm({ ...form, customerAddress: e.target.value })}
              required
            />
            {/* <TextInput
              label="Customer Contact"
              placeholder="Enter customer contact"
              value={form.customerContact}
              onChange={(e) => setForm({ ...form, customerContact: e.target.value })}
              required
            /> */}
            <TextInput
              label="Customer Contact"
              placeholder="Enter 10-digit contact number"
              value={form.customerContact}
              onChange={(e) => {
                const input = e.target.value;
                // Allow only numbers and restrict to 10 digits
                if (/^\d{0,10}$/.test(input)) {
                  setForm({ ...form, customerContact: input });
                }
              }}
              required
              error={
                form.customerContact.length > 0 && form.customerContact.length !== 10
                  ? "Phone number must be exactly 10 digits"
                  : null
              }
            />
          </Group>
          <Group grow mt="md">
            <TextInput
              type="date"
              label="Pickup Date"
              value={form.pickupDate}
              onChange={(e) => setForm({ ...form, pickupDate: e.target.value })}
              required
            />
            <TextInput
              type="date"
              label="Delivery Date"
              value={form.deliveryDate}
              onChange={(e) => setForm({ ...form, deliveryDate: e.target.value })}
              required
            />
          </Group>
          <Group grow mt="md">
            <NumberInput
              label="Base Freight Charges"
              placeholder="$"
              value={form.baseFreightCharges}
              onChange={(val) => setForm({ ...form, baseFreightCharges: val })}
              required
            />
            <NumberInput
              label="Delivery Charges"
              placeholder="$"
              value={form.deliveryCharges}
              onChange={(val) => setForm({ ...form, deliveryCharges: val })}
              required
            />
          </Group>
          <Group grow mt="md">
            <TextInput
              label="Account Holder Name"
              placeholder="Enter account holder name"
              value={form.accountHolderName}
              onChange={(e) => setForm({ ...form, accountHolderName: e.target.value })}
              required
            />
            <TextInput
              label="Bank Name"
              placeholder="Enter bank name"
              value={form.bankName}
              onChange={(e) => setForm({ ...form, bankName: e.target.value })}
              required
            />
          </Group>
          <Group grow mt="md">
            <TextInput
              label="Account Number"
              placeholder="Enter account number"
              value={form.accountNumber}
              onChange={(e) => setForm({ ...form, accountNumber: e.target.value })}
              required
            />
            <TextInput
              label="Branch"
              placeholder="Enter branch name"
              value={form.branch}
              onChange={(e) => setForm({ ...form, branch: e.target.value })}
              required
            />
            <TextInput
              label="IFSC Code"
              placeholder="Enter IFSC code"
              value={form.ifscCode}
              onChange={(e) => setForm({ ...form, ifscCode: e.target.value })}
              required
            />
          </Group>
          <Group grow mt="md">
            <Select
              label="Payment Method"
              data={["Bank Transfer", "Credit Card", "PayPal"]}
              value={form.paymentMethod}
              onChange={(val) => setForm({ ...form, paymentMethod: val })}
              required
            />
          </Group>
          <Textarea
            mt="md"
            label="Comments"
            placeholder="Enter any special instructions"
            value={form.comments}
            onChange={(e) => setForm({ ...form, comments: e.target.value })}
          />
          <Button onClick={handleGenerateInvoice} color="blue" mt={20}>
            Generate Invoice
          </Button>
        </Container>
      </Modal>
    </>
  );
}
export default ShipperInvoiceForm;
