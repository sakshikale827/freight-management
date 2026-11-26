import React, { useState, useEffect } from 'react';
import { Button, Grid, TextInput, Autocomplete, FileInput, Text, Select } from '@mantine/core';
import { IconUpload } from "@tabler/icons-react";


const EditInsurancePolicyForm = ({ selectedRecord, onSubmit, btnLoading }) => {
    const [formData, setFormData] = useState(selectedRecord || {});
    // console.log('selectedRecord:-',selectedRecord)
    const handleChange = (field, value) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
            ...(field === "vehicleNumber" && {
                vehicleAcquisitionDisposal: { vehicleNumber: value },
            }),
        }));
    };

    const handleFileChange = (file) => {
        setFormData((prev) => ({ ...prev, insuranceDocument: file }));
    };

    const handleSubmit = () => {
        onSubmit({ ...formData });
    };

    useEffect(() => {
        if (selectedRecord) {
            setFormData({ ...selectedRecord });
        }
    }, [selectedRecord]);
    return (
        <div>
            <Grid gutter="md">
                <Grid.Col span={12} md={4}>
                    <Grid>
                        <Grid.Col span={6}>
                            <Autocomplete
                                label="Vehicle Number"
                                placeholder="Select Vehicle Number"
                                value={formData.vehicleNumber || ''}
                                onChange={(value) => handleChange('vehicleNumber', value)}
                                disabled
                            />
                        </Grid.Col>
                        <Grid.Col span={6}>
                            <TextInput label="Policy Number" placeholder="Enter Policy Number"
                                value={formData.policyNumber || ''}
                                onChange={(e) => handleChange('policyNumber', e.target.value)}
                            />
                        </Grid.Col>
                    </Grid>
                    <Grid>
                        <Grid.Col span={6}>
                            <TextInput label="Insurance Provider" placeholder="Enter Insurance Provider Name"
                                value={formData.insuranceProvider || ''}
                                onChange={(e) => handleChange('insuranceProvider', e.target.value)}
                            />
                        </Grid.Col>
                        <Grid.Col span={6}>
                            <TextInput label="Policy Type" placeholder="Enter Policy Type"
                                value={formData.policyType || ''}
                                onChange={(e) => handleChange('policyType', e.target.value)}
                            />
                        </Grid.Col>
                    </Grid>
                    <Grid>
                        <Grid.Col span={6}>
                            <TextInput label="Policy Start Date" type='date' placeholder="Enter Policy Start Date"
                                value={formData.policyStartDate || ''}
                                onChange={(e) => handleChange('policyStartDate', e.target.value)}
                            />
                        </Grid.Col>
                        <Grid.Col span={6}>
                            <TextInput label="Policy End Date" type='date' placeholder="Enter Policy End Date"
                                value={formData.policyExpirationDate || ''}
                                onChange={(e) => handleChange('policyExpirationDate', e.target.value)}
                            />
                        </Grid.Col>
                    </Grid>
                    <Grid>
                        <Grid.Col span={6}>
                            <TextInput label="Policy Renewal Date" type='date' placeholder="Enter Policy Renewal Date"
                                value={formData.policyRenewalDate || ''}
                                onChange={(e) => handleChange('policyRenewalDate', e.target.value)}
                            />
                        </Grid.Col>
                        <Grid.Col span={6}>
                            <TextInput label="Coverage Details" placeholder="Enter Coverage Details"
                                value={formData.coverageDetails || ''}
                                onChange={(e) => handleChange('coverageDetails', e.target.value)}
                            />
                        </Grid.Col>
                    </Grid>
                    <Grid>
                        <Grid.Col span={6}>
                            <TextInput label=" Premium Amount" placeholder="Enter Premium Amount"
                                value={formData.premiumAmount || ''}
                                onChange={(e) => handleChange('premiumAmount', e.target.value)}
                            />
                        </Grid.Col>
                        <Grid.Col span={6}>
                            {/* <Autocomplete
                                label="Current Status"
                                placeholder="Select Current Status"
                                data={['Active', 'Expired', 'Pending Renewal']}
                                value={formData.currentStatus || ''}
                                onChange={(value) => handleChange('currentStatus', value)}
                            /> */}
                            <Select 
                                label="Current Status"
                                placeholder="Select Current Status"
                                data={['Active', 'Expired', 'Pending Renewal']}
                                value={formData.currentStatus || ''}
                                onChange={(value) => handleChange('currentStatus', value)}
                            />
                        </Grid.Col>
                    </Grid>
                    <Grid>
                        <Grid.Col span={6}>
                            {/* <Autocomplete
                                label="Claim Status"
                                placeholder="Select Claim Status"
                                data={['Pending', 'Ongoing', 'Resolved']}
                                value={formData.claimStatus || ''}
                                onChange={(value) => handleChange('claimStatus', value)}
                            /> */}
                            <Select 
                                label="Claim Status"
                                placeholder="Select Claim Status"
                                data={['Pending', 'Ongoing', 'Resolved']}
                                value={formData.claimStatus || ''}
                                onChange={(value) => handleChange('claimStatus', value)}
                            />
                        </Grid.Col>

                        <Grid.Col span={12} style={{ marginTop: "10px" }}>
                            {/* <FileInput
                                placeholder={
                                    <>
                                        <IconUpload
                                            size={16}
                                            style={{ marginRight: 8 }}
                                        />
                                        {selectedRecord.insuranceDoc
                                            ? selectedRecord.insuranceDoc
                                            : "Upload New Document"}
                                    </>
                                }
                                onChange={(file) =>
                                    handleFileChange(index, file)
                                } 
                            /> */}
                            <FileInput
                                                    label="Insurance Document"
                                                    icon={<IconUpload size={16} />}
                                                    placeholder={
                                                        <>
                                                            
                                                            {
                                                                selectedRecord && selectedRecord.insuranceDocument
                                                                    ? selectedRecord.insuranceDocument.split("/").pop().split("?")[0] // Extracts file name from URL
                                                                    : 
                                                                    <>
                                                                        <IconUpload
                                                                            size={16}
                                                                            style={{ marginRight: 8 }}
                                                                        />
                                                                        Upload Document
                                                                    </>
                                                            }
                                                        </>
                                                    }
                                                    value={formData.insuranceDocument instanceof File ? formData.insuranceDocument : null}
                                                    onChange={(file) => handleFileChange(file)}
                                                />
                        </Grid.Col>
                    </Grid>
                </Grid.Col>
            </Grid >
            <Button mt={18} onClick={handleSubmit} loading={btnLoading}> Save Insurance Policy</Button>
        </div >
    )
}

export default EditInsurancePolicyForm