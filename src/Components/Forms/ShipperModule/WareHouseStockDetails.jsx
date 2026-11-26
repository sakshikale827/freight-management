import React, { useEffect, useState } from "react";
import {
    Container,
    TextInput,
    NumberInput,
    Button,
    Grid,
    Group,
    Modal,
    Title,
    Divider,
    FileInput,
    RadioGroup,
    Radio,
    Select,
    Textarea,
    Autocomplete,
    Anchor,
    Paper,
    Flex,
} from "@mantine/core";
import { IconChevronDown, IconTrash } from "@tabler/icons-react";
import axios from 'axios';
import { showNotification } from "@mantine/notifications";

function WareHouseStockDetails({ shipperId, update }) {
    console.log(shipperId)
    const [formData, setFormData] = useState({
        shipperId: shipperId,
        shipmentId: "",
        managerName: "",
        managerPhoneno: "",
        manageremail: "",
        managerdesignation: "",
        carrierName: "",
        carrierContact: "",
        carrieremail: "",
        carrierCompanyName: "",
        carrierAddress: "",
        pickUpDate: "",
        expectedDeliveryDate: "",
        vehicleType: "",
        vehicleCapacity: "",
        vehicleArriveTime: '',
        vehicleRegistration: "",
        driverName: "",
        driverContact: "",
        shipmentStatus: "Pending",
        safetyCertification: null,
        warehouseId: "",
    });

    const [modalOpened, setModalOpened] = useState(false);
    const [fields, setFields] = useState([]); // Custom fields
    const [newMaterial, setNewMaterial] = useState([
        {
            id: Date.now(),
            materialType: "",
            materialCategory: "",
            materialCondition: "",
            materialDescription: "",
            materialQuantity: "",
            unitOfMeasurement: "",
            materialWeight: "",
            totalMaterialWeight: "",
            materialDimensions: "",
            materialPackaging: "",
            priority: "",
            temperatureRequirements: "",
            hazardousMaterial: "No",
            safetyCertification: null,
            fragileItemName: "",
            fragileCategory: "",
            materialSensitivity: "",
            breakageRiskLevel: "",
            perishableItemName: "",
            perishableCategory: "",
            expirationDate: null,
            shelfLife: "",
            storageCondition: "",
            sensitivityLevel: "",
            electronicItemName: "",
            electronicsCategory: "",
            brandManufacturer: "",
            modelNumber: "",
            serialNumber: "",
            powerRequirement: "",
            batteryType: "",
            batteryCapacity: "",
            chemicalName: "",
            chemicalCategory: "",
            casNumber: "",
            unNumber: "",
            hazardClass: "",
            chemicalComposition: "",
            physicalState: "",
            purityLevel: "",
            phvalue: "",
            boilingPoint: "",
            meltingPoint: "",
            density: "",
            flashPoint: "",
            liquidItemName: "",
            liquidCategory: "", // Matches backend
            viscosityLevel: "", // Will be converted to Number
            phlevel: "", // Matches backend, will be converted to Number
            meltingFreezingPoint: "",
            odorLevel: "",
            evaporationRate: "",
            solidItemName: "",
            solidCategory: "",
            physicalForm: "",
            hardnessLevel: "",
            electricalConductivity: "",
            thermalConductivity: "",
            magneticProperties: "",
            corrosionResistance: "",
            materialPackagingType: "",
        }
    ]);

    const [emailOptions, setEmailOptions] = useState([]);
    const [managerData, setManagerData] = useState([]);
    const [shipmentOptions, setShipmentOptions] = useState([]); // State for shipment IDs
    // Fetch warehouse managers when shipperId changes
    // const shipperID = 7;
    useEffect(() => {
        if (shipperId !== null && shipperId !== undefined) {
            axios.get(`http://localhost:9090/user/warehouse-managers?shipperId=${shipperId}`)
                .then(response => {
                    const managers = response.data;
                    setManagerData(managers);
                    setEmailOptions(managers.map(manager => ({
                        value: manager.email,
                        label: manager.email
                    })));
                    console.log("Fetched managers:", managers);
                })
                .catch(error => {
                    console.error('Error fetching warehouse managers:', error);
                    showNotification({
                        title: 'Error',
                        message: 'Failed to fetch warehouse managers.',
                        color: 'red',
                    });
                });
        } else {
            setEmailOptions([]);
            setManagerData([]);
        }
    }, [shipperId]);

    // Update form fields when manageremail changes
    useEffect(() => {
        if (formData.manageremail) {
            const selectedManager = managerData.find(manager => manager.email === formData.manageremail);
            if (selectedManager) {
                setFormData(prev => ({
                    ...prev,
                    managerName: selectedManager.fullName || "",
                    managerPhoneno: selectedManager.phone || "",
                    managerdesignation: selectedManager.designation || "",
                    warehouseId: selectedManager.warehouseId?.toString() || ""
                }));
                console.log("Updated formData with manager:", selectedManager); // Debug formData update
            }
        } else {
            // Clear fields if no email is selected
            setFormData(prev => ({
                ...prev,
                managerName: "",
                managerPhoneno: "",
                managerdesignation: "",
                warehouseId: ""
            }));
        }
    }, [formData.manageremail, managerData]);

    useEffect(() => {
        if (shipperId !== null && shipperId !== undefined) {
            axios.get(`http://localhost:9090/shipments/shipper/${shipperId}`)
                .then(response => {
                    const shipments = response.data;
                    const filteredShipments = shipments.filter(shipment =>
                        shipment.shipmentStatus === "ASSIGNED_TO_CARRIER"
                    );
                    setShipmentOptions(filteredShipments.map(shipment => ({
                        value: shipment.id.toString(),
                        label: shipment.id.toString()
                    })));
                    console.log("Filtered shipments:", filteredShipments);
                })
                .catch(error => {
                    console.error('Error fetching shipments:', error);
                    showNotification({
                        title: 'Error',
                        message: 'Failed to fetch shipments.',
                        color: 'red',
                    });
                });
        } else {
            setShipmentOptions([]);
        }
    }, [shipperId]);

    const openModal = () => setModalOpened(true);
    const closeModal = () => setModalOpened(false);

    // Function to add new custom field
    const addFields = () => {
        setFields([...fields, { id: Date.now(), title: "", description: "" }]);
    };

    // Function to remove a custom field
    const removeField = (id) => {
        setFields(fields.filter((field) => field.id !== id));
    };

    // Function to update custom field values
    const updateField = (id, key, value) => {
        setFields(fields.map((field) => (field.id === id ? { ...field, [key]: value } : field)));
    };

    // Function to add new material
    const addNewMaterial = () => {
        setNewMaterial([
            ...newMaterial,
            {
                id: Date.now(),
                materialType: "",
                materialCategory: "",
                materialCondition: "",
                materialDescription: "",
                materialQuantity: "",
                unitOfMeasurement: "",
                materialWeight: "",
                totalMaterialWeight: "",
                materialDimensions: "",
                materialPackaging: "",
                priority: "",
                temperatureRequirements: "",
                hazardousMaterial: "",
                safetyCertification: null,
                fragileItemName: "",
                fragileCategory: "",
                materialSensitivity: "",
                breakageRiskLevel: "",
                perishableItemName: "",
                perishableCategory: "",
                expirationDate: null,
                shelfLife: "",
                storageCondition: "",
                sensitivityLevel: "",
                electronicItemName: "",
                electronicsCategory: "",
                brandManufacturer: "",
                modelNumber: "",
                serialNumber: "",
                powerRequirement: "",
                batteryType: "",
                batteryCapacity: "",
                chemicalName: "",
                chemicalCategory: "",
                casNumber: "",
                unNumber: "",
                hazardClass: "",
                chemicalComposition: "",
                physicalState: "",
                purityLevel: "",
                phvalue: "",
                boilingPoint: "",
                meltingPoint: "",
                density: "",
                flashPoint: "",
                liquidItemName: "",
                liquidCategory: "",
                viscosityLevel: "",
                // liquidsdensity: "",
                // liquidspHLevel: "",
                // liquidsflashPoint: "",
                // liquidsboilingPoint: "",
                meltingFreezingPoint: "",
                odorLevel: "",
                evaporationRate: "",
                solidItemName: "",
                solidCategory: "",
                physicalForm: "",
                soliddensity: "",
                solidmeltingPoint: "",
                solidboilingPoint: "",
                hardnessLevel: "",
                electricalConductivity: "",
                thermalConductivity: "",
                magneticProperties: "",
                corrosionResistance: "",
                materialPackagingType: "",
            }
        ]);
    };

    // Function to update material field values
    const updateNewMaterial = (id, key, value) => {
        setNewMaterial((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, [key]: value } : item
            )
        );
    };

    // Function to remove a material
    const removeNewMaterial = (id) => {
        setNewMaterial(newMaterial.filter((field) => field.id !== id));
    };

    // Function to handle form input changes
    const handleChange = (event) => {
        // setFormData({ ...formData, [event.target.name]: event.target.value });
        const { name, value, type, files } = event.target;
        if (type === "file") {
            if (name === "safetyCertification") {
                setFormData({ ...formData, safetyCertification: files[0] || null }); // Store single safety certification file
            } else {
                setFormData({ ...formData, files: files[0] || null }); // Store other files
            }
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    // Function to map form data to API payload
    const mapFormDataToApiPayload = () => {
        const materialDetails = newMaterial.map((material) => {
            const baseMaterial = {
                materialType: material.materialType,
                hazardousMaterial: material.hazardousMaterial,
                materialCategory: material.materialCategory,
                materialCondition: material.materialCondition,
                materialDescription: material.materialDescription,
                materialQuantity: material.materialQuantity,
                unitOfMeasurement: material.unitOfMeasurement,
                materialWeight: material.materialWeight,
                totalMaterialWeight: material.totalMaterialWeight,
                materialDimensions: material.materialDimensions,
                priority: material.priority,
                materialPackagingType: material.materialPackagingType,
                temperatureRequirements: material.temperatureRequirements,
                // hazardousMaterial: material.hazardousMaterial ,
                safetyCertification: null, // if file exists, use FormData

            };

            if (material.materialType === "Chemical") {
                return {
                    ...baseMaterial,
                    chemicalMaterialDetails: {
                        chemicalName: material.chemicalName,
                        chemicalCategory: material.chemicalCategory,
                        casNumber: material.casNumber,
                        unNumber: material.unNumber,
                        hazardClass: material.hazardClass,
                        chemicalComposition: material.chemicalComposition,
                        physicalState: material.physicalState,
                        purityLevel: material.purityLevel,
                        phvalue: material.phvalue,
                        boilingPoint: material.boilingPoint,
                        meltingPoint: material.meltingPoint,
                        density: material.density,
                        flashPoint: material.flashPoint,
                    },
                };
            } else if (material.materialType === "Electronics") {
                return {
                    ...baseMaterial,
                    electronicsMaterialDetails: {
                        electronicItemName: material.electronicItemName,
                        electronicsCategory: material.electronicsCategory,
                        brandManufacturer: material.brandManufacturer,
                        modelNumber: material.modelNumber,
                        serialNumber: material.serialNumber,
                        powerRequirement: material.powerRequirement,
                        batteryType: material.batteryType,
                        batteryCapacity: material.batteryCapacity,
                    },
                };
            } else if (material.materialType === "Fragile") {
                return {
                    ...baseMaterial,
                    fragileMaterialDetails: {
                        fragileItemName: material.fragileItemName,
                        fragileCategory: material.fragileCategory,
                        materialSensitivity: material.materialSensitivity,
                        breakageRiskLevel: material.breakageRiskLevel,
                    },
                };
            } else if (material.materialType === "Perishable") {
                return {
                    ...baseMaterial,
                    perishableMaterialDetails: {
                        perishableItemName: material.perishableItemName,
                        perishableCategory: material.perishableCategory,
                        expirationDate: material.expirationDate,
                        shelfLife: material.shelfLife,
                        storageCondition: material.storageCondition,
                        sensitivityLevel: material.sensitivityLevel,
                    },
                };
            } else if (material.materialType === "Liquid") {
                return {
                    ...baseMaterial,
                    liquidMaterial: {
                        liquidItemName: material.liquidItemName,
                        liquidCategory: material.liquidCategory, // Matches backend
                        viscosityLevel: material.viscosityLevel ? parseFloat(material.viscosityLevel) : null,
                        phlevel: material.phlevel ? parseFloat(material.phlevel) : null,
                        density: material.density ? parseFloat(material.density) : null,
                        boilingPoint: material.boilingPoint ? parseFloat(material.boilingPoint) : null,
                        flashPoint: material.flashPoint ? parseFloat(material.flashPoint) : null,
                        meltingFreezingPoint: material.meltingFreezingPoint ? parseFloat(material.meltingFreezingPoint) : null,
                        evaporationRate: material.evaporationRate,
                        odorLevel: material.odorLevel,
                    },
                };
            } else if (material.materialType === "Solid") {
                return {
                    ...baseMaterial,
                    solidMaterial: {
                        solidItemName: material.solidItemName,
                        solidCategory: material.solidCategory,
                        physicalForm: material.physicalForm,
                        density: material.density,
                        meltingPoint: material.meltingPoint,
                        boilingPoint: material.boilingPoint,
                        hardnessLevel: material.hardnessLevel,
                        electricalConductivity: material.electricalConductivity,
                        thermalConductivity: material.thermalConductivity,
                        magneticProperties: material.magneticProperties,
                        corrosionResistance: material.corrosionResistance,
                    },
                };
            }

            return baseMaterial;
        });
        // Collect all safetyCertification files from newMaterial
        const files = newMaterial
            .map((material) => material.safetyCertification)
            .filter((file) => file !== null && file instanceof File);

        console.log("Collected files:", files.map(f => f.name)); // Debug
        const customFields = fields.map((field) => ({
            title: field.title,
            description: field.description,
        }));

        return {
            request: {
                shipperId: parseInt(formData.shipperId) || 1, // Default to 1 if not provided
                shipmentId: formData.shipmentId, // Default to 1 if not provided
                managerName: formData.managerName,
                managerPhoneNo: formData.managerPhoneno,
                managerEmail: formData.manageremail,
                managerDesignation: formData.managerdesignation,
                warehouseId: formData.warehouseId,
                carrierName: formData.carrierName,
                carrierContact: formData.carrierContact,
                carrierEmail: formData.carrieremail,
                carrierAddress: formData.carrierAddress,
                expectedPickupDate: formData.pickUpDate,
                expectedDeliveryDate: formData.expectedDeliveryDate,
                materialDetails,
                customFields,
                vehicleType: formData.vehicleType || null,
                vehicleCapacity: formData.vehicleCapacity ? parseFloat(formData.vehicleCapacity) : null,
                vehicleArriveTime: formData.vehicleArriveTime || null,
                vehicleRegistration: formData.vehicleRegistration || null,
                driverName: formData.driverName || null,
                driverContact: formData.driverContact || null,
            },
            // files: newMaterial.find((material) => material.safetyCertification)?.safetyCertification || null,
            files,
        };
    };

    // Function to handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();

        const payload = mapFormDataToApiPayload();
        const formDataToSend = new FormData();

        // Append the request JSON
        formDataToSend.append('request', JSON.stringify(payload.request));

        // Append each safety certification file under the 'files' key
        if (payload.files && payload.files.length > 0) {
            payload.files.forEach((file, index) => {
                console.log(`Appending file ${index}:`, file.name); // Debug
                formDataToSend.append(`files`, file); // Use `files` or `files[]` based on backend
                // Alternative: formDataToSend.append(`files[${index}]`, file); // If backend expects indexed keys
            });
        } else {
            console.log("No files to append");
        }
        // Log FormData contents for debugging
        // for (let [key, value] of formDataToSend.entries()) {
        //     console.log(`FormData entry: ${key} =`, value);
        // }
        try {
            const response = await axios.post('http://localhost:9090/warehouse-request/save', formDataToSend, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            console.log('API Response:', response.data);
            showNotification({
                title: 'Success',
                message: 'Product Request added successfully!',
                color: 'green',
            });
            closeModal();
            update()
        } catch (error) {
            console.error('Error submitting form:', error);
            alert('Failed to submit request. Please try again.');
        }
    };
    // Debug newMaterial state changes
    useEffect(() => {
        console.log("Updated newMaterial:", newMaterial.map(m => ({
            id: m.id,
            materialType: m.materialType,
            safetyCertification: m.safetyCertification ? m.safetyCertification.name : null
        })));
    }, [newMaterial]);
    return (
        <>
            <Button onClick={openModal} mt={'md'}>
                Create Request
            </Button>
            <Modal opened={modalOpened} onClose={closeModal} title="Create Request" size={'70%'}>
                <form onSubmit={handleSubmit}>
                    <Grid>
                        <Grid.Col span={6}>
                            <TextInput
                                label="Shipper Id"
                                name="shipperId"
                                placeholder="Enter Shipper Id"
                                value={formData.shipperId}
                                onChange={handleChange}
                                required
                                disabled
                            />
                        </Grid.Col>
                        <Grid.Col span={6}>
                            <Select
                                label="Shipment Id"
                                name="shipmentId"
                                placeholder="Select Shipment Id"
                                value={formData.shipmentId}
                                onChange={(value) => setFormData(prev => ({ ...prev, shipmentId: value }))}
                                data={shipmentOptions}
                                required
                                rightSection={<IconChevronDown size={14} />}
                            />
                        </Grid.Col>
                        <Grid.Col span={12}><Divider size="sm" /></Grid.Col>
                        <Grid.Col span={12}><Title order={3}>Employee Details</Title></Grid.Col>
                        <Grid.Col span={6}>
                            <Select
                                label="Email"
                                name="manageremail"
                                placeholder="Enter Employee Email"
                                data={emailOptions}
                                value={formData.manageremail}
                                onChange={(value) => setFormData(prev => ({ ...prev, manageremail: value }))}
                                required
                            />
                        </Grid.Col>
                        <Grid.Col span={6}>
                            <Autocomplete
                                label="Name"
                                name="managerName"
                                placeholder="Enter Employee Name"
                                value={formData.managerName}
                                onChange={handleChange}
                                required
                                disabled
                            />
                        </Grid.Col>
                        <Grid.Col span={6}>
                            <TextInput
                                label="Phone No."
                                type="number"
                                name="managerPhoneno"
                                placeholder="Enter Employee Phone No."
                                value={formData.managerPhoneno}
                                onChange={handleChange}
                                required
                                disabled
                            />
                        </Grid.Col>

                        <Grid.Col span={6}>
                            <TextInput
                                label="Designation"
                                name="managerdesignation"
                                placeholder="Enter Designation"
                                value={formData.managerdesignation}
                                onChange={handleChange}
                                disabled
                            />
                        </Grid.Col>
                        <Grid.Col span={6}>
                            <TextInput
                                label="WareHouse ID"
                                name="warehouseId"
                                placeholder="Enter Warehouse ID"
                                value={formData.warehouseId}
                                onChange={handleChange}
                                disabled
                            />
                        </Grid.Col>
                        <Grid.Col span={12}><Divider size="sm" /></Grid.Col>
                        <Grid.Col span={12}><Title order={3}>Material Information</Title></Grid.Col>
                        {newMaterial.map((field, index) => (
                            <Paper withBorder w={'100%'} m={'md'} pb={20} key={field.id}>
                                <Grid mx={'md'}>
                                    <Flex w={'100%'} mt={20} justify={'space-between'} align={'center'}>
                                        <Title order={4}>Material {index + 1}</Title>
                                        <Button
                                            color="red"
                                            variant="transparent"
                                            size="xs"
                                            onClick={() => removeNewMaterial(field.id)}
                                        >
                                            <IconTrash />
                                        </Button>
                                    </Flex>

                                    <Grid.Col span={6}>
                                        <Autocomplete
                                            label="Type"
                                            placeholder="Material Type"
                                            data={["Fragile", "Perishable", "Electronics", "Chemical", "Liquid", "Solid"]}
                                            value={field.materialType}
                                            onChange={(value) => updateNewMaterial(field.id, "materialType", value)}
                                            rightSection={<IconChevronDown size={16} />}
                                            required
                                        />
                                    </Grid.Col>
                                    <Grid.Col span={6}>
                                        <TextInput
                                            label="Product Id"
                                            name="productId"
                                            placeholder="Enter Product Id"
                                            value={field.productId}
                                            onChange={(e) => updateNewMaterial(field.id, "productId", e.target.value)}
                                        />
                                    </Grid.Col>

                                    {/* Conditional Fields - Fragile Material */}
                                    {field.materialType === "Fragile" && (
                                        <Paper withBorder w={'100%'} m={'md'}>
                                            <Grid.Col span={12}><Title order={4}>Fragile Material Details</Title></Grid.Col>
                                            <Grid mx={'md'}>
                                                <Grid.Col span={6}>
                                                    <TextInput
                                                        label="Item Name"
                                                        name="fragileItemName"
                                                        placeholder="Enter Item Name"
                                                        value={field.fragileItemName}
                                                        onChange={(e) =>
                                                            updateNewMaterial(field.id, "fragileItemName", e.target.value)
                                                        }
                                                        required
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={6}>
                                                    <Autocomplete
                                                        label="Goods Type"
                                                        name="fragileCategory"
                                                        placeholder="Select or Enter Goods Type"
                                                        data={["Glass", "Ceramic", "Electronics", "Artwork", "Medical Equipment"]}
                                                        rightSection={<IconChevronDown size={16} />}
                                                        value={field.fragileCategory}
                                                        onChange={(value) =>
                                                            updateNewMaterial(field.id, "fragileCategory", value)
                                                        }
                                                        required
                                                    />
                                                </Grid.Col>
                                            </Grid>
                                            <Grid mx={'md'} mb={'md'}>
                                                <Grid.Col span={6}>
                                                    <Autocomplete
                                                        label="Material Sensitivity"
                                                        name="materialSensitivity"
                                                        placeholder="Select or Enter Sensitivity"
                                                        data={["High", "Medium", "Low"]}
                                                        rightSection={<IconChevronDown size={16} />}
                                                        value={field.materialSensitivity}
                                                        onChange={(value) =>
                                                            updateNewMaterial(field.id, "materialSensitivity", value)
                                                        }
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={6}>
                                                    <Autocomplete
                                                        label="Breakage Risk Level"
                                                        name="breakageRiskLevel"
                                                        placeholder="Select Risk Level"
                                                        data={["Very High", "High", "Medium", "Low"]}
                                                        rightSection={<IconChevronDown size={16} />}
                                                        value={field.breakageRiskLevel}
                                                        onChange={(value) =>
                                                            updateNewMaterial(field.id, "breakageRiskLevel", value)
                                                        }
                                                    />
                                                </Grid.Col>
                                            </Grid>
                                        </Paper>
                                    )}

                                    {/* Conditional Fields - Perishable Material */}
                                    {field.materialType === "Perishable" && (
                                        <Paper withBorder w={'100%'} m={'md'}>
                                            <Grid.Col span={12}><Title order={4}>Perishable Material Details</Title></Grid.Col>
                                            <Grid mx={'md'}>
                                                <Grid.Col span={6}>
                                                    <TextInput
                                                        label="Item Name"
                                                        name="perishableItemName"
                                                        placeholder="Enter Item Name"
                                                        value={field.perishableItemName}
                                                        onChange={(e) =>
                                                            updateNewMaterial(field.id, "perishableItemName", e.target.value)
                                                        }
                                                        required
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={6}>
                                                    <Autocomplete
                                                        label="Goods Type"
                                                        name="perishableCategory"
                                                        placeholder="Select or Enter Goods Type"
                                                        data={["Food", "Dairy", "Meat", "Seafood", "Fruits/Vegetables", "Flowers", "Pharmaceuticals", "Other"]}
                                                        rightSection={<IconChevronDown size={16} />}
                                                        value={field.perishableCategory}
                                                        onChange={(value) =>
                                                            updateNewMaterial(field.id, "perishableCategory", value)
                                                        }
                                                        required
                                                    />
                                                </Grid.Col>
                                            </Grid>
                                            <Grid mx={'md'}>
                                                <Grid.Col span={6}>
                                                    <TextInput
                                                        type="date"
                                                        label="Expiration Date"
                                                        name="expirationDate"
                                                        value={field.expirationDate}
                                                        onChange={(e) =>
                                                            updateNewMaterial(field.id, "expirationDate", e.target.value)
                                                        }
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={6}>
                                                    <TextInput
                                                        type="number"
                                                        label="Shelf Life (in Days)"
                                                        name="shelfLife"
                                                        placeholder="Enter Shelf Life"
                                                        value={field.shelfLife}
                                                        onChange={(e) =>
                                                            updateNewMaterial(field.id, "shelfLife", e.target.value)
                                                        }
                                                    />
                                                </Grid.Col>
                                            </Grid>
                                            <Grid mx={'md'} mb={'md'}>
                                                <Grid.Col span={6}>
                                                    <Autocomplete
                                                        label="Storage Condition Required"
                                                        name="storageCondition"
                                                        placeholder="Select or Enter Condition"
                                                        data={["Refrigerated", "Frozen", "Temperature-Controlled", "Room Temperature"]}
                                                        rightSection={<IconChevronDown size={16} />}
                                                        value={field.storageCondition}
                                                        onChange={(value) =>
                                                            updateNewMaterial(field.id, "storageCondition", value)
                                                        }
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={6}>
                                                    <Autocomplete
                                                        label="Sensitivity Level"
                                                        name="sensitivityLevel"
                                                        placeholder="Select or Enter Sensitivity"
                                                        data={["High", "Medium", "Low"]}
                                                        rightSection={<IconChevronDown size={16} />}
                                                        value={field.sensitivityLevel}
                                                        onChange={(value) =>
                                                            updateNewMaterial(field.id, "sensitivityLevel", value)
                                                        }
                                                    />
                                                </Grid.Col>
                                            </Grid>
                                        </Paper>
                                    )}

                                    {/* Conditional Fields - Electronics */}
                                    {field.materialType === "Electronics" && (
                                        <Paper withBorder w={'100%'} m={'md'}>
                                            <Grid.Col span={12}><Title order={4}>Electronics Details</Title></Grid.Col>
                                            <Grid mx={'md'}>
                                                <Grid.Col span={6}>
                                                    <TextInput
                                                        label="Item Name"
                                                        name="electronicItemName"
                                                        placeholder="Enter Item Name"
                                                        value={field.electronicItemName}
                                                        onChange={(e) =>
                                                            updateNewMaterial(field.id, "electronicItemName", e.target.value)
                                                        }
                                                        required
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={6}>
                                                    <Autocomplete
                                                        label="Goods Type"
                                                        name="electronicsCategory"
                                                        placeholder="Select or Enter Goods Type"
                                                        data={["Mobile Devices", "Laptops", "Home Appliances", "Industrial Equipment", "Medical Devices", "Other"]}
                                                        rightSection={<IconChevronDown size={16} />}
                                                        value={field.electronicsCategory}
                                                        onChange={(value) =>
                                                            updateNewMaterial(field.id, "electronicsCategory", value)
                                                        }
                                                        required
                                                    />
                                                </Grid.Col>
                                            </Grid>
                                            <Grid mx={'md'}>
                                                <Grid.Col span={6}>
                                                    <TextInput
                                                        label="Brand/Manufacturer Name"
                                                        name="brandManufacturer"
                                                        placeholder="Enter Brand Name"
                                                        value={field.brandManufacturer}
                                                        onChange={(e) =>
                                                            updateNewMaterial(field.id, "brandManufacturer", e.target.value)
                                                        }
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={6}>
                                                    <TextInput
                                                        label="Model Number"
                                                        name="modelNumber"
                                                        placeholder="Enter Model Number"
                                                        value={field.modelNumber}
                                                        onChange={(e) =>
                                                            updateNewMaterial(field.id, "modelNumber", e.target.value)
                                                        }
                                                    />
                                                </Grid.Col>
                                            </Grid>
                                            <Grid mx={'md'} mb={'md'}>
                                                <Grid.Col span={6}>
                                                    <TextInput
                                                        label="Serial Number"
                                                        name="serialNumber"
                                                        placeholder="Enter Serial Number"
                                                        value={field.serialNumber}
                                                        onChange={(e) =>
                                                            updateNewMaterial(field.id, "serialNumber", e.target.value)
                                                        }
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={6}>
                                                    <TextInput
                                                        label="Power Requirement (Voltage & Wattage)"
                                                        name="powerRequirement"
                                                        placeholder="Enter Voltage & Wattage"
                                                        type="number"
                                                        value={field.powerRequirement}
                                                        onChange={(e) =>
                                                            updateNewMaterial(field.id, "powerRequirement", e.target.value)
                                                        }
                                                    />
                                                </Grid.Col>
                                            </Grid>
                                            <Grid mx={'md'} mb={'md'}>
                                                <Grid.Col span={6}>
                                                    <Autocomplete
                                                        label="Battery Type (if applicable)"
                                                        name="batteryType"
                                                        placeholder="Select Battery Type"
                                                        data={['Lithium-Ion', 'Lead-Acid', 'NiMH', 'Other']}
                                                        rightSection={<IconChevronDown size={16} />}
                                                        value={field.batteryType}
                                                        onChange={(value) =>
                                                            updateNewMaterial(field.id, "batteryType", value)
                                                        }
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={6}>
                                                    <TextInput
                                                        label="Battery Capacity (mAh/Wh)"
                                                        name="batteryCapacity"
                                                        placeholder="Enter Capacity (mAh/Wh)"
                                                        type="number"
                                                        value={field.batteryCapacity}
                                                        onChange={(e) =>
                                                            updateNewMaterial(field.id, "batteryCapacity", e.target.value)
                                                        }
                                                    />
                                                </Grid.Col>
                                            </Grid>
                                        </Paper>
                                    )}

                                    {/* Conditional Fields - Chemicals */}
                                    {field.materialType === "Chemical" && (
                                        <Paper withBorder w={'100%'} m={'md'}>
                                            <Grid.Col span={12}><Title order={4}>Chemical Details</Title></Grid.Col>
                                            <Grid mx={'md'}>
                                                <Grid.Col span={6}>
                                                    <TextInput
                                                        label="Item Name"
                                                        name="chemicalName"
                                                        placeholder="Enter Chemical Name"
                                                        value={field.chemicalName}
                                                        onChange={(e) =>
                                                            updateNewMaterial(field.id, "chemicalName", e.target.value)
                                                        }
                                                        required
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={6}>
                                                    <Autocomplete
                                                        label="Goods Type"
                                                        name="chemicalCategory"
                                                        placeholder="Select or Enter Goods Type"
                                                        data={["Flammable", "Corrosive", "Toxic", "Oxidizer", "Explosive", "Radioactive", "Other"]}
                                                        rightSection={<IconChevronDown size={16} />}
                                                        value={field.chemicalCategory}
                                                        onChange={(value) =>
                                                            updateNewMaterial(field.id, "chemicalCategory", value)
                                                        }
                                                        required
                                                    />
                                                </Grid.Col>
                                            </Grid>
                                            <Grid mx={'md'} mb={'md'}>
                                                <Grid.Col span={6}>
                                                    <TextInput
                                                        label="CAS Number"
                                                        name="casNumber"
                                                        placeholder="Enter CAS Number"
                                                        value={field.casNumber}
                                                        onChange={(e) =>
                                                            updateNewMaterial(field.id, "casNumber", e.target.value)
                                                        }
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={6}>
                                                    <TextInput
                                                        label="UN Number (If applicable)"
                                                        name="unNumber"
                                                        placeholder="Enter UN Number"
                                                        value={field.unNumber}
                                                        onChange={(e) =>
                                                            updateNewMaterial(field.id, "unNumber", e.target.value)
                                                        }
                                                    />
                                                </Grid.Col>
                                            </Grid>
                                            <Grid mx={'md'}>
                                                <Grid.Col span={6}>
                                                    <Autocomplete
                                                        label="Hazard Class"
                                                        name="hazardClass"
                                                        placeholder="Select Hazard Class"
                                                        data={[
                                                            'Class 1 - Explosives',
                                                            'Class 2 - Gases',
                                                            'Class 3 - Flammable Liquids',
                                                            'Class 4 - Flammable Solids',
                                                            'Class 5 - Oxidizing Substances',
                                                            'Class 6 - Toxic & Infectious Substances',
                                                            'Class 7 - Radioactive Materials',
                                                            'Class 8 - Corrosives',
                                                            'Class 9 - Miscellaneous Dangerous Substances',
                                                        ]}
                                                        rightSection={<IconChevronDown size={16} />}
                                                        value={field.hazardClass}
                                                        onChange={(value) =>
                                                            updateNewMaterial(field.id, "hazardClass", value)
                                                        }
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={6}>
                                                    <Textarea
                                                        label="Chemical Composition"
                                                        name="chemicalComposition"
                                                        placeholder="Enter Chemical Composition"
                                                        value={field.chemicalComposition}
                                                        onChange={(e) =>
                                                            updateNewMaterial(field.id, "chemicalComposition", e.target.value)
                                                        }
                                                    />
                                                </Grid.Col>
                                            </Grid>
                                            <Grid mx={'md'}>
                                                <Grid.Col span={6}>
                                                    <Autocomplete
                                                        label="Physical State"
                                                        name="physicalState"
                                                        placeholder="Select Physical State"
                                                        data={['Solid', 'Liquid', 'Gas']}
                                                        rightSection={<IconChevronDown size={16} />}
                                                        value={field.physicalState}
                                                        onChange={(value) =>
                                                            updateNewMaterial(field.id, "physicalState", value)
                                                        }
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={6}>
                                                    <TextInput
                                                        label="Purity Level (%)"
                                                        name="purityLevel"
                                                        placeholder="Enter Purity Level (%)"
                                                        type="number"
                                                        value={field.purityLevel}
                                                        onChange={(e) =>
                                                            updateNewMaterial(field.id, "purityLevel", e.target.value)
                                                        }
                                                    />
                                                </Grid.Col>
                                            </Grid>
                                            <Grid mx={'md'}>
                                                <Grid.Col span={6}>
                                                    <TextInput
                                                        label="pH Value"
                                                        name="phvalue"
                                                        placeholder="Enter pH Value"
                                                        type="number"
                                                        value={field.phvalue}
                                                        onChange={(e) =>
                                                            updateNewMaterial(field.id, "phvalue", e.target.value)
                                                        }
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={6}>
                                                    <TextInput
                                                        label="Flash Point (°C/°F)"
                                                        name="flashPoint"
                                                        placeholder="Enter Flash Point"
                                                        type="number"
                                                        value={field.flashPoint}
                                                        onChange={(e) =>
                                                            updateNewMaterial(field.id, "flashPoint", e.target.value)
                                                        }
                                                    />
                                                </Grid.Col>
                                            </Grid>
                                            <Grid mx={'md'}>
                                                <Grid.Col span={6}>
                                                    <TextInput
                                                        label="Boiling Point (°C/°F)"
                                                        name="boilingPoint"
                                                        placeholder="Enter Boiling Point"
                                                        type="number"
                                                        value={field.boilingPoint}
                                                        onChange={(e) =>
                                                            updateNewMaterial(field.id, "boilingPoint", e.target.value)
                                                        }
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={6}>
                                                    <TextInput
                                                        label="Melting Point (°C/°F)"
                                                        name="meltingPoint"
                                                        placeholder="Enter Melting Point"
                                                        type="number"
                                                        value={field.meltingPoint}
                                                        onChange={(e) =>
                                                            updateNewMaterial(field.id, "meltingPoint", e.target.value)
                                                        }
                                                    />
                                                </Grid.Col>
                                            </Grid>
                                            <Grid mx={'md'} mb={'md'}>
                                                <Grid.Col span={6}>
                                                    <TextInput
                                                        label="Density (g/cm³)"
                                                        name="density"
                                                        placeholder="Enter Density"
                                                        type="number"
                                                        value={field.density}
                                                        onChange={(e) =>
                                                            updateNewMaterial(field.id, "density", e.target.value)
                                                        }
                                                    />
                                                </Grid.Col>
                                            </Grid>
                                        </Paper>
                                    )}

                                    {/* Conditional Fields - Liquids */}
                                    {field.materialType === "Liquid" && (
                                        <Paper withBorder w={'100%'} m={'md'}>
                                            <Grid.Col span={12}><Title order={4}>Liquid Details</Title></Grid.Col>
                                            <Grid mx={'md'}>
                                                <Grid.Col span={6}>
                                                    <TextInput
                                                        label="Item Name"
                                                        name="liquidItemName"
                                                        placeholder="Enter Liquid Name"
                                                        value={field.liquidItemName}
                                                        onChange={(e) =>
                                                            updateNewMaterial(field.id, "liquidItemName", e.target.value)
                                                        }
                                                        required
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={6}>
                                                    <Autocomplete
                                                        label="Goods Type"
                                                        name="liquidCategory"
                                                        placeholder="Select or Enter Goods Type"
                                                        data={["Water-Based", "Oil-Based", "Chemical", "Alcohol", "Paint", "Fuel", "Other"]}
                                                        rightSection={<IconChevronDown size={16} />}
                                                        value={field.liquidCategory}
                                                        onChange={(value) =>
                                                            updateNewMaterial(field.id, "liquidCategory", value)
                                                        }
                                                        required
                                                    />
                                                </Grid.Col>
                                            </Grid>
                                            <Grid mx={'md'} mb={'md'}>
                                                <Grid.Col span={6}>
                                                    <TextInput
                                                        label="Viscosity Level (cP)"
                                                        name="viscosityLevel"
                                                        placeholder="Enter Viscosity Level"
                                                        type="number"
                                                        value={field.viscosityLevel}
                                                        onChange={(e) =>
                                                            updateNewMaterial(field.id, "viscosityLevel", e.target.value)
                                                        }
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={6}>
                                                    <TextInput
                                                        label="Density (g/cm³ or kg/L)"
                                                        name="density"
                                                        placeholder="Enter Density"
                                                        type="number"
                                                        value={field.density}
                                                        onChange={(e) =>
                                                            updateNewMaterial(field.id, "density", e.target.value)
                                                        }
                                                    />
                                                </Grid.Col>
                                            </Grid>
                                            <Grid mx={'md'}>
                                                <Grid.Col span={6}>
                                                    <TextInput
                                                        label="pH Level"
                                                        name="phlevel"
                                                        placeholder="Enter pH Level"
                                                        type="number"
                                                        value={field.phlevel}
                                                        onChange={(e) =>
                                                            updateNewMaterial(field.id, "phlevel", e.target.value)
                                                        }
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={6}>
                                                    <TextInput
                                                        label="Flash Point (°C/°F) (if applicable)"
                                                        name="flashPoint"
                                                        placeholder="Enter Flash Point"
                                                        type="number"
                                                        value={field.flashPoint}
                                                        onChange={(e) =>
                                                            updateNewMaterial(field.id, "flashPoint", e.target.value)
                                                        }
                                                    />
                                                </Grid.Col>
                                            </Grid>
                                            <Grid mx={'md'}>
                                                <Grid.Col span={6}>
                                                    <TextInput
                                                        label="Boiling Point (°C/°F)"
                                                        name="boilingPoint"
                                                        placeholder="Enter Boiling Point"
                                                        type="number"
                                                        value={field.boilingPoint}
                                                        onChange={(e) =>
                                                            updateNewMaterial(field.id, "boilingPoint", e.target.value)
                                                        }
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={6}>
                                                    <TextInput
                                                        label="Melting/Freezing Point (°C/°F)"
                                                        name="meltingFreezingPoint"
                                                        placeholder="Enter Melting/Freezing Point"
                                                        type="number"
                                                        value={field.meltingFreezingPoint}
                                                        onChange={(e) =>
                                                            updateNewMaterial(field.id, "meltingFreezingPoint", e.target.value)
                                                        }
                                                    />
                                                </Grid.Col>
                                            </Grid>
                                            <Grid mx={'md'} mb={'md'}>
                                                <Grid.Col span={6}>
                                                    <Autocomplete
                                                        label="Evaporation Rate"
                                                        name="evaporationRate"
                                                        placeholder="Select Evaporation Rate"
                                                        data={['Fast', 'Medium', 'Slow']}
                                                        rightSection={<IconChevronDown size={16} />}
                                                        value={field.evaporationRate}
                                                        onChange={(value) =>
                                                            updateNewMaterial(field.id, "evaporationRate", value)
                                                        }
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={6}>
                                                    <Autocomplete
                                                        label="Odor Level"
                                                        name="odorLevel"
                                                        placeholder="Select Odor Level"
                                                        data={['High', 'Medium', 'Low', 'Odorless']}
                                                        rightSection={<IconChevronDown size={16} />}
                                                        value={field.odorLevel}
                                                        onChange={(value) =>
                                                            updateNewMaterial(field.id, "odorLevel", value)
                                                        }
                                                    />
                                                </Grid.Col>
                                            </Grid>
                                        </Paper>
                                    )}

                                    {/* Conditional Fields - Solid Materials */}
                                    {field.materialType === "Solid" && (
                                        <Paper withBorder w={'100%'} m={'md'}>
                                            <Grid.Col span={12}><Title order={4}>Solid Material Details</Title></Grid.Col>
                                            <Grid mx={'md'}>
                                                <Grid.Col span={6}>
                                                    <TextInput
                                                        label="Item Name"
                                                        name="solidItemName"
                                                        placeholder="Enter Material Name"
                                                        value={field.solidItemName}
                                                        onChange={(e) =>
                                                            updateNewMaterial(field.id, "solidItemName", e.target.value)
                                                        }
                                                        required
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={6}>
                                                    <Autocomplete
                                                        label="Goods Type"
                                                        name="solidCategory"
                                                        placeholder="Select or Enter Goods Type"
                                                        data={["Metals", "Minerals", "Plastics", "Wood", "Rubber", "Textile", "Glass", "Stone", "Other"]}
                                                        rightSection={<IconChevronDown size={16} />}
                                                        value={field.solidCategory}
                                                        onChange={(value) =>
                                                            updateNewMaterial(field.id, "solidCategory", value)
                                                        }
                                                        required
                                                    />
                                                </Grid.Col>
                                            </Grid>
                                            <Grid mx={'md'} mb={'md'}>
                                                <Grid.Col span={6}>
                                                    <Autocomplete
                                                        label="Physical Form"
                                                        name="physicalForm"
                                                        placeholder="Select Physical Form"
                                                        data={["Powder", "Granules", "Pellets", "Blocks", "Sheets", "Rods", "Other"]}
                                                        rightSection={<IconChevronDown size={16} />}
                                                        value={field.physicalForm}
                                                        onChange={(value) =>
                                                            updateNewMaterial(field.id, "physicalForm", value)
                                                        }
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={6}>
                                                    <TextInput
                                                        label="Density (g/cm³ or kg/m³)"
                                                        name="density"
                                                        placeholder="Enter Density"
                                                        type="number"
                                                        value={field.density}
                                                        onChange={(e) =>
                                                            updateNewMaterial(field.id, "density", e.target.value)
                                                        }
                                                    />
                                                </Grid.Col>
                                            </Grid>
                                            <Grid mx={'md'}>
                                                <Grid.Col span={6}>
                                                    <TextInput
                                                        label="Melting Point (°C/°F)"
                                                        name="meltingPoint"
                                                        placeholder="Enter Melting Point"
                                                        type="number"
                                                        value={field.meltingPoint}
                                                        onChange={(e) =>
                                                            updateNewMaterial(field.id, "meltingPoint", e.target.value)
                                                        }
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={6}>
                                                    <TextInput
                                                        label="Boiling Point (°C/°F) (if applicable)"
                                                        name="boilingPoint"
                                                        placeholder="Enter Boiling Point"
                                                        type="number"
                                                        value={field.boilingPoint}
                                                        onChange={(e) =>
                                                            updateNewMaterial(field.id, "boilingPoint", e.target.value)
                                                        }
                                                    />
                                                </Grid.Col>
                                            </Grid>
                                            <Grid mx={'md'}>
                                                <Grid.Col span={6}>
                                                    <TextInput
                                                        label="Hardness Level (Mohs Scale)"
                                                        name="hardnessLevel"
                                                        placeholder="Enter Hardness Level"
                                                        type="number"
                                                        value={field.hardnessLevel}
                                                        onChange={(e) =>
                                                            updateNewMaterial(field.id, "hardnessLevel", e.target.value)
                                                        }
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={6}>
                                                    <TextInput
                                                        label="Electrical Conductivity"
                                                        name="electricalConductivity"
                                                        placeholder="Enter Electrical Conductivity"
                                                        value={field.electricalConductivity}
                                                        onChange={(e) =>
                                                            updateNewMaterial(field.id, "electricalConductivity", e.target.value)
                                                        }
                                                    />
                                                </Grid.Col>
                                            </Grid>
                                            <Grid mx={'md'}>
                                                <Grid.Col span={6}>
                                                    <TextInput
                                                        label="Thermal Conductivity (W/m·K)"
                                                        name="thermalConductivity"
                                                        placeholder="Enter Thermal Conductivity"
                                                        type="number"
                                                        value={field.thermalConductivity}
                                                        onChange={(e) =>
                                                            updateNewMaterial(field.id, "thermalConductivity", e.target.value)
                                                        }
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={6}>
                                                    <Autocomplete
                                                        label="Magnetic Properties"
                                                        name="magneticProperties"
                                                        placeholder="Select Magnetic Properties"
                                                        data={['Ferromagnetic', 'Paramagnetic', 'Non-Magnetic']}
                                                        rightSection={<IconChevronDown size={16} />}
                                                        value={field.magneticProperties}
                                                        onChange={(value) =>
                                                            updateNewMaterial(field.id, "magneticProperties", value)
                                                        }
                                                    />
                                                </Grid.Col>
                                            </Grid>
                                            <Grid mx={'md'} mb={'md'}>
                                                <Grid.Col span={6}>
                                                    <Autocomplete
                                                        label="Corrosion Resistance"
                                                        name="corrosionResistance"
                                                        placeholder="Select Corrosion Resistance Level"
                                                        data={['High', 'Medium', 'Low']}
                                                        rightSection={<IconChevronDown size={16} />}
                                                        value={field.corrosionResistance}
                                                        onChange={(value) =>
                                                            updateNewMaterial(field.id, "corrosionResistance", value)
                                                        }
                                                    />
                                                </Grid.Col>
                                            </Grid>
                                        </Paper>
                                    )}

                                    <Grid.Col span={6}>
                                        <Autocomplete
                                            label="Category"
                                            placeholder="Material Category"
                                            data={["Raw Material", "Finished Goods", "Semi-Finished", "Waste"]}
                                            value={field.materialCategory}
                                            onChange={(value) => updateNewMaterial(field.id, "materialCategory", value)}
                                            rightSection={<IconChevronDown size={16} />}
                                            required
                                        />
                                    </Grid.Col>
                                    <Grid.Col span={6}>
                                        <Autocomplete
                                            label="Condition"
                                            placeholder="Material Condition"
                                            data={["New", "Used", "Recycled", "Refurbished", "Other"]}
                                            value={field.materialCondition}
                                            onChange={(value) => updateNewMaterial(field.id, "materialCondition", value)}
                                            rightSection={<IconChevronDown size={16} />}
                                            required
                                        />
                                    </Grid.Col>
                                    <Grid.Col span={12}>
                                        <Textarea
                                            label="Material Description"
                                            name="materialDescription"
                                            placeholder="Enter Material Description"
                                            value={field.materialDescription}
                                            onChange={(e) => updateNewMaterial(field.id, "materialDescription", e.target.value)}
                                            required
                                        />
                                    </Grid.Col>
                                    <Grid.Col span={6}>
                                        <TextInput
                                            label="Quantity"
                                            placeholder="Material Quantity"
                                            type="number"
                                            value={field.materialQuantity}
                                            onChange={(e) => updateNewMaterial(field.id, "materialQuantity", e.target.value)}
                                            required
                                        />
                                    </Grid.Col>
                                    <Grid.Col span={6}>
                                        <Autocomplete
                                            label="Unit of Measurement"
                                            data={["KG", "LB", "Liters", "Pcs"]}
                                            value={field.unitOfMeasurement}
                                            placeholder="Select or Enter Unit of Measurement"
                                            onChange={(value) => updateNewMaterial(field.id, "unitOfMeasurement", value)}
                                            rightSection={<IconChevronDown size={16} />}
                                        />
                                    </Grid.Col>
                                    <Grid.Col span={6}>
                                        <TextInput
                                            label="Weight (Per Unit)"
                                            placeholder="Enter Weight"
                                            type="number"
                                            value={field.materialWeight}
                                            onChange={(e) => updateNewMaterial(field.id, "materialWeight", e.target.value)}
                                        />
                                    </Grid.Col>
                                    <Grid.Col span={6}>
                                        <TextInput
                                            label="Total Weight"
                                            type="number"
                                            placeholder="Enter Total Weight"
                                            value={field.totalMaterialWeight}
                                            onChange={(e) => updateNewMaterial(field.id, "totalMaterialWeight", e.target.value)}
                                        />
                                    </Grid.Col>
                                    <Grid.Col span={6}>
                                        <TextInput
                                            label="Dimensions (L x W x H)"
                                            placeholder="Enter Dimensions"
                                            value={field.materialDimensions}
                                            onChange={(e) => updateNewMaterial(field.id, "materialDimensions", e.target.value)}
                                        />
                                    </Grid.Col>
                                    <Grid.Col span={6}>
                                        <Autocomplete
                                            label="Packaging Type"
                                            data={["Box", "Crate", "Barrel", "Pallet", "Loose"]}
                                            value={field.materialPackagingType}
                                            placeholder="Select or Enter Packaging"
                                            onChange={(value) => updateNewMaterial(field.id, "materialPackagingType", value)}
                                            rightSection={<IconChevronDown size={16} />}
                                        />
                                    </Grid.Col>
                                    <Grid.Col span={6}>
                                        <Autocomplete
                                            label="Priority"
                                            data={["High", "Medium", "Low"]}
                                            value={field.priority}
                                            placeholder="Select or Enter priority"
                                            onChange={(value) => updateNewMaterial(field.id, "priority", value)}
                                            rightSection={<IconChevronDown size={16} />}
                                            required
                                        />
                                    </Grid.Col>
                                    <Grid.Col span={6}>
                                        <Autocomplete
                                            label="Temperature Requirements"
                                            data={["Normal", "Refrigerated", "Frozen", "Heated"]}
                                            value={field.temperatureRequirements}
                                            placeholder="Select or Enter Temperature"
                                            onChange={(value) => updateNewMaterial(field.id, "temperatureRequirements", value)}
                                            rightSection={<IconChevronDown size={16} />}
                                        />
                                    </Grid.Col>
                                    <Grid.Col span={6}>
                                        <RadioGroup
                                            label="Hazardous Material"
                                            value={field.hazardousMaterial}
                                            onChange={(value) => {
                                                updateNewMaterial(field.id, "hazardousMaterial", value);
                                                // Clear safetyCertification if hazardousMaterial is set to "No"
                                                if (value === "false") {
                                                    updateNewMaterial(field.id, "safetyCertification", null);
                                                }
                                            }}
                                            required
                                        >
                                            <Group mt="xs">
                                                <Radio value="true" label="Yes" />
                                                <Radio value="false" label="No" defaultChecked />
                                            </Group>
                                        </RadioGroup>
                                    </Grid.Col>
                                    <Grid.Col span={6}>
                                        <FileInput
                                            label="Safety Certifications (if any)"
                                            placeholder="Upload Certification"
                                            name="safetyCertification"
                                            value={field.safetyCertification}
                                            onChange={(file) => {
                                                console.log("Selected file for material ID", field.id, ":", file); // Debug
                                                updateNewMaterial(field.id, "safetyCertification", file);
                                            }}
                                            required={field.hazardousMaterial === "true"}
                                            disabled={field.hazardousMaterial !== "true"}
                                            accept="application/pdf"
                                            clearable
                                        />
                                    </Grid.Col>
                                    <Grid.Col span={6}>
                                        {/* <FileInput
                                            label="Safety Certifications (if any)"
                                            placeholder="Upload Certification"
                                            value={field.files}
                                            name="files"
                                            onChange={(file) => updateNewMaterial(field.id, "files", file)}
                                            required={field.hazardousMaterial === "Yes"}
                                            disabled={field.hazardousMaterial !== "Yes"}
                                        /> */}


                                    </Grid.Col>
                                </Grid>
                            </Paper>
                        ))}
                        <Button size="sm" variant="outline" ms='sm' mt={'md'} onClick={addNewMaterial}>+ Add Material</Button>
                        <Button size="sm" variant="outline" ms='sm' mt={'md'} onClick={addFields}>+ Add Custom Fields</Button>

                        {fields.map((field) => (
                            <Grid key={field.id} w={'100%'} mt={'md'} ms={'md'}>
                                <Grid.Col span={5}>
                                    <TextInput
                                        placeholder="Enter Title"
                                        value={field.title}
                                        onChange={(e) => updateField(field.id, "title", e.target.value)}
                                    />
                                </Grid.Col>
                                <Grid.Col span={5}>
                                    <TextInput
                                        placeholder="Enter Description"
                                        value={field.description}
                                        onChange={(e) => updateField(field.id, "description", e.target.value)}
                                    />
                                </Grid.Col>
                                <Grid.Col span={2}>
                                    <Button color="red" variant="outline" onClick={() => removeField(field.id)}>Remove</Button>
                                </Grid.Col>
                            </Grid>
                        ))}
                        <Grid.Col span={12}><Divider size="sm" /></Grid.Col>

                        <Grid.Col span={12}><Title order={3}>Carrier Details</Title></Grid.Col>
                        <Grid.Col span={6}>
                            <TextInput
                                label="Name"
                                name="carrierName"
                                placeholder="Enter Carrier Name"
                                value={formData.carrierName}
                                onChange={handleChange}
                                required
                            />
                        </Grid.Col>
                        <Grid.Col span={6}>
                            {/* <TextInput
                                label="Phone No."
                                type="number"
                                name="carrierContact"
                                placeholder="Enter Carrier Phone No."
                                value={formData.carrierContact}
                                onChange={handleChange}
                                required
                            /> */}
                            <TextInput
                                label="Phone No."
                                type="text"
                                name="carrierContact"
                                placeholder="Enter Carrier Phone No."
                                value={formData.carrierContact}
                                onChange={(e) => {
                                    const input = e.target.value;
                                    // Allow only digits and up to 10 characters
                                    if (/^\d{0,10}$/.test(input)) {
                                        handleChange(e);
                                    }
                                }}
                                required
                                error={
                                    formData.carrierContact.length > 0 &&
                                        formData.carrierContact.length !== 10
                                        ? "Phone number must be exactly 10 digits"
                                        : null
                                }
                            />

                        </Grid.Col>
                        <Grid.Col span={6}>
                            <TextInput
                                label="Email"
                                name="carrieremail"
                                placeholder="Enter Carrier Email"
                                value={formData.carrieremail}
                                onChange={handleChange}
                                required
                            />
                        </Grid.Col>
                        <Grid.Col span={6}>
                            <TextInput
                                label="Company Name"
                                name="carrierCompanyName"
                                placeholder="Enter Carrier Company Name"
                                value={formData.carrierCompanyName}
                                onChange={handleChange}
                                required
                            />
                        </Grid.Col>
                        <Grid.Col span={6}>
                            <TextInput
                                label="Address"
                                name="carrierAddress"
                                placeholder="Enter Carrier Address"
                                value={formData.carrierAddress}
                                onChange={handleChange}
                                required
                            />
                        </Grid.Col>
                        <Grid.Col span={6}>
                            <TextInput
                                label="Pick-up Date"
                                type="date"
                                name="pickUpDate"
                                value={formData.pickUpDate}
                                onChange={handleChange}
                                required
                            />
                        </Grid.Col>
                        <Grid.Col span={6}>
                            <TextInput
                                label="Expected Delivery Date"
                                type="date"
                                name="expectedDeliveryDate"
                                value={formData.expectedDeliveryDate}
                                onChange={handleChange}
                                required
                            />
                        </Grid.Col>

                        <Grid.Col span={12}><Divider size="sm" /></Grid.Col>

                        <Grid.Col span={12}><Title order={3}>Vehicle Details</Title></Grid.Col>
                        <Grid.Col span={6}>
                            <TextInput
                                label="Type"
                                placeholder="Enter Vehicle Type"
                                name="vehicleType"
                                value={formData.vehicleType}
                                onChange={handleChange}
                            />
                        </Grid.Col>
                        <Grid.Col span={6}>
                            <TextInput
                                label="Capacity (Kg)"
                                name="vehicleCapacity"
                                placeholder="Enter Vehicle Capacity"
                                value={formData.vehicleCapacity}
                                onChange={handleChange}
                                type="number"
                            />
                        </Grid.Col>
                        <Grid.Col span={6}>
                            <TextInput
                                label="Vehicle No."
                                name="vehicleRegistration"
                                placeholder="Enter Vehicle No."
                                value={formData.vehicleRegistration}
                                onChange={handleChange}
                            />
                        </Grid.Col>
                        <Grid.Col span={6}>
                            <TextInput
                                type="date"
                                label="Vehicle Arrive Date"
                                name="vehicleArriveTime"
                                placeholder="Enter Vehicle Arrive Date"
                                value={formData.vehicleArriveTime}
                                onChange={handleChange}
                            />
                        </Grid.Col>
                        <Grid.Col span={6}>
                            <TextInput
                                label="Driver’s Name"
                                name="driverName"
                                placeholder="Enter Driver’s Name"
                                value={formData.driverName}
                                onChange={handleChange}
                            />
                        </Grid.Col>
                        <Grid.Col span={6}>
                            <TextInput
                                type="number"
                                label="Driver’s Contact Number"
                                name="driverContact"
                                placeholder="Enter Contact Number"
                                value={formData.driverContact}
                                onChange={handleChange}
                            />
                        </Grid.Col>
                    </Grid>
                    <Group position="right" mt="md">
                        <Button type="submit" color="blue">Submit</Button>
                    </Group>
                </form>
            </Modal>
        </>
    );
}

export default WareHouseStockDetails;