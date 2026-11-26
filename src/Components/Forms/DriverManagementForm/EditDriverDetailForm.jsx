// import React, { useState } from "react";
// import {
//     Container,
//     Paper,
//     Title,
//     TextInput,
//     SimpleGrid,
//     Divider,
//     Select,
//     MultiSelect,
//     Checkbox,
// } from "@mantine/core";
// import { useForm } from '@mantine/form';
// const EditDriverDetailForm = ({ onClose, driverData }) => {
//     const [sameAsPermanent, setSameAsPermanent] = useState(false);
//     const form = useForm({
//         initialValues: {
//             driverName: driverData?.driverName || "",
//             email: driverData?.email || "",
//             licenseNumber: driverData?.licenseNumber || "",
//             licenseType: driverData?.licenseType || "",
//             licenseIssuingAuthority: driverData?.licenseIssuingAuthority || "",
//             licenseIssuanceDate: driverData?.licenseIssuanceDate || "",
//             licenseExpiryDate: driverData?.licenseExpiryDate || "",
//             endorsement: driverData?.endorsement || "",
//             assignedDepot: driverData?.assignedDepot || "",
//             dateOfBirth: driverData?.dateOfBirth || "",
//             gender: driverData?.gender || "",
//             phoneNumber: driverData?.phoneNumber || "",
//             driverStatus: driverData?.driverStatus || "ASSIGNED",
//             permanentAddressLine1: driverData?.permanentAddressLine1 || "",
//             permanentAddressLine2: driverData?.permanentAddressLine2 || "",
//             permanentCity: driverData?.permanentCity || "",
//             permanentZipCode: driverData?.permanentZipCode || "",
//             permanentDistrict: driverData?.permanentDistrict || "",
//             permanentState: driverData?.permanentState || "",
//             permanentCountry: driverData?.permanentCountry || "",
//             currentAddressLine1: driverData?.currentAddressLine1 || "",
//             currentAddressLine2: driverData?.currentAddressLine2 || "",
//             currentCity: driverData?.currentCity || "",
//             currentZipCode: driverData?.currentZipCode || "",
//             currentDistrict: driverData?.currentDistrict || "",
//             currentState: driverData?.currentState || "",
//             currentCountry: driverData?.currentCountry || "",
//             dateOfJoining: driverData?.dateOfJoining || "",
//             employmentType: driverData?.employmentType || "",
//             driverCode: driverData?.driverCode || "",
//             totalDrivingExperience: driverData?.totalDrivingExperience || "",
//             vehicleTypesOperated: driverData?.vehicleTypesOperated || [],
//             previousEmployers: driverData?.previousEmployers || [{ employerName: "", companyName: "", duration: "" }],
//         }
//     });
//     const handlePreviousEmployerChange = (index, field, value) => {
//         const updatedEmployers = [...form.values.previousEmployers];
//         updatedEmployers[index][field] = value;
//         form.setFieldValue("previousEmployers", updatedEmployers);
//       };

//     const handlecheckboxonclick = (event) => {
//         if (event) {
//             // Copy values from permanent address to current address
//             form.setFieldValue("currentStreetName", form.values.permanentStreetName);
//             form.setFieldValue("currentAddressLine1", form.values.permanentAddressLine1);
//             form.setFieldValue("currentAddressLine2", form.values.permanentAddressLine2);
//             form.setFieldValue("currentCity", form.values.permanentCity);
//             form.setFieldValue("currentState", form.values.permanentState);
//             form.setFieldValue("currentCountry", form.values.permanentCountry);
//             form.setFieldValue("currentZipCode", form.values.permanentZipCode);
//         } else {
//             // Clear current address fields when checkbox is unchecked
//             form.setFieldValue("currentStreetName", "");
//             form.setFieldValue("currentCity", "");
//             form.setFieldValue("currentState", "");
//             form.setFieldValue("currentCountry", "");
//             form.setFieldValue("currentZipCode", "");
//         }
//         setSameAsPermanent(event);
//     };
//     return (
//         <form>
//             <Paper shadow="xs" padding="md" pt={20} style={{ maxWidth: "100%", height: "100%", position: "relative" }}>
//                 <Container mt={30} pb={30} size="md" style={{ maxWidth: "100%", width: "100%" }}>
//                     <Title style={{ marginLeft: "20px" }} order={3}>Personal Details</Title>
//                     <SimpleGrid cols={3} spacing="lg" mb="md" style={{ margin: "10px 20px 0 20px" }}>
//                         <TextInput label="Driver Name" placeholder="Enter Driver's Name" {...form.getInputProps("driverName")} required />
//                         <TextInput label="Date of Birth" placeholder="Date of Birth" type="date" {...form.getInputProps("dateOfBirth")} required />
//                         <Select label="Gender" placeholder="Select Gender" data={["male", "female", "other"]} {...form.getInputProps("gender")} required />
//                         <TextInput label="Phone Number" placeholder="Enter Phone Number" type="number" {...form.getInputProps("phoneNumber")} required />
//                         <TextInput label="Email" placeholder="Enter email address" {...form.getInputProps("email")} required />
//                         <Select label="Driver Status" data={["ASSIGNED", "AVAILABLE", "UNAVAILABLE"]} placeholder="Enter Driver Status" defaultValue="ASSIGNED" value="ASSIGNED" disabled {...form.getInputProps("driverStatus")} required />
//                     </SimpleGrid>

//                     <Divider my="lg" />
//                     <Title style={{ marginLeft: "20px" }} order={3}>Address Details</Title>
//                     <Title style={{ marginLeft: "20px" }} order={4}>Permanent Address</Title>
//                     <SimpleGrid cols={3} spacing="lg" style={{ margin: "10px 20px 0 20px" }}>
//                         <TextInput label="Address Line 1" placeholder="Enter Address Line 1" {...form.getInputProps("permanentAddressLine1")} required />
//                         <TextInput label="Address Line 2" placeholder="Enter Address Line 2" {...form.getInputProps("permanentAddressLine2")} />
//                         <TextInput label="City" placeholder="Enter City" {...form.getInputProps("permanentCity")} required />
//                         <TextInput label="Pin Code" placeholder="Enter Pin Code" {...form.getInputProps("permanentZipCode")} required />
//                         <TextInput label="District" placeholder="Enter District" {...form.getInputProps("permanentDistrict")} required />
//                         <TextInput label="State" placeholder="Enter State" {...form.getInputProps("permanentState")} required />
//                         <TextInput label="Country" placeholder="Enter Country" {...form.getInputProps("permanentCountry")} required />
//                     </SimpleGrid>

//                     <Divider my="lg" />
//                     <Title style={{ marginLeft: "20px" }} order={4}>Current Address</Title>
//                     <Checkbox ml={20} mt={10} checked={sameAsPermanent} onChange={(event) => handlecheckboxonclick(event.currentTarget.checked)} label="Same As Permanent Address" />
//                     <SimpleGrid cols={3} spacing="lg" style={{ margin: "10px 20px 0 20px" }}>
//                         <TextInput label="Address Line 1" placeholder="Enter Address Line 1" {...form.getInputProps("currentAddressLine1")} />
//                         <TextInput label="Address Line 2" placeholder="Enter Address Line 2" {...form.getInputProps("currentAddressLine2")} />
//                         <TextInput label="City" placeholder="Enter City" {...form.getInputProps("currentCity")} />
//                         <TextInput label="Pin Code" placeholder="Enter Pin Code" {...form.getInputProps("currentZipCode")} />
//                         <TextInput label="District" placeholder="Enter District" {...form.getInputProps("currentDistrict")} />
//                         <TextInput label="State" placeholder="Enter State" {...form.getInputProps("currentState")} />
//                         <TextInput label="Country" placeholder="Enter Country" {...form.getInputProps("currentCountry")} />
//                     </SimpleGrid>

//                     <Divider my="lg" />
//                     <Title style={{ marginLeft: "20px" }} order={3}>License Details</Title>
//                     <SimpleGrid cols={4} spacing="lg" style={{ margin: "10px 20px 0 20px" }}>
//                         <TextInput label="License Number" placeholder="Enter License Number" type="number" {...form.getInputProps("licenseNumber")} required />
//                         <TextInput label="License Type" placeholder="Enter License Type" {...form.getInputProps("licenseType")} required />
//                         <TextInput label="License Issuing Authority" placeholder="Enter License Issuing Authority" {...form.getInputProps("licenseIssuingAuthority")} required />
//                         <TextInput label="License Issuance date" placeholder="Select date" type="date" {...form.getInputProps("licenseIssuanceDate")} required />
//                         <TextInput label="License Expiry date" placeholder="Select date" type="date" {...form.getInputProps("licenseExpiryDate")} required />
//                         <TextInput label="Endorsements" placeholder="Enter Endorsements" {...form.getInputProps("endorsement")} required />
//                     </SimpleGrid>

//                     <Divider my="lg" />
//                     <Title style={{ marginLeft: "20px" }} order={3}>Employment Details</Title>
//                     <SimpleGrid cols={4} spacing="lg" mb="md" style={{ margin: "10px 20px 0 20px" }}>
//                         <TextInput label="Date of Joining" placeholder="Select date" type="date" {...form.getInputProps("dateOfJoining")} required />
//                         <TextInput label="Employment Type" placeholder="Enter Employment Type" {...form.getInputProps("employmentType")} required />
//                         <TextInput label="Driver Code" placeholder="Enter Driver Code" disabled {...form.getInputProps("driverCode")} required />
//                         <Select label="Assigned Depot/branch" placeholder="Enter Assigned Depot/branch" data={branches} {...form.getInputProps("assignedDepot")} required searchable />
//                     </SimpleGrid>

//                     <Divider my="lg" />
//                     <Title style={{ marginLeft: "20px" }} order={3}>Work Experience</Title>
//                     <SimpleGrid cols={2} spacing="lg" mb="md" style={{ margin: "10px 20px 0 20px" }}>
//                         <TextInput label="Total Driving Experience" placeholder="YY/MM" {...form.getInputProps("totalDrivingExperience")} required />
//                         <MultiSelect
//                             label="Vehicle Types Operated"
//                             placeholder="Select"
//                             data={["LMV (Light Motor Vehicle)", "HMV (Heavy Motor Vehicle)", "MCWG (Motorcycle With Gear)", "MCWOG (Motorcycle Without Gear)", "HTV (Heavy Transport Vehicle)", "LMV-NT (Light Motor Vehicle - Non-Transport)", "LMV-TR (Light Motor Vehicle - Transport)", "HGMV (Heavy Goods Motor Vehicle)", "HPMV (Heavy Passenger Motor Vehicle)", "Hazardous Material Vehicle", "E-Rickshaw/E-Cart", "Tractor", "Forklift", "Trailer", "Ambulance", "Fire Engine"]}
//                             {...form.getInputProps("vehicleTypesOperated")}
//                             required
//                         />
//                     </SimpleGrid>

//                     <Title style={{ marginLeft: "20px" }} order={4}>Previous Employers</Title>
//                     {form.values.previousEmployers.map((employer, index) => (
//                         <SimpleGrid key={index} cols={3} spacing="lg" mb="md" style={{ margin: "10px 20px 0 20px" }}>
//                             <TextInput label="Employer Name" placeholder="Enter employer name" value={employer.employerName} onChange={(e) => handlePreviousEmployerChange(index, "employerName", e.target.value)} error={form.errors.previousEmployers?.[index]?.employerName || null} required />
//                             <TextInput label="Company Name" placeholder="Enter Company Name" value={employer.companyName} onChange={(e) => handlePreviousEmployerChange(index, "companyName", e.target.value)} error={form.errors.previousEmployers?.[index]?.companyName || null} required />
//                             <TextInput label="Duration" placeholder="Enter Duration" value={employer.duration} onChange={(e) => handlePreviousEmployerChange(index, "duration", e.target.value)} error={form.errors.previousEmployers?.[index]?.duration || null} required />
//                         </SimpleGrid>
//                     ))}
//                 </Container>
//             </Paper>
//         </form>
//     );
// };

// export default EditDriverDetailForm;


// import React, { useState, useEffect } from "react";
// import {
//     Tabs,
//     Box,
//     Grid,
//     Group,
//     Button,
//     TextInput,
//     Textarea,
//     Select,
//     MultiSelect,
//     FileInput,
//     Container,
//     Alert,
//     Paper,
//     Divider,
//     SimpleGrid,
//     Title,
//     NumberInput,
//     ActionIcon,
//     Checkbox,
//     Autocomplete,
// } from "@mantine/core";
// import { useForm } from "@mantine/form";
// import { IconPlus, IconUpload, IconCheck, IconX } from "@tabler/icons-react";
// import { notifications } from "@mantine/notifications";

// const EditDriverDetailForm = ({ driverData, onClose }) => {
//     const [loading, setloading] = useState(false);
//     const [sameAsPermanent, setSameAsPermanent] = useState(false);
//     const [branches, setBranches] = useState('');
//     const [otpSent, setOtpSent] = useState(false);
//     const [otp, setOtp] = useState('');
//     const [generatedOtp, setGeneratedOtp] = useState('');
//     const [otpVerified, setOtpVerified] = useState(false);
//     const sendOtp = () => {
//         const randomOtp = Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit OTP
//         setGeneratedOtp(randomOtp);
//         setOtpSent(true);
//         setOtp('');
//         setOtpVerified(false);

//         // Replace this with your actual OTP sending API call
//         alert(`OTP sent to ${form.values.phoneNumber}: ${randomOtp}`);
//     };

//     const verifyOtp = () => {
//         if (otp === generatedOtp) {
//             setOtpVerified(true);
//             // alert("OTP verified successfully!");
//             notifications.show({
//                 // title: 'Default notification',
//                 message: 'OTP verified successfully',
//               })
//         } else {
//             alert("Invalid OTP. Please try again.");
//         }
//     };



//     const form = useForm({
//         initialValues: {
//             driverId: "",
//             driverName: "",
//             dateOfBirth: "",
//             gender: "",
//             email: "",
//             phoneNumber: "",
//             driverStatus: "AVAILABLE",
//             permanentAddressLine1: "",
//             permanentAddressLine2: "",
//             permanentStreetName: "",
//             permanentCity: "",
//             permanentState: "",
//             permanentCountry: "",
//             permanentZipCode: "",
//             permanentDistrict: "",
//             currentAddressLine1: "",
//             currentAddressLine2: "",
//             currentStreetName: "",
//             currentCity: "",
//             currentState: "",
//             currentCountry: "",
//             currentZipCode: "",
//             currentDistrict: "",
//             licenseNumber: "",
//             licenseType: "",
//             licenseIssuingAuthority: "",
//             licenseIssuanceDate: "",
//             licenseExpiryDate: "",
//             endorsement: null,
//             dateOfJoining: "",
//             employmentType: "",
//             driverCode: '',
//             assignedDepot: "",
//             totalDrivingExperience: "",
//             vehicleTypesOperated: [],
//             previousEmployers: [
//                 {
//                     employerName: "",
//                     companyName: "",
//                     duration: "",
//                     vehicleTypesOperated: [],
//                     reasonForLeaving: "",
//                     yearsOfExperience: "",
//                 },
//             ],
//             medicalCertificateStatus: "",
//             backgroundCheck: "",
//             insuranceCoverage: "",
//             trainingCertificationDetails: "",
//             accidentReport: "",
//             driverLicense: null,
//             passport: null,
//             aadharCard: null,
//             medicalCertificateFitness: null,
//             insurancePolicyCertificate: null,
//             addressProof: null,
//             driverPhoto: null,
//             maritalStatus: "",
//             languagesKnown: [],
//             bloodGroup: "",
//         },
//         validate: {
//             driverName: (value) => value.length > 0 ? null : "Driver Name is required",
//             email: (value) => /^\S+@\S+$/.test(value) ? null : "Invalid email format",
//             phoneNumber: (value) => /^[0-9]{10}$/.test(value) ? null : "Invalid phone number",
//             licenseNumber: (value) => value.length > 0 ? null : "License number is required",
//             permanentZipCode: (value) => /^[0-9]{6}$/.test(value) ? null : "Invalid Zip Code",
//         },
//     });

