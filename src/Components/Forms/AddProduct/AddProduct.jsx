import React, { useState } from 'react';
import { useDisclosure } from '@mantine/hooks';
import { Modal, Button, TextInput, Grid, NumberInput, Textarea, Autocomplete, Paper, Title, Radio, Group, FileInput } from '@mantine/core';
import { DatePickerInput } from '@mantine/dates';
import { IconChevronDown } from '@tabler/icons-react';
import { showNotification } from '@mantine/notifications';
import '@mantine/dates/styles.css';

const AddProduct = () => {
  const [opened, { open, close }] = useDisclosure(false);
  const [loading, setLoading] = useState(false);

  // State for form data
  const [formData, setFormData] = useState({
    productName: '',
    materialType: '',
    materialCategory: '',
    materialCondition: '',
    materialDescription: '',
    materialQuantity: '',
    unitOfMeasurement: '',
    materialWeight: '',
    totalMaterialWeight: '',
    materialDimensions: '',
    materialPackaging: '',
    priority: '',
    temperatureRequirements: '',
    hazardousMaterial: 'No',
    safetyCertifications: null,
    batchNumber: '',
    costPrice: '',
    manufacturingDate: '',
    expiryDate: '',
    reorderLevel: '',
    warehouseName: '',
    binLocation: '',
    rackNumber: '',
    aisle: '',
    zoneType: '',
    supplierName: '',
    supplierContact: '',
    purchaseOrderNumber: '',
    description: '',
    fragileItemName: '',
    fragileCategory: '',
    materialSensitivity: '',
    breakageRiskLevel: '',
    perishableItemName: '',
    perishableCategory: '',
    expirationDate: '',
    shelfLife: '',
    storageCondition: '',
    sensitivityLevel: '',
    electronicItemName: '',
    electronicsCategory: '',
    brandManufacturerElectronics: '',
    modelNumber: '',
    serialNumber: '',
    powerRequirement: '',
    batteryType: '',
    batteryCapacity: '',
    chemicalName: '',
    chemicalCategory: '',
    casNumber: '',
    unNumber: '',
    hazardClass: '',
    chemicalComposition: '',
    physicalState: '',
    purityLevel: '',
    pHValue: '',
    flashPoint: '',
    boilingPoint: '',
    meltingPoint: '',
    density: '',
    liquidName: '',
    liquidCategory: '',
    liquidsviscosityLevel: '',
    liquidsdensity: '',
    liquidspHLevel: '',
    liquidsflashPoint: '',
    liquidsboilingPoint: '',
    meltingFreezingPoint: '',
    evaporationRate: '',
    odorLevel: '',
    solidMaterialName: '',
    solidMaterialCategory: '',
    physicalForm: '',
    soliddensity: '',
    solidmeltingPoint: '',
    solidboilingPoint: '',
    hardnessLevel: '',
    electricalConductivity: '',
    thermalConductivity: '',
    magneticProperties: '',
    corrosionResistance: '',
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle form submission
  const handleSubmit = async ({ update }) => {
    setLoading(true);
    try {
      // Base payload mapping to API entity
      const payload = {
        materialName: formData.productName,
        type: formData.materialType,
        productCategory: formData.materialCategory,
        condition: formData.materialCondition,
        materialDescription: formData.materialDescription,
        quantity: parseInt(formData.materialQuantity) || 0,
        unitOfMeasurement: formData.unitOfMeasurement,
        weightPerUnit: parseFloat(formData.materialWeight) || 0,
        totalWeight: parseFloat(formData.totalMaterialWeight) || 0,
        dimensions: formData.materialDimensions,
        packagingType: formData.materialPackaging,
        priority: formData.priority,
        temperatureRequirements: formData.temperatureRequirements,
        hazardousMaterial: formData.hazardousMaterial === 'Yes',
        safetyCertificationUrl: formData.safetyCertifications ? URL.createObjectURL(formData.safetyCertifications) : '',
        batchNumber: formData.batchNumber,
        costPrice: parseFloat(formData.costPrice) || 0,
        manufacturingDate: formData.manufacturingDate ? new Date(formData.manufacturingDate).toISOString().split('T')[0] : '',
        expiryDate: formData.expiryDate ? new Date(formData.expiryDate).toISOString().split('T')[0] : '',
        reorderLevel: parseInt(formData.reorderLevel) || 0,
        warehouseName: formData.warehouseName,
        binLocation: formData.binLocation,
        rackNumber: formData.rackNumber,
        aisle: formData.aisle,
        zoneType: formData.zoneType,
        supplierName: formData.supplierName,
        supplierContact: formData.supplierContact,
        purchaseOrderNumber: formData.purchaseOrderNumber,
        warehouseAddress: {
          "id":1
        }, // Default warehouse ID
        description: formData.description,
      };

      // Add material-specific details
      if (formData.materialType === 'Solid') {
        payload.solidDetails = {
          itemName: formData.solidMaterialName,
          goodsType: formData.solidMaterialCategory,
          physicalForm: formData.physicalForm,
          density: parseFloat(formData.soliddensity) || 0,
          meltingPoint: parseFloat(formData.solidmeltingPoint) || 0,
          boilingPoint: parseFloat(formData.solidboilingPoint) || 0,
          hardnessLevel: parseFloat(formData.hardnessLevel) || 0,
          electricalConductivity: formData.electricalConductivity,
          thermalConductivity: parseFloat(formData.thermalConductivity) || 0,
          magneticProperties: formData.magneticProperties,
          corrosionResistance: formData.corrosionResistance,
        };
      } else if (formData.materialType === 'Fragile') {
        payload.fragileDetails = {
          itemName: formData.fragileItemName,
          goodsType: formData.fragileCategory,
          materialSensitivity: formData.materialSensitivity,
          breakageRiskLevel: formData.breakageRiskLevel,
        };
      } else if (formData.materialType === 'Perishable') {
        payload.perishableDetails = {
          itemName: formData.perishableItemName,
          goodsType: formData.perishableCategory,
          expirationDate: formData.expirationDate,
          shelfLife: parseInt(formData.shelfLife) || 0,
          storageCondition: formData.storageCondition,
          sensitivityLevel: formData.sensitivityLevel,
        };
      } else if (formData.materialType === 'Electronics') {
        payload.electronicsDetails = {
          itemName: formData.electronicItemName,
          goodsType: formData.electronicsCategory,
          brandManufacturer: formData.brandManufacturerElectronics,
          modelNumber: formData.modelNumber,
          serialNumber: formData.serialNumber,
          powerRequirement: parseFloat(formData.powerRequirement) || 0,
          batteryType: formData.batteryType,
          batteryCapacity: parseFloat(formData.batteryCapacity) || 0,
        };
      } else if (formData.materialType === 'Chemicals') {
        payload.chemicalDetails = {
          itemName: formData.chemicalName,
          goodsType: formData.chemicalCategory,
          casNumber: formData.casNumber,
          unNumber: formData.unNumber,
          hazardClass: formData.hazardClass,
          chemicalComposition: formData.chemicalComposition,
          physicalState: formData.physicalState,
          purityLevel: parseFloat(formData.purityLevel) || 0,
          pHValue: parseFloat(formData.pHValue) || 0,
          flashPoint: parseFloat(formData.flashPoint) || 0,
          boilingPoint: parseFloat(formData.boilingPoint) || 0,
          meltingPoint: parseFloat(formData.meltingPoint) || 0,
          density: parseFloat(formData.density) || 0,
        };
      } else if (formData.materialType === 'Liquids') {
        payload.liquidProductDetails = {
          itemName: formData.liquidName,
          goodsType: formData.liquidCategory,
          viscosityLevel: parseFloat(formData.liquidsviscosityLevel) || 0,
          density: parseFloat(formData.liquidsdensity) || 0,
          pHLevel: parseFloat(formData.liquidspHLevel) || 0,
          flashPoint: parseFloat(formData.liquidsflashPoint) || 0,
          boilingPoint: parseFloat(formData.liquidsboilingPoint) || 0,
          meltingFreezingPoint: parseFloat(formData.meltingFreezingPoint) || 0,
          evaporationRate: formData.evaporationRate,
          odorLevel: formData.odorLevel,
        };
      }
      const TOKEN = localStorage.getItem('authToken')
    


      // const token = 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJwcml5YW5rYW5mZEBnbWFpbC5jb20iLCJ1c2VySWQiOjUsInJvbGUiOiJDQVJSSUVSIiwiaWF0IjoxNzQ2MjY4MzI3LCJleHAiOjE3NDYzNTQ3Mjd9.yqEHDPsHOXYvRRN6P70OFmF2lzdJZrwIQEpmJWAk3fs'
      // Make API call
      const response = await fetch('http://localhost:9090/warehouse/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${TOKEN}`
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Failed to add product');
      }

      showNotification({
        title: 'Success',
        message: 'Product added successfully!',
        color: 'green',
      });
      close();
      update()
      // Reset form
      setFormData({
        productName: '',
        materialType: '',
        materialCategory: '',
        materialCondition: '',
        materialDescription: '',
        materialQuantity: '',
        unitOfMeasurement: '',
        materialWeight: '',
        totalMaterialWeight: '',
        materialDimensions: '',
        materialPackaging: '',
        priority: '',
        temperatureRequirements: '',
        hazardousMaterial: 'No',
        safetyCertifications: null,
        batchNumber: '',
        costPrice: '',
        manufacturingDate: '',
        expiryDate: '',
        reorderLevel: '',
        warehouseName: '',
        binLocation: '',
        rackNumber: '',
        aisle: '',
        zoneType: '',
        supplierName: '',
        supplierContact: '',
        purchaseOrderNumber: '',
        description: '',
        fragileItemName: '',
        fragileCategory: '',
        materialSensitivity: '',
        breakageRiskLevel: '',
        perishableItemName: '',
        perishableCategory: '',
        expirationDate: '',
        shelfLife: '',
        storageCondition: '',
        sensitivityLevel: '',
        electronicItemName: '',
        electronicsCategory: '',
        brandManufacturerElectronics: '',
        modelNumber: '',
        serialNumber: '',
        powerRequirement: '',
        batteryType: '',
        batteryCapacity: '',
        chemicalName: '',
        chemicalCategory: '',
        casNumber: '',
        unNumber: '',
        hazardClass: '',
        chemicalComposition: '',
        physicalState: '',
        purityLevel: '',
        pHValue: '',
        flashPoint: '',
        boilingPoint: '',
        meltingPoint: '',
        density: '',
        liquidName: '',
        liquidCategory: '',
        liquidsviscosityLevel: '',
        liquidsdensity: '',
        liquidspHLevel: '',
        liquidsflashPoint: '',
        liquidsboilingPoint: '',
        meltingFreezingPoint: '',
        evaporationRate: '',
        odorLevel: '',
        solidMaterialName: '',
        solidMaterialCategory: '',
        physicalForm: '',
        soliddensity: '',
        solidmeltingPoint: '',
        solidboilingPoint: '',
        hardnessLevel: '',
        electricalConductivity: '',
        thermalConductivity: '',
        magneticProperties: '',
        corrosionResistance: '',
      });
    } catch (error) {
      showNotification({
        title: 'Error',
        message: error.message || 'Failed to add product',
        color: 'red',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Modal for Adding Product */}
      <Modal opened={opened} onClose={close} title="Add Product" centered size="xl">
        <Grid gutter="md">
          {/* Product Information */}
          <Grid.Col span={12}>
            <TextInput
              label="Name"
              placeholder="Enter Material Name"
              name="productName"
              value={formData.productName}
              onChange={handleChange}
              required
            />
          </Grid.Col>

          <Grid.Col span={12}>
            <Autocomplete
              label="Type"
              name="materialType"
              placeholder="Select or Enter Material Type"
              data={['Fragile', 'Perishable', 'Electronics', 'Chemicals', 'Liquids', 'Solid']}
              value={formData.materialType}
              onChange={(value) => setFormData({ ...formData, materialType: value })}
              required
              rightSection={<IconChevronDown size={16} />}
            />
          </Grid.Col>

          {/* Conditional Fields - Fragile Material */}
          {formData.materialType === 'Fragile' && (
            <Paper withBorder w={'100%'} m={'md'}>
              <Grid.Col span={12}>
                <Title order={4}>Fragile Material Details</Title>
              </Grid.Col>
              <Grid mx={'md'}>
                <Grid.Col span={6}>
                  <TextInput
                    label="Item Name"
                    name="fragileItemName"
                    placeholder="Enter Item Name"
                    value={formData.fragileItemName}
                    onChange={handleChange}
                    required
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <Autocomplete
                    label="Goods Type"
                    name="fragileCategory"
                    placeholder="Select or Enter Goods Type"
                    data={['Glass', 'Ceramic', 'Electronics', 'Artwork', 'Medical Equipment']}
                    rightSection={<IconChevronDown size={16} />}
                    value={formData.fragileCategory}
                    onChange={(value) => setFormData({ ...formData, fragileCategory: value })}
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
                    data={['High', 'Medium', 'Low']}
                    rightSection={<IconChevronDown size={16} />}
                    value={formData.materialSensitivity}
                    onChange={(value) => setFormData({ ...formData, materialSensitivity: value })}
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <Autocomplete
                    label="Breakage Risk Level"
                    name="breakageRiskLevel"
                    placeholder="Select Risk Level"
                    data={['Very High', 'High', 'Medium', 'Low']}
                    rightSection={<IconChevronDown size={16} />}
                    value={formData.breakageRiskLevel}
                    onChange={(value) => setFormData({ ...formData, breakageRiskLevel: value })}
                  />
                </Grid.Col>
              </Grid>
            </Paper>
          )}

          {/* Conditional Fields - Perishable Material */}
          {formData.materialType === 'Perishable' && (
            <Paper withBorder w={'100%'} m={'md'}>
              <Grid.Col span={12}>
                <Title order={4}>Perishable Material Details</Title>
              </Grid.Col>
              <Grid mx={'md'}>
                <Grid.Col span={6}>
                  <TextInput
                    label="Item Name"
                    name="perishableItemName"
                    placeholder="Enter Item Name"
                    value={formData.perishableItemName}
                    onChange={handleChange}
                    required
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <Autocomplete
                    label="Goods Type"
                    name="perishableCategory"
                    placeholder="Select or Enter Goods Type"
                    rightSection={<IconChevronDown size={16} />}
                    data={[
                      'Food',
                      'Dairy',
                      'Meat',
                      'Seafood',
                      'Fruits/Vegetables',
                      'Flowers',
                      'Pharmaceuticals',
                      'Other',
                    ]}
                    value={formData.perishableCategory}
                    onChange={(value) => setFormData({ ...formData, perishableCategory: value })}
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
                    value={formData.expirationDate}
                    onChange={handleChange}
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <TextInput
                    type="number"
                    label="Shelf Life (in Days)"
                    name="shelfLife"
                    placeholder="Enter Shelf Life"
                    value={formData.shelfLife}
                    onChange={handleChange}
                  />
                </Grid.Col>
              </Grid>
              <Grid mx={'md'} mb={'md'}>
                <Grid.Col span={6}>
                  <Autocomplete
                    label="Storage Condition Required"
                    name="storageCondition"
                    placeholder="Select or Enter Condition"
                    data={['Refrigerated', 'Frozen', 'Temperature-Controlled', 'Room Temperature']}
                    rightSection={<IconChevronDown size={16} />}
                    value={formData.storageCondition}
                    onChange={(value) => setFormData({ ...formData, storageCondition: value })}
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <Autocomplete
                    label="Sensitivity Level"
                    name="sensitivityLevel"
                    placeholder="Select or Enter Sensitivity"
                    data={['High', 'Medium', 'Low']}
                    rightSection={<IconChevronDown size={16} />}
                    value={formData.sensitivityLevel}
                    onChange={(value) => setFormData({ ...formData, sensitivityLevel: value })}
                  />
                </Grid.Col>
              </Grid>
            </Paper>
          )}

          {/* Conditional Fields - Electronics */}
          {formData.materialType === 'Electronics' && (
            <Paper withBorder w={'100%'} m={'md'}>
              <Grid.Col span={12}>
                <Title order={4}>Electronics Details</Title>
              </Grid.Col>
              <Grid mx={'md'}>
                <Grid.Col span={6}>
                  <TextInput
                    label="Item Name"
                    name="electronicItemName"
                    placeholder="Enter Item Name"
                    value={formData.electronicItemName}
                    onChange={handleChange}
                    required
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <Autocomplete
                    label="Goods Type"
                    name="electronicsCategory"
                    placeholder="Select or Enter Goods Type"
                    rightSection={<IconChevronDown size={16} />}
                    data={[
                      'Mobile Devices',
                      'Laptops',
                      'Home Appliances',
                      'Industrial Equipment',
                      'Medical Devices',
                      'Other',
                    ]}
                    value={formData.electronicsCategory}
                    onChange={(value) => setFormData({ ...formData, electronicsCategory: value })}
                    required
                  />
                </Grid.Col>
              </Grid>
              <Grid mx={'md'}>
                <Grid.Col span={6}>
                  <TextInput
                    label="Brand/Manufacturer Name"
                    name="brandManufacturerElectronics"
                    placeholder="Enter Brand Name"
                    value={formData.brandManufacturerElectronics}
                    onChange={handleChange}
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <TextInput
                    label="Model Number"
                    name="modelNumber"
                    placeholder="Enter Model Number"
                    value={formData.modelNumber}
                    onChange={handleChange}
                  />
                </Grid.Col>
              </Grid>
              <Grid mx={'md'}>
                <Grid.Col span={6}>
                  <TextInput
                    label="Serial Number"
                    name="serialNumber"
                    placeholder="Enter Serial Number"
                    value={formData.serialNumber}
                    onChange={handleChange}
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <TextInput
                    label="Power Requirement (Voltage & Wattage)"
                    name="powerRequirement"
                    placeholder="Enter Voltage & Wattage"
                    type="number"
                    value={formData.powerRequirement}
                    onChange={handleChange}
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
                    value={formData.batteryType}
                    onChange={(value) => setFormData({ ...formData, batteryType: value })}
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <TextInput
                    label="Battery Capacity (mAh/Wh)"
                    name="batteryCapacity"
                    placeholder="Enter Capacity (mAh/Wh)"
                    type="number"
                    value={formData.batteryCapacity}
                    onChange={handleChange}
                  />
                </Grid.Col>
              </Grid>
            </Paper>
          )}

          {/* Conditional Fields - Chemicals */}
          {formData.materialType === 'Chemicals' && (
            <Paper withBorder w={'100%'} m={'md'}>
              <Grid.Col span={12}>
                <Title order={4}>Chemical Details</Title>
              </Grid.Col>
              <Grid mx={'md'}>
                <Grid.Col span={6}>
                  <TextInput
                    label="Item Name"
                    name="chemicalName"
                    placeholder="Enter Chemical Name"
                    value={formData.chemicalName}
                    onChange={handleChange}
                    required
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <Autocomplete
                    label="Goods Type"
                    name="chemicalCategory"
                    placeholder="Select or Enter Goods Type"
                    rightSection={<IconChevronDown size={16} />}
                    data={[
                      'Flammable',
                      'Corrosive',
                      'Toxic',
                      'Oxidizer',
                      'Explosive',
                      'Radioactive',
                      'Other',
                    ]}
                    value={formData.chemicalCategory}
                    onChange={(value) => setFormData({ ...formData, chemicalCategory: value })}
                    required
                  />
                </Grid.Col>
              </Grid>
              <Grid mx={'md'}>
                <Grid.Col span={6}>
                  <TextInput
                    label="CAS Number"
                    name="casNumber"
                    placeholder="Enter CAS Number"
                    value={formData.casNumber}
                    onChange={handleChange}
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <TextInput
                    label="UN Number (If applicable)"
                    name="unNumber"
                    placeholder="Enter UN Number"
                    value={formData.unNumber}
                    onChange={handleChange}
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
                    value={formData.hazardClass}
                    onChange={(value) => setFormData({ ...formData, hazardClass: value })}
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <Textarea
                    label="Chemical Composition"
                    name="chemicalComposition"
                    placeholder="Enter Chemical Composition"
                    value={formData.chemicalComposition}
                    onChange={handleChange}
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
                    value={formData.physicalState}
                    onChange={(value) => setFormData({ ...formData, physicalState: value })}
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <TextInput
                    label="Purity Level (%)"
                    name="purityLevel"
                    placeholder="Enter Purity Level (%)"
                    type="number"
                    value={formData.purityLevel}
                    onChange={handleChange}
                  />
                </Grid.Col>
              </Grid>
              <Grid mx={'md'}>
                <Grid.Col span={6}>
                  <TextInput
                    label="pH Value"
                    name="pHValue"
                    placeholder="Enter pH Value"
                    type="number"
                    value={formData.pHValue}
                    onChange={handleChange}
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <TextInput
                    label="Flash Point (°C/°F)"
                    name="flashPoint"
                    placeholder="Enter Flash Point"
                    type="number"
                    value={formData.flashPoint}
                    onChange={handleChange}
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
                    value={formData.boilingPoint}
                    onChange={handleChange}
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <TextInput
                    label="Melting Point (°C/°F)"
                    name="meltingPoint"
                    placeholder="Enter Melting Point"
                    type="number"
                    value={formData.meltingPoint}
                    onChange={handleChange}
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
                    value={formData.density}
                    onChange={handleChange}
                  />
                </Grid.Col>
              </Grid>
            </Paper>
          )}

          {/* Conditional Fields - Liquids */}
          {formData.materialType === 'Liquids' && (
            <Paper withBorder w={'100%'} m={'md'}>
              <Grid.Col span={12}>
                <Title order={4}>Liquid Details</Title>
              </Grid.Col>
              <Grid mx={'md'}>
                <Grid.Col span={6}>
                  <TextInput
                    label="Item Name"
                    name="liquidName"
                    placeholder="Enter Liquid Name"
                    value={formData.liquidName}
                    onChange={handleChange}
                    required
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <Autocomplete
                    label="Goods Type"
                    name="liquidCategory"
                    placeholder="Select or Enter Goods Type"
                    data={['Water-Based', 'Oil-Based', 'Chemical', 'Alcohol', 'Paint', 'Fuel', 'Other']}
                    rightSection={<IconChevronDown size={16} />}
                    value={formData.liquidCategory}
                    onChange={(value) => setFormData({ ...formData, liquidCategory: value })}
                    required
                  />
                </Grid.Col>
              </Grid>
              <Grid mx={'md'}>
                <Grid.Col span={6}>
                  <TextInput
                    label="Viscosity Level (cP)"
                    name="liquidsviscosityLevel"
                    placeholder="Enter Viscosity Level"
                    type="number"
                    value={formData.liquidsviscosityLevel}
                    onChange={handleChange}
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <TextInput
                    label="Density (g/cm³ or kg/L)"
                    name="liquidsdensity"
                    placeholder="Enter Density"
                    type="number"
                    value={formData.liquidsdensity}
                    onChange={handleChange}
                  />
                </Grid.Col>
              </Grid>
              <Grid mx={'md'}>
                <Grid.Col span={6}>
                  <TextInput
                    label="pH Level"
                    name="liquidspHLevel"
                    placeholder="Enter pH Level"
                    type="number"
                    value={formData.liquidspHLevel}
                    onChange={handleChange}
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <TextInput
                    label="Flash Point (°C/°F) (if applicable)"
                    name="liquidsflashPoint"
                    placeholder="Enter Flash Point"
                    type="number"
                    value={formData.liquidsflashPoint}
                    onChange={handleChange}
                  />
                </Grid.Col>
              </Grid>
              <Grid mx={'md'}>
                <Grid.Col span={6}>
                  <TextInput
                    label="Boiling Point (°C/°F)"
                    name="liquidsboilingPoint"
                    placeholder="Enter Boiling Point"
                    type="number"
                    value={formData.liquidsboilingPoint}
                    onChange={handleChange}
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <TextInput
                    label="Melting/Freezing Point (°C/°F)"
                    name="meltingFreezingPoint"
                    placeholder="Enter Melting/Freezing Point"
                    type="number"
                    value={formData.meltingFreezingPoint}
                    onChange={handleChange}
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
                    value={formData.evaporationRate}
                    onChange={(value) => setFormData({ ...formData, evaporationRate: value })}
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <Autocomplete
                    label="Odor Level"
                    name="odorLevel"
                    placeholder="Select Odor Level"
                    data={['High', 'Medium', 'Low', 'Odorless']}
                    rightSection={<IconChevronDown size={16} />}
                    value={formData.odorLevel}
                    onChange={(value) => setFormData({ ...formData, odorLevel: value })}
                  />
                </Grid.Col>
              </Grid>
            </Paper>
          )}

          {/* Conditional Fields - Solid Materials */}
          {formData.materialType === 'Solid' && (
            <Paper withBorder w={'100%'} m={'md'}>
              <Grid.Col span={12}>
                <Title order={4}>Solid Material Details</Title>
              </Grid.Col>
              <Grid mx={'md'}>
                <Grid.Col span={6}>
                  <TextInput
                    label="Item Name"
                    name="solidMaterialName"
                    placeholder="Enter Material Name"
                    value={formData.solidMaterialName}
                    onChange={handleChange}
                    required
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <Autocomplete
                    label="Goods Type"
                    name="solidMaterialCategory"
                    placeholder="Select or Enter Goods Type"
                    rightSection={<IconChevronDown size={16} />}
                    data={['Metals', 'Minerals', 'Plastics', 'Wood', 'Rubber', 'Textile', 'Glass', 'Stone', 'Other']}
                    value={formData.solidMaterialCategory}
                    onChange={(value) => setFormData({ ...formData, solidMaterialCategory: value })}
                    required
                  />
                </Grid.Col>
              </Grid>
              <Grid mx={'md'}>
                <Grid.Col span={6}>
                  <Autocomplete
                    label="Physical Form"
                    name="physicalForm"
                    placeholder="Select Physical Form"
                    data={['Powder', 'Granules', 'Pellets', 'Blocks', 'Sheets', 'Rods', 'Other']}
                    rightSection={<IconChevronDown size={16} />}
                    value={formData.physicalForm}
                    onChange={(value) => setFormData({ ...formData, physicalForm: value })}
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <TextInput
                    label="Density (g/cm³ or kg/m³)"
                    name="soliddensity"
                    placeholder="Enter Density"
                    type="number"
                    value={formData.soliddensity}
                    onChange={handleChange}
                  />
                </Grid.Col>
              </Grid>
              <Grid mx={'md'}>
                <Grid.Col span={6}>
                  <TextInput
                    label="Melting Point (°C/°F)"
                    name="solidmeltingPoint"
                    placeholder="Enter Melting Point"
                    type="number"
                    value={formData.solidmeltingPoint}
                    onChange={handleChange}
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <TextInput
                    label="Boiling Point (°C/°F) (if applicable)"
                    name="solidboilingPoint"
                    placeholder="Enter Boiling Point"
                    type="number"
                    value={formData.solidboilingPoint}
                    onChange={handleChange}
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
                    value={formData.hardnessLevel}
                    onChange={handleChange}
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <TextInput
                    label="Electrical Conductivity"
                    name="electricalConductivity"
                    placeholder="Enter Electrical Conductivity"
                    value={formData.electricalConductivity}
                    onChange={handleChange}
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
                    value={formData.thermalConductivity}
                    onChange={handleChange}
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <Autocomplete
                    label="Magnetic Properties"
                    name="magneticProperties"
                    placeholder="Select Magnetic Properties"
                    data={['Ferromagnetic', 'Paramagnetic', 'Non-Magnetic']}
                    rightSection={<IconChevronDown size={16} />}
                    value={formData.magneticProperties}
                    onChange={(value) => setFormData({ ...formData, magneticProperties: value })}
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
                    value={formData.corrosionResistance}
                    onChange={(value) => setFormData({ ...formData, corrosionResistance: value })}
                  />
                </Grid.Col>
              </Grid>
            </Paper>
          )}

          {/* Material Category */}
          <Grid.Col span={6}>
            <Autocomplete
              label="Category"
              name="materialCategory"
              placeholder="Select or Enter Material Category"
              data={['Raw Material', 'Finished Goods', 'Semi-Finished', 'Waste']}
              value={formData.materialCategory}
              rightSection={<IconChevronDown size={16} />}
              onChange={(value) => setFormData({ ...formData, materialCategory: value })}
              required
            />
          </Grid.Col>

          {/* Material Condition */}
          <Grid.Col span={6}>
            <Autocomplete
              label="Condition"
              name="materialCondition"
              placeholder="Select or Enter Material Condition"
              data={['New', 'Used', 'Recycled', 'Refurbished', 'Other']}
              rightSection={<IconChevronDown size={16} />}
              value={formData.materialCondition}
              onChange={(value) => setFormData({ ...formData, materialCondition: value })}
              required
            />
          </Grid.Col>

          {/* Material Description */}
          <Grid.Col span={12}>
            <Textarea
              label="Material Description"
              name="materialDescription"
              placeholder="Enter Material Description"
              value={formData.materialDescription}
              onChange={handleChange}
              required
            />
          </Grid.Col>

          {/* Material Quantity */}
          <Grid.Col span={6}>
            <TextInput
              type="number"
              label="Quantity"
              name="materialQuantity"
              placeholder="Enter Material Quantity"
              value={formData.materialQuantity}
              onChange={handleChange}
              required
            />
          </Grid.Col>

          {/* Unit of Measurement */}
          <Grid.Col span={6}>
            <Autocomplete
              label="Unit of Measurement"
              name="unitOfMeasurement"
              placeholder="Select or Enter Unit of Measurement"
              data={['KG', 'LB', 'Liters', 'Pcs']}
              value={formData.unitOfMeasurement}
              onChange={(value) => setFormData({ ...formData, unitOfMeasurement: value })}
              rightSection={<IconChevronDown size={16} />}
            />
          </Grid.Col>

          {/* Material Weight (Per Unit) */}
          <Grid.Col span={6}>
            <TextInput
              type="number"
              label="Weight (Per Unit)"
              name="materialWeight"
              placeholder="Enter Weight"
              value={formData.materialWeight}
              onChange={handleChange}
            />
          </Grid.Col>

          {/* Total Material Weight */}
          <Grid.Col span={6}>
            <TextInput
              type="number"
              label="Total Weight"
              name="totalMaterialWeight"
              placeholder="Enter Total Weight"
              value={formData.totalMaterialWeight}
              onChange={handleChange}
            />
          </Grid.Col>

          {/* Material Dimensions */}
          <Grid.Col span={6}>
            <TextInput
              label="Dimensions (L x W x H)"
              name="materialDimensions"
              placeholder="Enter Dimensions"
              value={formData.materialDimensions}
              onChange={handleChange}
            />
          </Grid.Col>

          {/* Material Packaging Type */}
          <Grid.Col span={6}>
            <Autocomplete
              label="Packaging Type"
              name="materialPackaging"
              placeholder="Select or Enter Packaging"
              data={['Box', 'Crate', 'Barrel', 'Pallet', 'Loose', 'Bag']}
              value={formData.materialPackaging}
              onChange={(value) => setFormData({ ...formData, materialPackaging: value })}
              rightSection={<IconChevronDown size={16} />}
            />
          </Grid.Col>

          {/* Priority */}
          <Grid.Col span={6}>
            <Autocomplete
              label="Priority"
              name="priority"
              placeholder="Select or Enter priority"
              data={['Medium', 'High', 'Low']}
              value={formData.priority}
              onChange={(value) => setFormData({ ...formData, priority: value })}
              rightSection={<IconChevronDown size={16} />}
            />
          </Grid.Col>

          {/* Temperature Requirements */}
          <Grid.Col span={6}>
            <Autocomplete
              label="Temperature Requirements"
              name="temperatureRequirements"
              placeholder="Select or Enter Temperature"
              data={['Normal', 'Refrigerated', 'Frozen', 'Heated', 'Room Temperature']}
              value={formData.temperatureRequirements}
              onChange={(value) => setFormData({ ...formData, temperatureRequirements: value })}
              rightSection={<IconChevronDown size={16} />}
            />
          </Grid.Col>

          {/* Hazardous Material */}
          <Grid.Col span={6}>
            <Radio.Group
              label="Hazardous Material"
              value={formData.hazardousMaterial}
              onChange={(value) => setFormData({ ...formData, hazardousMaterial: value })}
              required
            >
              <Group mt="xs">
                <Radio value="Yes" label="Yes" />
                <Radio value="No" label="No" />
              </Group>
            </Radio.Group>
          </Grid.Col>

          {/* Safety Certifications (File Upload) */}
          <Grid.Col span={6}>
            <FileInput
              label="Safety Certifications (if any)"
              placeholder="Upload Certification"
              value={formData.safetyCertifications}
              onChange={(file) => setFormData({ ...formData, safetyCertifications: file })}
              required={formData.hazardousMaterial === 'Yes'}
              disabled={formData.hazardousMaterial !== 'Yes'}
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <TextInput
              label="Batch Number"
              placeholder="Enter Batch Number"
              name="batchNumber"
              value={formData.batchNumber}
              onChange={handleChange}
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <NumberInput
              label="Cost Price"
              placeholder="Enter Cost Price"
              name="costPrice"
              value={formData.costPrice}
              onChange={(value) => setFormData({ ...formData, costPrice: value })}
              required
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <DatePickerInput
              label="Manufacturing Date"
              placeholder="Select Date"
              name="manufacturingDate"
              value={formData.manufacturingDate ? new Date(formData.manufacturingDate) : null}
              onChange={(date) => setFormData({ ...formData, manufacturingDate: date })}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <DatePickerInput
              label="Expiry Date"
              placeholder="Select Date"
              name="expiryDate"
              value={formData.expiryDate ? new Date(formData.expiryDate) : null}
              onChange={(date) => setFormData({ ...formData, expiryDate: date })}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <NumberInput
              label="Reorder Level"
              placeholder="Enter Minimum Stock Level"
              name="reorderLevel"
              value={formData.reorderLevel}
              onChange={(value) => setFormData({ ...formData, reorderLevel: value })}
            />
          </Grid.Col>

          {/* Storage Details */}
          <Grid.Col span={6}>
            <TextInput
              label="Warehouse Name"
              placeholder="Enter Warehouse Name"
              name="warehouseName"
              value={formData.warehouseName}
              onChange={handleChange}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Bin Location"
              placeholder="Enter Bin Location"
              name="binLocation"
              value={formData.binLocation}
              onChange={handleChange}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Rack Number"
              placeholder="Enter Rack Number"
              name="rackNumber"
              value={formData.rackNumber}
              onChange={handleChange}
              required
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Aisle"
              placeholder="Enter Aisle Number"
              name="aisle"
              value={formData.aisle}
              onChange={handleChange}
              required
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Zone Type"
              placeholder="e.g., Cold, Hazardous"
              name="zoneType"
              value={formData.zoneType}
              onChange={handleChange}
              required
            />
          </Grid.Col>

          {/* Supplier Details */}
          <Grid.Col span={6}>
            <TextInput
              label="Supplier Name"
              placeholder="Enter Supplier Name"
              name="supplierName"
              value={formData.supplierName}
              onChange={handleChange}
              required
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Supplier Contact"
              placeholder="Enter Contact Details"
              name="supplierContact"
              value={formData.supplierContact}
              onChange={handleChange}
              required
            />
          </Grid.Col>
          <Grid.Col span={12}>
            <TextInput
              label="Purchase Order Number"
              placeholder="Enter PO Number"
              name="purchaseOrderNumber"
              value={formData.purchaseOrderNumber}
              onChange={handleChange}
              required
            />
          </Grid.Col>
        </Grid>

        {/* Buttons */}
        <div style={{ marginTop: 20, textAlign: 'right' }}>
          <Button variant="default" onClick={close} style={{ marginRight: 10 }}>
            Cancel
          </Button>
          <Button color="blue" onClick={handleSubmit} loading={loading}>
            Add Product
          </Button>
        </div>
      </Modal>

      {/* Open Modal Button */}
      <Button onClick={open}>Add Product</Button>
    </>
  );
};

export default AddProduct;