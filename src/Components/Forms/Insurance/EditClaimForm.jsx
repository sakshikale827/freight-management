import React, { useState, useEffect } from 'react';
import { Button, Grid, TextInput, Autocomplete, FileInput, Text, Select } from '@mantine/core';
import { IconUpload } from "@tabler/icons-react";

const EditClaimForm = ({ selectedRecord, onSubmit, btnLoading }) => {

    const [formData, setFormData] = useState(selectedRecord || {});

    // console.log('selectedRecord',selectedRecord)

    const handleChange = (field, value) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
            ...(field === "vehicleNumber" && {
                vehicleAcquisitionDisposal: { vehicleNumber: value },

            }),
            ...(field === "policyNumber" && {
                insurancePolicy: { policyNumber: value },

            }),
        }));
    };

    const handleFileChange = (file) => {
        setFormData((prev) => ({ ...prev, document: file }));
    };

    const handleSubmit = () => {
        onSubmit({ ...formData });
    };

    // Populate form with selected record when it changes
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
                                placeholder="Select vehicle number"
                                value={formData.vehicleNumber || ''}
                                onChange={(value) => handleChange('vehicleNumber', value)}
                                disabled
                            />
                        </Grid.Col>
                        <Grid.Col span={6}>
                            <Autocomplete
                                label="Policy Number"
                                placeholder="Select Policy number"
                                value={formData.policyNumber || ''}
                                onChange={(e) => handleChange('policyNumber', e.target.value)}
                                disabled
                            />
                        </Grid.Col>
                    </Grid>
                    <Grid>
                        <Grid.Col span={6}>
                            <TextInput
                                label="Claim Number"
                                placeholder="Enter Claim Number"
                                value={formData.claimNumber}
                                onChange={(event) => handleChange('claimNumber', event.target.value)}
                            />
                        </Grid.Col>
                        <Grid.Col span={6}>
                            <TextInput
                                label="Claim Date"
                                type="date"
                                value={formData.claimDate}
                                onChange={(event) => handleChange('claimDate', event.target.value)}
                            />
                        </Grid.Col>

                    </Grid>
                    <Grid>
                        <Grid.Col span={6}>
                            <TextInput
                                label="Claim Amount"
                                placeholder="Enter Claim Amount"
                                value={formData.claimAmount}
                                onChange={(event) => handleChange('claimAmount', event.target.value)}
                            />
                        </Grid.Col>
                        <Grid.Col span={6}>
                            <Select
                                label="Claim Status"
                                placeholder="Select Claim Status"
                                data={['Pending', 'Approved', 'Rejected']}
                                onChange={(value) => handleChange('claimStatus', value)}
                                value={formData.claimStatus}
                            />
                        </Grid.Col>
                    </Grid>
                    <Grid>
                        <Grid.Col span={6}>
                            <TextInput
                                label="Claim Description"
                                placeholder="Enter Claim Description"
                                value={formData.claimDescription}
                                onChange={(event) => handleChange('claimDescription', event.target.value)}
                            />
                        </Grid.Col>
                        <Grid.Col span={6}>
                            <TextInput
                                label="Settlement Amount"
                                placeholder="Enter Settlement Amount"
                                value={formData.settlementAmount}
                                onChange={(event) => handleChange('settlementAmount', event.target.value)}
                            />
                        </Grid.Col>
                    </Grid>
                    <Grid>
                        <Grid.Col span={6}>
                            <TextInput
                                label="Settlement Date"
                                type="date"
                                value={formData.settlementDate}
                                onChange={(event) => handleChange('settlementDate', event.target.value)}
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
                                        {selectedRecord.claimDoc
                                            ? selectedRecord.claimDoc
                                            : "Upload New Document"}
                                    </>
                                }
                                onChange={(file) =>
                                    handleFileChange(index, file)
                                } // Storing the file path
                            /> */}
                            <FileInput
                                label="Claim Document"
                                icon={<IconUpload size={16} />}
                                placeholder={
                                    <>
                                        {
                                            selectedRecord && selectedRecord.document
                                                ? selectedRecord.document.split('/').pop().split("/").pop().split("?")[0] // Extracts file name from URL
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
                                // value={selectedRecord.document instanceof File ? selectedRecord.document : null}
                                onChange={(file) => handleFileChange(file)}
                            />
                        </Grid.Col>
                    </Grid>
                </Grid.Col>
            </Grid>
            <Button mt={18} onClick={handleSubmit} loading={btnLoading}> Save Claim Changes</Button>
        </div>
    )
}

export default EditClaimForm