//     const handlePreviousEmployerChange = (index, field, value) => {
//         const updatedEmployers = [...form.values.previousEmployers];
//         updatedEmployers[index][field] = value;
//         form.setFieldValue("previousEmployers", updatedEmployers);
//     };

//     useEffect(() => {
//         if (driverData) {
//             form.setValues({
//                 driverId: driverData.id || '',
//                 driverName: driverData.driverName || '',
//                 dateOfBirth: driverData.dateOfBirth || '',
//                 gender: driverData.gender || '',
//                 email: driverData.email || '',
//                 phoneNumber: driverData.phoneNumber || '',
//                 driverStatus: driverData.driverStatus || '',
//                 licenseNumber: driverData.licenseNumber || '',
//                 licenseType: driverData.licenseType || '',
//                 assignedDepot: driverData.assignedDepot || '',
//                 // Add more fields as needed
//             });
//         }
//     }, [driverData]);

//     const addEmployer = () => {
//         form.setFieldValue("previousEmployers", [
//             ...form.values.previousEmployers,
//             {
//                 employerName: "",
//                 companyName: "",
//                 duration: "",
//                 vehicleTypesOperated: [],
//                 reasonForLeaving: "",
//                 yearsOfExperience: "",
//             },
//         ]);
//     };

//     const removeEmployer = (index) => {
//         form.setFieldValue(
//             "previousEmployers",
//             form.values.previousEmployers.filter((_, i) => i !== index)
//         );
//     };

//     const handlecheckboxonclick = (event) => {
//         if (event) {
//             form.setFieldValue("currentStreetName", form.values.permanentStreetName);
//             form.setFieldValue("currentAddressLine1", form.values.permanentAddressLine1);
//             form.setFieldValue("currentAddressLine2", form.values.permanentAddressLine2);
//             form.setFieldValue("currentCity", form.values.permanentCity);
//             form.setFieldValue("currentState", form.values.permanentState);
//             form.setFieldValue("currentCountry", form.values.permanentCountry);
//             form.setFieldValue("currentZipCode", form.values.permanentZipCode);
//         } else {
//             form.setFieldValue("currentStreetName", "");
//             form.setFieldValue("currentCity", "");
//             form.setFieldValue("currentState", "");
//             form.setFieldValue("currentCountry", "");
//             form.setFieldValue("currentZipCode", "");
//         }
//         setSameAsPermanent(event);
//     };

//     return (
//         <form>
//             <Paper shadow="xs" padding="md" pt={20} style={{ maxWidth: "100%", height: "100%", position: "relative" }}>
//                 <Container mt={30} pb={30} size="md" style={{ maxWidth: "100%", width: "100%" }}>
//                     <Title style={{ marginLeft: "20px" }} order={3}>
//                         Personal Details
//                     </Title>

//                     <SimpleGrid
//                         style={{ marginLeft: "20px", marginTop: "10px", marginRight: "20px" }}
//                         cols={3}
//                         spacing="lg"
//                         mb="md"
//                     >
//                         <TextInput
//                             label="Driver Name"
//                             placeholder="Enter Driver's Name"
//                             {...form.getInputProps("driverName")}
//                             required
//                         />
//                         <TextInput
//                             label="Date of Birth"
//                             placeholder="Date of Birth"
//                             style={{ width: "100%" }}
//                             type="date"
//                             {...form.getInputProps("dateOfBirth")}
//                             required
//                         />
//                         <Autocomplete
//                             label="Gender"
//                             placeholder="Select Gender"
//                             data={["male", "female", "other"]}
//                             {...form.getInputProps("gender")}
//                             required
//                         />
//                         {/* <TextInput
//                             label="Phone Number"
//                             placeholder="Enter Phone Number"
//                             type="Number"
//                             {...form.getInputProps("phoneNumber")}
//                             required
//                         /> */}
//                         <Group align="flex-end" grow>
//                             <TextInput
//                                 label="Phone Number"
//                                 placeholder="Enter Phone Number"
//                                 type="tel"
//                                 {...form.getInputProps("phoneNumber")}
//                                 required
//                                 disabled={otpVerified} // prevent editing after OTP is verified
//                             />
//                             <Button
//                                 onClick={sendOtp}
//                                 disabled={!form.values.phoneNumber || otpSent}
//                                 variant="outline"
//                                 color="blue"
//                             >
//                                 {otpSent ? "OTP Sent" : "Send OTP"}
//                             </Button>
//                         </Group>
//                             <Group align="flex-end" mt="xs" grow>
//                                 <TextInput
//                                     label="Enter OTP"
//                                     placeholder="Enter the OTP"
//                                     value={otp}
//                                     onChange={(event) => setOtp(event.currentTarget.value)}
//                                 />
//                                 <Button size="sm" onClick={verifyOtp} variant="light" color="green">
//                                     Verify OTP
//                                 </Button>
//                             </Group>

//                         {/* {otpVerified && (
//                             <Alert title="Phone number verified successfully!" color="green" mt="xs" icon={<IconCheck size={16} />} />
//                         )} */}

//                         <TextInput
//                             label="Email"
//                             placeholder="Enter email address"
//                             {...form.getInputProps("email")}
//                             required
//                             mt={10}
//                         />
//                         <Select
//                             label="Driver Status"
//                             data={["ASSIGNED", "AVAILABLE", "UNAVAILABLE","ACTIVE",'INACTIVE']}
//                             placeholder="Enter Driver Status"
//                             defaultValue={"ASSIGNED"}
//                             value={"ASSIGNED"}
//                             // disabled
//                             {...form.getInputProps("driverStatus")}
//                             required
//                         />
//                     </SimpleGrid>
//                     <Divider my="lg" />
//                     <Title style={{ marginLeft: "20px" }} order={3}>
//                         Address Details
//                     </Title>

//                     <Title style={{ marginLeft: "20px" }} order={4}>
//                         Permanent Address
//                     </Title>
//                     <SimpleGrid
//                         style={{
//                             marginLeft: "20px",
//                             marginTop: "10px",
//                             marginRight: "20px",
//                         }}
//                         cols={3}
//                         spacing="lg"
//                     >
//                         {/* <TextInput
//                                   label="Street Name"
//                                   placeholder="Enter Street Name"
//                                   {...form.getInputProps("permanentStreetName")}
//                                   required
//                                 /> */}
//                         <TextInput
//                             label="Address Line 1"
//                             placeholder="Enter Address Line 1"
//                             {...form.getInputProps("permanentAddressLine1")}
//                             required
//                         />

//                         <TextInput
//                             label="Address Line 2"
//                             placeholder="Enter Address Line 2"
//                             {...form.getInputProps("permanentAddressLine2")}
//                         />

//                         <TextInput
//                             label="City"
//                             placeholder="Enter City"
//                             {...form.getInputProps("permanentCity")}
//                             required
//                         />

//                         <TextInput
//                             label="Pin Code"
//                             placeholder="Enter Pin Code"
//                             {...form.getInputProps("permanentZipCode")}
//                             required
//                         />

//                         <TextInput
//                             label="District"
//                             placeholder="Enter District"
//                             {...form.getInputProps("permanentDistrict")}
//                             required
//                         />

//                         <TextInput
//                             label="State"
//                             placeholder="Enter State"
//                             {...form.getInputProps("permanentState")}
//                             required
//                         />
//                         <TextInput
//                             label="Country"
//                             placeholder="Enter Country"
//                             {...form.getInputProps("permanentCountry")}
//                             required
//                         />


//                     </SimpleGrid>
//                     <Divider my="lg" />
//                     <Title style={{ marginLeft: "20px" }} order={4}>
//                         Current Address
//                     </Title>
//                     <Checkbox
//                         ml={20}
//                         mt={10}
//                         checked={sameAsPermanent}
//                         onChange={(event) => handlecheckboxonclick(event.currentTarget.checked)}
//                         label="Same As Permanent Address"
//                     />
//                     <SimpleGrid
//                         style={{
//                             marginLeft: "20px",
//                             marginTop: "10px",
//                             marginRight: "20px",
//                         }}
//                         cols={3}
//                         spacing="lg"
//                     >
//                         {/* <TextInput
//                                                       label="Street Name"
//                                                       placeholder="Enter Street Name"
//                                                       {...form.getInputProps("currentStreetName")}
//                                                     // required
//                                                     /> */}

//                         <TextInput
//                             label="Address Line 1"
//                             placeholder="Enter Address Line 1"
//                             {...form.getInputProps("currentAddressLine1")}
//                         />

//                         <TextInput
//                             label="Address Line 2"
//                             placeholder="Enter Address Line 2"
//                             {...form.getInputProps("currentAddressLine2")}
//                         />

//                         <TextInput
//                             label="City"
//                             placeholder="Enter City"
//                             {...form.getInputProps("currentCity")}
//                         // required
//                         />

//                         <TextInput
//                             label="Pin Code"
//                             placeholder="Enter Pin Code"
//                             {...form.getInputProps("currentZipCode")}
//                         // required
//                         />

//                         <TextInput
//                             label="District"
//                             placeholder="Enter District"
//                             {...form.getInputProps("currentDistrict")}
//                         // required
//                         />

//                         <TextInput
//                             label="State"
//                             placeholder="Enter State"
//                             {...form.getInputProps("currentState")}
//                         // required
//                         />
//                         <TextInput
//                             label="Country"
//                             placeholder="Enter Country"
//                             {...form.getInputProps("currentCountry")}
//                         // required
//                         />


//                     </SimpleGrid>
//                     <Divider my="lg" />
//                     <Title style={{ marginLeft: "20px" }} order={3}>
//                         License Details
//                     </Title>
//                     <SimpleGrid
//                         style={{
//                             marginLeft: "20px",
//                             marginTop: "10px",
//                             marginRight: "20px",
//                         }}
//                         cols={4}
//                         spacing="lg"
//                     >
//                         <TextInput
//                             label="License Number"
//                             placeholder="Enter License Number"
//                             type="Number"
//                             {...form.getInputProps("licenseNumber")}
//                             required
//                         />

//                         <TextInput
//                             label="License Type"
//                             placeholder="Enter License Type"
//                             {...form.getInputProps("licenseType")}
//                             required
//                         />
//                         <TextInput
//                             label="License Issuing Authority"
//                             placeholder="Enter License Issuing Authority"
//                             {...form.getInputProps("licenseIssuingAuthority")}
//                             required
//                         />

//                         <TextInput
//                             label="License Issuance date"
//                             placeholder="Select date"
//                             style={{ width: "100%" }}
//                             type="date"
//                             {...form.getInputProps("licenseIssuanceDate")}
//                             required
//                         />

//                         <TextInput
//                             label="License Expiry date"
//                             placeholder="select date"
//                             style={{ width: "100%" }}
//                             type="date"
//                             {...form.getInputProps("licenseExpiryDate")}
//                             required
//                         />

//                         <TextInput
//                             label="Endorsements"
//                             placeholder="Enter Endorsements"
//                             style={{ width: "100%" }}
//                             {...form.getInputProps("endorsement")}
//                             required
//                         />

//                     </SimpleGrid>
//                     <Divider my="lg" />
//                     <Title style={{ marginLeft: "20px" }} order={3}>
//                         Employment Details
//                     </Title>
//                     <SimpleGrid
//                         style={{
//                             marginLeft: "20px",
//                             marginTop: "10px",
//                             marginRight: "20px",
//                         }}
//                         cols={4}
//                         spacing="lg"
//                         mb="md"
//                     >
//                         <TextInput
//                             label="Date of Joining"
//                             placeholder="Select date"
//                             style={{ width: "100%" }}
//                             type="date"
//                             {...form.getInputProps("dateOfJoining")}
//                             required
//                         />

//                         <TextInput
//                             label="Employment Type"
//                             placeholder="Enter Employment Type"
//                             {...form.getInputProps("employmentType")}
//                             required
//                         />

//                         <TextInput
//                             label="Driver Code"
//                             disabled
//                             placeholder="Enter Driver Code"
//                             {...form.getInputProps("driverCode")}
//                             required
//                         />

//                         <Autocomplete
//                             label="Assigned Depot/branch"
//                             placeholder="Enter Assigned Depot/branch"
//                             data={branches}
//                             {...form.getInputProps("assignedDepot")}
//                             required
//                             searchable
//                         />
//                     </SimpleGrid>
//                     <Divider my="lg" />
//                     <Title style={{ marginLeft: "20px" }} order={3}>
//                         Work Experience
//                     </Title>
//                     <SimpleGrid
//                         style={{
//                             marginLeft: "20px",
//                             marginTop: "10px",
//                             marginRight: "20px",
//                         }}
//                         cols={2}
//                         spacing="lg"
//                         mb="md"
//                     >
//                         <TextInput
//                             label="Total Driving Experience"
//                             placeholder="YY/MM"
//                             {...form.getInputProps("totalDrivingExperience")}
//                             required
//                         />
//                         <MultiSelect
//                             label="Vehicle Types Operated"
//                             placeholder="Select"
//                             data={[
//                                 "LMV (Light Motor Vehicle)",
//                                 "HMV (Heavy Motor Vehicle)",
//                                 "MCWG (Motorcycle With Gear)",
//                                 "MCWOG (Motorcycle Without Gear)",
//                                 "HTV (Heavy Transport Vehicle)",
//                                 "LMV-NT (Light Motor Vehicle - Non-Transport)",
//                                 "LMV-TR (Light Motor Vehicle - Transport)",
//                                 "HGMV (Heavy Goods Motor Vehicle)",
//                                 "HPMV (Heavy Passenger Motor Vehicle)",
//                                 "Hazardous Material Vehicle",
//                                 "E-Rickshaw/E-Cart",
//                                 "Tractor",
//                                 "Forklift",
//                                 "Trailer",
//                                 "Ambulance",
//                                 "Fire Engine",
//                             ]}
//                             {...form.getInputProps("vehicleTypesOperated")}
//                             required
//                         />
//                     </SimpleGrid>
//                     <Title style={{ marginLeft: "20px" }} order={4}>
//                         Previous Employers
//                     </Title>
//                     {form.values.previousEmployers.map((employer, index) => (
//                         <div key={index}>
//                             <SimpleGrid
//                                 style={{
//                                     marginLeft: "20px",
//                                     marginTop: "10px",
//                                     marginRight: "20px",
//                                 }}
//                                 cols={3}
//                                 spacing="lg"
//                                 mb="md"
//                             >
//                                 <TextInput
//                                     label="Employer Name"
//                                     placeholder="Enter employer name"
//                                     value={employer.employerName}
//                                     onChange={(e) =>
//                                         handlePreviousEmployerChange(
//                                             index,
//                                             "employerName",
//                                             e.target.value
//                                         )
//                                     }
//                                     error={
//                                         form.errors.previousEmployers?.[index]?.employerName || null
//                                     }
//                                     required
//                                 />
//                                 <TextInput
//                                     label="Company Name"
//                                     placeholder="Enter Company Name"
//                                     value={employer.companyName}
//                                     onChange={(e) =>
//                                         handlePreviousEmployerChange(
//                                             index,
//                                             "companyName",
//                                             e.target.value
//                                         )
//                                     }
//                                     error={
//                                         form.errors.previousEmployers?.[index]?.companyName || null
//                                     }
//                                     required
//                                 />
//                                 <TextInput
//                                     label="Duration"
//                                     placeholder="Enter Duration"
//                                     value={employer.duration}
//                                     onChange={(e) =>
//                                         handlePreviousEmployerChange(
//                                             index,
//                                             "duration",
//                                             e.target.value
//                                         )
//                                     }
//                                     error={
//                                         form.errors.previousEmployers?.[index]?.duration || null
//                                     }
//                                     required
//                                 />
//                                 <MultiSelect
//                                     label="Vehicle Types Operated"
//                                     placeholder="Select"
//                                     data={[
//                                         "LMV (Light Motor Vehicle)",
//                                         "HMV (Heavy Motor Vehicle)",
//                                         "MCWG (Motorcycle With Gear)",
//                                         "MCWOG (Motorcycle Without Gear)",
//                                         "HTV (Heavy Transport Vehicle)",
//                                         "LMV-NT (Light Motor Vehicle - Non-Transport)",
//                                         "LMV-TR (Light Motor Vehicle - Transport)",
//                                         "HGMV (Heavy Goods Motor Vehicle)",
//                                         "HPMV (Heavy Passenger Motor Vehicle)",
//                                         "Hazardous Material Vehicle",
//                                         "E-Rickshaw/E-Cart",
//                                         "Tractor",
//                                         "Forklift",
//                                         "Trailer",
//                                         "Ambulance",
//                                         "Fire Engine",
//                                     ]}
//                                     {...form.getInputProps("vehicleTypesOperated")}
//                                     value={employer.vehicleTypesOperated}
//                                     onChange={(Text) =>
//                                         handlePreviousEmployerChange(
//                                             index,
//                                             "vehicleTypesOperated",
//                                             Text
//                                         )
//                                     }
//                                     required
//                                 />
//                                 <TextInput
//                                     label="Years Of Experience"
//                                     placeholder="Enter Years Of Experience"
//                                     value={employer.yearsOfExperience}
//                                     onChange={(e) =>
//                                         handlePreviousEmployerChange(
//                                             index,
//                                             "yearsOfExperience",
//                                             e.target.value
//                                         )
//                                     }
//                                     error={
//                                         form.errors.previousEmployers?.[index]?.yearsOfExperience || null
//                                     }
//                                     required
//                                 />
//                             </SimpleGrid>

