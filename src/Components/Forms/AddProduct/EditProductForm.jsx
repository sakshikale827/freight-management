import React, { useState } from 'react';
import { Modal, Button, TextInput, Grid, NumberInput, Textarea, Autocomplete, Paper, Title, Radio, Group, FileInput } from '@mantine/core';
import { DatePickerInput } from '@mantine/dates';
import { IconChevronDown } from '@tabler/icons-react';
import { showNotification } from '@mantine/notifications';
import '@mantine/dates/styles.css';

const EditProduct = ({ productData, setFormData, onSave, onCancel, update }) => {
  // Initialize form state with productData
  console.log("product dat :", productData);
  console.log("product dat :", productData.type);
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [formData, setLocalFormData] = useState({
    productName: productData?.name || '',
    condition: productData.condition || 'New', // fallback value if needed
    // createdByUserId: 9,
    materialType: productData?.type || '',
    materialCategory: productData?.category || '',
    materialCondition: productData?.condition || '',
    materialDescription: productData?.description || '',
    materialQuantity: productData?.quantity || '',
    unitOfMeasurement: productData?.unit || '',
    materialWeight: productData?.weightPerUnit || '',
    totalMaterialWeight: productData?.weight || '',
    materialDimensions: productData?.dimensions || '',
    materialPackaging: productData?.packagingType || '',
    priority: productData?.priority || '',
    temperatureRequirements: productData?.temperatureRequirements || '',
    hazardousMaterial: productData?.hazardousMaterial ? 'Yes' : 'No',
    safetyCertifications: null, // File input doesn't prefill
    batchNumber: productData?.batchNumber || '',
    costPrice: productData?.costPrice || '',
    manufacturingDate: productData?.manufacturingDate || '',
    expiryDate: productData?.expiryDate || '',
    reorderLevel: productData?.reorderLevel || '',
    warehouseName: productData?.warehouse || '',
    binLocation: productData?.binLocation || '',
    rackNumber: productData?.rackNumber || '',
    aisle: productData?.aisle || '',
    zoneType: productData?.zoneType || '',
    supplierName: productData?.supplierName || '',
    supplierContact: productData?.supplierContact || '',
    purchaseOrderNumber: productData?.poNumber || '',
    description: productData?.description || '',
    fragileDetails: productData?.fragileDetails || {
      itemName: '',
      goodsType: '',
      materialSensitivity: '',
      breakageRiskLevel: '',
    },
    perishableDetails: productData?.perishableDetails || {
      itemName: '',
      goodsType: " ",
      expirationDate: "",
      shelfLifeDays: '',
      storageConditionRequired: '',
      sensitivityLevel: '',
    },
    electronicsDetails: productData?.electronicsDetails || {
      itemName: '',
      goodsType: '',
      brandName: '',
      modelNumber: '',
      serialNumber: '',
      powerRequirement: '',
      batteryType: '',
      batteryCapacity: '',
    },
    chemicalDetails: productData?.chemicalDetails || {
      itemName: '',
      goodsType: '',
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
    },
    liquidProductDetails: productData?.liquidProductDetails || {
      itemName: '',
      goodsType: '',
      viscosityLevel: '',
      density: '',
      pHLevel: '',
      flashPoint: '',
      boilingPoint: '',
      meltingFreezingPoint: '',
      evaporationRate: '',
      odorLevel: '',
    },
    solidDetails: productData?.solidDetails || {
      itemName: '',
      goodsType: '',
      physicalForm: '',
      density: '',
      meltingPoint: '',
      boilingPoint: '',
      hardnessLevel: '',
      electricalConductivity: '',
      thermalConductivity: '',
      magneticProperties: '',
      corrosionResistance: '',
    },
    email: '', // Added email field
    otp: '',   // Added OTP field
  });

  const [loading, setLoading] = useState(false);
  // Reset nested fields based on materialType
  const resetNestedFields = (materialType) => {
    const defaultFields = {
      fragileDetails: { itemName: '', goodsType: '', materialSensitivity: '', breakageRiskLevel: '' },
      perishableDetails: { itemName: '', goodsType: '', expirationDate: '', shelfLifeDays: '', storageConditionRequired: '', sensitivityLevel: '' },
      electronicsDetails: { itemName: '', goodsType: '', brandName: '', modelNumber: '', serialNumber: '', powerRequirement: '', batteryType: '', batteryCapacity: '' },
      chemicalDetails: { itemName: '', goodsType: '', casNumber: '', unNumber: '', hazardClass: '', chemicalComposition: '', physicalState: '', purityLevel: '', pHValue: '', flashPoint: '', boilingPoint: '', meltingPoint: '', density: '' },
      liquidProductDetails: { itemName: '', goodsType: '', viscosityLevel: '', density: '', pHLevel: '', flashPoint: '', boilingPoint: '', meltingFreezingPoint: '', evaporationRate: '', odorLevel: '' },
      solidDetails: { itemName: '', goodsType: '', physicalForm: '', density: '', meltingPoint: '', boilingPoint: '', hardnessLevel: '', electricalConductivity: '', thermalConductivity: '', magneticProperties: '', corrosionResistance: '' },
    };
    return {
      ...formData,
      [materialType.toLowerCase() + 'Details']: defaultFields[materialType.toLowerCase() + 'Details'],
    };
  };

  const handleMaterialTypeChange = (value) => {
    setLocalFormData((prev) => ({
      ...prev,
      materialType: value,
      ...resetNestedFields(value),
    }));
    setFormData((prev) => ({
      ...prev,
      materialType: value,
      ...resetNestedFields(value),
    }));
  };
  // Handle input changes, including nested fields
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.includes(".")) {
      const [parent, child] = name.split(".");
      setLocalFormData((prev) => ({
        ...prev,
        [parent]: { ...prev[parent], [child]: value },
      }));
      setFormData((prev) => ({
        ...prev,
        [parent]: { ...prev[parent], [child]: value },
      }));
    } else {
      setLocalFormData((prev) => ({ ...prev, [name]: value }));
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const sendOtp = async () => {
    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      showNotification({
        title: 'Error',
        message: 'Please enter a valid email address',
        color: 'red',
      });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`http://localhost:9090/user/send-otp?email=${encodeURIComponent(formData.email)}`, {
        method: 'POST',
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to send OTP');
      }

      setOtpSent(true);
      showNotification({
        title: 'Success',
        message: 'OTP sent to your email!',
        color: 'green',
      });
    } catch (error) {
      showNotification({
        title: 'Error',
        message: error.message || 'Failed to send OTP',
        color: 'red',
      });
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async () => {
    if (!formData.otp || !/^\d{6}$/.test(formData.otp)) {
      showNotification({
        title: 'Error',
        message: 'Please enter a valid 6-digit OTP',
        color: 'red',
      });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
        `http://localhost:9090/user/verify-otp?email=${encodeURIComponent(formData.email)}&otp=${encodeURIComponent(formData.otp)}`,
        {
          method: 'POST',
        }
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Invalid OTP');
      }

      setOtpVerified(true);
      showNotification({
        title: 'Success',
        message: 'OTP verified successfully!',
        color: 'green',
      });
    } catch (error) {
      showNotification({
        title: 'Error',
        message: error.message || 'Invalid OTP',
        color: 'red',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!otpVerified) {
      showNotification({
        title: 'Error',
        message: 'Please verify OTP before submitting',
        color: 'red',
      });
      return;
    }
    setLoading(true);

    try {
      // Base payload for API
      const payload = {
        materialName: formData.productName,
        type: formData.materialType,
        productCategory: formData.materialCategory,
        condition: formData.condition,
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
        safetyCertificationUrl: formData.safetyCertifications
          ? URL.createObjectURL(formData.safetyCertifications)
          : productData?.safetyCertificationUrl || '',
        batchNumber: formData.batchNumber,
        costPrice: parseFloat(formData.costPrice) || 0,
        manufacturingDate: formData.manufacturingDate
          ? new Date(formData.manufacturingDate).toISOString().split('T')[0]
          : '',
        expiryDate: formData.expiryDate
          ? new Date(formData.expiryDate).toISOString().split('T')[0]
          : '',
        reorderLevel: parseInt(formData.reorderLevel) || 0,
        warehouseName: formData.warehouseName,
        binLocation: formData.binLocation,
        rackNumber: formData.rackNumber,
        aisle: formData.aisle,
        zoneType: formData.zoneType,
        supplierName: formData.supplierName,
        supplierContact: formData.supplierContact,
        purchaseOrderNumber: formData.purchaseOrderNumber,
        warehouseId: productData?.warehouseId || 1,
      };

      // Add all material-specific details
      const materialTypeHandlers = {
        Solid: () => ({
          solidDetails: {
            itemName: formData.solidDetails.itemName || productData?.solidDetails?.itemName || '',
            goodsType: formData.solidDetails.goodsType || productData?.solidDetails?.goodsType || '',
            physicalForm: formData.solidDetails.physicalForm || productData?.solidDetails?.physicalForm || '',
            density: parseFloat(formData.solidDetails.density) || productData?.solidDetails?.density || 0,
            meltingPoint: parseFloat(formData.solidDetails.meltingPoint) || productData?.solidDetails?.meltingPoint || 0,
            boilingPoint: parseFloat(formData.solidDetails.boilingPoint) || productData?.solidDetails?.boilingPoint || 0,
            hardnessLevel: parseFloat(formData.solidDetails.hardnessLevel) || productData?.solidDetails?.hardnessLevel || 0,
            electricalConductivity: formData.solidDetails.electricalConductivity || productData?.solidDetails?.electricalConductivity || '',
            thermalConductivity: parseFloat(formData.solidDetails.thermalConductivity) || productData?.solidDetails?.thermalConductivity || 0,
            magneticProperties: formData.solidDetails.magneticProperties || productData?.solidDetails?.magneticProperties || '',
            corrosionResistance: formData.solidDetails.corrosionResistance || productData?.solidDetails?.corrosionResistance || '',
          },
        }),
        Fragile: () => ({
          fragileDetails: {
            itemName: formData.fragileDetails.itemName || productData?.fragileDetails?.itemName || '',
            goodsType: formData.fragileDetails.goodsType || productData?.fragileDetails?.goodsType || '',
            materialSensitivity: formData.fragileDetails.materialSensitivity || productData?.fragileDetails?.materialSensitivity || '',
            breakageRiskLevel: formData.fragileDetails.breakageRiskLevel || productData?.fragileDetails?.breakageRiskLevel || '',
          },
        }),
        Perishable: () => ({
          perishableDetails: {
            itemName: formData.perishableDetails.itemName || productData?.perishableDetails?.itemName || '',
            goodsType: formData.perishableDetails.goodsType || productData?.perishableDetails?.goodsType || '',
            expirationDate: formData.perishableDetails.expirationDate || productData?.perishableDetails?.expirationDate || '',
            shelfLife: parseInt(formData.perishableDetails.shelfLifeDays) || productData?.perishableDetails?.shelfLifeDays || 0,
            storageConditionRequired: formData.perishableDetails.storageConditionRequired || productData?.perishableDetails?.storageConditionRequired || '',
            sensitivityLevel: formData.perishableDetails.sensitivityLevel || productData?.perishableDetails?.sensitivityLevel || '',
          },
        }),
        Electronics: () => ({
          electronicsDetails: {
            itemName: formData.electronicsDetails.itemName || productData?.electronicsDetails?.itemName || '',
            goodsType: formData.electronicsDetails.goodsType || productData?.electronicsDetails?.goodsType || '',
            brandName: formData.electronicsDetails.brandName || productData?.electronicsDetails?.brandName || '',
            modelNumber: formData.electronicsDetails.modelNumber || productData?.electronicsDetails?.modelNumber || '',
            serialNumber: formData.electronicsDetails.serialNumber || productData?.electronicsDetails?.serialNumber || '',
            powerRequirement: parseFloat(formData.electronicsDetails.powerRequirement) || productData?.electronicsDetails?.powerRequirement || 0,
            batteryType: formData.electronicsDetails.batteryType || productData?.electronicsDetails?.batteryType || '',
            batteryCapacity: parseFloat(formData.electronicsDetails.batteryCapacity) || productData?.electronicsDetails?.batteryCapacity || 0,
          },
        }),
        Chemicals: () => ({
          chemicalDetails: {
            itemName: formData.chemicalDetails.itemName || productData?.chemicalDetails?.itemName || '',
            goodsType: formData.chemicalDetails.goodsType || productData?.chemicalDetails?.goodsType || '',
            casNumber: formData.chemicalDetails.casNumber || productData?.chemicalDetails?.casNumber || '',
            unNumber: formData.chemicalDetails.unNumber || productData?.chemicalDetails?.unNumber || '',
            hazardClass: formData.chemicalDetails.hazardClass || productData?.chemicalDetails?.hazardClass || '',
            chemicalComposition: formData.chemicalDetails.chemicalComposition || productData?.chemicalDetails?.chemicalComposition || '',
            physicalState: formData.chemicalDetails.physicalState || productData?.chemicalDetails?.physicalState || '',
            purityLevel: parseFloat(formData.chemicalDetails.purityLevel) || productData?.chemicalDetails?.purityLevel || 0,
            pHValue: parseFloat(formData.chemicalDetails.pHValue) || productData?.chemicalDetails?.pHValue || 0,
            flashPoint: parseFloat(formData.chemicalDetails.flashPoint) || productData?.chemicalDetails?.flashPoint || 0,
            boilingPoint: parseFloat(formData.chemicalDetails.boilingPoint) || productData?.chemicalDetails?.boilingPoint || 0,
            meltingPoint: parseFloat(formData.chemicalDetails.meltingPoint) || productData?.chemicalDetails?.meltingPoint || 0,
            density: parseFloat(formData.chemicalDetails.density) || productData?.chemicalDetails?.density || 0,
          },
        }),
        Liquids: () => ({
          liquidProductDetails: {
            itemName: formData.liquidProductDetails.itemName || productData?.liquidProductDetails?.itemName || '',
            goodsType: formData.liquidProductDetails.goodsType || productData?.liquidProductDetails?.goodsType || '',
            viscosityLevel: parseFloat(formData.liquidProductDetails.viscosityLevel) || productData?.liquidProductDetails?.viscosityLevel || 0,
            density: parseFloat(formData.liquidProductDetails.density) || productData?.liquidProductDetails?.density || 0,
            pHLevel: parseFloat(formData.liquidProductDetails.pHLevel) || productData?.liquidProductDetails?.pHLevel || 0,
            flashPoint: parseFloat(formData.liquidProductDetails.flashPoint) || productData?.liquidProductDetails?.flashPoint || 0,
            boilingPoint: parseFloat(formData.liquidProductDetails.boilingPoint) || productData?.liquidProductDetails?.boilingPoint || 0,
            meltingFreezingPoint: parseFloat(formData.liquidProductDetails.meltingFreezingPoint) || productData?.liquidProductDetails?.meltingFreezingPoint || 0,
            evaporationRate: formData.liquidProductDetails.evaporationRate || productData?.liquidProductDetails?.evaporationRate || '',
            odorLevel: formData.liquidProductDetails.odorLevel || productData?.liquidProductDetails?.odorLevel || '',
          },
        }),
      };

      // Merge all material-specific details into the payload
      Object.keys(materialTypeHandlers).forEach((type) => {
        Object.assign(payload, materialTypeHandlers[type]());
      });

      // Log payload for debugging
      console.log('Payload:', JSON.stringify(payload, null, 2));

      // API call to update product
      const response = await fetch(`http://localhost:9090/warehouse/products/${productData.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `Failed to update product (Status: ${response.status})`);
      }

      // Update local state
      setFormData({
        ...productData,
        name: formData.productName,
        type: formData.materialType,
        productCategory: formData.materialCategory,
        condition: formData.condition,
        description: formData.materialDescription,
        quantity: parseInt(formData.materialQuantity) || 0,
        unit: formData.unitOfMeasurement,
        weight: parseFloat(formData.totalMaterialWeight) || 0,
        costPrice: parseFloat(formData.costPrice) || 0,
        manufacturingDate: formData.manufacturingDate,
        expiryDate: formData.expiryDate,
        reorderLevel: parseInt(formData.reorderLevel) || 0,
        warehouse: formData.warehouseName,
        binLocation: formData.binLocation,
        rackNumber: formData.rackNumber,
        aisle: formData.aisle,
        zoneType: formData.zoneType,
        supplierName: formData.supplierName,
        supplierContact: formData.supplierContact,
        poNumber: formData.purchaseOrderNumber,
        // Merge all material-specific details
        ...Object.keys(materialTypeHandlers).reduce((acc, type) => ({
          ...acc,
          ...materialTypeHandlers[type](),
        }), {}),
      });

      showNotification({
        title: 'Success',
        message: 'Product updated successfully!',
        color: 'green',
      });
      update();
      onSave();
    } catch (error) {
      showNotification({
        title: 'Error',
        message: error.message || 'Failed to update product',
        color: 'red',
      });
    } finally {
      setLoading(false);
    }
  };
  return (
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
          data={['Fragile', 'Perishable', 'Electronics', 'Chemicals', 'Liquid', 'Solid']}
          value={formData.materialType}
          defaultValue={formData.materialType}
          onChange={handleMaterialTypeChange}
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
                name="fragileDetails.itemName"
                placeholder="Enter Item Name"
                value={formData.fragileDetails.itemName}
                onChange={handleChange}
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <Autocomplete
                label="Goods Type"
                name="fragileDetails.goodsType"
                placeholder="Select or Enter Goods Type"
                data={['Glass', 'Ceramic', 'Electronics', 'Artwork', 'Medical Equipment']}
                rightSection={<IconChevronDown size={16} />}
                value={formData.fragileDetails.goodsType}
                onChange={(value) => handleChange({ target: { name: 'fragileDetails.goodsType', value } })}
                required
              />
            </Grid.Col>
          </Grid>
          <Grid mx={'md'} mb={'md'}>
            <Grid.Col span={6}>
              <Autocomplete
                label="Material Sensitivity"
                name="fragileDetails.materialSensitivity"
                placeholder="Select or Enter Sensitivity"
                data={['High', 'Medium', 'Low']}
                rightSection={<IconChevronDown size={16} />}
                value={formData.fragileDetails.materialSensitivity}
                onChange={(value) => handleChange({ target: { name: 'fragileDetails.materialSensitivity', value } })}
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <Autocomplete
                label="Breakage Risk Level"
                name="fragileDetails.breakageRiskLevel"
                placeholder="Select Risk Level"
                data={['Very High', 'High', 'Medium', 'Low']}
                rightSection={<IconChevronDown size={16} />}
                value={formData.fragileDetails.breakageRiskLevel}
                onChange={(value) => handleChange({ target: { name: 'fragileDetails.breakageRiskLevel', value } })}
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
                name="perishableDetails.itemName"
                placeholder="Enter Item Name"
                value={formData.perishableDetails.itemName}
                onChange={handleChange}
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <Autocomplete
                label="Goods Type"
                name="perishableDetails.goodsType"
                placeholder="Select or Enter Goods Type"
                rightSection={<IconChevronDown size={16} />}
                data={['Food', 'Dairy', 'Meat', 'Seafood', 'Fruits/Vegetables', 'Flowers', 'Pharmaceuticals', 'Other']}
                value={formData.perishableDetails.goodsType}
                onChange={(value) => handleChange({ target: { name: 'perishableDetails.goodsType', value } })}
                required
              />
            </Grid.Col>
          </Grid>
          <Grid mx={'md'}>
            <Grid.Col span={6}>
              <TextInput
                type="date"
                label="Expiration Date"
                name="perishableDetails.expirationDate"
                value={formData.perishableDetails.expirationDate}
                onChange={handleChange}
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                type="number"
                label="Shelf Life (in Days)"
                name="perishableDetails.shelfLifeDays"
                placeholder="Enter Shelf Life"
                value={formData.perishableDetails.shelfLifeDays}
                onChange={handleChange}
              />
            </Grid.Col>
          </Grid>
          <Grid mx={'md'} mb={'md'}>
            <Grid.Col span={6}>
              <Autocomplete
                label="Storage Condition Required"
                name="perishableDetails.storageConditionRequired"
                placeholder="Select or Enter Condition"
                data={['Refrigerated', 'Frozen', 'Temperature-Controlled', 'Room Temperature']}
                rightSection={<IconChevronDown size={16} />}
                value={formData.perishableDetails.storageConditionRequired}
                onChange={(value) => handleChange({ target: { name: 'perishableDetails.storageConditionRequired', value } })}
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <Autocomplete
                label="Sensitivity Level"
                name="perishableDetails.sensitivityLevel"
                placeholder="Select or Enter Sensitivity"
                data={['High', 'Medium', 'Low']}
                rightSection={<IconChevronDown size={16} />}
                value={formData.perishableDetails.sensitivityLevel}
                onChange={(value) => handleChange({ target: { name: 'perishableDetails.sensitivityLevel', value } })}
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
                name="electronicsDetails.itemName"
                placeholder="Enter Item Name"
                value={formData.electronicsDetails.itemName}
                onChange={handleChange}
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <Autocomplete
                label="Goods Type"
                name="electronicsDetails.goodsType"
                placeholder="Select or Enter Goods Type"
                rightSection={<IconChevronDown size={16} />}
                data={['Mobile Devices', 'Laptops', 'Home Appliances', 'Industrial Equipment', 'Medical Devices', 'Other']}
                value={formData.electronicsDetails.goodsType}
                onChange={(value) => handleChange({ target: { name: 'electronicsDetails.goodsType', value } })}
                required
              />
            </Grid.Col>
          </Grid>
          <Grid mx={'md'}>
            <Grid.Col span={6}>
              <TextInput
                label="Brand/Manufacturer Name"
                name="electronicsDetails.brandName"
                placeholder="Enter Brand Name"
                value={formData.electronicsDetails.brandName}
                onChange={handleChange}
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Model Number"
                name="electronicsDetails.modelNumber"
                placeholder="Enter Model Number"
                value={formData.electronicsDetails.modelNumber}
                onChange={handleChange}
              />
            </Grid.Col>
          </Grid>
          <Grid mx={'md'}>
            <Grid.Col span={6}>
              <TextInput
                label="Serial Number"
                name="electronicsDetails.serialNumber"
                placeholder="Enter Serial Number"
                value={formData.electronicsDetails.serialNumber}
                onChange={handleChange}
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Power Requirement (Voltage & Wattage)"
                name="electronicsDetails.powerRequirement"
                placeholder="Enter Voltage & Wattage"
                type="number"
                value={formData.electronicsDetails.powerRequirement}
                onChange={handleChange}
              />
            </Grid.Col>
          </Grid>
          <Grid mx={'md'} mb={'md'}>
            <Grid.Col span={6}>
              <Autocomplete
                label="Battery Type (if applicable)"
                name="electronicsDetails.batteryType"
                placeholder="Select Battery Type"
                data={['Lithium-Ion', 'Lead-Acid', 'NiMH', 'Other']}
                rightSection={<IconChevronDown size={16} />}
                value={formData.electronicsDetails.batteryType}
                onChange={(value) => handleChange({ target: { name: 'electronicsDetails.batteryType', value } })}
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Battery Capacity (mAh/Wh)"
                name="electronicsDetails.batteryCapacity"
                placeholder="Enter Capacity (mAh/Wh)"
                type="number"
                value={formData.electronicsDetails.batteryCapacity}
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
                name="chemicalDetails.itemName"
                placeholder="Enter Chemical Name"
                value={formData.chemicalDetails.itemName}
                onChange={handleChange}
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <Autocomplete
                label="Goods Type"
                name="chemicalDetails.goodsType"
                placeholder="Select or Enter Goods Type"
                rightSection={<IconChevronDown size={16} />}
                data={['Flammable', 'Corrosive', 'Toxic', 'Oxidizer', 'Explosive', 'Radioactive', 'Other']}
                value={formData.chemicalDetails.goodsType}
                onChange={(value) => handleChange({ target: { name: 'chemicalDetails.goodsType', value } })}
                required
              />
            </Grid.Col>
          </Grid>
          <Grid mx={'md'}>
            <Grid.Col span={6}>
              <TextInput
                label="CAS Number"
                name="chemicalDetails.casNumber"
                placeholder="Enter CAS Number"
                value={formData.chemicalDetails.casNumber}
                onChange={handleChange}
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="UN Number (If applicable)"
                name="chemicalDetails.unNumber"
                placeholder="Enter UN Number"
                value={formData.chemicalDetails.unNumber}
                onChange={handleChange}
              />
            </Grid.Col>
          </Grid>
          <Grid mx={'md'}>
            <Grid.Col span={6}>
              <Autocomplete
                label="Hazard Class"
                name="chemicalDetails.hazardClass"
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
                value={formData.chemicalDetails.hazardClass}
                onChange={(value) => handleChange({ target: { name: 'chemicalDetails.hazardClass', value } })}
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <Textarea
                label="Chemical Composition"
                name="chemicalDetails.chemicalComposition"
                placeholder="Enter Chemical Composition"
                value={formData.chemicalDetails.chemicalComposition}
                onChange={handleChange}
              />
            </Grid.Col>
          </Grid>
          <Grid mx={'md'}>
            <Grid.Col span={6}>
              <Autocomplete
                label="Physical State"
                name="chemicalDetails.physicalState"
                placeholder="Select Physical State"
                data={['Solid', 'Liquid', 'Gas']}
                rightSection={<IconChevronDown size={16} />}
                value={formData.chemicalDetails.physicalState}
                onChange={(value) => handleChange({ target: { name: 'chemicalDetails.physicalState', value } })}
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Purity Level (%)"
                name="chemicalDetails.purityLevel"
                placeholder="Enter Purity Level (%)"
                type="number"
                value={formData.chemicalDetails.purityLevel}
                onChange={handleChange}
              />
            </Grid.Col>
          </Grid>
          <Grid mx={'md'}>
            <Grid.Col span={6}>
              <TextInput
                label="pH Value"
                name="chemicalDetails.pHValue"
                placeholder="Enter pH Value"
                type="number"
                value={formData.chemicalDetails.pHValue}
                onChange={handleChange}
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Flash Point (°C/°F)"
                name="chemicalDetails.flashPoint"
                placeholder="Enter Flash Point"
                type="number"
                value={formData.chemicalDetails.flashPoint}
                onChange={handleChange}
              />
            </Grid.Col>
          </Grid>
          <Grid mx={'md'}>
            <Grid.Col span={6}>
              <TextInput
                label="Boiling Point (°C/°F)"
                name="chemicalDetails.boilingPoint"
                placeholder="Enter Boiling Point"
                type="number"
                value={formData.chemicalDetails.boilingPoint}
                onChange={handleChange}
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Melting Point (°C/°F)"
                name="chemicalDetails.meltingPoint"
                placeholder="Enter Melting Point"
                type="number"
                value={formData.chemicalDetails.meltingPoint}
                onChange={handleChange}
              />
            </Grid.Col>
          </Grid>
          <Grid mx={'md'} mb={'md'}>
            <Grid.Col span={6}>
              <TextInput
                label="Density (g/cm³)"
                name="chemicalDetails.density"
                placeholder="Enter Density"
                type="number"
                value={formData.chemicalDetails.density}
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
                name="liquidProductDetails.itemName"
                placeholder="Enter Liquid Name"
                value={formData.liquidProductDetails.itemName}
                onChange={handleChange}
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <Autocomplete
                label="Goods Type"
                name="liquidProductDetails.goodsType"
                placeholder="Select or Enter Goods Type"
                data={['Water-Based', 'Oil-Based', 'Chemical', 'Alcohol', 'Paint', 'Fuel', 'Other']}
                rightSection={<IconChevronDown size={16} />}
                value={formData.liquidProductDetails.goodsType}
                onChange={(value) => handleChange({ target: { name: 'liquidProductDetails.goodsType', value } })}
                required
              />
            </Grid.Col>
          </Grid>
          <Grid mx={'md'}>
            <Grid.Col span={6}>
              <TextInput
                label="Viscosity Level (cP)"
                name="liquidProductDetails.viscosityLevel"
                placeholder="Enter Viscosity Level"
                type="number"
                value={formData.liquidProductDetails.viscosityLevel}
                onChange={handleChange}
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Density (g/cm³ or kg/L)"
                name="liquidProductDetails.density"
                placeholder="Enter Density"
                type="number"
                value={formData.liquidProductDetails.density}
                onChange={handleChange}
              />
            </Grid.Col>
          </Grid>
          <Grid mx={'md'}>
            <Grid.Col span={6}>
              <TextInput
                label="pH Level"
                name="liquidProductDetails.pHLevel"
                placeholder="Enter pH Level"
                type="number"
                value={formData.liquidProductDetails.pHLevel}
                onChange={handleChange}
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Flash Point (°C/°F) (if applicable)"
                name="liquidProductDetails.flashPoint"
                placeholder="Enter Flash Point"
                type="number"
                value={formData.liquidProductDetails.flashPoint}
                onChange={handleChange}
              />
            </Grid.Col>
          </Grid>
          <Grid mx={'md'}>
            <Grid.Col span={6}>
              <TextInput
                label="Boiling Point (°C/°F)"
                name="liquidProductDetails.boilingPoint"
                placeholder="Enter Boiling Point"
                type="number"
                value={formData.liquidProductDetails.boilingPoint}
                onChange={handleChange}
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Melting/Freezing Point (°C/°F)"
                name="liquidProductDetails.meltingFreezingPoint"
                placeholder="Enter Melting/Freezing Point"
                type="number"
                value={formData.liquidProductDetails.meltingFreezingPoint}
                onChange={handleChange}
              />
            </Grid.Col>
          </Grid>
          <Grid mx={'md'} mb={'md'}>
            <Grid.Col span={6}>
              <Autocomplete
                label="Evaporation Rate"
                name="liquidProductDetails.evaporationRate"
                placeholder="Select Evaporation Rate"
                data={['Fast', 'Medium', 'Slow']}
                rightSection={<IconChevronDown size={16} />}
                value={formData.liquidProductDetails.evaporationRate}
                onChange={(value) => handleChange({ target: { name: 'liquidProductDetails.evaporationRate', value } })}
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <Autocomplete
                label="Odor Level"
                name="liquidProductDetails.odorLevel"
                placeholder="Select Odor Level"
                data={['High', 'Medium', 'Low', 'Odorless']}
                rightSection={<IconChevronDown size={16} />}
                value={formData.liquidProductDetails.odorLevel}
                onChange={(value) => handleChange({ target: { name: 'liquidProductDetails.odorLevel', value } })}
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
                name="solidDetails.itemName"
                placeholder="Enter Material Name"
                value={formData.solidDetails.itemName}
                onChange={handleChange}
                required
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <Autocomplete
                label="Goods Type"
                name="solidDetails.goodsType"
                placeholder="Select or Enter Goods Type"
                rightSection={<IconChevronDown size={16} />}
                data={['Metals', 'Minerals', 'Plastics', 'Wood', 'Rubber', 'Textile', 'Glass', 'Stone', 'Other']}
                value={formData.solidDetails.goodsType}
                onChange={(value) => handleChange({ target: { name: 'solidDetails.goodsType', value } })}
                required
              />
            </Grid.Col>
          </Grid>
          <Grid mx={'md'}>
            <Grid.Col span={6}>
              <Autocomplete
                label="Physical Form"
                name="solidDetails.physicalForm"
                placeholder="Select Physical Form"
                data={['Powder', 'Granules', 'Pellets', 'Blocks', 'Sheets', 'Rods', 'Other']}
                rightSection={<IconChevronDown size={16} />}
                value={formData.solidDetails.physicalForm}
                onChange={(value) => handleChange({ target: { name: 'solidDetails.physicalForm', value } })}
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Density (g/cm³ or kg/m³)"
                name="solidDetails.density"
                placeholder="Enter Density"
                type="number"
                value={formData.solidDetails.density}
                onChange={handleChange}
              />
            </Grid.Col>
          </Grid>
          <Grid mx={'md'}>
            <Grid.Col span={6}>
              <TextInput
                label="Melting Point (°C/°F)"
                name="solidDetails.meltingPoint"
                placeholder="Enter Melting Point"
                type="number"
                value={formData.solidDetails.meltingPoint}
                onChange={handleChange}
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Boiling Point (°C/°F) (if applicable)"
                name="solidDetails.boilingPoint"
                placeholder="Enter Boiling Point"
                type="number"
                value={formData.solidDetails.boilingPoint}
                onChange={handleChange}
              />
            </Grid.Col>
          </Grid>
          <Grid mx={'md'}>
            <Grid.Col span={6}>
              <TextInput
                label="Hardness Level (Mohs Scale)"
                name="solidDetails.hardnessLevel"
                placeholder="Enter Hardness Level"
                type="number"
                value={formData.solidDetails.hardnessLevel}
                onChange={handleChange}
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <TextInput
                label="Electrical Conductivity"
                name="solidDetails.electricalConductivity"
                placeholder="Enter Electrical Conductivity"
                value={formData.solidDetails.electricalConductivity}
                onChange={handleChange}
              />
            </Grid.Col>
          </Grid>
          <Grid mx={'md'}>
            <Grid.Col span={6}>
              <TextInput
                label="Thermal Conductivity (W/m·K)"
                name="solidDetails.thermalConductivity"
                placeholder="Enter Thermal Conductivity"
                type="number"
                value={formData.solidDetails.thermalConductivity}
                onChange={handleChange}
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <Autocomplete
                label="Magnetic Properties"
                name="solidDetails.magneticProperties"
                placeholder="Select Magnetic Properties"
                data={['Ferromagnetic', 'Paramagnetic', 'Non-Magnetic']}
                rightSection={<IconChevronDown size={16} />}
                value={formData.solidDetails.magneticProperties}
                onChange={(value) => handleChange({ target: { name: 'solidDetails.magneticProperties', value } })}
              />
            </Grid.Col>
          </Grid>
          <Grid mx={'md'} mb={'md'}>
            <Grid.Col span={6}>
              <Autocomplete
                label="Corrosion Resistance"
                name="solidDetails.corrosionResistance"
                placeholder="Select Corrosion Resistance Level"
                data={['High', 'Medium', 'Low']}
                rightSection={<IconChevronDown size={16} />}
                value={formData.solidDetails.corrosionResistance}
                onChange={(value) => handleChange({ target: { name: 'solidDetails.corrosionResistance', value } })}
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
          onChange={(value) => handleChange('materialCategory', value)}
          rightSection={<IconChevronDown size={16} />}
          required
        />
      </Grid.Col>

      {/* Material Condition */}
      <Grid.Col span={6}>
        <Autocomplete
          label="Condition"
          name="condition"
          placeholder="Select or Enter Material Condition"
          data={['New', 'Used', 'Recycled', 'Refurbished', 'Other']}
          rightSection={<IconChevronDown size={16} />}
          value={formData.condition}
          onChange={(value) => setLocalFormData({ ...formData, condition: value })}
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
        <NumberInput
          label="Quantity"
          name="materialQuantity"
          placeholder="Enter Material Quantity"
          value={formData.materialQuantity}
          onChange={(value) => setLocalFormData({ ...formData, materialQuantity: value })}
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
          onChange={(value) => setLocalFormData({ ...formData, unitOfMeasurement: value })}
          rightSection={<IconChevronDown size={16} />}
        />
      </Grid.Col>

      {/* Material Weight (Per Unit) */}
      <Grid.Col span={6}>
        <NumberInput
          label="Weight (Per Unit)"
          name="materialWeight"
          placeholder="Enter Weight"
          value={formData.materialWeight}
          onChange={(value) => setLocalFormData({ ...formData, materialWeight: value })}
        />
      </Grid.Col>

      {/* Total Material Weight */}
      <Grid.Col span={6}>
        <NumberInput
          label="Total Weight"
          name="totalMaterialWeight"
          placeholder="Enter Total Weight"
          value={formData.totalMaterialWeight}
          onChange={(value) => setLocalFormData({ ...formData, totalMaterialWeight: value })}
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
          onChange={(value) => setLocalFormData({ ...formData, materialPackaging: value })}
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
          onChange={(value) => setLocalFormData({ ...formData, priority: value })}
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
          onChange={(value) => setLocalFormData({ ...formData, temperatureRequirements: value })}
          rightSection={<IconChevronDown size={16} />}
        />
      </Grid.Col>

      {/* Hazardous Material */}
      <Grid.Col span={6}>
        <Radio.Group
          label="Hazardous Material"
          value={formData.hazardousMaterial}
          onChange={(value) => setLocalFormData({ ...formData, hazardousMaterial: value })}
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
          onChange={(file) => setLocalFormData({ ...formData, safetyCertifications: file })}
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
          onChange={(value) => setLocalFormData({ ...formData, costPrice: value })}
          required
        />
      </Grid.Col>
      <Grid.Col span={6}>
        <DatePickerInput
          label="Manufacturing Date"
          placeholder="Select Date"
          name="manufacturingDate"
          value={formData.manufacturingDate ? new Date(formData.manufacturingDate) : null}
          onChange={(date) => setLocalFormData({ ...formData, manufacturingDate: date })}
        />
      </Grid.Col>
      <Grid.Col span={6}>
        <DatePickerInput
          label="Expiry Date"
          placeholder="Select Date"
          name="expiryDate"
          value={formData.expiryDate ? new Date(formData.expiryDate) : null}
          onChange={(date) => setLocalFormData({ ...formData, expiryDate: date })}
        />
      </Grid.Col>
      <Grid.Col span={6}>
        <NumberInput
          label="Reorder Level"
          placeholder="Enter Minimum Stock Level"
          name="reorderLevel"
          value={formData.reorderLevel}
          onChange={(value) => setLocalFormData({ ...formData, reorderLevel: value })}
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
      {/* Email and OTP Fields */}
      <Grid.Col span={12}>
        <Paper withBorder w={'97%'} m={'md'}>
          <Grid.Col span={12}>
            <Title order={4}>Verification Details</Title>
          </Grid.Col>
          <Grid mx={'md'}>
            <Grid.Col span={6}>
              <TextInput
                label="Email"
                placeholder="Enter Email Address"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                disabled={otpVerified}
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <Button
                onClick={sendOtp}
                disabled={otpVerified || !formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)}
                loading={loading && !otpSent}
                mt={25}
              >
                {otpSent && !otpVerified ? 'Resend OTP' : 'Send OTP'}
              </Button>
            </Grid.Col>
          </Grid>
          <Grid mx={'md'} mb={'md'}>
            <Grid.Col span={6}>
              <TextInput
                label="OTP"
                placeholder="Enter 6-digit OTP"
                name="otp"
                value={formData.otp}
                onChange={handleChange}
                required
                disabled={!otpSent || otpVerified}
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <Button
                onClick={verifyOtp}
                disabled={!otpSent || !formData.otp || otpVerified}
                loading={loading && otpSent}
                mt={25}
              >
                Verify OTP
              </Button>
            </Grid.Col>
          </Grid>
        </Paper>
      </Grid.Col>
      {/* Buttons */}
      <div style={{ marginTop: 20, textAlign: 'right' }}>
        <Button variant="default" onClick={onCancel} style={{ marginRight: 10 }}>
          Cancel
        </Button>
        <Button color="blue" onClick={handleSubmit} disabled={!otpVerified} loading={loading}>
          Update Product
        </Button>
      </div>
    </Grid>
  );
};

export default EditProduct;