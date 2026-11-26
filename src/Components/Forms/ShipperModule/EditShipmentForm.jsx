
import { useEffect, useState } from 'react';
import {
    TextInput,
    Textarea,
    Button,
    Group,
    Stack,
    Modal,
    FileInput,
    Select,
    NumberInput,
    Autocomplete,
    Grid,
    Box,
    Paper,
    ActionIcon,
    Text,
    Input
} from '@mantine/core';
import { IconChevronDown, IconTrash } from '@tabler/icons-react';
import axios from 'axios';
import { notifications } from '@mantine/notifications';

// Utility function to generate unique IDs
const generateUniqueId = () => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
};

const EditShipmentForm = ({ shipment, onUpdate }) => {
    const [shipmentType, setShipmentType] = useState('');
    const [fields, setFields] = useState([]);
    const [newProduct, setNewProduct] = useState([]);
    const [deadline, setDeadline] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [customerName, setcustomerName] = useState('');
    const [customerCompany, setcustomerCompany] = useState('');
    const [customerEmail, setcustomerEmail] = useState('');
    const [customerContact, setcustomerContact] = useState('');

    const [pickupAddress, setPickupAddress] = useState({
        addressLine1: '',
        addressLine2: '',
        state: '',
        city: '',
        district: '',
        country: '',
        pinCode: '',
    });
    const [deliveryAddress, setDeliveryAddress] = useState({
        addressLine1: '',
        addressLine2: '',
        state: '',
        city: '',
        district: '',
        country: '',
        pinCode: '',
    });

    useEffect(() => {
        if (shipment?.id) {
            fetch(`http://localhost:9090/shipments/${shipment.id}`)
                .then(response => {
                    if (!response.ok) {
                        throw new Error('Network response was not ok');
                    }
                    return response.json();
                })
                .then(data => {
                    setPickupAddress(data.pickupAddress || {});
                    setDeliveryAddress(data.deliveryAddress || {});
                    setShipmentType(data.shipmentType || '');
                    setDeadline(data.deadLine ? data.deadLine.substring(0, 10) : '');
                    setcustomerName(data.customerName);
                    setcustomerCompany(data.customerCompany);
                    setcustomerEmail(data.customerEmail);
                    setcustomerContact(data.customerContact);
                    // Ensure custom fields have unique IDs
                    setFields(
                        (data.customFields || []).map(field => ({
                            ...field,
                            id: field.id || generateUniqueId(),
                        }))
                    );
                    // Ensure products have unique keys
                    setNewProduct(
                        (data.goods || []).map(product => ({
                            ...product,
                            key: product.key || generateUniqueId(),
                        }))
                    );
                })
                .catch(error => {
                    console.error('Failed to fetch shipment data:', error);
                });
        }
    }, [shipment]);

    const addFields = () => {
        setFields([...fields, { id: generateUniqueId(), title: '', description: '' }]);
    };

    const updateField = (idOrKey, keyName, value) => {
        if (fields.find(field => field.id === idOrKey)) {
            // Updating custom fields
            setFields(prev =>
                prev.map(field =>
                    field.id === idOrKey ? { ...field, [keyName]: value } : field
                )
            );
        } else if (newProduct.find(product => product.key === idOrKey)) {
            // Updating products
            setNewProduct(prev =>
                prev.map(product =>
                    product.key === idOrKey ? { ...product, [keyName]: value } : product
                )
            );
        }
    };

    const removeField = (id) => {
        setFields(prev => prev.filter(field => field.id !== id));
    };

    const addNewProduct = () => {
        setNewProduct([
            ...newProduct,
            {
                key: generateUniqueId(),
                goodsType: '',
                subType: '',
                weight: '',
                volume: '',
                quantity: '',
                description: '',
                condition: '',
                budget: '',
            },
        ]);
    };

    const removeNewProduct = (key) => {
        setNewProduct(prev => prev.filter(product => product.key !== key));
    };

    const [files, setFiles] = useState([]);

    const handleSubmit = async () => {
        setIsSubmitting(true);
        const finalPayload = {
            id: shipment?.id,
            shipperId: 1,
            shipmentType: shipmentType,
            customerName: customerName,
            customerCompany: customerCompany,
            customerEmail: customerEmail,
            customerContact: customerContact,
            estimatedCost: shipment?.estimatedCost || 0,
            shipmentStatus: shipment.shipmentStatus,
            deadLine: deadline,
            pickupAddress,
            deliveryAddress,
            goods: newProduct.map(p => ({
                goodsType: p.goodsType,
                subType: p.subType,
                condition: p.condition,
                weight: p.weight,
                volume: p.volume,
                quantity: p.quantity,
                description: p.description,
            })),
            customFields: fields.map(f => ({
                title: f.title,
                description: f.description,
            })),
        };

        const formData = new FormData();
        formData.append('shipment', JSON.stringify(finalPayload));
        files.forEach(file => formData.append('documents', file));

        try {
            const response = await axios.put(
                `http://localhost:9090/shipments/update/${shipment?.id}`,
                formData,
                {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                }
            );

            notifications.show({
                title: 'Success',
                message: 'Shipment updated successfully!',
                color: 'green',
            });
            onUpdate();
        } catch (error) {
            console.error('Error updating shipment:', error);
            notifications.show({
                title: 'Error',
                message: 'Failed to update shipment.',
                color: 'red',
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Stack spacing="lg">
            <Select
                label="Shipment Type"
                value={shipmentType}
                onChange={setShipmentType}
                data={[{ value: 'domestic', label: 'Domestic' }]}
                required
                placeholder="Select Shipment Type"
            />

            <Input
                type="date"
                required
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
            />
            <TextInput
                label="Customer Name"
                placeholder="Enter customer name"
                value={customerName}
                onChange={(e) =>
                    setcustomerName(e.target.value)
                }
            />

            <TextInput
                label="Customer Phone"
                placeholder="Enter phone number"
                value={customerContact}
                // onChange={(e) =>
                //     setcustomerContact(e.target.value)
                // }
                onChange={(e) => {
                    const value = e.target.value;
                    // Allow only digits and limit to 10 characters
                    if (/^\d{0,10}$/.test(value)) {
                        setcustomerContact(value);
                    }
                    
                }}
                required
                maxLength={10}
            />

            <TextInput
                label="Customer Email"
                placeholder="Enter email"
                value={customerEmail}
                onChange={(e) =>
                    setcustomerEmail(e.target.value)
                }
            />

            <TextInput
                label="Customer Company Name"
                placeholder="Enter company name"
                value={customerCompany}
                onChange={(e) =>
                    setcustomerCompany(e.target.value)
                }
            />

            <Grid>
                <Box>
                    {newProduct.map((product) => (
                        <Paper withBorder key={product.key} p="md" mt="sm" ms="md">
                            <Group position="apart" mb="xs">
                                <Text fw={500}>Product</Text>
                                <ActionIcon
                                    color="red"
                                    variant="light"
                                    onClick={() => removeNewProduct(product.key)}
                                >
                                    <IconTrash size={18} />
                                </ActionIcon>
                            </Group>

                            <Group grow mb="xs">
                                <Autocomplete
                                    label="Goods Type"
                                    value={product.goodsType}
                                    onChange={(val) => updateField(product.key, 'goodsType', val)}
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
                                    value={product.subType}
                                    onChange={(e) =>
                                        updateField(product.key, 'subType', e.target.value)
                                    }
                                    placeholder="Enter SubType"
                                    required
                                />
                            </Group>

                            <Group grow mb="xs">
                                <NumberInput
                                    label="Weight (kg)"
                                    value={product.weight}
                                    onChange={(val) => updateField(product.key, 'weight', val)}
                                    placeholder="Enter weight"
                                    required
                                />
                                <NumberInput
                                    label="Volume (m³)"
                                    value={product.volume}
                                    onChange={(val) => updateField(product.key, 'volume', val)}
                                    placeholder="Enter volume"
                                    required
                                />
                                <NumberInput
                                    label="Quantity"
                                    value={product.quantity}
                                    onChange={(val) => updateField(product.key, 'quantity', val)}
                                    placeholder="Enter quantity"
                                    required
                                />
                            </Group>

                            <Group grow>
                                <TextInput
                                    label="Condition"
                                    value={product.condition}
                                    onChange={(e) =>
                                        updateField(product.key, 'condition', e.target.value)
                                    }
                                    placeholder="Enter product Condition"
                                    required
                                />
                            </Group>

                            <Textarea
                                label="Product Description"
                                value={product.description}
                                onChange={(e) =>
                                    updateField(product.key, 'description', e.target.value)
                                }
                                placeholder="Enter product description"
                                required
                            />
                        </Paper>
                    ))}
                </Box>

                <Grid>
                    <Button size="sm" ms="md" mt="md" mb="md" onClick={addNewProduct}>
                        Add Product
                    </Button>
                    <Button
                        size="sm"
                        variant="outline"
                        ms="md"
                        mt="md"
                        mb="md"
                        onClick={addFields}
                    >
                        + Add Custom Fields
                    </Button>

                    {fields.map((field) => (
                        <Grid key={field.id} w="100%" mt="md" ms="md" mb="md">
                            <Grid.Col span={5}>
                                <TextInput
                                    placeholder="Enter Title"
                                    value={field.title || ''}
                                    onChange={(e) => updateField(field.id, 'title', e.target.value)}
                                    required
                                />
                            </Grid.Col>
                            <Grid.Col span={5}>
                                <TextInput
                                    placeholder="Enter Description"
                                    value={field.description || ''}
                                    onChange={(e) =>
                                        updateField(field.id, 'description', e.target.value)
                                    }
                                    required
                                />
                            </Grid.Col>
                            <Grid.Col span={2}>
                                <Button
                                    color="red"
                                    variant="outline"
                                    onClick={() => removeField(field.id)}
                                >
                                    Remove
                                </Button>
                            </Grid.Col>
                        </Grid>
                    ))}
                </Grid>
            </Grid>

            <Group grow>
                <TextInput
                    label="Pickup Address Line 1"
                    value={pickupAddress.addressLine1}
                    placeholder="Enter Pickup Address"
                    onChange={(e) =>
                        setPickupAddress((prev) => ({
                            ...prev,
                            addressLine1: e.target.value,
                        }))
                    }
                    required
                />
                <TextInput
                    label="Pickup Address Line 2"
                    value={pickupAddress.addressLine2}
                    placeholder="Enter Pickup Address"
                    onChange={(e) =>
                        setPickupAddress((prev) => ({
                            ...prev,
                            addressLine2: e.target.value,
                        }))
                    }
                />
            </Group>

            <Group grow>
                <TextInput
                    label="Pickup Pincode"
                    value={pickupAddress.pinCode}
                    placeholder="Enter Pickup Pincode"
                    onChange={(e) =>
                        setPickupAddress((prev) => ({ ...prev, pinCode: e.target.value }))
                    }
                    required
                />
                <TextInput
                    label="Pickup State"
                    value={pickupAddress.state}
                    placeholder="Enter Pickup State"
                    onChange={(e) =>
                        setPickupAddress((prev) => ({ ...prev, state: e.target.value }))
                    }
                    required
                />
                <TextInput
                    label="Pickup District"
                    value={pickupAddress.district}
                    placeholder="Enter Pickup District"
                    onChange={(e) =>
                        setPickupAddress((prev) => ({ ...prev, district: e.target.value }))
                    }
                    required
                />
            </Group>

            <Group grow>
                <TextInput
                    label="Pickup City"
                    value={pickupAddress.city}
                    placeholder="Enter Pickup City"
                    onChange={(e) =>
                        setPickupAddress((prev) => ({ ...prev, city: e.target.value }))
                    }
                    required
                />
                <TextInput
                    label="Pickup Country"
                    value={pickupAddress.country}
                    placeholder="Enter Pickup Country"
                    onChange={(e) =>
                        setPickupAddress((prev) => ({ ...prev, country: e.target.value }))
                    }
                    required
                />
            </Group>

            <Group grow>
                <TextInput
                    label="Delivery Address Line 1"
                    value={deliveryAddress.addressLine1}
                    placeholder="Enter Delivery Address"
                    onChange={(e) =>
                        setDeliveryAddress((prev) => ({
                            ...prev,
                            addressLine1: e.target.value,
                        }))
                    }
                    required
                />
                <TextInput
                    label="Delivery Address Line 2"
                    value={deliveryAddress.addressLine2}
                    placeholder="Enter Delivery Address"
                    onChange={(e) =>
                        setDeliveryAddress((prev) => ({
                            ...prev,
                            addressLine2: e.target.value,
                        }))
                    }
                />
            </Group>

            <Group grow>
                <TextInput
                    label="Delivery Pincode"
                    value={deliveryAddress.pinCode}
                    placeholder="Enter Delivery Pincode"
                    onChange={(e) =>
                        setDeliveryAddress((prev) => ({ ...prev, pinCode: e.target.value }))
                    }
                    required
                />
                <TextInput
                    label="Delivery State"
                    value={deliveryAddress.state}
                    placeholder="Enter Delivery State"
                    onChange={(e) =>
                        setDeliveryAddress((prev) => ({ ...prev, state: e.target.value }))
                    }
                    required
                />
                <TextInput
                    label="Delivery District"
                    value={deliveryAddress.district}
                    placeholder="Enter Delivery District"
                    onChange={(e) =>
                        setDeliveryAddress((prev) => ({
                            ...prev,
                            district: e.target.value,
                        }))
                    }
                    required
                />
            </Group>

            <Group grow>
                <TextInput
                    label="Delivery City"
                    placeholder="Enter Delivery City"
                    value={deliveryAddress.city}
                    onChange={(e) =>
                        setDeliveryAddress((prev) => ({ ...prev, city: e.target.value }))
                    }
                    required
                />
                <TextInput
                    label="Delivery Country"
                    placeholder="Enter Delivery Country"
                    value={deliveryAddress.country}
                    onChange={(e) =>
                        setDeliveryAddress((prev) => ({ ...prev, country: e.target.value }))
                    }
                    required
                />
            </Group>

            <FileInput
                label="Upload Documents"
                placeholder="Choose files"
                onChange={(files) => setFiles(Array.isArray(files) ? files : [files])}
                multiple
                accept="application/pdf,image/*"
            />

            <Group position="right">
                <Button color="blue" onClick={handleSubmit} loading={isSubmitting}>
                    Update
                </Button>
            </Group>
        </Stack>
    );
};

export default EditShipmentForm;