//                             <SimpleGrid
//                                 style={{
//                                     marginLeft: "20px",
//                                     marginTop: "10px",
//                                     marginRight: "20px",
//                                 }}
//                                 cols={1}
//                                 spacing="lg"
//                                 mb="md"
//                             >
//                                 <Textarea
//                                     label="Reason for Leaving"
//                                     placeholder="Enter Reason"
//                                     value={employer.reasonForLeaving}
//                                     onChange={(e) =>
//                                         handlePreviousEmployerChange(
//                                             index,
//                                             "reasonForLeaving",
//                                             e.target.value
//                                         )
//                                     }
//                                     required
//                                     error={
//                                         form.errors.previousEmployers?.[index]?.reasonForLeaving ||
//                                         null
//                                     }
//                                 />
//                             </SimpleGrid>
//                             <Group
//                                 style={{
//                                     margin: "20px",
//                                 }}
//                             >
//                                 <Button
//                                     onClick={() => removeEmployer(index)}
//                                     color="red"
//                                     variant="outline"
//                                 >
//                                     Remove Employer
//                                 </Button>
//                             </Group>
//                         </div>
//                     ))}
//                     <Group
//                         style={{
//                             margin: "20px",
//                             justifyContent: "flex-start",
//                         }}
//                     >
//                         <Button onClick={addEmployer}>Add Employer</Button>
//                     </Group>

//                     <Divider my="lg" />
//                     <Title style={{ marginLeft: "20px" }} order={3}>
//                         Compliance Details
//                     </Title>

//                     <SimpleGrid
//                         style={{
//                             marginLeft: "20px",
//                             marginTop: "10px",
//                             marginRight: "20px",
//                         }}
//                         cols={4}
//                         spacing="lg"
//                         mb="md"
//                     >
//                         <Select
//                             label="Medical Certificate Status"
//                             placeholder="Select"
//                             data={["Valid", "Expired", "Pending"]}
//                             {...form.getInputProps("medicalCertificateStatus")}
//                             required
//                         />

//                         <Select
//                             label="Background Check"
//                             placeholder="Select"
//                             data={["Completed", "Pending", "Failed"]}
//                             {...form.getInputProps("backgroundCheck")}
//                             required
//                         />

//                         <TextInput
//                             label="Insurance Coverage"
//                             placeholder="Enter Policy Number"
//                             data={["Yes", "No"]}
//                             {...form.getInputProps("insuranceCoverage")}
//                             required
//                         />

//                         <TextInput
//                             label="Training Certifications"
//                             placeholder="Enter Types"
//                             {...form.getInputProps("trainingCertificationDetails")}
//                         />
//                     </SimpleGrid>
//                     <SimpleGrid
//                         style={{
//                             marginLeft: "20px",
//                             marginTop: "10px",
//                             marginRight: "20px",
//                         }}
//                         cols={1}
//                         spacing="lg"
//                         mb="md"
//                     >
//                         <Textarea
//                             label="Accident/Incident Report"
//                             placeholder="Write here"
//                             {...form.getInputProps("accidentReport")}
//                             required
//                         />
//                     </SimpleGrid>

//                     <Divider my="lg" />
//                     <Title style={{ marginLeft: "20px" }} order={3}>
//                         Additional Information
//                     </Title>

//                     <SimpleGrid
//                         style={{
//                             marginLeft: "20px",
//                             marginTop: "10px",
//                             marginRight: "20px",
//                         }}
//                         cols={4}
//                         spacing="lg"
//                         mb="md"
//                     >
//                         <FileInput
//                             label="Driver's Photo"
//                             placeholder={
//                                 <>
//                                     <IconUpload size={16} style={{ marginRight: 8 }} />
//                                     Upload Driver's Photo
//                                 </>
//                             }
//                             value={form.values.driverPhoto || null} // Ensure it's null when empty
//                             onChange={(file) => form.setFieldValue("driverPhoto", file)}
//                         />

//                         <Select
//                             label="Marital Status"
//                             placeholder="Select Marital Status"
//                             data={["Married", "Unmarried"]}
//                             {...form.getInputProps("maritalStatus")}
//                             required
//                         />
//                         <MultiSelect
//                             label="Languages Known"
//                             placeholder="Select Languages"
//                             data={["Hindi", "English"]}
//                             {...form.getInputProps("languagesKnown")}
//                             required
//                         />
//                         <Select
//                             label="Blood Group"
//                             placeholder="Select Blood Group"
//                             data={["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]}
//                             {...form.getInputProps("bloodGroup")}
//                             required
//                         />
//                     </SimpleGrid>

//                     <Group
//                         style={{
//                             margin: "20px",
//                             justifyContent: "space-between",
//                         }}
//                     >
//                         <Button
//                             type="cancel"
//                             variant="outline"
//                             onClick={() => form.reset()}
//                         >
//                             Cancel
//                         </Button>
//                         <Button type="submit" disabled={loading}>
//                             Submit
//                         </Button>
//                     </Group>
//                 </Container>
//             </Paper>
//         </form>
//     );
// };

// export default EditDriverDetailForm;


// import React, { useState, useEffect } from "react";
// import {
//     Tabs,
//     Box,
//     Grid,
//     Group,
//     Button,
//     TextInput,
//     Textarea,
//     Select,
//     MultiSelect,
//     FileInput,
//     Container,
//     Alert,
//     Paper,
//     Divider,
//     SimpleGrid,
//     Title,
//     NumberInput,
//     ActionIcon,
//     Checkbox,
//     Autocomplete,
// } from "@mantine/core";
// import { useForm } from "@mantine/form";
// import { IconPlus, IconUpload, IconCheck, IconX } from "@tabler/icons-react";
// import { notifications } from "@mantine/notifications";
// import axios from "axios";

// const EditDriverDetailForm = ({ driverData, onClose }) => {
//     const [loading, setLoading] = useState(false);
//     const [sameAsPermanent, setSameAsPermanent] = useState(false);
//     const [branches, setBranches] = useState([]);
//     const [otpSent, setOtpSent] = useState(false);
//     const [otp, setOtp] = useState('');
//     const [generatedOtp, setGeneratedOtp] = useState('');
//     const [otpVerified, setOtpVerified] = useState(false);

//     // const sendOtp = () => {
//     //     const randomOtp = Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit OTP
//     //     setGeneratedOtp(randomOtp);
//     //     setOtpSent(true);
//     //     setOtp('');
//     //     setOtpVerified(false);
//     //     alert(`OTP sent to ${form.values.phoneNumber}: ${randomOtp}`);
//     // };

//     // const verifyOtp = () => {
//     //     if (otp === generatedOtp) {
//     //         setOtpVerified(true);
//     //         notifications.show({
//     //             message: 'OTP verified successfully',
//     //             color: 'green',
//     //         });
//     //     } else {
//     //         notifications.show({
//     //             message: 'Invalid OTP. Please try again.',
//     //             color: 'red',
//     //         });
//     //     }
//     // };
//     const sendOtp = async () => {
//         try {
//             await axios.post(`http://localhost:9090/user/send-otp?email=${encodeURIComponent(form.values.email)}`);
//             setOtpSent(true);
//             setOtp('');
//             setOtpVerified(false);
//             notifications.show({
//                 message: 'OTP sent to your email successfully.',
//                 color: 'green',
//             });
//         } catch (error) {
//             notifications.show({
//                 message: 'Failed to send OTP. Please try again.',
//                 color: 'red',
//             });
//             console.error('Send OTP error:', error);
//         }
//     };

//     const verifyOtp = async () => {
//         try {
//             const response = await axios.post(
//                 `http://localhost:9090/user/verify-otp?email=${encodeURIComponent(form.values.email)}&otp=${encodeURIComponent(otp)}`
//             );
//             if (response.data === true || response.data.verified === true) {
//                 setOtpVerified(true);
//                 notifications.show({
//                     message: 'OTP verified successfully',
//                     color: 'green',
//                 });
//             } else {
//                 notifications.show({
//                     message: 'Invalid OTP. Please try again.',
//                     color: 'red',
//                 });
//             }
//         } catch (error) {
//             notifications.show({
//                 message: 'Verification failed. Please try again.',
//                 color: 'red',
//             });
//             console.error('Verify OTP error:', error);
//         }
//     };

//     const form = useForm({
//         initialValues: {
//             driverId: "",
//             driverName: "",
//             dateOfBirth: "",
//             gender: "",
//             email: "",
//             phoneNumber: "",
//             driverStatus: "AVAILABLE",
//             permanentAddressLine1: "",
//             permanentAddressLine2: "",
//             permanentStreetName: "",
//             permanentCity: "",
//             permanentState: "",
//             permanentCountry: "",
//             permanentZipCode: "",
//             permanentDistrict: "",
//             currentAddressLine1: "",
//             currentAddressLine2: "",
//             currentStreetName: "",
//             currentCity: "",
//             currentState: "",
//             currentCountry: "",
//             currentZipCode: "",
//             currentDistrict: "",
//             licenseNumber: "",
//             licenseType: "",
//             licenseIssuingAuthority: "",
//             licenseIssuanceDate: "",
//             licenseExpiryDate: "",
//             endorsement: null,
//             dateOfJoining: "",
//             employmentType: "",
//             driverCode: '',
//             assignedDepot: "",
//             totalDrivingExperience: "",
//             vehicleTypesOperated: [],
//             previousEmployers: [
//                 {
//                     employerName: "",
//                     companyName: "",
//                     duration: "",
//                     vehicleTypesOperated: [],
//                     reasonForLeaving: "",
//                     yearsOfExperience: "",
//                 },
//             ],
//             medicalCertificateStatus: "",
//             backgroundCheck: "",
//             insuranceCoverage: "",
//             trainingCertificationDetails: "",
//             accidentReport: "",
//             driverLicense: null,
//             passport: null,
//             aadharCard: null,
//             medicalCertificateFitness: null,
//             insurancePolicyCertificate: null,
//             addressProof: null,
//             driverPhoto: null,
//             maritalStatus: "",
//             languagesKnown: [],
//             bloodGroup: "",
//         },
//         validate: {
//             driverName: (value) => value.length > 0 ? null : "Driver Name is required",
//             email: (value) => /^\S+@\S+$/.test(value) ? null : "Invalid email format",
//             phoneNumber: (value) => /^[0-9]{10}$/.test(value) ? null : "Invalid phone number",
//             licenseNumber: (value) => value.length > 0 ? null : "License number is required",
//             permanentZipCode: (value) => /^[0-9]{6}$/.test(value) ? null : "Invalid Zip Code",
//         },
//     });

//     const handlePreviousEmployerChange = (index, field, value) => {
//         const updatedEmployers = [...form.values.previousEmployers];
//         updatedEmployers[index][field] = value;
//         form.setFieldValue("previousEmployers", updatedEmployers);
//     };

//     useEffect(() => {
//         if (driverData) {
//             form.setValues({
//                 driverId: driverData.id || '',
//                 driverName: driverData.driverName || '',
//                 dateOfBirth: driverData.dateOfBirth || '',
//                 gender: driverData.gender || '',
//                 email: driverData.email || '',
//                 phoneNumber: driverData.phoneNumber || '',
//                 driverStatus: driverData.driverStatus || 'AVAILABLE',
//                 permanentAddressLine1: driverData.permanentAddressLine1 || '',
//                 permanentAddressLine2: driverData.permanentAddressLine2 || '',
//                 permanentCity: driverData.permanentCity || '',
//                 permanentDistrict: driverData.permanentDistrict || '',
//                 permanentState: driverData.permanentState || '',
//                 permanentCountry: driverData.permanentCountry || '',
//                 permanentZipCode: driverData.permanentPinCode || '',
//                 currentAddressLine1: driverData.currentAddressLine1 || '',
//                 currentAddressLine2: driverData.currentAddressLine2 || '',
//                 currentCity: driverData.currentCity || '',
//                 currentDistrict: driverData.currentDistrict || '',
//                 currentState: driverData.currentState || '',
//                 currentCountry: driverData.currentCountry || '',
//                 currentZipCode: driverData.currentPinCode || '',
//                 licenseNumber: driverData.licenseNumber || '',
//                 licenseType: driverData.licenseType || '',
//                 licenseIssuingAuthority: driverData.licenseIssuingAuthority || '',
//                 licenseIssuanceDate: driverData.licenseIssuanceDate || '',
//                 licenseExpiryDate: driverData.licenseExpiryDate || '',
//                 endorsement: driverData.endorsement || '',
//                 dateOfJoining: driverData.dateOfJoining || '',
//                 employmentType: driverData.employmentType || '',
//                 driverCode: driverData.driverCode || '',
//                 assignedDepot: driverData.assignedDepot || '',
//                 totalDrivingExperience: driverData.totalDrivingExperience || '',
//                 vehicleTypesOperated: driverData.vehicleTypesOperated ? driverData.vehicleTypesOperated.split(', ') : [],
//                 medicalCertificateStatus: driverData.medicalCertificateStatus || '',
//                 backgroundCheck: driverData.backgroundCheck || '',
//                 insuranceCoverage: driverData.insuranceCoverage || '',
//                 trainingCertificationDetails: driverData.trainingCertificationDetails || '',
//                 accidentReport: driverData.accidentReport || '',
//                 maritalStatus: driverData.maritalStatus || '',
//                 languagesKnown: driverData.languagesKnown ? driverData.languagesKnown.split(', ') : [],
//                 bloodGroup: driverData.bloodGroup || '',
//             });
//         }
//     }, [driverData]);

