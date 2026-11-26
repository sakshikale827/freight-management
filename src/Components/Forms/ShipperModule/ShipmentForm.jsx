import { useState } from 'react';
import {
    TextInput,
    Box,
    FileInput,
    Select,
    NumberInput,
    Radio,
    Flex,
    Autocomplete,
    Textarea,
    Table,
    ActionIcon,
    Switch,
    Paper,
    Input,
} from '@mantine/core';
import { IconBrandProducthunt, IconCheckupList, IconChevronDown, IconFileDescription, IconMapPin, IconMapPin2, IconPackage, IconTrash, IconX } from '@tabler/icons-react';
import { Modal, Stack, Text, Button, Group, Card, Title, Divider, Grid, Badge } from '@mantine/core';
import axios from 'axios';
import { useForm } from '@mantine/form';
import { DateInput } from '@mantine/dates';
import { notifications } from '@mantine/notifications';
const ShipmentForm = ({ shipments }) => {
    const [files, setFiles] = useState([]);
    const [formModalOpened, setFormModalOpened] = useState(false);
    const [fields, setFields] = useState([]);
    const generateId = () => '_' + Math.random().toString(36).substr(2, 9);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const shipperId = localStorage.getItem('userId');
    const [newProduct, setNewProduct] = useState([
        {
            key: generateId(),
            goodsType: '',
            goodsSubType: '',
            weight: '',
            volume: '',
            quantity: '',
            description: '',
            condition: '',
            budget: '',
        }
    ]);

    const [disabledFields, setDisabledFields] = useState({
        pickupAddress: {
            state: false,
            district: false,
            country: false,
            city: false,
        },
        deliveryAddress: {
            state: false,
            district: false,
            country: false,
            city: false,
        }
    });
    const form = useForm({
        initialValues: {
            shipperId: '',
            customerName: '',
            customerCompany: '',
            customerEmail: '',
            customerContact: '',
            pickupAddress: {
                addressLine1: '',
                addressLine2: '',
                state: '',
                city: '',
                district: '',
                country: '',
                pinCode: '',
            },
            deliveryAddress: {
                addressLine1: '',
                addressLine2: '',
                state: '',
                city: '',
                district: '',
                country: '',
                pinCode: '',
            },
            shipmentType: '',
            estimatedCost: '',
            deadLine: '',
            customFields: [{ title: '', description: '' }],
            goods: [
                {
                    goodsType: '',
                    subType: '',
                    condition: '',
                    weight: '',
                    volume: '',
                    quantity: '',
                    description: '',
                },
            ],
            documents: [],
        },
    });

    // Function to add new pair of fields
    const addFields = () => {
        setFields([...fields, { id: Date.now(), value1: '', value2: '' }]);
    };

    const removeField = (id) => {
        setFields(fields.filter((field) => field.id !== id));
    };

    const updateField = (id, key, value) => {
        setFields(fields.map((field) => (field.id === id ? { ...field, [key]: value } : field)));
    };

    const handleInputProductChange = (index, field, value) => {
        const updated = [...newProduct];
        updated[index][field] = value;
        setNewProduct(updated);
    };

    // Modal states
    // const [formModalOpened, setFormModalOpened] = useState(false);
    const [reviewModalOpened, setReviewModalOpened] = useState(false);
    // State to store review data
    const [reviewData, setReviewData] = useState(null);
    const addNewProduct = () => {
        setNewProduct([...newProduct, {
            key: generateId(),
            goodsType: '',
            goodsSubType: '',
            weight: '',
            volume: '',
            quantity: '',
            description: '',
            condition: '',
            budget: '',
        }]);
    };

    const removeNewProduct = (index) => {
        setNewProduct((prev) => prev.filter((_, i) => i !== index));
    };
    // Open and close modal handlers
    const openFormModal = () => setFormModalOpened(true);
    const closeFormModal = () => setFormModalOpened(false);

    const openReviewModal = () => {
        const formData = form.values;

        const data = {
            customerName: formData.customerName,
            customerCompany: formData.customerCompany,
            customerEmail: formData.customerEmail,
            customerContact: formData.customerContact,
            shipmentType: formData.shipmentType,
            goodsType: newProduct[0]?.goodsType || '',
            goodsSubType: newProduct[0]?.goodsSubType || '',
            weight: newProduct[0]?.weight || '',
            volume: newProduct[0]?.volume || '',
            quantity: newProduct[0]?.quantity || '',
            materialDescription: newProduct[0]?.description || '',
            materialCondition: newProduct[0]?.condition || '',
            // budget: newProduct[0]?.budget || '', // Uncomment if needed
            files: formData.documents,
            pickupAddress1: formData.pickupAddress.addressLine1,
            pickupAddress2: formData.pickupAddress.addressLine2,
            pickupPincode: formData.pickupAddress.pinCode,
            pickupState: formData.pickupAddress.state,
            pickupCity: formData.pickupAddress.city,
            pickupDistrict: formData.pickupAddress.district,
            pickupountry: formData.pickupAddress.country,

            deliveryAddress1: formData.deliveryAddress.addressLine1,
            deliveryAddress2: formData.deliveryAddress.addressLine2,
            deliveryPincode: formData.deliveryAddress.pinCode,
            deliveryState: formData.deliveryAddress.state,
            deliveryCity: formData.deliveryAddress.city,
            deliveryDistrict: formData.deliveryAddress.district,
            deliveryCountry: formData.deliveryAddress.country,
            newProduct: newProduct,
            fields: fields
        };

        setReviewData(data);
        setReviewModalOpened(true);
    };

    const closeReviewModal = () => setReviewModalOpened(false);

    const fetchAddressByPincode = async (pincode, type) => {
        // Validate pincode format
        if (!/^\d{6}$/.test(pincode)) {
            notifications.show({
                title: "Invalid Pincode",
                message: "Pincode must be a 6-digit number.",
                color: "red",
            });
            return;
        }

        try {
            const res = await axios.get(`https://api.postalpincode.in/pincode/${pincode}`, {
                timeout: 5000, // optional: 5-second timeout
            });

            const data = res.data?.[0];

            if (!data || data.Status !== 'Success' || !data.PostOffice?.length) {
                notifications.show({
                    title: "No Data Found",
                    message: `No address data found for pincode: ${pincode}`,
                    color: "orange",
                });
                return;
            }

            const postOffice = data.PostOffice[0];
            const address = {
                state: postOffice.State || '',
                district: postOffice.District || '',
                country: postOffice.Country || '',
                city: postOffice.Block || postOffice.Division || '',
            };

            // Autofill values
            form.setFieldValue(`${type}.state`, address.state);
            form.setFieldValue(`${type}.district`, address.district);
            form.setFieldValue(`${type}.country`, address.country);
            form.setFieldValue(`${type}.city`, address.city);

            // Lock fields after autofill
            setDisabledFields((prev) => ({
                ...prev,
                [type]: {
                    state: true,
                    district: true,
                    country: true,
                    city: true,
                }
            }));

        } catch (err) {
            let message = "Unknown error occurred.";

            if (err.code === 'ECONNABORTED') {
                message = "Request timed out. Try again.";
            } else if (err.response) {
                message = `Server responded with status ${err.response.status}`;
            } else if (err.message) {
                message = err.message;
            }

            notifications.show({
                title: "Error fetching pincode data",
                message,
                color: "red",
            });

            console.error("Pincode fetch error:", err);
        }
    };



    const handleSubmit = async () => {
        setIsSubmitting(true); // show loader
        // Basic validation
        if (!form.values.shipmentType || !form.values.deadLine) {
            notifications.show({
                title: "Missing Fields",
                message: "Please fill in all required fields: shipment type and deadline.",
                color: "red",
            });
            return;
        }

        if (!form.values.pickupAddress?.city || !form.values.deliveryAddress?.city) {
            notifications.show({
                title: "Incomplete Address",
                message: "Please fill in both pickup and delivery address cities.",
                color: "red",
            });
            return;
        }

        if (newProduct.length === 0) {
            notifications.show({
                title: "No Products",
                message: "Please add at least one product.",
                color: "red",
            });
            return;
        }

        // You can add more specific validations like checking if each product field is filled
        for (let i = 0; i < newProduct.length; i++) {
            const p = newProduct[i];
            if (!p.goodsType || !p.goodsSubType || !p.condition || !p.weight || !p.quantity) {
                notifications.show({
                    title: "Incomplete Product Details",
                    message: `Please fill all required product fields for item ${i + 1}.`,
                    color: "red",
                });
                return;
            }
        }

        // Proceed if validation passes
        const finalPayload = {
            shipperId: shipperId,
            customerName: form.values.customerName,
            customerCompany: form.values.customerCompany,
            customerEmail: form.values.customerEmail,
            customerContact: form.values.customerContact,
            shipmentType: form.values.shipmentType
                ? form.values.shipmentType.charAt(0).toUpperCase() + form.values.shipmentType.slice(1)
                : "Domestic",
            estimatedCost: form.values.estimatedCost || 0,
            // shipmentStatus: form.values.shipmentStatus || "PENDING",
            deadLine: form.values.deadLine
                ? new Date(form.values.deadLine).toISOString().split('T')[0]
                : null,

            pickupAddress: { ...form.values.pickupAddress },
            deliveryAddress: { ...form.values.deliveryAddress },

            goods: newProduct.map(p => ({
                goodsType: p.goodsType,
                subType: p.goodsSubType,
                condition: p.condition,
                weight: p.weight,
                volume: p.volume,
                quantity: p.quantity,
                description: p.description
            })),

            customFields: fields.map(f => ({
                title: f.value1,
                description: f.value2
            })),
        };

        const formData = new FormData();
        formData.append('shipment', JSON.stringify(finalPayload));
        files.forEach(file => {
            formData.append('documents', file); // 2nd key — repeatable
        });
        console.log("Files being uploaded:", files);
        try {
            const response = await axios.post('http://localhost:9090/shipments', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            notifications.show({
                title: "Success",
                message: "Shipment created successfully!",
                color: "green",
            });
            console.log(response.data);
            // Re-fetch the shipment data
            form.reset();
            shipments()
            setFiles([]);
            setFields([]);
            setNewProduct([]);
            closeFormModal();
        } catch (error) {
            console.error('Error creating shipment:', error);
            notifications.show({
                title: "Error",
                message: "Failed to create shipment.",
                color: "red",
            });
        }
        finally {
            setIsSubmitting(false); // hide loader
        }
    };


    // Handle the review functionality
    const handleReview = () => {
        setReviewData({});
        openReviewModal();
    };
    // Check if all required fields are filled

    return (
        <Box
            sx={{
                maxWidth: 600,
                margin: 'auto',
                padding: '20px',
                borderRadius: '8px',
                boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
                backgroundColor: '#fff',
            }}
        >
            <Stack spacing="lg">
                {/* Create Shipment Button */}
                <Button onClick={openFormModal} fullWidth>
                    Create Shipment
                </Button>
            </Stack>
            {/* Modal with Form */}
            <Modal
                opened={formModalOpened} onClose={closeFormModal}
                title="Create Shipment"
                size={'xl'}
            >
                <Stack spacing="lg">
                    {/* Shipment Type */}
                    <Grid>
                        <Grid.Col span={6}>
                            <Select
                                label="Shipment Type"
                                placeholder="Select Shipment Type"
                                name="shipmentType"
                                value={form.values.shipmentType}
                                onChange={(val) => form.setFieldValue('shipmentType', val)}
                                data={[{ value: 'domestic', label: 'Domestic' }]}
                                required
                            />
                        </Grid.Col>
                        <Grid.Col span={6}>
                            <DateInput
                                label="Deadline"
                                placeholder="Pick a date"
                                value={form.values.deadLine}
                                onChange={(val) => form.setFieldValue('deadLine', val)}
                                required
                            />
                        </Grid.Col>
                    </Grid>

                    <Grid>
                        <Grid.Col span={6}>
                            <TextInput
                                label="Company Name"
                                placeholder="Enter company name"
                                name="companyName"
                                value={form.values.customerCompany}
                                onChange={(e) => form.setFieldValue('customerCompany', e.target.value)}
                                required
                            />
                        </Grid.Col>
                        <Grid.Col span={6}>
                            <TextInput
                                label="Customer Name"
                                placeholder="Enter customer name"
                                name="customerName"
                                value={form.values.customerName}
                                onChange={(e) => form.setFieldValue('customerName', e.target.value)}
                                required
                            />
                        </Grid.Col>
                    </Grid>

                    <Grid>
                        <Grid.Col span={6}>
                            <TextInput
                                label="Email"
                                type="email"
                                placeholder="Enter email address"
                                name="email"
                                value={form.values.customerEmail}
                                onChange={(e) => form.setFieldValue('customerEmail', e.target.value)}
                                required
                            />
                        </Grid.Col>
                        <Grid.Col span={6}>
                            <TextInput
                                label="Contact"
                                type='number'
                                placeholder="Enter contact number"
                                inputMode="numeric" // for mobile devices
                                maxLength={10}      // blocks input after 10 characters
                                name="contact"
                                value={form.values.customerContact}
                                //onChange={(e) => form.setFieldValue('customerContact', e.target.value)}
                                onChange={(event) => {
                                    const digitsOnly = event.currentTarget.value.replace(/\D/g, ""); // remove non-digits
                                    if (digitsOnly.length <= 10) {
                                        form.setFieldValue("customerContact", digitsOnly);
                                    }
                                }}
                                error={
                                    form.values.customerContact.length !== 10 && form.values.customerContact.length > 0
                                        ? "Phone number must be exactly 10 digits"
                                        : null
                                }
                                required
                            />
                        </Grid.Col>
                    </Grid>

                    <Box>
                        {newProduct.map((product, index) => (
                            <Paper withBorder key={product.key} p="md" mt='sm'>
                                <Group position="apart" mb="xs">
                                    <Text fw={500}>Product {index + 1}</Text>
                                    {index !== 0 && (
                                        <ActionIcon color="red" variant="light" onClick={() => removeNewProduct(index)}>
                                            <IconTrash size={18} />
                                        </ActionIcon>
                                    )}
                                </Group>

                                <Group grow mb="xs">
                                    <Select
                                        label="Goods Type"
                                        value={product.goodsType}
                                        onChange={(value) => handleInputProductChange(index, 'goodsType', value)}
                                        placeholder="Select Goods Type"
                                        data={[
                                            { value: 'clothing', label: 'Clothing' },
                                            { value: 'electronics', label: 'Electronics' },
                                            { value: 'furniture', label: 'Furniture' },
                                            { value: 'food-products', label: 'Food Products' },
                                            { value: 'machinery', label: 'Machinery' },
                                            { value: 'raw-materials', label: 'Raw Materials' },
                                            { value: 'chemicals', label: 'Chemicals' },
                                            { value: 'medical-supplies', label: 'Medical Supplies' },
                                            { value: 'vehicles', label: 'Vehicles' },
                                            { value: 'other', label: 'Other' },
                                        ]}
                                        required
                                    />
                                    <TextInput
                                        label="SubType"
                                        required
                                        value={product.goodsSubType}
                                        onChange={(e) => handleInputProductChange(index, 'goodsSubType', e.target.value)}
                                        placeholder="Enter SubType"
                                    />
                                </Group>

                                <Group grow mb="xs">
                                    <NumberInput
                                        label="Weight (kg)"
                                        value={product.weight}
                                        onChange={(value) => handleInputProductChange(index, 'weight', value)}
                                        placeholder="Enter weight"
                                        required
                                    />
                                    <NumberInput
                                        label="Volume (m³)"
                                        value={product.volume}
                                        onChange={(value) => handleInputProductChange(index, 'volume', value)}
                                        placeholder="Enter volume"
                                        required
                                    />
                                </Group>

                                <Group grow mb="xs">
                                    <NumberInput
                                        label="Quantity"
                                        value={product.quantity}
                                        onChange={(value) => handleInputProductChange(index, 'quantity', value)}
                                        placeholder="Enter quantity"
                                        required
                                    />
                                    <Autocomplete
                                        label="Condition"
                                        value={product.condition}
                                        onChange={(value) => handleInputProductChange(index, 'condition', value)}
                                        placeholder="Select Condition"
                                        data={["New", "Used", "Recycled", "Refurbished", "Other"]}
                                        required
                                    />
                                </Group>

                                <Textarea
                                    label="Description"
                                    value={product.description}
                                    onChange={(e) => handleInputProductChange(index, 'description', e.target.value)}
                                    placeholder="Enter Description"
                                    required
                                />
                            </Paper>
                        ))}

                        {/* <Button onClick={addNewProduct} mt="md" variant="light">
                            + Add Product
                        </Button> */}
                    </Box>

                    <Grid>
                        <Button size="sm" ms='sm' mt={'md'} onClick={addNewProduct}>Add Product</Button>
                        {/* <Button variant="outline">+</Button> */}
                        <Button size="sm" variant="outline" ms='sm' mt={'md'} onClick={addFields} >+ Add Custom Fields</Button>

                        {fields.map((field) => (
                            <Grid key={field.id} w={'100%'} mt={'md'} ms={'md'}>
                                <Grid.Col span={5}>
                                    <TextInput
                                        placeholder="Enter Title"
                                        value={field.value1}
                                        onChange={(e) => updateField(field.id, "value1", e.target.value)}
                                    />
                                </Grid.Col>
                                <Grid.Col span={5}>
                                    <TextInput
                                        placeholder="Enter Descriptions"
                                        value={field.value2}
                                        onChange={(e) => updateField(field.id, "value2", e.target.value)}
                                    />
                                </Grid.Col>
                                <Grid.Col span={2}>  <Button color="red" variant="outline" onClick={() => removeField(field.id)}>Remove</Button></Grid.Col>



                            </Grid>
                        ))}
                    </Grid>
                    {/* Pickup Address */}
                    <Group grow>
                        <TextInput
                            label="Pickup Address Line 1"
                            name="pickupAddress.addressLine1"
                            value={form.values.pickupAddress.addressLine1}
                            onChange={(e) => form.setFieldValue('pickupAddress.addressLine1', e.target.value)}
                            placeholder="Enter address line 1"
                            required
                        />
                        <TextInput
                            label="Pickup Address Line 2"
                            name="pickupAddress.addressLine2"
                            value={form.values.pickupAddress.addressLine2}
                            onChange={(e) => form.setFieldValue('pickupAddress.addressLine2', e.target.value)}
                            placeholder="Enter address line 2"
                        />
                    </Group>

                    {/* Pickup Pincode, State, District */}
                    <Group grow>
                        <TextInput
                            label="Pickup Pincode"
                            name="pickupAddress.pinCode"
                            value={form.values.pickupAddress.pinCode}
                            onChange={(e) => {
                                const value = e.target.value;
                                form.setFieldValue('pickupAddress.pinCode', value);
                                if (value.length === 6) {
                                    fetchAddressByPincode(value, 'pickupAddress');
                                }
                                if (value === '') {
                                    form.setFieldValue(`pickupAddress.state`, '');
                                    form.setFieldValue(`pickupAddress.district`, '');
                                    form.setFieldValue(`pickupAddress.country`, '');
                                    form.setFieldValue(`pickupAddress.city`, '');
                                }
                            }
                            }
                            placeholder="Enter pincode"
                            required
                        />
                        <TextInput
                            label="Pickup State"
                            name="pickupAddress.state"
                            value={form.values.pickupAddress.state}
                            onChange={form.getInputProps('pickupAddress.state').onChange}
                            placeholder="Auto-filled state"
                            disabled={disabledFields.pickupAddress.state}
                        />
                        <TextInput
                            label="Pickup City"
                            name="pickupAddress.district"
                            value={form.values.pickupAddress.district}
                            onChange={form.getInputProps('pickupAddress.district').onChange}
                            placeholder="Auto-filled district"
                            disabled={disabledFields.pickupAddress.district}
                        />
                    </Group>
                    <Group grow>
                        <TextInput
                            label="Pickup District"
                            name="pickupAddress.city"
                            value={form.values.pickupAddress.city}
                            onChange={form.getInputProps('pickupAddress.city').onChange}
                            placeholder="Auto-filled city"
                            disabled={disabledFields.pickupAddress.city}
                        />
                        <TextInput
                            label="Pickup Country"
                            name="pickupAddress.country"
                            value={form.values.pickupAddress.country}
                            onChange={form.getInputProps('pickupAddress.country').onChange}
                            placeholder="Auto-filled country"
                            disabled={disabledFields.pickupAddress.country}
                        />
                    </Group>
                    {/* Delivery Address */}
                    <Group grow>
                        <TextInput
                            label="Delivery Address Line 1"
                            name="deliveryAddress.addressLine1"
                            value={form.values.deliveryAddress.addressLine1}
                            onChange={(e) => form.setFieldValue('deliveryAddress.addressLine1', e.target.value)}
                            placeholder="Enter address line 1"
                            required
                        />
                        <TextInput
                            label="Delivery Address Line 2"
                            name="deliveryAddress.addressLine2"
                            value={form.values.deliveryAddress.addressLine2}
                            onChange={(e) => form.setFieldValue('deliveryAddress.addressLine2', e.target.value)}
                            placeholder="Enter address line 2"
                        />
                    </Group>

                    {/* Delivery Pincode, State, District */}
                    <Group grow>
                        <TextInput
                            label="Delivery Pincode"
                            name="deliveryAddress.pinCode"
                            type='number'
                            value={form.values.deliveryAddress.pinCode}
                            onChange={(e) => {
                                const value = e.target.value;
                                form.setFieldValue('deliveryAddress.pinCode', value);
                                if (value.length === 6) {
                                    fetchAddressByPincode(value, 'deliveryAddress');
                                }
                                if (value === '') {
                                    form.setFieldValue(`deliveryAddress.state`, '');
                                    form.setFieldValue(`deliveryAddress.district`, '');
                                    form.setFieldValue(`deliveryAddress.country`, '');
                                    form.setFieldValue(`deliveryAddress.city`, '');
                                }
                            }}
                            placeholder="Enter pincode"
                            required
                        />

                        <TextInput
                            label="Delivery State"
                            name="deliveryAddress.state"
                            value={form.values.deliveryAddress.state}
                            onChange={form.getInputProps('deliveryAddress.state').onChange}
                            placeholder="Auto-filled state"
                            disabled={disabledFields.deliveryAddress.state}
                        />
                        <TextInput
                            label="Delivery City"
                            name="deliveryAddress.district"
                            value={form.values.deliveryAddress.district}
                            onChange={form.getInputProps('deliveryAddress.district').onChange}
                            placeholder="Auto-filled district"
                            disabled={disabledFields.deliveryAddress.district}
                        />
                    </Group>

                    <Group grow>
                        <TextInput
                            label="Delivery District"
                            name="deliveryAddress.city"
                            value={form.values.deliveryAddress.city}
                            onChange={form.getInputProps('deliveryAddress.city').onChange}
                            placeholder="Auto-filled city"
                            disabled={disabledFields.deliveryAddress.city}
                        />
                        <TextInput
                            label="Delivery Country"
                            name="deliveryAddress.country"
                            value={form.values.deliveryAddress.country}
                            onChange={form.getInputProps('deliveryAddress.country').onChange}
                            placeholder="Auto-filled country"
                            disabled={disabledFields.deliveryAddress.country}
                        />

                    </Group>

                    {/* Upload Documents */}
                    <FileInput
                        label="Upload Documents"
                        placeholder="Choose files"
                        multiple
                        accept="application/pdf, image/*"
                        onChange={(selectedFiles) => {
                            // selectedFiles is already an array when multiple is true
                            setFiles(selectedFiles || []);
                            form.setFieldValue('documents', selectedFiles || []);
                            console.log("Selected files:", selectedFiles);
                        }}
                    />



                    {/* Additional form fields here */}
                    {/* <Button onClick={handleReview} w="200px" >Review</Button> */}
                    <Group position="right" mt="md">
                        <Button variant="light" onClick={handleReview}>Review</Button>
                        <Button onClick={handleSubmit} loading={isSubmitting}>Submit</Button>
                    </Group>
                    {/* Submit Button */}
                    {/* <Button onClick={handleSubmit} w="200px">
                        Create Shipment
                    </Button> */}
                </Stack>
            </Modal>
            {/* Review Modal */}


            <Modal opened={reviewModalOpened} onClose={closeReviewModal} title={<Title order={3}>Review Shipment Details</Title>} size="xl" styles={{ title: { textAlign: "center", width: "100%" } }}>
                <Stack spacing="lg">
                    <Text align="center" size="lg" weight={500}>
                        Please review the shipment details before submitting.
                    </Text>

                    <Grid gutter="xl" mt="lg">
                        {/* Shipment Information */}
                        <Grid.Col span={12}>
                            <Card padding="xl" radius="lg" withBorder>
                                <Flex mb="lg" gap={10} align={'center'}><IconPackage /><Title order={3}>Shipment Information</Title></Flex>
                                {reviewData?.newProduct?.map((product, index) => (
                                    <Card key={index}>
                                        <Flex gap={10} mb="lg" align={'center'}><IconBrandProducthunt /><Title order={3}>Product {index + 1}</Title></Flex>
                                        <Stack spacing="md">

                                            <Grid> <Grid.Col span={12}><Text><strong>Customer Name<br /></strong> {reviewData?.customerName || 'NA'}</Text></Grid.Col> </Grid>
                                            <Grid> <Grid.Col span={12}><Text><strong>Company Name<br /></strong> {reviewData?.customerCompany || 'NA'}</Text></Grid.Col> </Grid>
                                            <Grid><Grid.Col span={12}><Text><strong>Customer Email<br /></strong> {reviewData?.customerEmail || 'NA'}</Text></Grid.Col> </Grid>
                                            <Grid><Grid.Col span={12}><Text><strong>Customer Contact<br /></strong> {reviewData?.customerContact || 'NA'}</Text></Grid.Col> </Grid>
                                            <Grid>
                                                <Grid.Col span={6}><Text><strong>Shipment Type<br /></strong> {reviewData?.shipmentType || 'NA'}</Text></Grid.Col>
                                                <Grid.Col span={6}>
                                                    <Text><strong>Goods Type<br /></strong> {product?.goodsType || 'NA'}</Text>
                                                </Grid.Col>
                                            </Grid>
                                            <Grid>
                                                <Grid.Col span={6}>
                                                    <Text><strong>SubType<br /></strong> {product?.goodsSubType || 'NA'}</Text>
                                                </Grid.Col>
                                                <Grid.Col span={6}>
                                                    <Text><strong>Weight<br /></strong> {product?.weight || 'NA'} kg</Text>

                                                </Grid.Col>
                                            </Grid>
                                            <Grid>
                                                <Grid.Col span={6}>
                                                    <Text><strong>Volume<br /></strong> {product?.volume || 'NA'} m³</Text>

                                                </Grid.Col>
                                                <Grid.Col span={6}>
                                                    <Text><strong>Quantity<br /></strong> {product?.quantity || 'NA'}</Text>

                                                </Grid.Col>
                                            </Grid>
                                            <Grid>
                                                {/* <Grid.Col span={6}>
                                        <Text><strong>Budget<br /></strong> {product?.budget || 'NA'}</Text>

                                    </Grid.Col> */}
                                                <Grid.Col span={6}>

                                                    <Text><strong>Material Condition<br /></strong> {product?.condition || 'NA'}</Text>
                                                </Grid.Col>
                                            </Grid>
                                            <Divider />
                                            <Grid>
                                                <Grid.Col span={12}>

                                                    <Text><strong>Material Description<br /></strong> {product?.description || 'NA'}</Text>
                                                </Grid.Col>

                                            </Grid>
                                        </Stack>
                                    </Card>
                                ))}
                            </Card>
                        </Grid.Col>

                        {/* Pickup Address */}
                        <Grid.Col span={6}>
                            {/* {renderAddress('Pickup Address', reviewData?.pickupAddress1, reviewData?.pickupAddress2, reviewData?.pickupPincode, reviewData?.pickupState, reviewData?.pickupDistrict)} */}
                            <Card padding="xl" radius="lg" withBorder>
                                <Flex gap={10} align={'center'}><IconMapPin /><Title order={3}>Pickup Address</Title></Flex>
                                <Stack spacing="xs" mt="md">
                                    <Text><strong>Address<br /></strong> {reviewData?.pickupAddress1 || 'NA'}, {reviewData?.pickupAddress2 || 'NA'}</Text>
                                    <Text><strong>Pincode<br /></strong> {reviewData?.pickupPincode || 'NA'}</Text>
                                    <Text><strong>City<br /></strong> {reviewData?.pickupCity || 'NA'}</Text>
                                    <Text><strong>State<br /></strong> {reviewData?.pickupState || 'NA'}</Text>
                                    <Text><strong>District<br /></strong> {reviewData?.pickupDistrict || 'NA'}</Text>
                                    <Text><strong>Country<br /></strong> {reviewData?.pickupCountry || 'NA'}</Text>
                                </Stack>
                            </Card>
                        </Grid.Col>

                        {/* Delivery Address */}
                        <Grid.Col span={6}>
                            {/* {renderAddress('Delivery Address', reviewData?.deliveryAddress1, reviewData?.deliveryAddress2, reviewData?.deliveryPincode, reviewData?.deliveryState, reviewData?.deliveryDistrict)} */}
                            <Card padding="xl" radius="lg" withBorder>
                                <Flex gap={10} align={'center'}><IconMapPin2 /><Title order={3}>Delivery Address</Title></Flex>
                                <Stack spacing="xs" mt="md">
                                    <Text><strong>Address<br /></strong> {reviewData?.deliveryAddress1 || 'NA'}, {reviewData?.deliveryAddress2 || 'NA'}</Text>
                                    <Text><strong>Pincode<br /></strong> {reviewData?.deliveryPincode || 'NA'}</Text>
                                    <Text><strong>City<br /></strong> {reviewData?.deliveryCity || 'NA'}</Text>
                                    <Text><strong>State<br /></strong> {reviewData?.deliveryState || 'NA'}</Text>
                                    <Text><strong>District<br /></strong> {reviewData?.deliveryDistrict || 'NA'}</Text>
                                    <Text><strong>Country<br /></strong>{reviewData?.deliveryCountry || 'NA'}</Text>
                                </Stack>
                            </Card>
                        </Grid.Col>

                    </Grid>

                    {reviewData?.files?.length > 0 && (
                        <Card padding="md" mt="lg" radius="md" withBorder>
                            <Flex mb="md" gap={10} align="center">
                                <IconFileDescription />
                                <Title order={4}>Uploaded Documents</Title>
                            </Flex>
                            <Stack spacing="xs">
                                {reviewData.files.map((file, index) => (
                                    <a
                                        key={index}
                                        href={URL.createObjectURL(file)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{ color: '#1c7ed6', textDecoration: 'underline' }}
                                    >
                                        {file.name}
                                    </a>
                                ))}
                            </Stack>
                        </Card>
                    )}

                    {reviewData?.fields?.map((field, index) => (
                        <Card key={index} padding="sm" radius="lg" withBorder>
                            <Flex gap={10} align={'center'}><IconBrandProducthunt /><Title order={5}>{field.value1} :- </Title>
                                <Stack spacing="md">
                                    <Grid>
                                        <Grid.Col>
                                            <Text><strong>{field.value1}:</strong> {field.value2}</Text>
                                        </Grid.Col>
                                    </Grid>
                                </Stack>
                            </Flex>
                        </Card>
                    ))}
                    <Flex justify={'space-between'} mt="lg">
                        <Button variant="light" color="red" onClick={closeReviewModal}>
                            <Flex align={'center'} gap={10}><IconX /><Text weight={500}>Cancel</Text></Flex>
                        </Button>
                    </Flex>
                </Stack>
            </Modal>

        </Box>
    );
};

export default ShipmentForm;
