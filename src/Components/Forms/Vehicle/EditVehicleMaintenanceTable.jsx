import React, { useState, useEffect } from 'react';
import { Button, Grid, TextInput, FileInput, Select } from '@mantine/core';
import { IconUpload } from "@tabler/icons-react";

const EditVehicleMaintenanceTable = ({ selectedRecord, onSubmit, btnLoading }) => {
    const [formData, setFormData] = useState(selectedRecord || {});

    const handleChange = (field, value) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    useEffect(() => {
        setFormData({
            acquisitionId: selectedRecord?.acquisitionId || "",
            vehicleNumber: selectedRecord?.vehicleNumber || "",
            vehicleName: selectedRecord?.vehicleName || "",
            vehicleType: selectedRecord?.vehicleType || "",
            vehicleCapacity: selectedRecord?.vehicleCapacity || "",
            yearOfManufacture: selectedRecord?.yearOfManufacture || "",
            purchaseDate: selectedRecord?.purchaseDate || "",
            status: selectedRecord?.status || "",
            vendorName: selectedRecord?.vendorName || "",
            warrantyPeriod: selectedRecord?.warrantyPeriod || "",
            purchasePrice: selectedRecord?.purchasePrice || "",
            totalKmDriven: selectedRecord?.totalKmDriven || "",
            vehicleDocument: selectedRecord?.vehicleDocument || null,
            currentKm: "",
            servicingKm: "",
            predictedServiceDate: ""
        });
    }, [selectedRecord]);

    return (
        <div>
            <Grid>
                {/* Disabled original fields */}
                <Grid.Col span={6}>
                    <TextInput label="Vehicle Number" value={formData.vehicleNumber || ""} disabled />
                </Grid.Col>
                <Grid.Col span={6}>
                    <TextInput label="Vehicle Name" value={formData.vehicleName || ""} disabled />
                </Grid.Col>
                <Grid.Col span={6}>
                    <TextInput label="Vehicle Type" value={formData.vehicleType || ""} disabled />
                </Grid.Col>
                <Grid.Col span={6}>
                    <TextInput label="Vehicle Capacity" value={formData.vehicleCapacity || ""} disabled />
                </Grid.Col>
                <Grid.Col span={6}>
                    <TextInput label="Year of Manufacture" value={formData.yearOfManufacture || ""} disabled />
                </Grid.Col>
                <Grid.Col span={6}>
                    <TextInput label="Purchase Date" type="date" value={formData.purchaseDate || ""} disabled />
                </Grid.Col>
                <Grid.Col span={6}>
                    <Select
                        label="Vehicle Status"
                        data={["ON_TRIP", "AVAILABLE", "UNAVAILABLE"]}
                        value={formData.status || ""}
                        disabled
                    />
                </Grid.Col>
                <Grid.Col span={6}>
                    <TextInput label="Vendor Name" value={formData.vendorName || ""} disabled />
                </Grid.Col>
                <Grid.Col span={6}>
                    <TextInput label="Warranty Period (in months)" value={formData.warrantyPeriod || ""} disabled />
                </Grid.Col>
                <Grid.Col span={6}>
                    <TextInput label="Purchase Price" value={formData.purchasePrice || ""} disabled />
                </Grid.Col>
                <Grid.Col span={6}>
                    <TextInput label="Total Km Driven" value={formData.totalKmDriven || ""} disabled />
                </Grid.Col>
                <Grid.Col span={6}>
                    <FileInput
                        label="Vehicle Document"
                        icon={<IconUpload size={16} />}
                        placeholder={
                            formData.vehicleDocument && typeof formData.vehicleDocument === 'string'
                                ? formData.vehicleDocument.split("/").pop().split("?")[0]
                                : "Upload Document"
                        }
                        value={formData.vehicleDocument instanceof File ? formData.vehicleDocument : null}
                        disabled
                    />
                </Grid.Col>

                {/* Editable fields */}
                <Grid.Col span={6}>
                    <TextInput
                        label="Current Kilometer"
                        placeholder="Enter current km"
                        value={formData.currentKm || ""}
                        onChange={(e) => handleChange("currentKm", e.target.value)}
                        required
                    />
                </Grid.Col>

                <Grid.Col span={6}>
                    <TextInput
                        label="Servicing Kilometer"
                        placeholder="Enter servicing km"
                        value={formData.servicingKm || ""}
                        onChange={(e) => handleChange("servicingKm", e.target.value)}
                        required
                    />
                </Grid.Col>

                <Grid.Col span={6}>
                    <TextInput
                        label="Service Predicted Date"
                        type="date"
                        placeholder="Select predicted date"
                        value={formData.predictedServiceDate || ""}
                        onChange={(e) => handleChange("predictedServiceDate", e.target.value)}
                        required
                    />
                </Grid.Col>
            </Grid>

            <Button
                type="submit"
                onClick={() => onSubmit(formData)}
                mt="15"
                loading={btnLoading}
            >
                Submit
            </Button>
        </div>
    );
};

export default EditVehicleMaintenanceTable;