//     const addEmployer = () => {
//         form.setFieldValue("previousEmployers", [
//             ...form.values.previousEmployers,
//             {
//                 employerName: "",
//                 companyName: "",
//                 duration: "",
//                 vehicleTypesOperated: [],
//                 reasonForLeaving: "",
//                 yearsOfExperience: "",
//             },
//         ]);
//     };

//     const removeEmployer = (index) => {
//         form.setFieldValue(
//             "previousEmployers",
//             form.values.previousEmployers.filter((_, i) => i !== index)
//         );
//     };

//     const handleCheckboxOnClick = (event) => {
//         if (event) {
//             form.setFieldValue("currentStreetName", form.values.permanentStreetName);
//             form.setFieldValue("currentAddressLine1", form.values.permanentAddressLine1);
//             form.setFieldValue("currentAddressLine2", form.values.permanentAddressLine2);
//             form.setFieldValue("currentCity", form.values.permanentCity);
//             form.setFieldValue("currentState", form.values.permanentState);
//             form.setFieldValue("currentCountry", form.values.permanentCountry);
//             form.setFieldValue("currentZipCode", form.values.permanentZipCode);
//             form.setFieldValue("currentDistrict", form.values.permanentDistrict);
//         } else {
//             form.setFieldValue("currentStreetName", "");
//             form.setFieldValue("currentAddressLine1", "");
//             form.setFieldValue("currentAddressLine2", "");
//             form.setFieldValue("currentCity", "");
//             form.setFieldValue("currentState", "");
//             form.setFieldValue("currentCountry", "");
//             form.setFieldValue("currentZipCode", "");
//             form.setFieldValue("currentDistrict", "");
//         }
//         setSameAsPermanent(event);
//     };

//     const handleSubmit = async (values) => {
//         if (!otpVerified) {
//             notifications.show({
//                 message: 'Please verify the OTP before submitting.',
//                 color: 'red',
//             });
//             return;
//         }

//         setLoading(true);
//         try {
//             // Prepare form data for API
//             const formData = new FormData();
//             Object.keys(values).forEach((key) => {
//                 if (key === 'vehicleTypesOperated' || key === 'languagesKnown') {
//                     formData.append(key, values[key].join(', '));
//                 } else if (key === 'previousEmployers') {
//                     formData.append(key, JSON.stringify(values[key]));
//                 } else if (key === 'driverPhoto' || key === 'driverLicense' || key === 'passport' ||
//                     key === 'aadharCard' || key === 'medicalCertificateFitness' ||
//                     key === 'insurancePolicyCertificate' || key === 'addressProof') {
//                     if (values[key] instanceof File) {
//                         formData.append(key, values[key]);
//                     }
//                 } else {
//                     formData.append(key, values[key] || '');
//                 }
//             });

//             // Make API call
//             const response = await axios.put(
//                 `http://localhost:9090/carrier/drivers/${values.driverId}/update`,
//                 formData,
//                 {
//                     headers: {
//                         'Content-Type': 'multipart/form-data',
//                     },
//                 }
//             );

//             notifications.show({
//                 message: 'Driver details updated successfully!',
//                 color: 'green',
//             });
//             onClose(); // Close the form/modal
//         } catch (error) {
//             notifications.show({
//                 message: error.response?.data?.message || 'Failed to update driver details.',
//                 color: 'red',
//             });
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <form onSubmit={form.onSubmit(handleSubmit)}>
//             <Paper shadow="xs" p="md" pt={20} style={{ maxWidth: "100%", height: "100%", position: "relative" }}>
//                 <Container mt={30} pb={30} size="md" style={{ maxWidth: "100%", width: "100%" }}>
//                     <Title style={{ marginLeft: "20px" }} order={3}>
//                         Personal Details
//                     </Title>

//                     <SimpleGrid
//                         style={{ marginLeft: "20px", marginTop: "10px", marginRight: "20px" }}
//                         cols={3}
//                         spacing="lg"
//                         mb="md"
//                     >
//                         <TextInput
//                             label="Driver Name"
//                             placeholder="Enter Driver's Name"
//                             {...form.getInputProps("driverName")}
//                             required
//                         />
//                         <TextInput
//                             label="Date of Birth"
//                             placeholder="Date of Birth"
//                             style={{ width: "100%" }}
//                             type="date"
//                             {...form.getInputProps("dateOfBirth")}
//                             required
//                         />
//                         <Autocomplete
//                             label="Gender"
//                             placeholder="Select Gender"
//                             data={["male", "female", "other"]}
//                             {...form.getInputProps("gender")}
//                             required
//                         />
//                         <Group align="flex-end" grow>
//                             <TextInput
//                                 label="Email"
//                                 placeholder="Enter Email"
//                                 type="email"
//                                 {...form.getInputProps("email")}
//                                 required
//                                 disabled={otpVerified}
//                             />
//                             <Button
//                                 onClick={sendOtp}
//                                 disabled={!form.values.email || otpSent}
//                                 variant="outline"
//                                 color="blue"
//                             >
//                                 {otpSent ? "OTP Sent" : "Send OTP"}
//                             </Button>
//                         </Group>
//                         <Group align="flex-end" mt="xs" grow>
//                             <TextInput
//                                 label="Enter OTP"
//                                 placeholder="Enter the OTP"
//                                 value={otp}
//                                 onChange={(event) => setOtp(event.currentTarget.value)}
//                                 disabled={otpVerified}
//                             />
//                             <Button size="sm" onClick={verifyOtp} variant="light" color="green" disabled={otpVerified}>
//                                 {otpVerified ? "Verified" : "Verify OTP"}
//                             </Button>
//                         </Group>
//                         {otpVerified && (
//                             <Alert title="OTP verified successfully!" color="green" mt="xs" icon={<IconCheck size={16} />} />
//                         )}
//                         <TextInput
//                             label="Phone Number"
//                             placeholder="Enter Phone Number"
//                             {...form.getInputProps("phoneNumber")}
//                             required
//                             mt={10}
//                         />
//                         <Select
//                             label="Driver Status"
//                             data={["ASSIGNED", "AVAILABLE", "UNAVAILABLE", "ACTIVE", "INACTIVE"]}
//                             placeholder="Enter Driver Status"
//                             defaultValue={"AVAILABLE"}
//                             {...form.getInputProps("driverStatus")}
//                             required
//                         />
//                     </SimpleGrid>
//                     <Divider my="lg" />
//                     <Title style={{ marginLeft: "20px" }} order={3}>
//                         Address Details
//                     </Title>

//                     <Title style={{ marginLeft: "20px" }} order={4}>
//                         Permanent Address
//                     </Title>
//                     <SimpleGrid
//                         style={{
//                             marginLeft: "20px",
//                             marginTop: "10px",
//                             marginRight: "20px",
//                         }}
//                         cols={3}
//                         spacing="lg"
//                     >
//                         <TextInput
//                             label="Address Line 1"
//                             placeholder="Enter Address Line 1"
//                             {...form.getInputProps("permanentAddressLine1")}
//                             required
//                         />
//                         <TextInput
//                             label="Address Line 2"
//                             placeholder="Enter Address Line 2"
//                             {...form.getInputProps("permanentAddressLine2")}
//                         />
//                         <TextInput
//                             label="City"
//                             placeholder="Enter City"
//                             {...form.getInputProps("permanentCity")}
//                             required
//                         />
//                         <TextInput
//                             label="Pin Code"
//                             placeholder="Enter Pin Code"
//                             {...form.getInputProps("permanentZipCode")}
//                             required
//                         />
//                         <TextInput
//                             label="District"
//                             placeholder="Enter District"
//                             {...form.getInputProps("permanentDistrict")}
//                             required
//                         />
//                         <TextInput
//                             label="State"
//                             placeholder="Enter State"
//                             {...form.getInputProps("permanentState")}
//                             required
//                         />
//                         <TextInput
//                             label="Country"
//                             placeholder="Enter Country"
//                             {...form.getInputProps("permanentCountry")}
//                             required
//                         />
//                     </SimpleGrid>
//                     <Divider my="lg" />
//                     <Title style={{ marginLeft: "20px" }} order={4}>
//                         Current Address
//                     </Title>
//                     <Checkbox
//                         ml={20}
//                         mt={10}
//                         checked={sameAsPermanent}
//                         onChange={(event) => handleCheckboxOnClick(event.currentTarget.checked)}
//                         label="Same As Permanent Address"
//                     />
//                     <SimpleGrid
//                         style={{
//                             marginLeft: "20px",
//                             marginTop: "10px",
//                             marginRight: "20px",
//                         }}
//                         cols={3}
//                         spacing="lg"
//                     >
//                         <TextInput
//                             label="Address Line 1"
//                             placeholder="Enter Address Line 1"
//                             {...form.getInputProps("currentAddressLine1")}
//                         />
//                         <TextInput
//                             label="Address Line 2"
//                             placeholder="Enter Address Line 2"
//                             {...form.getInputProps("currentAddressLine2")}
//                         />
//                         <TextInput
//                             label="City"
//                             placeholder="Enter City"
//                             {...form.getInputProps("currentCity")}
//                         />
//                         <TextInput
//                             label="Pin Code"
//                             placeholder="Enter Pin Code"
//                             {...form.getInputProps("currentZipCode")}
//                         />
//                         <TextInput
//                             label="District"
//                             placeholder="Enter District"
//                             {...form.getInputProps("currentDistrict")}
//                         />
//                         <TextInput
//                             label="State"
//                             placeholder="Enter State"
//                             {...form.getInputProps("currentState")}
//                         />
//                         <TextInput
//                             label="Country"
//                             placeholder="Enter Country"
//                             {...form.getInputProps("currentCountry")}
//                         />
//                     </SimpleGrid>
//                     <Divider my="lg" />
//                     <Title style={{ marginLeft: "20px" }} order={3}>
//                         License Details
//                     </Title>
//                     <SimpleGrid
//                         style={{
//                             marginLeft: "20px",
//                             marginTop: "10px",
//                             marginRight: "20px",
//                         }}
//                         cols={4}
//                         spacing="lg"
//                     >
//                         <TextInput
//                             label="License Number"
//                             placeholder="Enter License Number"
//                             type="text"
//                             {...form.getInputProps("licenseNumber")}
//                             required
//                         />
//                         <TextInput
//                             label="License Type"
//                             placeholder="Enter License Type"
//                             {...form.getInputProps("licenseType")}
//                             required
//                         />
//                         <TextInput
//                             label="License Issuing Authority"
//                             placeholder="Enter License Issuing Authority"
//                             {...form.getInputProps("licenseIssuingAuthority")}
//                             required
//                         />
//                         <TextInput
//                             label="License Issuance Date"
//                             placeholder="Select date"
//                             style={{ width: "100%" }}
//                             type="date"
//                             {...form.getInputProps("licenseIssuanceDate")}
//                             required
//                         />
//                         <TextInput
//                             label="License Expiry Date"
//                             placeholder="Select date"
//                             style={{ width: "100%" }}
//                             type="date"
//                             {...form.getInputProps("licenseExpiryDate")}
//                             required
//                         />
//                         <TextInput
//                             label="Endorsements"
//                             placeholder="Enter Endorsements"
//                             {...form.getInputProps("endorsement")}
//                         />
//                     </SimpleGrid>
//                     <Divider my="lg" />
//                     <Title style={{ marginLeft: "20px" }} order={3}>
//                         Employment Details
//                     </Title>
//                     <SimpleGrid
//                         style={{
//                             marginLeft: "20px",
//                             marginTop: "10px",
//                             marginRight: "20px",
//                         }}
//                         cols={4}
//                         spacing="lg"
//                         mb="md"
//                     >
//                         <TextInput
//                             label="Date of Joining"
//                             placeholder="Select date"
//                             style={{ width: "100%" }}
//                             type="date"
//                             {...form.getInputProps("dateOfJoining")}
//                             required
//                         />
//                         <TextInput
//                             label="Employment Type"
//                             placeholder="Enter Employment Type"
//                             {...form.getInputProps("employmentType")}
//                             required
//                         />
//                         <TextInput
//                             label="Driver Code"
//                             disabled
//                             placeholder="Enter Driver Code"
//                             {...form.getInputProps("driverCode")}
//                             required
//                         />
//                         <Autocomplete
//                             label="Assigned Depot/Branch"
//                             placeholder="Enter Assigned Depot/Branch"
//                             data={branches}
//                             {...form.getInputProps("assignedDepot")}
//                             required
//                             searchable
//                         />
//                     </SimpleGrid>
//                     <Divider my="lg" />
//                     <Title style={{ marginLeft: "20px" }} order={3}>
//                         Work Experience
//                     </Title>
//                     <SimpleGrid
//                         style={{
//                             marginLeft: "20px",
//                             marginTop: "10px",
//                             marginRight: "20px",
//                         }}
//                         cols={2}
//                         spacing="lg"
//                         mb="md"
//                     >
//                         <TextInput
//                             label="Total Driving Experience"
//                             placeholder="YY/MM"
//                             {...form.getInputProps("totalDrivingExperience")}
//                             required
//                         />
//                         <MultiSelect
//                             label="Vehicle Types Operated"
//                             placeholder="Select"
//                             data={[
//                                 "LMV (Light Motor Vehicle)",
//                                 "HMV (Heavy Motor Vehicle)",
//                                 "MCWG (Motorcycle With Gear)",
//                                 "MCWOG (Motorcycle Without Gear)",
//                                 "HTV (Heavy Transport Vehicle)",
//                                 "LMV-NT (Light Motor Vehicle - Non-Transport)",
//                                 "LMV-TR (Light Motor Vehicle - Transport)",
//                                 "HGMV (Heavy Goods Motor Vehicle)",
//                                 "HPMV (Heavy Passenger Motor Vehicle)",
//                                 "Hazardous Material Vehicle",
//                                 "E-Rickshaw/E-Cart",
//                                 "Tractor",
//                                 "Forklift",
//                                 "Trailer",
//                                 "Ambulance",
//                                 "Fire Engine",
//                             ]}
//                             {...form.getInputProps("vehicleTypesOperated")}
//                             required
//                         />
//                     </SimpleGrid>
//                     <Title style={{ marginLeft: "20px" }} order={4}>
//                         Previous Employers
//                     </Title>
//                     {form.values.previousEmployers.map((employer, index) => (
//                         <div key={index}>
//                             <SimpleGrid
//                                 style={{
//                                     marginLeft: "20px",
//                                     marginTop: "10px",
//                                     marginRight: "20px",
//                                 }}
//                                 cols={3}
//                                 spacing="lg"
//                                 mb="md"
//                             >
//                                 <TextInput
//                                     label="Employer Name"
//                                     placeholder="Enter employer name"
//                                     value={employer.employerName}
//                                     onChange={(e) =>
//                                         handlePreviousEmployerChange(
//                                             index,
//                                             "employerName",
//                                             e.target.value
//                                         )
//                                     }
//                                     required
//                                 />
//                                 <TextInput
//                                     label="Company Name"
//                                     placeholder="Enter Company Name"
//                                     value={employer.companyName}
//                                     onChange={(e) =>
//                                         handlePreviousEmployerChange(
//                                             index,
//                                             "companyName",
//                                             e.target.value
//                                         )
//                                     }
//                                     required
//                                 />
//                                 <TextInput
//                                     label="Duration"
//                                     placeholder="Enter Duration"
//                                     value={employer.duration}
//                                     onChange={(e) =>
//                                         handlePreviousEmployerChange(
//                                             index,
//                                             "duration",
//                                             e.target.value
//                                         )
//                                     }
//                                     required
//                                 />
//                                 <MultiSelect
//                                     label="Vehicle Types Operated"
//                                     placeholder="Select"
//                                     data={[
//                                         "LMV (Light Motor Vehicle)",
//                                         "HMV (Heavy Motor Vehicle)",
//                                         "MCWG (Motorcycle With Gear)",
//                                         "MCWOG (Motorcycle Without Gear)",
//                                         "HTV (Heavy Transport Vehicle)",
//                                         "LMV-NT (Light Motor Vehicle - Non-Transport)",
//                                         "LMV-TR (Light Motor Vehicle - Transport)",
//                                         "HGMV (Heavy Goods Motor Vehicle)",
//                                         "HPMV (Heavy Passenger Motor Vehicle)",
//                                         "Hazardous Material Vehicle",
//                                         "E-Rickshaw/E-Cart",
//                                         "Tractor",
//                                         "Forklift",
//                                         "Trailer",
//                                         "Ambulance",
//                                         "Fire Engine",
//                                     ]}
//                                     value={employer.vehicleTypesOperated}
//                                     onChange={(value) =>
//                                         handlePreviousEmployerChange(
//                                             index,
//                                             "vehicleTypesOperated",
//                                             value
//                                         )
//                                     }
//                                     required
//                                 />
//                                 <TextInput
//                                     label="Years Of Experience"
//                                     placeholder="Enter Years Of Experience"
//                                     value={employer.yearsOfExperience}
//                                     onChange={(e) =>
//                                         handlePreviousEmployerChange(
//                                             index,
//                                             "yearsOfExperience",
//                                             e.target.value
//                                         )
//                                     }
//                                     required
//                                 />
//                             </SimpleGrid>
//                             <SimpleGrid
//                                 style={{
//                                     marginLeft: "20px",
//                                     marginTop: "10px",
//                                     marginRight: "20px",
//                                 }}
//                                 cols={1}
//                                 spacing="lg"
//                                 mb="md"
//                             >
//                                 <Textarea
//                                     label="Reason for Leaving"
//                                     placeholder="Enter Reason"
//                                     value={employer.reasonForLeaving}
//                                     onChange={(e) =>
//                                         handlePreviousEmployerChange(
//                                             index,
//                                             "reasonForLeaving",
//                                             e.target.value
//                                         )
//                                     }
//                                     required
//                                 />
//                             </SimpleGrid>
//                             <Group
//                                 style={{
//                                     margin: "20px",
//                                 }}
//                             >
//                                 <Button
//                                     onClick={() => removeEmployer(index)}
//                                     color="red"
//                                     variant="outline"
//                                 >
//                                     Remove Employer
//                                 </Button>
//                             </Group>
//                         </div>
//                     ))}
//                     <Group
//                         style={{
//                             margin: "20px",
//                             justifyContent: "flex-start",
//                         }}
//                     >
//                         <Button onClick={addEmployer}>Add Employer</Button>
//                     </Group>
//                     <Divider my="lg" />
//                     <Title style={{ marginLeft: "20px" }} order={3}>
//                         Compliance Details
//                     </Title>
//                     <SimpleGrid
//                         style={{
//                             marginLeft: "20px",
//                             marginTop: "10px",
//                             marginRight: "20px",
//                         }}
//                         cols={4}
//                         spacing="lg"
//                         mb="md"
//                     >
//                         <Select
//                             label="Medical Certificate Status"
//                             placeholder="Select"
//                             data={["Valid", "Expired", "Pending"]}
//                             {...form.getInputProps("medicalCertificateStatus")}
//                             required
//                         />
//                         <Select
//                             label="Background Check"
//                             placeholder="Select"
//                             data={["Completed", "Pending", "Failed"]}
//                             {...form.getInputProps("backgroundCheck")}
//                             required
//                         />
//                         <TextInput
//                             label="Insurance Coverage"
//                             placeholder="Enter Policy Number"
//                             {...form.getInputProps("insuranceCoverage")}
//                             required
//                         />
//                         <TextInput
//                             label="Training Certifications"
//                             placeholder="Enter Types"
//                             {...form.getInputProps("trainingCertificationDetails")}
//                         />
//                     </SimpleGrid>
//                     <SimpleGrid
//                         style={{
//                             marginLeft: "20px",
//                             marginTop: "10px",
//                             marginRight: "20px",
//                         }}
//                         cols={1}
//                         spacing="lg"
//                         mb="md"
//                     >
//                         <Textarea
//                             label="Accident/Incident Report"
//                             placeholder="Write here"
//                             {...form.getInputProps("accidentReport")}
//                             required
//                         />
//                     </SimpleGrid>
//                     <Divider my="lg" />
//                     <Title style={{ marginLeft: "20px" }} order={3}>
//                         Additional Information
//                     </Title>
//                     <SimpleGrid
//                         style={{
//                             marginLeft: "20px",
//                             marginTop: "10px",
//                             marginRight: "20px",
//                         }}
//                         cols={4}
//                         spacing="lg"
//                         mb="md"
//                     >
//                         <FileInput
//                             label="Driver's Photo"
//                             placeholder={
//                                 <>
//                                     <IconUpload size={16} style={{ marginRight: 8 }} />
//                                     Upload Driver's Photo
//                                 </>
//                             }
//                             value={form.values.driverPhoto || null}
//                             onChange={(file) => form.setFieldValue("driverPhoto", file)}
//                         />
//                         <Select
//                             label="Marital Status"
//                             placeholder="Select Marital Status"
//                             data={["Married", "Unmarried"]}
//                             {...form.getInputProps("maritalStatus")}
//                             required
//                         />
//                         <MultiSelect
//                             label="Languages Known"
//                             placeholder="Select Languages"
//                             data={["Hindi", "English", "Marathi"]}
//                             {...form.getInputProps("languagesKnown")}
//                             required
//                         />
//                         <Select
//                             label="Blood Group"
//                             placeholder="Select Blood Group"
//                             data={["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]}
//                             {...form.getInputProps("bloodGroup")}
//                             required
//                         />
//                     </SimpleGrid>
//                     <Group
//                         style={{
//                             margin: "20px",
//                             justifyContent: "space-between",
//                         }}
//                     >
//                         <Button
//                             variant="outline"
//                             onClick={() => form.reset()}
//                         >
//                             Cancel
//                         </Button>
//                         <Button type="submit" disabled={loading || !otpVerified}>
//                             {loading ? "Submitting..." : "Submit"}
//                         </Button>
//                     </Group>
//                 </Container>
//             </Paper>
//         </form>
//     );
// };

