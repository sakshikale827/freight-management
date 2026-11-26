import React, { useEffect, useState } from "react";
import { IconCheck, IconEdit, IconUpload, IconX } from "@tabler/icons-react";
import {
  Card,
  ActionIcon,
  Title,
  SimpleGrid,
  TextInput,
  Select,
  Button,
  Divider,
  Accordion,
  Container,
  Grid,
  Text,
  Group,
  FileInput,
  MultiSelect,
  Textarea,
} from "@mantine/core";
import { useForm } from "@mantine/form";


const DriverViewForm = () => {


  const [enableEdit, setEnableEdit] = useState(false);
  const [loading, setloading] = useState(false);

  const form = useForm({
    initialValues: {
      driverId: "",

      //Personal Details
      driverName: "",
      dateOfBirth: "",
      gender: "",
      email: "",
      phoneNumber: "",
      driverStatus:"",

      //Address Details
      //Permanent
      permanentStreetName: "",
      permanentCity: "",
      permanentState: "",
      permanentCountry: "",
      permanentZipCode: "",

      //Current
      currentStreetName: "",
      currentCity: "",
      currentState: "",
      currentCountry: "",
      currentZipCode: "",

      //License Details
      licenseNumber: "",
      licenseType: "",
      licenseIssuingAuthority: "",
      licenseIssuanceDate: "",
      licenseExpiryDate: "",
      endorsement: "",

      //Employment Details
      dateOfJoining: "",
      employmentType: "",
      driverCode: "",
      assignedDepot: "",

      //Work Experience
      totalDrivingExperience: "",
      vehicleTypesOperated: [],

      //Previous Employers
      previousEmployers: [
        {
          employerName: "",
          // companyName: "",
          duration: "",
          vehicleTypesOperated: [],
          reasonForLeaving: "",
          yearsOfExperience: "",
        },
      ],

      //Compliance Details
      medicalCertificateStatus: "",
      backgroundCheck: "",
      insuranceCoverage: "",
      trainingCertificationDetails: "",
      accidentReport: "",

      //Document Management
      driverLicense: null,
      passport: null,
      aadharCard: null,
      medicalCertificateFitness: null,
      insurancePolicyCertificate: null,
      addressProof: null,

      //Additional Information
      driverPhoto: null,
      maritalStatus: "",
      languagesKnown: [],
      bloodGroup: "",
    },

    validate: {
      driverName: (value) =>
        value.length > 0 ? null : "Driver Name is required",
      email: (value) =>
        /^\S+@\S+$/.test(value) ? null : "Invalid email format",
      phoneNumber: (value) =>
        /^[0-9]{10}$/.test(value) ? null : "Invalid phone number",
      licenseNumber: (value) =>
        value.length > 0 ? null : "License number is required",
      permanentZipCode: (value) =>
        /^[0-9]{6}$/.test(value) ? null : "Invalid Zip Code",
    },
  });
return (
    <Container fluid style={{ marginTop: "40px", width: "100%" }}>
        <form>
          <Card shadow="sm" p="lg" radius="md" w={'100%'}>
            <Grid justify="space-between" align="center">
              <Title order={2}>Driver Details</Title>
              <ActionIcon variant="light">
                <IconEdit size={20} />
              </ActionIcon>
            </Grid>

            <Divider my="lg" />

            <Accordion variant="contained" defaultValue="personalDetails">
              <Accordion.Item value="personalDetails">
                <Accordion.Control>Personal Details</Accordion.Control>
                <Accordion.Panel>
                  <SimpleGrid cols={3} spacing="lg">
                  <TextInput
                      label="Driver Name"
                      placeholder="Enter Driver's Name"
                      {...form.getInputProps("driverName")}
                      required
                      disabled={!enableEdit}
                    />
                    <TextInput
                      label="Date of Birth"
                      placeholder="Date of Birth"
                      style={{ width: "100%" }}
                      type="date"
                      {...form.getInputProps("dateOfBirth")}
                      required
                      disabled={!enableEdit}
                    />

                    <Select
                      label="Gender"
                      placeholder="Select Gender"
                      data={["male", "female", "other"]}
                      {...form.getInputProps("gender")}
                      required
                      disabled={!enableEdit}
                    />

                    <TextInput
                      label="Phone Number"
                      placeholder="Enter Phone Number"
                      type="Number"
                      {...form.getInputProps("phoneNumber")}
                      required
                      disabled={!enableEdit}
                    />
{/* driverStatus */}
                    <TextInput
                      label="Email"
                      placeholder="Enter email address"
                      {...form.getInputProps("email")}
                      required
                      disabled={!enableEdit}
                    />
                    <Select
                      label="Driver Status"
                      placeholder="Enter Driver Status"
                      data={["ASSIGNED", "AVAILABLE", "UNAVAILABLE"]}
                      {...form.getInputProps("driverStatus")}
                      required
                      disabled={!enableEdit}
                    />
                  </SimpleGrid>
                </Accordion.Panel>
              </Accordion.Item>

              <Accordion.Item value="addressDetails">
                <Accordion.Control>Permanent Address</Accordion.Control>
                <Accordion.Panel>
                  <SimpleGrid cols={3} spacing="lg">
                  <TextInput
                      label="Street Name"
                      placeholder="Enter Street Name"
                      {...form.getInputProps("permanentStreetName")}
                      required
                      disabled={!enableEdit}
                    />

                    <TextInput
                      label="City"
                      placeholder="Enter City"
                      {...form.getInputProps("permanentCity")}
                      required
                      disabled={!enableEdit}
                    />
                    <TextInput
                      label="State"
                      placeholder="Enter State"
                      {...form.getInputProps("permanentState")}
                      required
                      disabled={!enableEdit}
                    />
                    <TextInput
                      label="Country"
                      placeholder="Enter Country"
                      {...form.getInputProps("permanentCountry")}
                      required
                      disabled={!enableEdit}
                    />

                    <TextInput
                      label="Zip Code"
                      placeholder="Enter Zip Code"
                      {...form.getInputProps("permanentZipCode")}
                      required
                      disabled={!enableEdit}
                    />
                  </SimpleGrid>
                </Accordion.Panel>
              </Accordion.Item>

              <Accordion.Item value="CurrentaddressDetails">
                <Accordion.Control>Current Address</Accordion.Control>
                <Accordion.Panel>
                  <SimpleGrid cols={3} spacing="lg">
                  <TextInput
                      label="Street Name"
                      placeholder="Enter Street Name"
                      {...form.getInputProps("currentStreetName")}
                    // required
                    disabled={!enableEdit}
                    />

                    <TextInput
                      label="City"
                      placeholder="Enter City"
                      {...form.getInputProps("currentCity")}
                    // required
                    disabled={!enableEdit}
                    />
                    <TextInput
                      label="State"
                      placeholder="Enter State"
                      {...form.getInputProps("currentState")}
                    // required
                    disabled={!enableEdit}
                    />
                    <TextInput
                      label="Country"
                      placeholder="Enter Country"
                      {...form.getInputProps("currentCountry")}
                    // required
                    disabled={!enableEdit}
                    />

                    <TextInput
                      label="Zip Code"
                      placeholder="Enter Zip Code"
                      {...form.getInputProps("currentZipCode")}
                    // required
                    disabled={!enableEdit}
                    />
                  </SimpleGrid>
                </Accordion.Panel>
              </Accordion.Item>

              <Accordion.Item value="licenseDetails">
                <Accordion.Control>License Details</Accordion.Control>
                <Accordion.Panel>
                  <SimpleGrid cols={2} spacing="lg">
                  <TextInput
                      label="License Number"
                      placeholder="Enter License Number"
                      type="Number"
                      {...form.getInputProps("licenseNumber")}
                      required
                      disabled={!enableEdit}
                    />

                    <TextInput
                      label="License Type"
                      placeholder="Enter License Type"
                      {...form.getInputProps("licenseType")}
                      required
                      disabled={!enableEdit}
                    />
                    <TextInput
                      label="License Issuing Authority"
                      placeholder="Enter License Issuing Authority"
                      {...form.getInputProps("licenseIssuingAuthority")}
                      required
                      disabled={!enableEdit}
                    />

                    <TextInput
                      label="License Issuance date"
                      placeholder="Select date"
                      style={{ width: "100%" }}
                      type="date"
                      {...form.getInputProps("licenseIssuanceDate")}
                      required
                      disabled={!enableEdit}
                    />

                    <TextInput
                      label="License Expiry date"
                      placeholder="select date"
                      style={{ width: "100%" }}
                      type="date"
                      {...form.getInputProps("licenseExpiryDate")}
                      required
                      disabled={!enableEdit}
                    />

            <TextInput
              label="Endorsements"
              placeholder="Enter Endorsements"
              style={{ width: "100%" }}
              {...form.getInputProps("endorsement")}
              disabled={!enableEdit}
              required
            />
                  </SimpleGrid>
                </Accordion.Panel>
              </Accordion.Item>
              <Accordion.Item value="employmentDetails">
                <Accordion.Control>Employment Details</Accordion.Control>
                <Accordion.Panel>
                  <SimpleGrid cols={2} spacing="lg">
                  <TextInput
                      label="Date of Joining"
                      placeholder="Select date"
                      style={{ width: "100%" }}
                      type="date"
                      {...form.getInputProps("dateOfJoining")}
                      required
                      disabled={!enableEdit}
                    />

                    <TextInput
                      label="Employment Type"
                      placeholder="Enter Employment Type"
                      {...form.getInputProps("employmentType")}
                      required
                      disabled={!enableEdit}
                    />

                    <TextInput
                      label="Driver Code"
                      placeholder="Enter Driver Code"
                      {...form.getInputProps("driverCode")}
                      required
                      disabled={!enableEdit}
                    />

                    <TextInput
                      label="Assigned Depot/branch"
                      placeholder="Enter Assigned Depot/branch"
                      {...form.getInputProps("assignedDepot")}
                      required
                      disabled={!enableEdit}
                    />
                  </SimpleGrid>
                </Accordion.Panel>
              </Accordion.Item>
              <Accordion.Item value="workExperience">
                <Accordion.Control>Work Experience</Accordion.Control>
                <Accordion.Panel>
                  <SimpleGrid cols={2} spacing="lg">
                  <TextInput
                      label="Total Driving Experience"
                      placeholder="YY/MM"
                      {...form.getInputProps("totalDrivingExperience")}
                      required
                      disabled={!enableEdit}
                    />
                    <MultiSelect
                      label="Vehicle Types Operated"
                      placeholder="Select"
                      data={[
                        "LMV (Light Motor Vehicle)",
                        "HMV (Heavy Motor Vehicle)",
                        "MCWG (Motorcycle With Gear)",
                        "MCWOG (Motorcycle Without Gear)",
                        "HTV (Heavy Transport Vehicle)",
                        "LMV-NT (Light Motor Vehicle - Non-Transport)",
                        "LMV-TR (Light Motor Vehicle - Transport)",
                        "HGMV (Heavy Goods Motor Vehicle)",
                        "HPMV (Heavy Passenger Motor Vehicle)",
                        "Hazardous Material Vehicle",
                        "E-Rickshaw/E-Cart",
                        "Tractor",
                        "Forklift",
                        "Trailer",
                        "Ambulance",
                        "Fire Engine",
                      ]}
                      {...form.getInputProps("vehicleTypesOperated")}
                      required
                      disabled={!enableEdit}
                    />
                  </SimpleGrid>
                  <Title style={{ marginTop: "20px" }} order={4}>
                Previous Employers
              </Title>
                    {form.values.previousEmployers.map((employer, index) => (
                    <div key={index}>
                      <SimpleGrid
                        style={{
                          marginTop: "10px",
                        }}
                        cols={3}
                        spacing="lg"
                        mb="md"
                      >
                        <TextInput
                          label="Employer Name"
                          placeholder="Enter employer name"
                          value={employer.employerName}
                          
                          required
                          disabled={!enableEdit}
                        />
                        <TextInput
                          label="Duration"
                          placeholder="YY/MM"
                          value={employer.duration}
                          
                          required
                          disabled={!enableEdit}
                        />
                        <MultiSelect
                                          label="Vehicle Types Operated"
                                          placeholder="Select"
                                          data={[
                                            "LMV (Light Motor Vehicle)",
                                            "HMV (Heavy Motor Vehicle)",
                                            "MCWG (Motorcycle With Gear)",
                                            "MCWOG (Motorcycle Without Gear)",
                                            "HTV (Heavy Transport Vehicle)",
                                            "LMV-NT (Light Motor Vehicle - Non-Transport)",
                                            "LMV-TR (Light Motor Vehicle - Transport)",
                                            "HGMV (Heavy Goods Motor Vehicle)",
                                            "HPMV (Heavy Passenger Motor Vehicle)",
                                            "Hazardous Material Vehicle",
                                            "E-Rickshaw/E-Cart",
                                            "Tractor",
                                            "Forklift",
                                            "Trailer",
                                            "Ambulance",
                                            "Fire Engine",
                                          ]}
                                          {...form.getInputProps("vehicleTypesOperated")}
                                          value={employer.vehicleTypesOperated}
                                          
                                          required
                                        />
                        
                      </SimpleGrid>

                      <SimpleGrid
                        style={{
                          marginTop: "10px",
                        }}
                        cols={1}
                        spacing="lg"
                        mb="md"
                      >
                        <Textarea
                          label="Reason for Leaving"
                          placeholder="Enter Reason"
                          value={employer.reasonForLeaving}
                          
                          required
                          disabled={!enableEdit}
                          
                        />
                      </SimpleGrid>
                      <Group
                        style={{
                          marginTop: "20px",
                        }}
                      >
                        <Button
                        
                          color="red"
                          variant="outline"
                          disabled={!enableEdit}
                        >
                          Remove Employer
                        </Button>
                      </Group>
                    </div>
                  ))}
                  <Group
                    style={{
                      marginTop: "20px",
                      justifyContent: "flex-start",
                    }}
                  >
                    <Button >Add Employer</Button>
                  </Group>
                </Accordion.Panel>
              </Accordion.Item>
              {/* ///////////////////////////// */}
              <Accordion.Item value="WomplianceDetails">
                <Accordion.Control>Compliance Details</Accordion.Control>
                <Accordion.Panel>
                  <SimpleGrid cols={2} spacing="lg">
                  <Select
                    label="Medical Certificate Status"
                    placeholder="Select"
                    data={["Valid", "Expired", "Pending"]}
                    {...form.getInputProps("medicalCertificateStatus")}
                    required
                    disabled={!enableEdit}
                  />

                  <Select
                    label="Background Check"
                    placeholder="Select"
                    data={["Completed", "Pending", "Failed"]}
                    {...form.getInputProps("backgroundCheck")}
                    required
                    disabled={!enableEdit}
                  />

                  <TextInput
                    label="Insurance Coverage"
                    placeholder="Enter Policy Number"
                    data={["Yes", "No"]}
                    {...form.getInputProps("insuranceCoverage")}
                    required
                    disabled={!enableEdit}
                  />

                  <TextInput
                    label="Training Certifications"
                    placeholder="Enter Types"
                    {...form.getInputProps("trainingCertificationDetails")}
                    required
                    disabled={!enableEdit}
                  />
                  </SimpleGrid>
                  <SimpleGrid
                  style={{
                    marginTop: "10px",
                  }}
                  cols={1}
                  spacing="lg"
                  mb="md"
                >
                  <Textarea
                    label="Accident/Incident Report"
                    placeholder="Write here"
                    {...form.getInputProps("accidentReport")}
                    required
                    disabled={!enableEdit}
                  />
                </SimpleGrid>
                </Accordion.Panel>
              </Accordion.Item>
              {/* ///////////////////////////// */}
              <Accordion.Item value="documentManagement">
                <Accordion.Control>Document Management</Accordion.Control>
                <Accordion.Panel>
                  <SimpleGrid cols={2} spacing="lg">
                  <FileInput
                      label="Driver's License"
                      placeholder={
                        form.values.driverLicense
                        ? typeof form.values.driverLicense === 'string'
                          ? `Uploaded: ${form.values.driverLicense.split('/').pop().split('?')[0]}`
                          : `Uploaded: ${form.values.driverLicense.name}`
                        : <>
                            <IconUpload size={16} style={{ marginRight: 8 }} />
                            Upload Driver's License
                          </>
                      }
                      value={form.values.driverLicense? typeof form.values.driverLicense === 'string'? null : form.values.driverLicense || null : null} // Ensure it's null when empty
                      disabled={!enableEdit}
                    />
                    <FileInput
                      label="Passport"
                      placeholder={
                        form.values.passport
                        ? typeof form.values.passport === 'string'
                          ? `Uploaded: ${form.values.passport.split('/').pop().split('?')[0]}`
                          : `Uploaded: ${form.values.passport.name}`
                        : <>
                          <IconUpload size={16} style={{ marginRight: 8 }} />
                          Upload Passport
                        </>
                      }
                      value={form.values.passport? typeof form.values.passport === 'string'? null : form.values.passport || null : null} // Ensure it's null when empty
                      disabled={!enableEdit}
                    />

                    <FileInput
                      label="Aadhar Card"
                      placeholder={
                        form.values.aadharCard
                        ? typeof form.values.aadharCard === 'string'
                          ? `Uploaded: ${form.values.aadharCard.split('/').pop().split('?')[0]}`
                          : `Uploaded: ${form.values.aadharCard.name}`
                        : <>
                          <IconUpload size={16} style={{ marginRight: 8 }} />
                          Upload Aadhar Card
                        </>
                      }
                      value={form.values.aadharCard? typeof form.values.aadharCard === 'string'? null : form.values.aadharCard || null : null} // Ensure it's null when empty
                      
                    />
                    <FileInput
                      label="Medical Fitness Certificate"
                      placeholder={
                        form.values.medicalCertificateFitness
                        ? typeof form.values.medicalCertificateFitness === 'string'
                          ? `Uploaded: ${form.values.medicalCertificateFitness.split('/').pop().split('?')[0]}`
                          : `Uploaded: ${form.values.medicalCertificateFitness.name}`
                        : <>
                          <IconUpload size={16} style={{ marginRight: 8 }} />
                          Upload Medical Fitness Certificate
                        </>
                      }
                      value={form.values.medicalCertificateFitness? typeof form.values.medicalCertificateFitness === 'string'? null : form.values.medicalCertificateFitness || null : null} // Ensure it's null when empty
                     
                      disabled={!enableEdit}
                    />
                    <FileInput
                      label="Insurance Policy Certificate"
                      placeholder={
                        form.values.insurancePolicyCertificate
                        ? typeof form.values.insurancePolicyCertificate === 'string'
                          ? `Uploaded: ${form.values.insurancePolicyCertificate.split('/').pop().split('?')[0]}`
                          : `Uploaded: ${form.values.insurancePolicyCertificate.name}`
                        : <>
                          <IconUpload size={16} style={{ marginRight: 8 }} />
                          Upload Insurance Policy Certificate
                        </>
                      }
                      value={form.values.insurancePolicyCertificate? typeof form.values.insurancePolicyCertificate === 'string'? null : form.values.insurancePolicyCertificate || null : null} // Ensure it's null when empty
                      
                      disabled={!enableEdit}
                    />
                    <FileInput
                      label="Address Proof Certificate"
                      placeholder={
                        form.values.addressProof
                        ? typeof form.values.addressProof === 'string'
                          ? `Uploaded: ${form.values.addressProof.split('/').pop().split('?')[0]}`
                          : `Uploaded: ${form.values.addressProof.name}`
                        : <>
                          <IconUpload size={16} style={{ marginRight: 8 }} />
                          Upload Address Proof Certificate
                        </>
                      }
                      value={form.values.addressProof? typeof form.values.addressProof === 'string'? null : form.values.addressProof || null : null} // Ensure it's null when empty
                      disabled={!enableEdit}
                    />
                  </SimpleGrid>
                </Accordion.Panel>
              </Accordion.Item>
              {/* ///////////////////////////// */}
              <Accordion.Item value="additionalInformation">
                <Accordion.Control>Additional Information</Accordion.Control>
                <Accordion.Panel>
                  <SimpleGrid cols={2} spacing="lg">
                  <FileInput
                    label="Driver's Photo"
                    placeholder={
                      form.values.driverPhoto
                        ? typeof form.values.driverPhoto === 'string'
                          ? `Uploaded: ${form.values.driverPhoto.split('/').pop().split('?')[0]}`
                          : `Uploaded: ${form.values.driverPhoto.name}`
                        : <>
                        <IconUpload size={16} style={{ marginRight: 8 }} />
                        Upload Driver's Photo
                      </>
                    }
                    value={form.values.driverPhoto? typeof form.values.driverPhoto === 'string'? null : form.values.driverPhoto || null : null} // Ensure it's null when empty
                    disabled={!enableEdit}
                  />

                  <Select
                    label="Marital Status"
                    placeholder="Select Marital Status"
                    data={["Married", "Unmarried"]}
                    {...form.getInputProps("maritalStatus")}
                    required
                    disabled={!enableEdit}
                  />
                  <MultiSelect
                    label="Languages Known"
                    placeholder="Select Languages"
                    data={["Hindi", "English"]}
                    {...form.getInputProps("languagesKnown")}
                    required
                    disabled={!enableEdit}
                  />
                  <Select
                    label="Blood Group"
                    placeholder="Select Blood Group"
                    data={["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]}
                    {...form.getInputProps("bloodGroup")}
                    required
                    disabled={!enableEdit}
                  />
                  </SimpleGrid>
                </Accordion.Panel>
              </Accordion.Item>
            </Accordion>

            {enableEdit && (
              <Group
              style={{
                margin: "20px",
                justifyContent: "space-between",
              }}
            >
              <Button
                variant="outline"
               >
                Cancel
              </Button>
              <Button type="submit" disabled={loading}>
                Submit
              </Button>
            </Group>
            )}
          </Card>
        </form>
    </Container>
  );
};

export default DriverViewForm;