// export default EditDriverDetailForm;

// import React, { useState, useEffect } from "react";
// import {
//     Tabs,
//     Box,
//     Grid,
//     Group,
//     Button,
//     TextInput,
//     Textarea,
//     Select,
//     MultiSelect,
//     FileInput,
//     Container,
//     Alert,
//     Paper,
//     Divider,
//     SimpleGrid,
//     Title,
//     NumberInput,
//     ActionIcon,
//     Checkbox,
//     Autocomplete,
// } from "@mantine/core";
// import { useForm } from "@mantine/form";
// import { IconPlus, IconUpload, IconCheck, IconX } from "@tabler/icons-react";
// import { notifications } from "@mantine/notifications";
// import axios from "axios";

// const EditDriverDetailForm = ({ driverData, onClose }) => {
//     const [loading, setLoading] = useState(false);
//     const [sameAsPermanent, setSameAsPermanent] = useState(false);
//     const [branches, setBranches] = useState([]);
//     const [otpSent, setOtpSent] = useState(false);
//     const [otp, setOtp] = useState('');
//     const [otpVerified, setOtpVerified] = useState(false);
//     const [formKey, setFormKey] = useState(0); // Added to force re-render

//     const sendOtp = async () => {
//         try {
//             await axios.post(`http://localhost:9090/user/send-otp?email=${encodeURIComponent(form.values.email)}`);
//             setOtpSent(true);
//             setOtp('');
//             setOtpVerified(false);
//             notifications.show({
//                 message: 'OTP sent to your email successfully.',
//                 color: 'green',
//             });
//         } catch (error) {
//             notifications.show({
//                 message: 'Failed to send OTP. Please try again.',
//                 color: 'red',
//             });
//             console.error('Send OTP error:', error);
//         }
//     };

//     const verifyOtp = async () => {
//         try {
//             const response = await axios.post(
//                 `http://localhost:9090/user/verify-otp?email=${encodeURIComponent(form.values.email)}&otp=${encodeURIComponent(otp)}`
//             );
//             console.log('Verify OTP response:', response.data); // Debug log
//             if (response.data === true || response.data.verified === true) {
//                 setOtpVerified(true);
//                 setFormKey(prev => prev + 1); // Force re-render
//                 console.log('otpVerified set to true'); // Debug log
//                 notifications.show({
//                     message: 'OTP verified successfully',
//                     color: 'green',
//                 });
//             } else {
//                 setOtpVerified(false);
//                 notifications.show({
//                     message: 'Invalid OTP. Please try again.',
//                     color: 'red',
//                 });
//             }
//         } catch (error) {
//             setOtpVerified(false);
//             notifications.show({
//                 message: 'Verification failed. Please try again.',
//                 color: 'red',
//             });
//             console.error('Verify OTP error:', error);
//         }
//     };

//     const form = useForm({
//         initialValues: {
//             driverId: "",
//             driverName: "",
//             dateOfBirth: "",
//             gender: "",
//             email: "",
//             phoneNumber: "",
//             driverStatus: "AVAILABLE",
//             permanentAddressLine1: "",
//             permanentAddressLine2: "",
//             permanentStreetName: "",
//             permanentCity: "",
//             permanentState: "",
//             permanentCountry: "",
//             permanentZipCode: "",
//             permanentDistrict: "",
//             currentAddressLine1: "",
//             currentAddressLine2: "",
//             currentStreetName: "",
//             currentCity: "",
//             currentState: "",
//             currentCountry: "",
//             currentZipCode: "",
//             currentDistrict: "",
//             licenseNumber: "",
//             licenseType: "",
//             licenseIssuingAuthority: "",
//             licenseIssuanceDate: "",
//             licenseExpiryDate: "",
//             endorsement: null,
//             dateOfJoining: "",
//             employmentType: "",
//             driverCode: '',
//             assignedDepot: "",
//             totalDrivingExperience: "",
//             vehicleTypesOperated: [],
//             previousEmployers: [
//                 {
//                     employerName: "",
//                     companyName: "",
//                     duration: "",
//                     vehicleTypesOperated: [],
//                     reasonForLeaving: "",
//                     yearsOfExperience: "",
//                 },
//             ],
//             medicalCertificateStatus: "",
//             backgroundCheck: "",
//             insuranceCoverage: "",
//             trainingCertificationDetails: "",
//             accidentReport: "",
//             driverLicense: null,
//             passport: null,
//             aadharCard: null,
//             medicalCertificateFitness: null,
//             insurancePolicyCertificate: null,
//             addressProof: null,
//             driverPhoto: null,
//             maritalStatus: "",
//             languagesKnown: [],
//             bloodGroup: "",
//         },
//         validate: {
//             driverName: (value) => value.length > 0 ? null : "Driver Name is required",
//             email: (value) => /^\S+@\S+$/.test(value) ? null : "Invalid email format",
//             phoneNumber: (value) => /^[0-9]{10}$/.test(value) ? null : "Invalid phone number",
//             licenseNumber: (value) => value.length > 0 ? null : "License number is required",
//             permanentZipCode: (value) => /^[0-9]{6}$/.test(value) ? null : "Invalid Zip Code",
//         },
//     });

//     const handlePreviousEmployerChange = (index, field, value) => {
//         const updatedEmployers = [...form.values.previousEmployers];
//         updatedEmployers[index][field] = value;
//         form.setFieldValue("previousEmployers", updatedEmployers);
//     };

//     useEffect(() => {
//         if (driverData) {
//             form.setValues({
//                 driverId: driverData.id || '',
//                 driverName: driverData.driverName || '',
//                 dateOfBirth: driverData.dateOfBirth || '',
//                 gender: driverData.gender || '',
//                 email: driverData.email || '',
//                 phoneNumber: driverData.phoneNumber || '',
//                 driverStatus: driverData.driverStatus || 'AVAILABLE',
//                 permanentAddressLine1: driverData.permanentAddressLine1 || '',
//                 permanentAddressLine2: driverData.permanentAddressLine2 || '',
//                 permanentCity: driverData.permanentCity || '',
//                 permanentDistrict: driverData.permanentDistrict || '',
//                 permanentState: driverData.permanentState || '',
//                 permanentCountry: driverData.permanentCountry || '',
//                 permanentZipCode: driverData.permanentPinCode || '',
//                 currentAddressLine1: driverData.currentAddressLine1 || '',
//                 currentAddressLine2: driverData.currentAddressLine2 || '',
//                 currentCity: driverData.currentCity || '',
//                 currentDistrict: driverData.currentDistrict || '',
//                 currentState: driverData.currentState || '',
//                 currentCountry: driverData.currentCountry || '',
//                 currentZipCode: driverData.currentPinCode || '',
//                 licenseNumber: driverData.licenseNumber || '',
//                 licenseType: driverData.licenseType || '',
//                 licenseIssuingAuthority: driverData.licenseIssuingAuthority || '',
//                 licenseIssuanceDate: driverData.licenseIssuanceDate || '',
//                 licenseExpiryDate: driverData.licenseExpiryDate || '',
//                 endorsement: driverData.endorsement || '',
//                 dateOfJoining: driverData.dateOfJoining || '',
//                 employmentType: driverData.employmentType || '',
//                 driverCode: driverData.driverCode || '',
//                 assignedDepot: driverData.assignedDepot || '',
//                 totalDrivingExperience: driverData.totalDrivingExperience || '',
//                 vehicleTypesOperated: driverData.vehicleTypesOperated ? driverData.vehicleTypesOperated.split(', ') : [],
//                 medicalCertificateStatus: driverData.medicalCertificateStatus || '',
//                 backgroundCheck: driverData.backgroundCheck || '',
//                 insuranceCoverage: driverData.insuranceCoverage || '',
//                 trainingCertificationDetails: driverData.trainingCertificationDetails || '',
//                 accidentReport: driverData.accidentReport || '',
//                 maritalStatus: driverData.maritalStatus || '',
//                 languagesKnown: driverData.languagesKnown ? driverData.languagesKnown.split(', ') : [],
//                 bloodGroup: driverData.bloodGroup || '',
//             });
//         }
//     }, [driverData]);

//     const addEmployer = () => {
//         form.setFieldValue("previousEmployers", [
//             ...form.values.previousEmployers,
//             {
//                 employerName: "",
//                 companyName: "",
//                 duration: "",
//                 vehicleTypesOperated: [],
//                 reasonForLeaving: "",
//                 yearsOfExperience: "",
//             },
//         ]);
//     };

//     const removeEmployer = (index) => {
//         form.setFieldValue(
//             "previousEmployers",
//             form.values.previousEmployers.filter((_, i) => i !== index)
//         );
//     };

//     const handleCheckboxOnClick = (event) => {
//         if (event) {
//             form.setFieldValue("currentStreetName", form.values.permanentStreetName);
//             form.setFieldValue("currentAddressLine1", form.values.permanentAddressLine1);
//             form.setFieldValue("currentAddressLine2", form.values.permanentAddressLine2);
//             form.setFieldValue("currentCity", form.values.permanentCity);
//             form.setFieldValue("currentState", form.values.permanentState);
//             form.setFieldValue("currentCountry", form.values.permanentCountry);
//             form.setFieldValue("currentZipCode", form.values.permanentZipCode);
//             form.setFieldValue("currentDistrict", form.values.permanentDistrict);
//         } else {
//             form.setFieldValue("currentStreetName", "");
//             form.setFieldValue("currentAddressLine1", "");
//             form.setFieldValue("currentAddressLine2", "");
//             form.setFieldValue("currentCity", "");
//             form.setFieldValue("currentState", "");
//             form.setFieldValue("currentCountry", "");
//             form.setFieldValue("currentZipCode", "");
//             form.setFieldValue("currentDistrict", "");
//         }
//         setSameAsPermanent(event);
//     };

//     const handleSubmit = async (values) => {
//         console.log('Submit attempted, otpVerified:', otpVerified); // Debug log
//         if (!otpVerified) {
//             notifications.show({
//                 message: 'Please verify OTP before submitting the form.',
//                 color: 'red',
//             });
//             return;
//         }

//         setLoading(true);
//         try {
//             const formData = new FormData();
//             Object.keys(values).forEach((key) => {
//                 if (key === 'vehicleTypesOperated' || key === 'languagesKnown') {
//                     formData.append(key, values[key].join(', '));
//                 } else if (key === 'previousEmployers') {
//                     formData.append(key, JSON.stringify(values[key]));
//                 } else if (key === 'driverPhoto' || key === 'driverLicense' || key === 'passport' ||
//                            key === 'aadharCard' || key === 'medicalCertificateFitness' ||
//                            key === ' allemandeurancePolicyCertificate' || key === 'addressProof') {
//                     if (values[key] instanceof File) {
//                         formData.append(key, values[key]);
//                     }
//                 } else {
//                     formData.append(key, values[key] || '');
//                 }
//             });

//             const response = await axios.put(
//                 `http://localhost:9090/carrier/drivers/${values.driverId}/update`,
//                 formData,
//                 {
//                     headers: {
//                         'Content-Type': 'multipart/form-data',
//                     },
//                 }
//             );

//             notifications.show({
//                 message: 'Driver details updated successfully!',
//                 color: 'green',
//             });
//             onClose();
//         } catch (error) {
//             notifications.show({
//                 message: error.response?.data?.message || 'Failed to update driver details.',
//                 color: 'red',
//             });
//             console.error('Submit error:', error);
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <form key={formKey} onSubmit={form.onSubmit(handleSubmit)}>
//             <Paper shadow="xs" p="md" pt={20} style={{ maxWidth: "100%", height: "100%", position: "relative" }}>
//                 <Container mt={30} pb={30} size="md" style={{ maxWidth: "100%", width: "100%" }}>
//                     <Title style={{ marginLeft: "20px" }} order={3}>
//                         Personal Details
//                     </Title>

//                     <SimpleGrid
//                         style={{ marginLeft: "20px", marginTop: "10px", marginRight: "20px" }}
//                         cols={3}
//                         spacing="lg"
//                         mb="md"
//                     >
//                         <TextInput
//                             label="Driver Name"
//                             placeholder="Enter Driver's Name"
//                             {...form.getInputProps("driverName")}
//                             required
//                         />
//                         <TextInput
//                             label="Date of Birth"
//                             placeholder="Date of Birth"
//                             style={{ width: "100%" }}
//                             type="date"
//                             {...form.getInputProps("dateOfBirth")}
//                             required
//                         />
//                         <Autocomplete
//                             label="Gender"
//                             placeholder="Select Gender"
//                             data={["male", "female", "other"]}
//                             {...form.getInputProps("gender")}
//                             required
//                         />
//                         <Group align="flex-end" grow>
//                             <TextInput
//                                 label="Email"
//                                 placeholder="Enter Email"
//                                 type="email"
//                                 {...form.getInputProps("email")}
//                                 required
//                                 disabled={otpVerified}
//                             />
//                             <Button
//                                 onClick={sendOtp}
//                                 disabled={!form.values.email || otpSent || otpVerified}
//                                 variant="outline"
//                                 color="blue"
//                             >
//                                 {otpSent ? "OTP Sent" : "Send OTP"}
//                             </Button>
//                         </Group>
//                         <Group align="flex-end" mt="xs" grow>
//                             <TextInput
//                                 label="Enter OTP"
//                                 placeholder="Enter the OTP"
//                                 value={otp}
//                                 onChange={(event) => setOtp(event.currentTarget.value)}
//                                 disabled={otpVerified}
//                             />
//                             <Button size="sm" onClick={verifyOtp} variant="light" color="green" disabled={otpVerified}>
//                                 {otpVerified ? "Verified" : "Verify OTP"}
//                             </Button>
//                         </Group>
//                         {otpVerified && (
//                             <Alert title="OTP verified successfully!" color="green" mt="xs" icon={<IconCheck size={16} />} />
//                         )}
//                         <TextInput
//                             label="Phone Number"
//                             placeholder="Enter Phone Number"
//                             {...form.getInputProps("phoneNumber")}
//                             required
//                             mt={10}
//                         />
//                         <Select
//                             label="Driver Status"
//                             data={["ASSIGNED", "AVAILABLE", "UNAVAILABLE", "ACTIVE", "INACTIVE"]}
//                             placeholder="Enter Driver Status"
//                             defaultValue={"AVAILABLE"}
//                             {...form.getInputProps("driverStatus")}
//                             required
//                         />
//                     </SimpleGrid>
//                     <Divider my="lg" />
//                     <Title style={{ marginLeft: "20px" }} order={3}>
//                         Address Details
//                     </Title>

//                     <Title style={{ marginLeft: "20px" }} order={4}>
//                         Permanent Address
//                     </Title>
//                     <SimpleGrid
//                         style={{
//                             marginLeft: "20px",
//                             marginTop: "10px",
//                             marginRight: "20px",
//                         }}
//                         cols={3}
//                         spacing="lg"
//                     >
//                         <TextInput
//                             label="Address Line 1"
//                             placeholder="Enter Address Line 1"
//                             {...form.getInputProps("permanentAddressLine1")}
//                             required
//                         />
//                         <TextInput
//                             label="Address Line 2"
//                             placeholder="Enter Address Line 2"
//                             {...form.getInputProps("permanentAddressLine2")}
//                         />
//                         <TextInput
//                             label="City"
//                             placeholder="Enter City"
//                             {...form.getInputProps("permanentCity")}
//                             required
//                         />
//                         <TextInput
//                             label="Pin Code"
//                             placeholder="Enter Pin Code"
//                             {...form.getInputProps("permanentZipCode")}
//                             required
//                         />
//                         <TextInput
//                             label="District"
//                             placeholder="Enter District"
//                             {...form.getInputProps("permanentDistrict")}
//                             required
//                         />
//                         <TextInput
//                             label="State"
//                             placeholder="Enter State"
//                             {...form.getInputProps("permanentState")}
//                             required
//                         />
//                         <TextInput
//                             label="Country"
//                             placeholder="Enter Country"
//                             {...form.getInputProps("permanentCountry")}
//                             required
//                         />
//                     </SimpleGrid>
//                     <Divider my="lg" />
//                     <Title style={{ marginLeft: "20px" }} order={4}>
//                         Current Address
//                     </Title>
//                     <Checkbox
//                         ml={20}
//                         mt={10}
//                         checked={sameAsPermanent}
//                         onChange={(event) => handleCheckboxOnClick(event.currentTarget.checked)}
//                         label="Same As Permanent Address"
//                     />
//                     <SimpleGrid
//                         style={{
//                             marginLeft: "20px",
//                             marginTop: "10px",
//                             marginRight: "20px",
//                         }}
//                         cols={3}
//                         spacing="lg"
//                     >
//                         <TextInput
//                             label="Address Line 1"
//                             placeholder="Enter Address Line 1"
//                             {...form.getInputProps("currentAddressLine1")}
//                         />
//                         <TextInput
//                             label="Address Line 2"
//                             placeholder="Enter Address Line 2"
//                             {...form.getInputProps("currentAddressLine2")}
//                         />
//                         <TextInput
//                             label="City"
//                             placeholder="Enter City"
//                             {...form.getInputProps("currentCity")}
//                         />
//                         <TextInput
//                             label="Pin Code"
//                             placeholder="Enter Pin Code"
//                             {...form.getInputProps("currentZipCode")}
//                         />
//                         <TextInput
//                             label="District"
//                             placeholder="Enter District"
//                             {...form.getInputProps("currentDistrict")}
//                         />
//                         <TextInput
//                             label="State"
//                             placeholder="Enter State"
//                             {...form.getInputProps("currentState")}
//                         />
//                         <TextInput
//                             label="Country"
//                             placeholder="Enter Country"
//                             {...form.getInputProps("currentCountry")}
//                         />
//                     </SimpleGrid>
//                     <Divider my="lg" />
//                     <Title style={{ marginLeft: "20px" }} order={3}>
//                         License Details
//                     </Title>
//                     <SimpleGrid
//                         style={{
//                             marginLeft: "20px",
//                             marginTop: "10px",
//                             marginRight: "20px",
//                         }}
//                         cols={4}
//                         spacing="lg"
//                     >
//                         <TextInput
//                             label="License Number"
//                             placeholder="Enter License Number"
//                             type="text"
//                             {...form.getInputProps("licenseNumber")}
//                             required
//                         />
//                         <TextInput
//                             label="License Type"
//                             placeholder="Enter License Type"
//                             {...form.getInputProps("licenseType")}
//                             required
//                         />
//                         <TextInput
//                             label="License Issuing Authority"
//                             placeholder="Enter License Issuing Authority"
//                             {...form.getInputProps("licenseIssuingAuthority")}
//                             required
//                         />
//                         <TextInput
//                             label="License Issuance Date"
//                             placeholder="Select date"
//                             style={{ width: "100%" }}
//                             type="date"
//                             {...form.getInputProps("licenseIssuanceDate")}
//                             required
//                         />
//                         <TextInput
//                             label="License Expiry Date"
//                             placeholder="Select date"
//                             style={{ width: "100%" }}
//                             type="date"
//                             {...form.getInputProps("licenseExpiryDate")}
//                             required
//                         />
//                         <TextInput
//                             label="Endorsements"
//                             placeholder="Enter Endorsements"
//                             {...form.getInputProps("endorsement")}
//                         />
//                     </SimpleGrid>
//                     <Divider my="lg" />
//                     <Title style={{ marginLeft: "20px" }} order={3}>
//                         Employment Details
//                     </Title>
//                     <SimpleGrid
//                         style={{
//                             marginLeft: "20px",
//                             marginTop: "10px",
//                             marginRight: "20px",
//                         }}
//                         cols={4}
//                         spacing="lg"
//                         mb="md"
//                     >
//                         <TextInput
//                             label="Date of Joining"
//                             placeholder="Select date"
//                             style={{ width: "100%" }}
//                             type="date"
//                             {...form.getInputProps("dateOfJoining")}
//                             required
//                         />
//                         <TextInput
//                             label="Employment Type"
//                             placeholder="Enter Employment Type"
//                             {...form.getInputProps("employmentType")}
//                             required
//                         />
//                         <TextInput
//                             label="Driver Code"
//                             disabled
//                             placeholder="Enter Driver Code"
//                             {...form.getInputProps("driverCode")}
//                             required
//                         />
//                         <Autocomplete
//                             label="Assigned Depot/Branch"
//                             placeholder="Enter Assigned Depot/Branch"
//                             data={branches}
//                             {...form.getInputProps("assignedDepot")}
//                             required
//                             searchable
//                         />
//                     </SimpleGrid>
//                     <Divider my="lg" />
//                     <Title style={{ marginLeft: "20px" }} order={3}>
//                         Work Experience
//                     </Title>
//                     <SimpleGrid
//                         style={{
//                             marginLeft: "20px",
//                             marginTop: "10px",
//                             marginRight: "20px",
//                         }}
//                         cols={2}
//                         spacing="lg"
//                         mb="md"
//                     >
//                         <TextInput
//                             label="Total Driving Experience"
//                             placeholder="YY/MM"
//                             {...form.getInputProps("totalDrivingExperience")}
//                             required
//                         />
//                         <MultiSelect
//                             label="Vehicle Types Operated"
//                             placeholder="Select"
//                             data={[
//                                 "LMV (Light Motor Vehicle)",
//                                 "HMV (Heavy Motor Vehicle)",
//                                 "MCWG (Motorcycle With Gear)",
//                                 "MCWOG (Motorcycle Without Gear)",
//                                 "HTV (Heavy Transport Vehicle)",
//                                 "LMV-NT (Light Motor Vehicle - Non-Transport)",
//                                 "LMV-TR (Light Motor Vehicle - Transport)",
//                                 "HGMV (Heavy Goods Motor Vehicle)",
//                                 "HPMV (Heavy Passenger Motor Vehicle)",
//                                 "Hazardous Material Vehicle",
//                                 "E-Rickshaw/E-Cart",
//                                 "Tractor",
//                                 "Forklift",
//                                 "Trailer",
//                                 "Ambulance",
//                                 "Fire Engine",
//                             ]}
//                             {...form.getInputProps("vehicleTypesOperated")}
//                             required
//                         />
//                     </SimpleGrid>
//                     <Title style={{ marginLeft: "20px" }} order={4}>
//                         Previous Employers
//                     </Title>
//                     {form.values.previousEmployers.map((employer, index) => (
//                         <div key={index}>
//                             <SimpleGrid
//                                 style={{
//                                     marginLeft: "20px",
//                                     marginTop: "10px",
//                                     marginRight: "20px",
//                                 }}
//                                 cols={3}
//                                 spacing="lg"
//                                 mb="md"
//                             >
//                                 <TextInput
//                                     label="Employer Name"
//                                     placeholder="Enter employer name"
//                                     value={employer.employerName}
//                                     onChange={(e) =>
//                                         handlePreviousEmployerChange(
//                                             index,
//                                             "employerName",
//                                             e.target.value
//                                         )
//                                     }
//                                     required
//                                 />
//                                 <TextInput
//                                     label="Company Name"
//                                     placeholder="Enter Company Name"
//                                     value={employer.companyName}
//                                     onChange={(e) =>
//                                         handlePreviousEmployerChange(
//                                             index,
//                                             "companyName",
//                                             e.target.value
//                                         )
//                                     }
//                                     required
//                                 />
//                                 <TextInput
//                                     label="Duration"
//                                     placeholder="Enter Duration"
//                                     value={employer.duration}
//                                     onChange={(e) =>
//                                         handlePreviousEmployerChange(
//                                             index,
//                                             "duration",
//                                             e.target.value
//                                         )
//                                     }
//                                     required
//                                 />
//                                 <MultiSelect
//                                     label="Vehicle Types Operated"
//                                     placeholder="Select"
//                                     data={[
//                                         "LMV (Light Motor Vehicle)",
//                                         "HMV (Heavy Motor Vehicle)",
//                                         "MCWG (Motorcycle With Gear)",
//                                         "MCWOG (Motorcycle Without Gear)",
//                                         "HTV (Heavy Transport Vehicle)",
//                                         "LMV-NT (Light Motor Vehicle - Non-Transport)",
//                                         "LMV-TR (Light Motor Vehicle - Transport)",
//                                         "HGMV (Heavy Goods Motor Vehicle)",
//                                         "HPMV (Heavy Passenger Motor Vehicle)",
//                                         "Hazardous Material Vehicle",
//                                         "E-Rickshaw/E-Cart",
//                                         "Tractor",
//                                         "Forklift",
//                                         "Trailer",
//                                         "Ambulance",
//                                         "Fire Engine",
//                                     ]}
//                                     value={employer.vehicleTypesOperated}
//                                     onChange={(value) =>
//                                         handlePreviousEmployerChange(
//                                             index,
//                                             "vehicleTypesOperated",
//                                             value
//                                         )
//                                     }
//                                     required
//                                 />
//                                 <TextInput
//                                     label="Years Of Experience"
//                                     placeholder="Enter Years Of Experience"
//                                     value={employer.yearsOfExperience}
//                                     onChange={(e) =>
//                                         handlePreviousEmployerChange(
//                                             index,
//                                             "yearsOfExperience",
//                                             e.target.value
//                                         )
//                                     }
//                                     required
//                                 />
//                             </SimpleGrid>
//                             <SimpleGrid
//                                 style={{
//                                     marginLeft: "20px",
//                                     marginTop: "10px",
//                                     marginRight: "20px",
//                                 }}
//                                 cols={1}
//                                 spacing="lg"
//                                 mb="md"
//                             >
//                                 <Textarea
//                                     label="Reason for Leaving"
//                                     placeholder="Enter Reason"
//                                     value={employer.reasonForLeaving}
//                                     onChange={(e) =>
//                                         handlePreviousEmployerChange(
//                                             index,
//                                             "reasonForLeaving",
//                                             e.target.value
//                                         )
//                                     }
//                                     required
//                                 />
//                             </SimpleGrid>
//                             <Group
//                                 style={{
//                                     margin: "20px",
//                                 }}
//                             >
//                                 <Button
//                                     onClick={() => removeEmployer(index)}
//                                     color="red"
//                                     variant="outline"
//                                 >
//                                     Remove Employer
//                                 </Button>
//                             </Group>
//                         </div>
//                     ))}
//                     <Group
//                         style={{
//                             margin: "20px",
//                             justifyContent: "flex-start",
//                         }}
//                     >
//                         <Button onClick={addEmployer}>Add Employer</Button>
//                     </Group>
//                     <Divider my="lg" />
//                     <Title style={{ marginLeft: "20px" }} order={3}>
//                         Compliance Details
//                     </Title>
//                     <SimpleGrid
//                         style={{
//                             marginLeft: "20px",
//                             marginTop: "10px",
//                             marginRight: "20px",
//                         }}
//                         cols={4}
//                         spacing="lg"
//                         mb="md"
//                     >
//                         <Select
//                             label="Medical Certificate Status"
//                             placeholder="Select"
//                             data={["Valid", "Expired", "Pending"]}
//                             {...form.getInputProps("medicalCertificateStatus")}
//                             required
//                         />
//                         <Select
//                             label="Background Check"
//                             placeholder="Select"
//                             data={["Completed", "Pending", "Failed"]}
//                             {...form.getInputProps("backgroundCheck")}
//                             required
//                         />
//                         <TextInput
//                             label="Insurance Coverage"
//                             placeholder="Enter Policy Number"
//                             {...form.getInputProps("insuranceCoverage")}
//                             required
//                         />
//                         <TextInput
//                             label="Training Certifications"
//                             placeholder="Enter Types"
//                             {...form.getInputProps("trainingCertificationDetails")}
//                         />
//                     </SimpleGrid>
//                     <SimpleGrid
//                         style={{
//                             marginLeft: "20px",
//                             marginTop: "10px",
//                             marginRight: "20px",
//                         }}
//                         cols={1}
//                         spacing="lg"
//                         mb="md"
//                     >
//                         <Textarea
//                             label="Accident/Incident Report"
//                             placeholder="Write here"
//                             {...form.getInputProps("accidentReport")}
//                             required
//                         />
//                     </SimpleGrid>
//                     <Divider my="lg" />
//                     <Title style={{ marginLeft: "20px" }} order={3}>
//                         Additional Information
//                     </Title>
//                     <SimpleGrid
//                         style={{
//                             marginLeft: "20px",
//                             marginTop: "10px",
//                             marginRight: "20px",
//                         }}
//                         cols={4}
//                         spacing="lg"
//                         mb="md"
//                     >
//                         <FileInput
//                             label="Driver's Photo"
//                             placeholder={
//                                 <>
//                                     <IconUpload size={16} style={{ marginRight: 8 }} />
//                                     Upload Driver's Photo
//                                 </>
//                             }
//                             value={form.values.driverPhoto || null}
//                             onChange={(file) => form.setFieldValue("driverPhoto", file)}
//                         />
//                         <Select
//                             label="Marital Status"
//                             placeholder="Select Marital Status"
//                             data={["Married", "Unmarried"]}
//                             {...form.getInputProps("maritalStatus")}
//                             required
//                         />
//                         <MultiSelect
//                             label="Languages Known"
//                             placeholder="Select Languages"
//                             data={["Hindi", "English", "Marathi"]}
//                             {...form.getInputProps("languagesKnown")}
//                             required
//                         />
//                         <Select
//                             label="Blood Group"
//                             placeholder="Select Blood Group"
//                             data={["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]}
//                             {...form.getInputProps("bloodGroup")}
//                             required
//                         />
//                     </SimpleGrid>
//                     <Group
//                         style={{
//                             margin: "20px",
//                             justifyContent: "space-between",
//                         }}
//                     >
//                         <Button
//                             variant="outline"
//                             onClick={() => form.reset()}
//                         >
//                             Cancel
//                         </Button>
//                         <Button type="submit" disabled={loading || !otpVerified}>
//                             {loading ? "Submitting..." : "Submit"}
//                         </Button>
//                     </Group>
//                 </Container>
//             </Paper>
//         </form>
//     );
// };

// export default EditDriverDetailForm;

import React, { useState, useEffect } from "react";
import {
    Tabs,
    Box,
    Grid,
    Group,
    Button,
    TextInput,
    Textarea,
    Select,
    MultiSelect,
    FileInput,
    Container,
    Alert,
    Paper,
    Divider,
    SimpleGrid,
    Title,
    NumberInput,
    ActionIcon,
    Checkbox,
    Autocomplete,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { IconPlus, IconUpload, IconCheck, IconX } from "@tabler/icons-react";
import { notifications } from "@mantine/notifications";
import axios from "axios";


const EditDriverDetailForm = ({ driverData, onClose }) => {
    const [loading, setLoading] = useState(false);
    const [sameAsPermanent, setSameAsPermanent] = useState(false);
    const [branches, setBranches] = useState([]);
    const [otpSent, setOtpSent] = useState(false);
    const [otp, setOtp] = useState('');
    const [otpVerified, setOtpVerified] = useState(false);

    const sendOtp = async () => {
        try {
            await axios.post(`http://localhost:9090/user/send-otp?email=${encodeURIComponent(form.values.email)}`);
            setOtpSent(true);
            setOtp('');
            setOtpVerified(false);
            notifications.show({
                message: 'OTP sent to your email successfully.',
                color: 'green',
            });
        } catch (error) {
            notifications.show({
                message: 'Failed to send OTP. Please try again.',
                color: 'red',
            });
            console.error('Send OTP error:', error);
        }
    };

    const verifyOtp = async () => {
        try {
            const response = await axios.post(
                `http://localhost:9090/user/verify-otp?email=${encodeURIComponent(form.values.email)}&otp=${encodeURIComponent(otp)}`
            );
            console.log('Verify OTP response:', response.data); // Debug log
            if (response.data === "OTP Verified Successfully!" || response.data === true || response.data?.verified === true) {
                setOtpVerified(true);
                console.log('otpVerified set to true'); // Debug log
                notifications.show({
                    message: 'OTP verified successfully',
                    color: 'green',
                });
            } else {
                setOtpVerified(false);
                console.log('otpVerified set to false'); // Debug log
                notifications.show({
                    message: 'Invalid OTP. Please try again.',
                    color: 'red',
                });
            }
        } catch (error) {
            setOtpVerified(false);
            console.log('otpVerified set to false due to error'); // Debug log
            notifications.show({
                message: 'Verification failed. Please try again.',
                color: 'red',
            });
            console.error('Verify OTP error:', error);
        }
    };

    const form = useForm({
        initialValues: {
            driverId: "",
            driverName: "",
            dateOfBirth: "",
            gender: "",
            email: "",
            phoneNumber: "",
            driverStatus: "AVAILABLE",
            permanentAddressLine1: "",
            permanentAddressLine2: "",
            permanentStreetName: "",
            permanentCity: "",
            permanentState: "",
            permanentCountry: "",
            permanentZipCode: "",
            permanentDistrict: "",
            currentAddressLine1: "",
            currentAddressLine2: "",
            currentStreetName: "",
            currentCity: "",
            currentState: "",
            currentCountry: "",
            currentZipCode: "",
            currentDistrict: "",
            licenseNumber: "",
            licenseType: "",
            licenseIssuingAuthority: "",
            licenseIssuanceDate: "",
            licenseExpiryDate: "",
            endorsement: null,
            dateOfJoining: "",
            employmentType: "",
            driverCode: '',
            assignedDepot: "",
            totalDrivingExperience: "",
            vehicleTypesOperated: [],
            previousEmployers: [
                {
                    employerName: "",
                    companyName: "",
                    duration: "",
                    vehicleTypesOperated: [],
                    reasonForLeaving: "",
                    yearsOfExperience: "",
                },
            ],
            medicalCertificateStatus: "",
            backgroundCheck: "",
            insuranceCoverage: "",
            trainingCertificationDetails: "",
            accidentReport: "",
            driverLicense: null,
            passport: null,
            aadharCard: null,
            medicalCertificateFitness: null,
            insurancePolicyCertificate: null,
            addressProof: null,
            driverPhoto: null,
            maritalStatus: "",
            languagesKnown: [],
            bloodGroup: "",
        },
        validate: {
            driverName: (value) => value.length > 0 ? null : "Driver Name is required",
            email: (value) => /^\S+@\S+$/.test(value) ? null : "Invalid email format",
            phoneNumber: (value) => /^[0-9]{10}$/.test(value) ? null : "Invalid phone number",
            licenseNumber: (value) => value.length > 0 ? null : "License number is required",
            permanentZipCode: (value) => /^[0-9]{6}$/.test(value) ? null : "Invalid Zip Code",
        },
    });

    const handlePreviousEmployerChange = (index, field, value) => {
        const updatedEmployers = [...form.values.previousEmployers];
        updatedEmployers[index][field] = value;
        form.setFieldValue("previousEmployers", updatedEmployers);
    };

    useEffect(() => {
        if (driverData) {
            form.setValues({
                driverId: driverData.id || '',
                driverName: driverData.driverName || '',
                dateOfBirth: driverData.dateOfBirth || '',
                gender: driverData.gender || '',
                email: driverData.email || '',
                phoneNumber: driverData.phoneNumber || '',
                driverStatus: driverData.driverStatus || 'AVAILABLE',
                permanentAddressLine1: driverData.permanentAddressLine1 || '',
                permanentAddressLine2: driverData.permanentAddressLine2 || '',
                permanentCity: driverData.permanentCity || '',
                permanentDistrict: driverData.permanentDistrict || '',
                permanentState: driverData.permanentState || '',
                permanentCountry: driverData.permanentCountry || '',
                permanentZipCode: driverData.permanentPinCode || '',
                currentAddressLine1: driverData.currentAddressLine1 || '',
                currentAddressLine2: driverData.currentAddressLine2 || '',
                currentCity: driverData.currentCity || '',
                currentDistrict: driverData.currentDistrict || '',
                currentState: driverData.currentState || '',
                currentCountry: driverData.currentCountry || '',
                currentZipCode: driverData.currentPinCode || '',
                licenseNumber: driverData.licenseNumber || '',
                licenseType: driverData.licenseType || '',
                licenseIssuingAuthority: driverData.licenseIssuingAuthority || '',
                licenseIssuanceDate: driverData.licenseIssuanceDate || '',
                licenseExpiryDate: driverData.licenseExpiryDate || '',
                endorsement: driverData.endorsement || '',
                dateOfJoining: driverData.dateOfJoining || '',
                employmentType: driverData.employmentType || '',
                driverCode: driverData.driverCode || '',
                assignedDepot: driverData.assignedDepot || '',
                totalDrivingExperience: driverData.totalDrivingExperience || '',
                vehicleTypesOperated: driverData.vehicleTypesOperated ? driverData.vehicleTypesOperated.split(', ') : [],
                medicalCertificateStatus: driverData.medicalCertificateStatus || '',
                backgroundCheck: driverData.backgroundCheck || '',
                insuranceCoverage: driverData.insuranceCoverage || '',
                trainingCertificationDetails: driverData.trainingCertificationDetails || '',
                accidentReport: driverData.accidentReport || '',
                maritalStatus: driverData.maritalStatus || '',
                languagesKnown: driverData.languagesKnown ? driverData.languagesKnown.split(', ') : [],
                bloodGroup: driverData.bloodGroup || '',
            });
        }
    }, [driverData]);

    const addEmployer = () => {
        form.setFieldValue("previousEmployers", [
            ...form.values.previousEmployers,
            {
                employerName: "",
                companyName: "",
                duration: "",
                vehicleTypesOperated: [],
                reasonForLeaving: "",
                yearsOfExperience: "",
            },
        ]);
    };

    const removeEmployer = (index) => {
        form.setFieldValue(
            "previousEmployers",
            form.values.previousEmployers.filter((_, i) => i !== index)
        );
    };

    const handleCheckboxOnClick = (event) => {
        if (event) {
            form.setFieldValue("currentStreetName", form.values.permanentStreetName);
            form.setFieldValue("currentAddressLine1", form.values.permanentAddressLine1);
            form.setFieldValue("currentAddressLine2", form.values.permanentAddressLine2);
            form.setFieldValue("currentCity", form.values.permanentCity);
            form.setFieldValue("currentState", form.values.permanentState);
            form.setFieldValue("currentCountry", form.values.permanentCountry);
            form.setFieldValue("currentZipCode", form.values.permanentZipCode);
            form.setFieldValue("currentDistrict", form.values.permanentDistrict);
        } else {
            form.setFieldValue("currentStreetName", "");
            form.setFieldValue("currentAddressLine1", "");
            form.setFieldValue("currentAddressLine2", "");
            form.setFieldValue("currentCity", "");
            form.setFieldValue("currentState", "");
            form.setFieldValue("currentCountry", "");
            form.setFieldValue("currentZipCode", "");
            form.setFieldValue("currentDistrict", "");
        }
        setSameAsPermanent(event);
    };

    const handleSubmit = async (values) => {
        console.log('handleSubmit called, otpVerified:', otpVerified, 'values:', values); // Debug log
        if (!otpVerified) {
            notifications.show({
                message: 'Please verify OTP before submitting the form.',
                color: 'red',
            });
            console.log('Submission blocked: OTP not verified');
            return;
        }

        setLoading(true);
        try {
            const formData = new FormData();
            Object.keys(values).forEach((key) => {
                if (key === 'vehicleTypesOperated' || key === 'languagesKnown') {
                    formData.append(key, values[key].join(', '));
                } else if (key === 'previousEmployers') {
                    formData.append(key, JSON.stringify(values[key]));
                } else if (key === 'driverPhoto' || key === 'driverLicense' || key === 'passport' ||
                    key === 'aadharCard' || key === 'medicalCertificateFitness' ||
                    key === 'insurancePolicyCertificate' || key === 'addressProof') {
                    if (values[key] instanceof File) {
                        formData.append(key, values[key]);
                    }
                } else {
                    formData.append(key, values[key] || '');
                }
            });

            console.log('Submitting formData to API'); // Debug log
            const response = await axios.put(
                `http://localhost:9090/carrier/drivers/${values.driverId}`,
                formData,
                {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                }
            );
            console.log('API response:', response.data); // Debug log

            notifications.show({
                message: 'Driver details updated successfully!',
                color: 'green',
            });
            onClose();
        } catch (error) {
            notifications.show({
                message: error.response?.data?.message || 'Failed to update driver details.',
                color: 'red',
            });
            console.error('Submit error:', error);
        } finally {
            setLoading(false);
            console.log('Submission complete, loading set to false');
        }
    };

    return (
        <form onSubmit={form.onSubmit((values) => {
            console.log('Form onSubmit triggered'); // Debug log
            handleSubmit(values);
        })}>
            <Paper shadow="xs" p="md" pt={20} style={{ maxWidth: "100%", height: "100%", position: "relative" }}>
                <Container mt={30} pb={30} size="md" style={{ maxWidth: "100%", width: "100%" }}>
                    <Title style={{ marginLeft: "20px" }} order={3}>
                        Personal Details
                    </Title>

                    <SimpleGrid
                        style={{ marginLeft: "20px", marginTop: "10px", marginRight: "20px" }}
                        cols={3}
                        spacing="lg"
                        mb="md"
                    >
                        <TextInput
                            label="Driver Name"
                            placeholder="Enter Driver's Name"
                            {...form.getInputProps("driverName")}
                            required
                        />
                        <TextInput
                            label="Date of Birth"
                            placeholder="Date of Birth"
                            style={{ width: "100%" }}
                            type="date"
                            {...form.getInputProps("dateOfBirth")}
                            required
                        />
                        <Autocomplete
                            label="Gender"
                            placeholder="Select Gender"
                            data={["male", "female", "other"]}
                            {...form.getInputProps("gender")}
                            required
                        />
                        <Group align="flex-end" grow>
                            <TextInput
                                label="Email"
                                placeholder="Enter Email"
                                type="email"
                                {...form.getInputProps("email")}
                                required
                                disabled={otpVerified}
                            />
                            <Button
                                onClick={sendOtp}
                                disabled={!form.values.email || otpSent || otpVerified}
                                variant="outline"
                                color="blue"
                            >
                                {otpSent ? "OTP Sent" : "Send OTP"}
                            </Button>
                        </Group>
                        <Group align="flex-end" mt="xs" grow>
                            <TextInput
                                label="Enter OTP"
                                type="number"
                                placeholder="Enter the OTP"
                                value={otp}
                                onChange={(event) => setOtp(event.currentTarget.value)}
                                disabled={otpVerified}
                            />
                            <Button size="sm" onClick={verifyOtp} variant="light" color="green" disabled={otpVerified}>
                                {otpVerified ? "Verified" : "Verify OTP"}
                            </Button>
                        </Group>
                        {/* {otpVerified && (
                            <Alert title="OTP verified successfully!" color="green" mt="xs" icon={<IconCheck size={16} />} />
                        )} */}
                        {/* <TextInput
                            label="Phone Number"
                            placeholder="Enter Phone Number"
                            {...form.getInputProps("phoneNumber")}
                            required
                            mt={10}
                        /> */}
                        <TextInput
                            label="Phone Number"
                            type="text"
                            placeholder="e.g. +91 9876543210"
                            {...form.getInputProps("phoneNumber")}
                            onChange={(event) => {
                                const val = event.currentTarget.value;
                                if (/^\+?\d{0,3}[\s]?\d{0,9}$/.test(val) || val === "") {
                                    form.setFieldValue("phoneNumber", val);
                                }
                            }}
                            required
                            mt={10}
                        />

                        <Select
                            label="Driver Status"
                            data={["ASSIGNED", "AVAILABLE", "UNAVAILABLE", "ACTIVE", "INACTIVE"]}
                            placeholder="Enter Driver Status"
                            defaultValue={"AVAILABLE"}
                            {...form.getInputProps("driverStatus")}
                            required
                        />
                    </SimpleGrid>
                    <Divider my="lg" />
                    <Title style={{ marginLeft: "20px" }} order={3}>
                        Address Details
                    </Title>

                    <Title style={{ marginLeft: "20px" }} order={4}>
                        Permanent Address
                    </Title>
                    <SimpleGrid
                        style={{
                            marginLeft: "20px",
                            marginTop: "10px",
                            marginRight: "20px",
                        }}
                        cols={3}
                        spacing="lg"
                    >
                        <TextInput
                            label="Address Line 1"
                            placeholder="Enter Address Line 1"
                            {...form.getInputProps("permanentAddressLine1")}
                            required
                        />
                        <TextInput
                            label="Address Line 2"
                            placeholder="Enter Address Line 2"
                            {...form.getInputProps("permanentAddressLine2")}
                        />
                        <TextInput
                            label="City"
                            placeholder="Enter City"
                            {...form.getInputProps("permanentCity")}
                            required
                        />
                        <TextInput
                            label="Pin Code"
                            placeholder="Enter Pin Code"
                            {...form.getInputProps("permanentZipCode")}
                            required
                        />
                        <TextInput
                            label="District"
                            placeholder="Enter District"
                            {...form.getInputProps("permanentDistrict")}
                            required
                        />
                        <TextInput
                            label="State"
                            placeholder="Enter State"
                            {...form.getInputProps("permanentState")}
                            required
                        />
                        <TextInput
                            label="Country"
                            placeholder="Enter Country"
                            {...form.getInputProps("permanentCountry")}
                            required
                        />
                    </SimpleGrid>
                    <Divider my="lg" />
                    <Title style={{ marginLeft: "20px" }} order={4}>
                        Current Address
                    </Title>
                    <Checkbox
                        ml={20}
                        mt={10}
                        checked={sameAsPermanent}
                        onChange={(event) => handleCheckboxOnClick(event.currentTarget.checked)}
                        label="Same As Permanent Address"
                    />
                    <SimpleGrid
                        style={{
                            marginLeft: "20px",
                            marginTop: "10px",
                            marginRight: "20px",
                        }}
                        cols={3}
                        spacing="lg"
                    >
                        <TextInput
                            label="Address Line 1"
                            placeholder="Enter Address Line 1"
                            {...form.getInputProps("currentAddressLine1")}
                        />
                        <TextInput
                            label="Address Line 2"
                            placeholder="Enter Address Line 2"
                            {...form.getInputProps("currentAddressLine2")}
                        />
                        <TextInput
                            label="City"
                            placeholder="Enter City"
                            {...form.getInputProps("currentCity")}
                        />
                        <TextInput
                            label="Pin Code"
                            placeholder="Enter Pin Code"
                            {...form.getInputProps("currentZipCode")}
                        />
                        <TextInput
                            label="District"
                            placeholder="Enter District"
                            {...form.getInputProps("currentDistrict")}
                        />
                        <TextInput
                            label="State"
                            placeholder="Enter State"
                            {...form.getInputProps("currentState")}
                        />
                        <TextInput
                            label="Country"
                            placeholder="Enter Country"
                            {...form.getInputProps("currentCountry")}
                        />
                    </SimpleGrid>
                    <Divider my="lg" />
                    <Title style={{ marginLeft: "20px" }} order={3}>
                        License Details
                    </Title>
                    <SimpleGrid
                        style={{
                            marginLeft: "20px",
                            marginTop: "10px",
                            marginRight: "20px",
                        }}
                        cols={4}
                        spacing="lg"
                    >
                        <TextInput
                            label="License Number"
                            placeholder="Enter License Number"
                            type="text"
                            {...form.getInputProps("licenseNumber")}
                            required
                        />
                        <TextInput
                            label="License Type"
                            placeholder="Enter License Type"
                            {...form.getInputProps("licenseType")}
                            required
                        />
                        <TextInput
                            label="License Issuing Authority"
                            placeholder="Enter License Issuing Authority"
                            {...form.getInputProps("licenseIssuingAuthority")}
                            required
                        />
                        <TextInput
                            label="License Issuance Date"
                            placeholder="Select date"
                            style={{ width: "100%" }}
                            type="date"
                            {...form.getInputProps("licenseIssuanceDate")}
                            required
                        />
                        <TextInput
                            label="License Expiry Date"
                            placeholder="Select date"
                            style={{ width: "100%" }}
                            type="date"
                            {...form.getInputProps("licenseExpiryDate")}
                            required
                        />
                        <TextInput
                            label="Endorsements"
                            placeholder="Enter Endorsements"
                            {...form.getInputProps("endorsement")}
                        />
                    </SimpleGrid>
                    <Divider my="lg" />
                    <Title style={{ marginLeft: "20px" }} order={3}>
                        Employment Details
                    </Title>
                    <SimpleGrid
                        style={{
                            marginLeft: "20px",
                            marginTop: "10px",
                            marginRight: "20px",
                        }}
                        cols={4}
                        spacing="lg"
                        mb="md"
                    >
                        <TextInput
                            label="Date of Joining"
                            placeholder="Select date"
                            style={{ width: "100%" }}
                            type="date"
                            {...form.getInputProps("dateOfJoining")}
                            required
                        />
                        <TextInput
                            label="Employment Type"
                            placeholder="Enter Employment Type"
                            {...form.getInputProps("employmentType")}
                            required
                        />
                        <TextInput
                            label="Driver Code"
                            disabled
                            placeholder="Enter Driver Code"
                            {...form.getInputProps("driverCode")}
                            required
                        />
                        <Autocomplete
                            label="Assigned Depot/Branch"
                            placeholder="Enter Assigned Depot/Branch"
                            data={branches}
                            {...form.getInputProps("assignedDepot")}
                            required
                            searchable
                        />
                    </SimpleGrid>
                    <Divider my="lg" />
                    <Title style={{ marginLeft: "20px" }} order={3}>
                        Work Experience
                    </Title>
                    <SimpleGrid
                        style={{
                            marginLeft: "20px",
                            marginTop: "10px",
                            marginRight: "20px",
                        }}
                        cols={2}
                        spacing="lg"
                        mb="md"
                    >
                        <TextInput
                            label="Total Driving Experience"
                            placeholder="YY/MM"
                            {...form.getInputProps("totalDrivingExperience")}
                            required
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
                        />
                    </SimpleGrid>
                    <Title style={{ marginLeft: "20px" }} order={4}>
                        Previous Employers
                    </Title>
                    {form.values.previousEmployers.map((employer, index) => (
                        <div key={index}>
                            <SimpleGrid
                                style={{
                                    marginLeft: "20px",
                                    marginTop: "10px",
                                    marginRight: "20px",
                                }}
                                cols={3}
                                spacing="lg"
                                mb="md"
                            >
                                <TextInput
                                    label="Employer Name"
                                    placeholder="Enter employer name"
                                    value={employer.employerName}
                                    onChange={(e) =>
                                        handlePreviousEmployerChange(
                                            index,
                                            "employerName",
                                            e.target.value
                                        )
                                    }
                                    required
                                />
                                <TextInput
                                    label="Company Name"
                                    placeholder="Enter Company Name"
                                    value={employer.companyName}
                                    onChange={(e) =>
                                        handlePreviousEmployerChange(
                                            index,
                                            "companyName",
                                            e.target.value
                                        )
                                    }
                                    required
                                />
                                <TextInput
                                    label="Duration"
                                    placeholder="Enter Duration"
                                    value={employer.duration}
                                    onChange={(e) =>
                                        handlePreviousEmployerChange(
                                            index,
                                            "duration",
                                            e.target.value
                                        )
                                    }
                                    required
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
                                    value={employer.vehicleTypesOperated}
                                    onChange={(value) =>
                                        handlePreviousEmployerChange(
                                            index,
                                            "vehicleTypesOperated",
                                            value
                                        )
                                    }
                                    required
                                />
                                <TextInput
                                    label="Years Of Experience"
                                    placeholder="Enter Years Of Experience"
                                    value={employer.yearsOfExperience}
                                    onChange={(e) =>
                                        handlePreviousEmployerChange(
                                            index,
                                            "yearsOfExperience",
                                            e.target.value
                                        )
                                    }
                                    required
                                />
                            </SimpleGrid>
                            <SimpleGrid
                                style={{
                                    marginLeft: "20px",
                                    marginTop: "10px",
                                    marginRight: "20px",
                                }}
                                cols={1}
                                spacing="lg"
                                mb="md"
                            >
                                <Textarea
                                    label="Reason for Leaving"
                                    placeholder="Enter Reason"
                                    value={employer.reasonForLeaving}
                                    onChange={(e) =>
                                        handlePreviousEmployerChange(
                                            index,
                                            "reasonForLeaving",
                                            e.target.value
                                        )
                                    }
                                    required
                                />
                            </SimpleGrid>
                            <Group
                                style={{
                                    margin: "20px",
                                }}
                            >
                                <Button
                                    onClick={() => removeEmployer(index)}
                                    color="red"
                                    variant="outline"
                                >
                                    Remove Employer
                                </Button>
                            </Group>
                        </div>
                    ))}
                    <Group
                        style={{
                            margin: "20px",
                            justifyContent: "flex-start",
                        }}
                    >
                        <Button onClick={addEmployer}>Add Employer</Button>
                    </Group>
                    <Divider my="lg" />
                    <Title style={{ marginLeft: "20px" }} order={3}>
                        Compliance Details
                    </Title>
                    <SimpleGrid
                        style={{
                            marginLeft: "20px",
                            marginTop: "10px",
                            marginRight: "20px",
                        }}
                        cols={4}
                        spacing="lg"
                        mb="md"
                    >
                        <Select
                            label="Medical Certificate Status"
                            placeholder="Select"
                            data={["Valid", "Expired", "Pending"]}
                            {...form.getInputProps("medicalCertificateStatus")}
                            required
                        />
                        <Select
                            label="Background Check"
                            placeholder="Select"
                            data={["Completed", "Pending", "Failed"]}
                            {...form.getInputProps("backgroundCheck")}
                            required
                        />
                        <TextInput
                            label="Insurance Coverage"
                            placeholder="Enter Policy Number"
                            {...form.getInputProps("insuranceCoverage")}
                            required
                        />
                        <TextInput
                            label="Training Certifications"
                            placeholder="Enter Types"
                            {...form.getInputProps("trainingCertificationDetails")}
                        />
                    </SimpleGrid>
                    <SimpleGrid
                        style={{
                            marginLeft: "20px",
                            marginTop: "10px",
                            marginRight: "20px",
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
                        />
                    </SimpleGrid>
                    <Divider my="lg" />
                    <Title style={{ marginLeft: "20px" }} order={3}>
                        Additional Information
                    </Title>
                    <SimpleGrid
                        style={{
                            marginLeft: "20px",
                            marginTop: "10px",
                            marginRight: "20px",
                        }}
                        cols={4}
                        spacing="lg"
                        mb="md"
                    >
                        <FileInput
                            label="Driver's Photo"
                            placeholder={
                                <>
                                    <IconUpload size={16} style={{ marginRight: 8 }} />
                                    Upload Driver's Photo
                                </>
                            }
                            value={form.values.driverPhoto || null}
                            onChange={(file) => form.setFieldValue("driverPhoto", file)}
                        />
                        <Select
                            label="Marital Status"
                            placeholder="Select Marital Status"
                            data={["Married", "Unmarried"]}
                            {...form.getInputProps("maritalStatus")}
                            required
                        />
                        <MultiSelect
                            label="Languages Known"
                            placeholder="Select Languages"
                            data={["Hindi", "English", "Marathi"]}
                            {...form.getInputProps("languagesKnown")}
                            required
                        />
                        <Select
                            label="Blood Group"
                            placeholder="Select Blood Group"
                            data={["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]}
                            {...form.getInputProps("bloodGroup")}
                            required
                        />
                    </SimpleGrid>
                    <Group
                        style={{
                            margin: "20px",
                            justifyContent: "space-between",
                        }}
                    >
                        <Button
                            variant="outline"
                            onClick={() => form.reset()}
                        >
                            Cancel
                        </Button>
                        <Button type="submit" disabled={loading || !otpVerified}>
                            {loading ? "Submitting..." : "Submit"}
                        </Button>
                    </Group>
                </Container>
            </Paper>
        </form>
    );
};

export default EditDriverDetailForm;