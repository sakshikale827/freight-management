// import React, { useState } from "react";
// import {
//   Tabs,
//   Box,
//   Grid,
//   Group,
//   Button,
//   TextInput,
//   Textarea,
//   Select,
//   MultiSelect,
//   FileInput,
//   Container,
//   Alert,
//   Paper,
//   Divider,
//   SimpleGrid,
//   Title,
//   NumberInput,
//   ActionIcon,
//   Checkbox,
// } from "@mantine/core";
// import { useForm } from "@mantine/form";
// import { IconPlus, IconUpload, IconCheck, IconX } from "@tabler/icons-react";
// import { notifications } from "@mantine/notifications";
// const DriverManagementForm = () => {
//   const [loading, setloading] = useState(false);
//   const [sameAsPermanent, setSameAsPermanent] = useState(false);
//   const [branches, setBranches] = useState('')
//   const [otpSent, setOtpSent] = useState(false);
//   const [otp, setOtp] = useState('');
//   const [generatedOtp, setGeneratedOtp] = useState('');
//   const [otpVerified, setOtpVerified] = useState(false);
//   const sendOtp = () => {
//     const randomOtp = Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit OTP
//     setGeneratedOtp(randomOtp);
//     setOtpSent(true);
//     setOtp('');
//     setOtpVerified(false);

//     // Replace this with your actual OTP sending API call
//     alert(`OTP sent to ${form.values.phoneNumber}: ${randomOtp}`);
//   };

//   const verifyOtp = () => {
//     if (otp === generatedOtp) {
//       setOtpVerified(true);
//       // alert("OTP verified successfully!");
//       notifications.show({
//         // title: 'Default notification',
//         message: 'OTP verified successfully',
//       })
//     } else {
//       alert("Invalid OTP. Please try again.");
//     }
//   };


//   // Function to generate a random code
//   const generateCode = (length = 8) => {
//     const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
//     let result = "";
//     for (let i = 0; i < length; i++) {
//       const randomIndex = Math.floor(Math.random() * characters.length);
//       result += characters[randomIndex];
//     }
//     return result;
//   };

//   const form = useForm({
//     initialValues: {
//       driverId: "",

//       //Personal Details
//       driverName: "",
//       dateOfBirth: "",
//       gender: "",
//       email: "",
//       phoneNumber: "",
//       driverStatus: "AVAILABLE",

//       //Address Details
//       //Permanent
//       permanentAddressLine1: "",
//       permanentAddressLine2: "",
//       permanentStreetName: "",
//       permanentCity: "",
//       permanentState: "",
//       permanentCountry: "",
//       permanentZipCode: "",
//       permanentDistrict: "",

//       //Current
//       currentAddressLine1: "",
//       currentAddressLine2: "",
//       currentStreetName: "",
//       currentCity: "",
//       currentState: "",
//       currentCountry: "",
//       currentZipCode: "",
//       currentDistrict: "",

//       //License Details
//       licenseNumber: "",
//       licenseType: "",
//       licenseIssuingAuthority: "",
//       licenseIssuanceDate: "",
//       licenseExpiryDate: "",
//       endorsement: null,

//       //Employment Details
//       dateOfJoining: "",
//       employmentType: "",
//       driverCode: `${generateCode(10)}`,
//       assignedDepot: "",

//       //Work Experience
//       totalDrivingExperience: "",
//       vehicleTypesOperated: [],

//       //Previous Employers
//       previousEmployers: [
//         {
//           employerName: "",
//           companyName: "",
//           duration: "",
//           vehicleTypesOperated: [],
//           reasonForLeaving: "",
//           yearsOfExperience: "",
//         },
//       ],

//       //Compliance Details
//       medicalCertificateStatus: "",
//       backgroundCheck: "",
//       insuranceCoverage: "",
//       trainingCertificationDetails: "",
//       accidentReport: "",

//       //Document Management
//       driverLicense: null,
//       passport: null,
//       aadharCard: null,
//       medicalCertificateFitness: null,
//       insurancePolicyCertificate: null,
//       addressProof: null,

//       //Additional Information
//       driverPhoto: null,
//       maritalStatus: "",
//       languagesKnown: [],
//       bloodGroup: "",
//     },

//     validate: {
//       driverName: (value) =>
//         value.length > 0 ? null : "Driver Name is required",
//       email: (value) =>
//         /^\S+@\S+$/.test(value) ? null : "Invalid email format",
//       phoneNumber: (value) =>
//         /^[0-9]{10}$/.test(value) ? null : "Invalid phone number",
//       licenseNumber: (value) =>
//         value.length > 0 ? null : "License number is required",
//       permanentZipCode: (value) =>
//         /^[0-9]{6}$/.test(value) ? null : "Invalid Zip Code",
//     },
//   });

//   const handlePreviousEmployerChange = (index, field, value) => {
//     const updatedEmployers = [...form.values.previousEmployers];
//     updatedEmployers[index][field] = value;
//     form.setFieldValue("previousEmployers", updatedEmployers);
//   };

//   const addEmployer = () => {
//     form.setFieldValue("previousEmployers", [
//       ...form.values.previousEmployers,
//       {
//         employerName: "",
//         companyName: "",
//         duration: "",
//         vehicleTypesOperated: [],
//         reasonForLeaving: "",
//         yearsOfExperience: "",
//       },
//     ]);
//   };

//   const removeEmployer = (index) => {
//     form.setFieldValue(
//       "previousEmployers",
//       form.values.previousEmployers.filter((_, i) => i !== index)
//     );
//   };



//   const formatDate = (dateString) => {
//     const date = new Date(dateString); // Convert string to Date object

//     const day = String(date.getDate()).padStart(2, "0"); // Get day and pad with 0 if necessary
//     const month = String(date.getMonth() + 1).padStart(2, "0"); // Get month and pad with 0 (months are 0-indexed)
//     const year = date.getFullYear(); // Get full year

//     return `${day}-${month}-${year}`; // Return formatted string
//   };

//   const handlecheckboxonclick = (event) => {
//     if (event) {
//       // Copy values from permanent address to current address
//       form.setFieldValue("currentStreetName", form.values.permanentStreetName);
//       form.setFieldValue("currentAddressLine1", form.values.permanentAddressLine1);
//       form.setFieldValue("currentAddressLine2", form.values.permanentAddressLine2);
//       form.setFieldValue("currentCity", form.values.permanentCity);
//       form.setFieldValue("currentState", form.values.permanentState);
//       form.setFieldValue("currentCountry", form.values.permanentCountry);
//       form.setFieldValue("currentZipCode", form.values.permanentZipCode);
//     } else {
//       // Clear current address fields when checkbox is unchecked
//       form.setFieldValue("currentStreetName", "");
//       form.setFieldValue("currentCity", "");
//       form.setFieldValue("currentState", "");
//       form.setFieldValue("currentCountry", "");
//       form.setFieldValue("currentZipCode", "");
//     }
//     setSameAsPermanent(event);
//   };


//   return (
//     <form>
//       <Paper
//         shadow="xs"
//         padding="md"
//         pt={20}
//         style={{ maxWidth: "100%", height: "100%", position: "relative" }}
//       >
//         <Container
//           mt={30}
//           pb={30}
//           size="md"
//           style={{ maxWidth: "100%", width: "100%" }}
//         >
//           <Title style={{ marginLeft: "20px" }} order={3}>
//             Personal Details
//           </Title>

//           <SimpleGrid
//             style={{
//               marginLeft: "20px",
//               marginTop: "10px",
//               marginRight: "20px",
//             }}
//             cols={3}
//             spacing="lg"
//             mb="md"
//           >
//             <TextInput
//               label="Driver Name"
//               placeholder="Enter Driver's Name"
//               {...form.getInputProps("driverName")}
//               required
//             />
//             <TextInput
//               label="Date of Birth"
//               placeholder="Date of Birth"
//               style={{ width: "100%" }}
//               type="date"
//               {...form.getInputProps("dateOfBirth")}
//               required
//             />

//             <Select
//               label="Gender"
//               placeholder="Select Gender"
//               data={["male", "female", "other"]}
//               {...form.getInputProps("gender")}
//               required
//             />

//             {/* <TextInput
//               label="Phone Number"
//               placeholder="Enter Phone Number"
//               type="Number"
//               {...form.getInputProps("phoneNumber")}
//               required
//             /> */}

//             <Group align="flex-end" grow>
//               <TextInput
//                 label="Phone Number"
//                 placeholder="Enter Phone Number"
//                 type="tel"
//                 {...form.getInputProps("phoneNumber")}
//                 required
//                 disabled={otpVerified} // prevent editing after OTP is verified
//               />
//               <Button
//                 onClick={sendOtp}
//                 disabled={!form.values.phoneNumber || otpSent}
//                 variant="outline"
//                 color="blue"
//               >
//                 {otpSent ? "OTP Sent" : "Send OTP"}
//               </Button>
//             </Group>
//             <Group align="flex-end" mt="xs" grow>
//               <TextInput
//                 label="Enter OTP"
//                 placeholder="Enter the OTP"
//                 value={otp}
//                 onChange={(event) => setOtp(event.currentTarget.value)}
//               />
//               <Button size="sm" onClick={verifyOtp} variant="light" color="green">
//                 Verify OTP
//               </Button>
//             </Group>

//             <TextInput
//               label="Email"
//               placeholder="Enter email address"
//               {...form.getInputProps("email")}
//               required
//               mt={10}
//             />

//             <Select
//               label="Driver Status"
//               data={["ASSIGNED", "AVAILABLE", "UNAVAILABLE","ACTIVE",'INACTIVE']}
//               placeholder="Enter Driver Status"
//               defaultValue={"ASSIGNED"}
//               value={"ASSIGNED"}
//               // disabled
//               {...form.getInputProps("driverStatus")}
//               required
//             />
//           </SimpleGrid>

//           <Divider my="lg" />
//           <Title style={{ marginLeft: "20px" }} order={3}>
//             Address Details
//           </Title>

//           <Title style={{ marginLeft: "20px" }} order={4}>
//             Permanent Address
//           </Title>

//           <SimpleGrid
//             style={{
//               marginLeft: "20px",
//               marginTop: "10px",
//               marginRight: "20px",
//             }}
//             cols={3}
//             spacing="lg"
//           >
//             {/* <TextInput
//               label="Street Name"
//               placeholder="Enter Street Name"
//               {...form.getInputProps("permanentStreetName")}
//               required
//             /> */}
//             <TextInput
//               label="Address Line 1"
//               placeholder="Enter Address Line 1"
//               {...form.getInputProps("permanentAddressLine1")}
//               required
//             />

//             <TextInput
//               label="Address Line 2"
//               placeholder="Enter Address Line 2"
//               {...form.getInputProps("permanentAddressLine2")}
//             />

//             <TextInput
//               label="City"
//               placeholder="Enter City"
//               {...form.getInputProps("permanentCity")}
//               required
//             />

//             <TextInput
//               label="Pin Code"
//               placeholder="Enter Pin Code"
//               {...form.getInputProps("permanentZipCode")}
//               required
//             />

//             <TextInput
//               label="District"
//               placeholder="Enter District"
//               {...form.getInputProps("permanentDistrict")}
//               required
//             />

//             <TextInput
//               label="State"
//               placeholder="Enter State"
//               {...form.getInputProps("permanentState")}
//               required
//             />
//             <TextInput
//               label="Country"
//               placeholder="Enter Country"
//               {...form.getInputProps("permanentCountry")}
//               required
//             />


//           </SimpleGrid>

//           <Divider my="lg" />

//           <Title style={{ marginLeft: "20px" }} order={4}>
//             Current Address
//           </Title>

//           <Checkbox
//             ml={20}
//             mt={10}
//             checked={sameAsPermanent}
//             onChange={(event) => handlecheckboxonclick(event.currentTarget.checked)}
//             label="Same As Permanent Address"
//           />

//           <SimpleGrid
//             style={{
//               marginLeft: "20px",
//               marginTop: "10px",
//               marginRight: "20px",
//             }}
//             cols={3}
//             spacing="lg"
//           >
//             {/* <TextInput
//               label="Street Name"
//               placeholder="Enter Street Name"
//               {...form.getInputProps("currentStreetName")}
//             // required
//             /> */}

//             <TextInput
//               label="Address Line 1"
//               placeholder="Enter Address Line 1"
//               {...form.getInputProps("currentAddressLine1")}
//             />

//             <TextInput
//               label="Address Line 2"
//               placeholder="Enter Address Line 2"
//               {...form.getInputProps("currentAddressLine2")}
//             />

//             <TextInput
//               label="City"
//               placeholder="Enter City"
//               {...form.getInputProps("currentCity")}
//             // required
//             />

//             <TextInput
//               label="Pin Code"
//               placeholder="Enter Pin Code"
//               {...form.getInputProps("currentZipCode")}
//             // required
//             />

//             <TextInput
//               label="District"
//               placeholder="Enter District"
//               {...form.getInputProps("currentDistrict")}
//             // required
//             />

//             <TextInput
//               label="State"
//               placeholder="Enter State"
//               {...form.getInputProps("currentState")}
//             // required
//             />
//             <TextInput
//               label="Country"
//               placeholder="Enter Country"
//               {...form.getInputProps("currentCountry")}
//             // required
//             />


//           </SimpleGrid>

//           <Divider my="lg" />
//           <Title style={{ marginLeft: "20px" }} order={3}>
//             License Details
//           </Title>

//           <SimpleGrid
//             style={{
//               marginLeft: "20px",
//               marginTop: "10px",
//               marginRight: "20px",
//             }}
//             cols={4}
//             spacing="lg"
//           >
//             <TextInput
//               label="License Number"
//               placeholder="Enter License Number"
//               type="Number"
//               {...form.getInputProps("licenseNumber")}
//               required
//             />

//             <TextInput
//               label="License Type"
//               placeholder="Enter License Type"
//               {...form.getInputProps("licenseType")}
//               required
//             />
//             <TextInput
//               label="License Issuing Authority"
//               placeholder="Enter License Issuing Authority"
//               {...form.getInputProps("licenseIssuingAuthority")}
//               required
//             />

//             <TextInput
//               label="License Issuance date"
//               placeholder="Select date"
//               style={{ width: "100%" }}
//               type="date"
//               {...form.getInputProps("licenseIssuanceDate")}
//               required
//             />

//             <TextInput
//               label="License Expiry date"
//               placeholder="select date"
//               style={{ width: "100%" }}
//               type="date"
//               {...form.getInputProps("licenseExpiryDate")}
//               required
//             />

//             <TextInput
//               label="Endorsements"
//               placeholder="Enter Endorsements"
//               style={{ width: "100%" }}
//               {...form.getInputProps("endorsement")}
//               required
//             />

//           </SimpleGrid>

//           <Divider my="lg" />
//           <Title style={{ marginLeft: "20px" }} order={3}>
//             Employment Details
//           </Title>

//           <SimpleGrid
//             style={{
//               marginLeft: "20px",
//               marginTop: "10px",
//               marginRight: "20px",
//             }}
//             cols={4}
//             spacing="lg"
//             mb="md"
//           >
//             <TextInput
//               label="Date of Joining"
//               placeholder="Select date"
//               style={{ width: "100%" }}
//               type="date"
//               {...form.getInputProps("dateOfJoining")}
//               required
//             />

//             <TextInput
//               label="Employment Type"
//               placeholder="Enter Employment Type"
//               {...form.getInputProps("employmentType")}
//               required
//             />

//             <TextInput
//               label="Driver Code"
//               disabled
//               placeholder="Enter Driver Code"
//               {...form.getInputProps("driverCode")}
//               required
//             />

//             <Select
//               label="Assigned Depot/branch"
//               placeholder="Enter Assigned Depot/branch"
//               data={branches}
//               {...form.getInputProps("assignedDepot")}
//               required
//               searchable
//             />
//           </SimpleGrid>

//           <Divider my="lg" />
//           <Title style={{ marginLeft: "20px" }} order={3}>
//             Work Experience
//           </Title>

//           <SimpleGrid
//             style={{
//               marginLeft: "20px",
//               marginTop: "10px",
//               marginRight: "20px",
//             }}
//             cols={2}
//             spacing="lg"
//             mb="md"
//           >
//             <TextInput
//               label="Total Driving Experience"
//               placeholder="YY/MM"
//               {...form.getInputProps("totalDrivingExperience")}
//               required
//             />
//             <MultiSelect
//               label="Vehicle Types Operated"
//               placeholder="Select"
//               data={[
//                 "LMV (Light Motor Vehicle)",
//                 "HMV (Heavy Motor Vehicle)",
//                 "MCWG (Motorcycle With Gear)",
//                 "MCWOG (Motorcycle Without Gear)",
//                 "HTV (Heavy Transport Vehicle)",
//                 "LMV-NT (Light Motor Vehicle - Non-Transport)",
//                 "LMV-TR (Light Motor Vehicle - Transport)",
//                 "HGMV (Heavy Goods Motor Vehicle)",
//                 "HPMV (Heavy Passenger Motor Vehicle)",
//                 "Hazardous Material Vehicle",
//                 "E-Rickshaw/E-Cart",
//                 "Tractor",
//                 "Forklift",
//                 "Trailer",
//                 "Ambulance",
//                 "Fire Engine",
//               ]}
//               {...form.getInputProps("vehicleTypesOperated")}
//               required
//             />
//           </SimpleGrid>
//           <Title style={{ marginLeft: "20px" }} order={4}>
//             Previous Employers
//           </Title>
//           {form.values.previousEmployers.map((employer, index) => (
//             <div key={index}>
//               <SimpleGrid
//                 style={{
//                   marginLeft: "20px",
//                   marginTop: "10px",
//                   marginRight: "20px",
//                 }}
//                 cols={3}
//                 spacing="lg"
//                 mb="md"
//               >
//                 <TextInput
//                   label="Employer Name"
//                   placeholder="Enter employer name"
//                   value={employer.employerName}
//                   onChange={(e) =>
//                     handlePreviousEmployerChange(
//                       index,
//                       "employerName",
//                       e.target.value
//                     )
//                   }
//                   error={
//                     form.errors.previousEmployers?.[index]?.employerName || null
//                   }
//                   required
//                 />
//                 <TextInput
//                   label="Company Name"
//                   placeholder="Enter Company Name"
//                   value={employer.companyName}
//                   onChange={(e) =>
//                     handlePreviousEmployerChange(
//                       index,
//                       "companyName",
//                       e.target.value
//                     )
//                   }
//                   error={
//                     form.errors.previousEmployers?.[index]?.companyName || null
//                   }
//                   required
//                 />
//                 <TextInput
//                   label="Duration"
//                   placeholder="Enter Duration"
//                   value={employer.duration}
//                   onChange={(e) =>
//                     handlePreviousEmployerChange(
//                       index,
//                       "duration",
//                       e.target.value
//                     )
//                   }
//                   error={
//                     form.errors.previousEmployers?.[index]?.duration || null
//                   }
//                   required
//                 />
//                 <MultiSelect
//                   label="Vehicle Types Operated"
//                   placeholder="Select"
//                   data={[
//                     "LMV (Light Motor Vehicle)",
//                     "HMV (Heavy Motor Vehicle)",
//                     "MCWG (Motorcycle With Gear)",
//                     "MCWOG (Motorcycle Without Gear)",
//                     "HTV (Heavy Transport Vehicle)",
//                     "LMV-NT (Light Motor Vehicle - Non-Transport)",
//                     "LMV-TR (Light Motor Vehicle - Transport)",
//                     "HGMV (Heavy Goods Motor Vehicle)",
//                     "HPMV (Heavy Passenger Motor Vehicle)",
//                     "Hazardous Material Vehicle",
//                     "E-Rickshaw/E-Cart",
//                     "Tractor",
//                     "Forklift",
//                     "Trailer",
//                     "Ambulance",
//                     "Fire Engine",
//                   ]}
//                   {...form.getInputProps("vehicleTypesOperated")}
//                   value={employer.vehicleTypesOperated}
//                   onChange={(Text) =>
//                     handlePreviousEmployerChange(
//                       index,
//                       "vehicleTypesOperated",
//                       Text
//                     )
//                   }
//                   required
//                 />
//                 <TextInput
//                   label="Years Of Experience"
//                   placeholder="Enter Years Of Experience"
//                   value={employer.yearsOfExperience}
//                   onChange={(e) =>
//                     handlePreviousEmployerChange(
//                       index,
//                       "yearsOfExperience",
//                       e.target.value
//                     )
//                   }
//                   error={
//                     form.errors.previousEmployers?.[index]?.yearsOfExperience || null
//                   }
//                   required
//                 />
//               </SimpleGrid>

//               <SimpleGrid
//                 style={{
//                   marginLeft: "20px",
//                   marginTop: "10px",
//                   marginRight: "20px",
//                 }}
//                 cols={1}
//                 spacing="lg"
//                 mb="md"
//               >
//                 <Textarea
//                   label="Reason for Leaving"
//                   placeholder="Enter Reason"
//                   value={employer.reasonForLeaving}
//                   onChange={(e) =>
//                     handlePreviousEmployerChange(
//                       index,
//                       "reasonForLeaving",
//                       e.target.value
//                     )
//                   }
//                   required
//                   error={
//                     form.errors.previousEmployers?.[index]?.reasonForLeaving ||
//                     null
//                   }
//                 />
//               </SimpleGrid>
//               <Group
//                 style={{
//                   margin: "20px",
//                 }}
//               >
//                 <Button
//                   onClick={() => removeEmployer(index)}
//                   color="red"
//                   variant="outline"
//                 >
//                   Remove Employer
//                 </Button>
//               </Group>
//             </div>
//           ))}

//           <Group
//             style={{
//               margin: "20px",
//               justifyContent: "flex-start",
//             }}
//           >
//             <Button onClick={addEmployer}>Add Employer</Button>
//           </Group>

//           <Divider my="lg" />
//           <Title style={{ marginLeft: "20px" }} order={3}>
//             Compliance Details
//           </Title>

//           <SimpleGrid
//             style={{
//               marginLeft: "20px",
//               marginTop: "10px",
//               marginRight: "20px",
//             }}
//             cols={4}
//             spacing="lg"
//             mb="md"
//           >
//             <Select
//               label="Medical Certificate Status"
//               placeholder="Select"
//               data={["Valid", "Expired", "Pending"]}
//               {...form.getInputProps("medicalCertificateStatus")}
//               required
//             />

//             <Select
//               label="Background Check"
//               placeholder="Select"
//               data={["Completed", "Pending", "Failed"]}
//               {...form.getInputProps("backgroundCheck")}
//               required
//             />

//             <TextInput
//               label="Insurance Coverage"
//               placeholder="Enter Policy Number"
//               data={["Yes", "No"]}
//               {...form.getInputProps("insuranceCoverage")}
//               required
//             />

//             <TextInput
//               label="Training Certifications"
//               placeholder="Enter Types"
//               {...form.getInputProps("trainingCertificationDetails")}
//             />
//           </SimpleGrid>
//           <SimpleGrid
//             style={{
//               marginLeft: "20px",
//               marginTop: "10px",
//               marginRight: "20px",
//             }}
//             cols={1}
//             spacing="lg"
//             mb="md"
//           >
//             <Textarea
//               label="Accident/Incident Report"
//               placeholder="Write here"
//               {...form.getInputProps("accidentReport")}
//               required
//             />
//           </SimpleGrid>

//           <Divider my="lg" />
//           <Title style={{ marginLeft: "20px" }} order={3}>
//             Document Management
//           </Title>
//           <SimpleGrid
//             style={{
//               marginLeft: "20px",
//               marginTop: "10px",
//               marginRight: "20px",
//             }}
//             cols={3}
//             spacing="lg"
//             mb="md"
//           >
//             <FileInput
//               label="Driver's License"
//               placeholder={
//                 <>
//                   <IconUpload size={16} style={{ marginRight: 8 }} />
//                   Upload Driver's License
//                 </>
//               }
//               value={form.values.driverLicense || null} // Ensure it's null when empty
//               onChange={(file) => form.setFieldValue("driverLicense", file)}
//             />
//             <FileInput
//               label="Passport"
//               placeholder={
//                 <>
//                   <IconUpload size={16} style={{ marginRight: 8 }} />
//                   Upload Passport
//                 </>
//               }
//               value={form.values.passport || null} // Ensure it's null when empty
//               onChange={(file) => form.setFieldValue("passport", file)}
//             />

//             <FileInput
//               label="Aadhar Card"
//               placeholder={
//                 <>
//                   <IconUpload size={16} style={{ marginRight: 8 }} />
//                   Upload Aadhar Card
//                 </>
//               }
//               value={form.values.aadharCard || null} // Ensure it's null when empty
//               onChange={(file) => form.setFieldValue("aadharCard", file)}
//             />
//             <FileInput
//               label="Medical Fitness Certificate"
//               placeholder={
//                 <>
//                   <IconUpload size={16} style={{ marginRight: 8 }} />
//                   Upload Medical Fitness Certificate
//                 </>
//               }
//               value={form.values.medicalCertificateFitness || null} // Ensure it's null when empty
//               onChange={(file) =>
//                 form.setFieldValue("medicalCertificateFitness", file)
//               }
//             />
//             <FileInput
//               label="Insurance Policy Certificate"
//               placeholder={
//                 <>
//                   <IconUpload size={16} style={{ marginRight: 8 }} />
//                   Upload Insurance Policy Certificate
//                 </>
//               }
//               value={form.values.insurancePolicyCertificate || null} // Ensure it's null when empty
//               onChange={(file) =>
//                 form.setFieldValue("insurancePolicyCertificate", file)
//               }
//             />
//             <FileInput
//               label="Address Proof Certificate"
//               placeholder={
//                 <>
//                   <IconUpload size={16} style={{ marginRight: 8 }} />
//                   Upload Address Proof Certificate
//                 </>
//               }
//               value={form.values.addressProof || null} // Ensure it's null when empty
//               onChange={(file) => form.setFieldValue("addressProof", file)}
//             />
//           </SimpleGrid>

//           <Divider my="lg" />
//           <Title style={{ marginLeft: "20px" }} order={3}>
//             Additional Information
//           </Title>

//           <SimpleGrid
//             style={{
//               marginLeft: "20px",
//               marginTop: "10px",
//               marginRight: "20px",
//             }}
//             cols={4}
//             spacing="lg"
//             mb="md"
//           >
//             <FileInput
//               label="Driver's Photo"
//               placeholder={
//                 <>
//                   <IconUpload size={16} style={{ marginRight: 8 }} />
//                   Upload Driver's Photo
//                 </>
//               }
//               value={form.values.driverPhoto || null} // Ensure it's null when empty
//               onChange={(file) => form.setFieldValue("driverPhoto", file)}
//             />

//             <Select
//               label="Marital Status"
//               placeholder="Select Marital Status"
//               data={["Married", "Unmarried"]}
//               {...form.getInputProps("maritalStatus")}
//               required
//             />
//             <MultiSelect
//               label="Languages Known"
//               placeholder="Select Languages"
//               data={["Hindi", "English"]}
//               {...form.getInputProps("languagesKnown")}
//               required
//             />
//             <Select
//               label="Blood Group"
//               placeholder="Select Blood Group"
//               data={["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]}
//               {...form.getInputProps("bloodGroup")}
//               required
//             />
//           </SimpleGrid>

//           <Group
//             style={{
//               margin: "20px",
//               justifyContent: "space-between",
//             }}
//           >
//             <Button
//               type="cancel"
//               variant="outline"
//               onClick={() => form.reset()}
//             >
//               Cancel
//             </Button>
//             <Button type="submit" disabled={loading}>
//               Submit
//             </Button>
//           </Group>
//         </Container>
//       </Paper>
//     </form>
//   );
// };

// export default DriverManagementForm;//without api code


// import React, { useState } from "react";
// import {
//   Tabs,
//   Box,
//   Grid,
//   Group,
//   Button,
//   TextInput,
//   Textarea,
//   Select,
//   MultiSelect,
//   FileInput,
//   Container,
//   Alert,
//   Paper,
//   Divider,
//   SimpleGrid,
//   Title,
//   NumberInput,
//   ActionIcon,
//   Checkbox,
// } from "@mantine/core";
// import { useForm } from "@mantine/form";
// import { IconPlus, IconUpload, IconCheck, IconX } from "@tabler/icons-react";
// import { notifications } from "@mantine/notifications";
// import axios from "axios";

// const DriverManagementForm = () => {
//   const [loading, setLoading] = useState(false);
//   const [sameAsPermanent, setSameAsPermanent] = useState(false);
//   const [branches, setBranches] = useState([]);

//   // Function to generate a random code
//   const generateCode = (length = 8) => {
//     const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
//     let result = "";
//     for (let i = 0; i < length; i++) {
//       const randomIndex = Math.floor(Math.random() * characters.length);
//       result += characters[randomIndex];
//     }
//     return result;
//   };

//   const form = useForm({
//     initialValues: {
//       driverId: "",
//       // Personal Details
//       driverName: "",
//       dateOfBirth: "",
//       gender: "",
//       email: "",
//       phoneNumber: "",
//       driverStatus: "AVAILABLE",
//       // Address Details
//       // Permanent
//       permanentAddressLine1: "",
//       permanentAddressLine2: "",
//       permanentStreetName: "",
//       permanentCity: "",
//       permanentState: "",
//       permanentCountry: "",
//       permanentZipCode: "",
//       permanentDistrict: "",
//       // Current
//       currentAddressLine1: "",
//       currentAddressLine2: "",
//       currentStreetName: "",
//       currentCity: "",
//       currentState: "",
//       currentCountry: "",
//       currentZipCode: "",
//       currentDistrict: "",
//       // License Details
//       licenseNumber: "",
//       licenseType: "",
//       licenseIssuingAuthority: "",
//       licenseIssuanceDate: "",
//       licenseExpiryDate: "",
//       endorsement: null,
//       // Employment Details
//       dateOfJoining: "",
//       employmentType: "",
//       driverCode: `${generateCode(10)}`,
//       assignedDepot: "",
//       // Work Experience
//       totalDrivingExperience: "",
//       vehicleTypesOperated: [],
//       // Previous Employers
//       previousEmployers: [
//         {
//           employerName: "",
//           companyName: "",
//           duration: "",
//           vehicleTypesOperated: [],
//           reasonForLeaving: "",
//           yearsOfExperience: "",
//         },
//       ],
//       // Compliance Details
//       medicalCertificateStatus: "",
//       backgroundCheck: "",
//       insuranceCoverage: "",
//       trainingCertificationDetails: "",
//       accidentReport: "",
//       // Document Management
//       driverLicense: null,
//       passport: null,
//       aadharCard: null,
//       medicalCertificateFitness: null,
//       insurancePolicyCertificate: null,
//       addressProof: null,
//       // Additional Information
//       driverPhoto: null,
//       maritalStatus: "",
//       languagesKnown: [],
//       bloodGroup: "",
//     },

//     validate: {
//       driverName: (value) => (value.length > 0 ? null : "Driver Name is required"),
//       email: (value) => (/^\S+@\S+$/.test(value) ? null : "Invalid email format"),
//       phoneNumber: (value) => {
//         // Allow +91 followed by 10 digits, with optional spaces
//         const phoneRegex = /^\+91\s?[0-9]{10}$/;
//         return phoneRegex.test(value) ? null : "Invalid Indian phone number (e.g., +91 9876543210)";
//       },
//       licenseNumber: (value) => (value.length > 0 ? null : "License number is required"),
//       permanentZipCode: (value) => (/^[0-9]{6}$/.test(value) ? null : "Invalid Zip Code"),
//     },
//   });

//   const handlePreviousEmployerChange = (index, field, value) => {
//     const updatedEmployers = [...form.values.previousEmployers];
//     updatedEmployers[index][field] = value;
//     form.setFieldValue("previousEmployers", updatedEmployers);
//   };

//   const addEmployer = () => {
//     form.setFieldValue("previousEmployers", [
//       ...form.values.previousEmployers,
//       {
//         employerName: "",
//         companyName: "",
//         duration: "",
//         vehicleTypesOperated: [],
//         reasonForLeaving: "",
//         yearsOfExperience: "",
//       },
//     ]);
//   };

//   const removeEmployer = (index) => {
//     form.setFieldValue(
//       "previousEmployers",
//       form.values.previousEmployers.filter((_, i) => i !== index)
//     );
//   };

//   const formatDate = (dateString) => {
//     if (!dateString) return "";
//     const date = new Date(dateString);
//     const day = String(date.getDate()).padStart(2, "0");
//     const month = String(date.getMonth() + 1).padStart(2, "0");
//     const year = date.getFullYear();
//     return `${year}-${month}-${day}`; // API expects YYYY-MM-DD
//   };

//   const handleCheckboxOnClick = (event) => {
//     if (event) {
//       // Copy values from permanent address to current address
//       form.setFieldValue("currentStreetName", form.values.permanentStreetName);
//       form.setFieldValue("currentAddressLine1", form.values.permanentAddressLine1);
//       form.setFieldValue("currentAddressLine2", form.values.permanentAddressLine2);
//       form.setFieldValue("currentCity", form.values.permanentCity);
//       form.setFieldValue("currentState", form.values.permanentState);
//       form.setFieldValue("currentCountry", form.values.permanentCountry);
//       form.setFieldValue("currentZipCode", form.values.permanentZipCode);
//       form.setFieldValue("currentDistrict", form.values.permanentDistrict);
//     } else {
//       // Clear current address fields when checkbox is unchecked
//       form.setFieldValue("currentStreetName", "");
//       form.setFieldValue("currentAddressLine1", "");
//       form.setFieldValue("currentAddressLine2", "");
//       form.setFieldValue("currentCity", "");
//       form.setFieldValue("currentState", "");
//       form.setFieldValue("currentCountry", "");
//       form.setFieldValue("currentZipCode", "");
//       form.setFieldValue("currentDistrict", "");
//     }
//     setSameAsPermanent(event);
//   };

//   const handleSubmit = async (values) => {
//     console.log("Form values:", values);
//     console.log("Form errors:", form.errors);
//     console.log("Loading:", loading);

//     setLoading(true);
//     try {
//       const formData = new FormData();

//       // Log FormData content
//       const logFormData = () => {
//         for (let [key, value] of formData.entries()) {
//           console.log(`FormData: ${key}=${value}`);
//         }
//       };

//       // Normalize phone number (remove spaces, ensure +91 prefix)
//       let normalizedPhoneNumber = values.phoneNumber.replace(/\s/g, "");
//       if (!normalizedPhoneNumber.startsWith("+91")) {
//         normalizedPhoneNumber = `+91${normalizedPhoneNumber}`;
//       }

//       // Personal Details
//       formData.append("driverName", values.driverName);
//       formData.append("dateOfBirth", formatDate(values.dateOfBirth));
//       formData.append("gender", values.gender);
//       formData.append("email", values.email);
//       formData.append("phoneNumber", normalizedPhoneNumber);
//       formData.append("driverStatus", values.driverStatus);

//       // Address Details
//       formData.append("permanentAddressLine1", values.permanentAddressLine1);
//       formData.append("permanentAddressLine2", values.permanentAddressLine2 || "");
//       formData.append("permanentCity", values.permanentCity);
//       formData.append("permanentDistrict", values.permanentDistrict);
//       formData.append("permanentState", values.permanentState);
//       formData.append("permanentCountry", values.permanentCountry);
//       formData.append("permanentPinCode", values.permanentZipCode); // Map to API field
//       formData.append("currentAddressLine1", values.currentAddressLine1 || "");
//       formData.append("currentAddressLine2", values.currentAddressLine2 || "");
//       formData.append("currentCity", values.currentCity || "");
//       formData.append("currentDistrict", values.currentDistrict || "");
//       formData.append("currentState", values.currentState || "");
//       formData.append("currentCountry", values.currentCountry || "");
//       formData.append("currentPinCode", values.currentZipCode || ""); // Map to API field

//       // License Details
//       formData.append("licenseNumber", values.licenseNumber);
//       formData.append("licenseType", values.licenseType);
//       formData.append("licenseIssuingAuthority", values.licenseIssuingAuthority);
//       formData.append("licenseIssuanceDate", formatDate(values.licenseIssuanceDate));
//       formData.append("licenseExpiryDate", formatDate(values.licenseExpiryDate));
//       formData.append("endorsement", values.endorsement || "");

//       // Employment Details
//       formData.append("dateOfJoining", formatDate(values.dateOfJoining));
//       formData.append("employmentType", values.employmentType);
//       formData.append("driverCode", values.driverCode);
//       formData.append("assignedDepot", values.assignedDepot);

//       // Work Experience
//       formData.append("totalDrivingExperience", values.totalDrivingExperience);
//       formData.append("vehicleTypesOperated", values.vehicleTypesOperated.join(","));

//       // Previous Employers (serialize as JSON or adjust based on API requirements)
//       formData.append("previousEmployers", JSON.stringify(values.previousEmployers));

//       // Compliance Details
//       formData.append("medicalCertificateStatus", values.medicalCertificateStatus);
//       formData.append("backgroundCheck", values.backgroundCheck);
//       formData.append("insuranceCoverage", values.insuranceCoverage);
//       formData.append("trainingCertificationDetails", values.trainingCertificationDetails || "");
//       formData.append("accidentReport", values.accidentReport || "");

//       // Document Management (File Uploads)
//       if (values.driverLicense) formData.append("driverLicense", values.driverLicense);
//       if (values.passport) formData.append("passport", values.passport);
//       if (values.aadharCard) formData.append("aadharCard", values.aadharCard);
//       if (values.medicalCertificateFitness) formData.append("medicalCertificateFitness", values.medicalCertificateFitness);
//       if (values.insurancePolicyCertificate) formData.append("insurancePolicyCertificate", values.insurancePolicyCertificate);
//       if (values.addressProof) formData.append("addressProof", values.addressProof);

//       // Additional Information
//       if (values.driverPhoto) formData.append("driverPhoto", values.driverPhoto);
//       formData.append("maritalStatus", values.maritalStatus);
//       formData.append("languagesKnown", values.languagesKnown.join(","));
//       formData.append("bloodGroup", values.bloodGroup);

//       // Additional fields from API response
//       formData.append("password", "securePassword123"); // Hardcoded for now; replace with user input or secure generation

//       logFormData();

//       const response = await axios.post("http://localhost:9090/carrier/drivers", formData, {
//         headers: {
//           "Content-Type": "multipart/form-data",
//         },
//       });

//       console.log("API Response:", response.data);
//       notifications.show({
//         message: "Driver details submitted successfully!",
//         color: "green",
//       });

//       // Reset form after successful submission
//       form.reset();
//       setSameAsPermanent(false);
//     } catch (error) {
//       console.error("Submission Error:", error.response?.data || error.message);
//       notifications.show({
//         message: error.response?.data?.message || "Failed to submit driver details. Please try again.",
//         color: "red",
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <form onSubmit={form.onSubmit(handleSubmit)}>
//       <Paper
//         shadow="xs"
//         padding="md"
//         pt={20}
//         style={{ maxWidth: "100%", height: "100%", position: "relative" }}
//       >
//         <Container
//           mt={30}
//           pb={30}
//           size="md"
//           style={{ maxWidth: "100%", width: "100%" }}
//         >
//           <Title style={{ marginLeft: "20px" }} order={3}>
//             Personal Details
//           </Title>

//           <SimpleGrid
//             style={{
//               marginLeft: "20px",
//               marginTop: "10px",
//               marginRight: "20px",
//             }}
//             cols={3}
//             spacing="lg"
//             mb="md"
//           >
//             <TextInput
//               label="Driver Name"
//               placeholder="Enter Driver's Name"
//               {...form.getInputProps("driverName")}
//               required
//             />
//             <TextInput
//               label="Date of Birth"
//               placeholder="Date of Birth"
//               style={{ width: "100%" }}
//               type="date"
//               {...form.getInputProps("dateOfBirth")}
//               required
//             />
//             <Select
//               label="Gender"
//               placeholder="Select Gender"
//               data={["Male", "Female", "Other"]}
//               {...form.getInputProps("gender")}
//               required
//             />
//             <TextInput
//               label="Phone Number"
//               placeholder="Enter Phone Number (e.g., +91 9876543210)"
//               type="tel"
//               {...form.getInputProps("phoneNumber")}
//               required
//             />
//             <TextInput
//               label="Email"
//               placeholder="Enter email address"
//               {...form.getInputProps("email")}
//               required
//             />
//             <Select
//               label="Driver Status"
//               data={["ASSIGNED", "AVAILABLE", "UNAVAILABLE", "ACTIVE", "INACTIVE"]}
//               placeholder="Enter Driver Status"
//               defaultValue={"AVAILABLE"}
//               {...form.getInputProps("driverStatus")}
//               required
//             />
//           </SimpleGrid>

//           <Divider my="lg" />
//           <Title style={{ marginLeft: "20px" }} order={3}>
//             Address Details
//           </Title>

//           <Title style={{ marginLeft: "20px" }} order={4}>
//             Permanent Address
//           </Title>

//           <SimpleGrid
//             style={{
//               marginLeft: "20px",
//               marginTop: "10px",
//               marginRight: "20px",
//             }}
//             cols={3}
//             spacing="lg"
//           >
//             <TextInput
//               label="Address Line 1"
//               placeholder="Enter Address Line 1"
//               {...form.getInputProps("permanentAddressLine1")}
//               required
//             />
//             <TextInput
//               label="Address Line 2"
//               placeholder="Enter Address Line 2"
//               {...form.getInputProps("permanentAddressLine2")}
//             />
//             <TextInput
//               label="City"
//               placeholder="Enter City"
//               {...form.getInputProps("permanentCity")}
//               required
//             />
//             <TextInput
//               label="Pin Code"
//               placeholder="Enter Pin Code"
//               {...form.getInputProps("permanentZipCode")}
//               required
//             />
//             <TextInput
//               label="District"
//               placeholder="Enter District"
//               {...form.getInputProps("permanentDistrict")}
//               required
//             />
//             <TextInput
//               label="State"
//               placeholder="Enter State"
//               {...form.getInputProps("permanentState")}
//               required
//             />
//             <TextInput
//               label="Country"
//               placeholder="Enter Country"
//               {...form.getInputProps("permanentCountry")}
//               required
//             />
//           </SimpleGrid>

//           <Divider my="lg" />
//           <Title style={{ marginLeft: "20px" }} order={4}>
//             Current Address
//           </Title>

//           <Checkbox
//             ml={20}
//             mt={10}
//             checked={sameAsPermanent}
//             onChange={(event) => handleCheckboxOnClick(event.currentTarget.checked)}
//             label="Same As Permanent Address"
//           />

//           <SimpleGrid
//             style={{
//               marginLeft: "20px",
//               marginTop: "10px",
//               marginRight: "20px",
//             }}
//             cols={3}
//             spacing="lg"
//           >
//             <TextInput
//               label="Address Line 1"
//               placeholder="Enter Address Line 1"
//               {...form.getInputProps("currentAddressLine1")}
//             />
//             <TextInput
//               label="Address Line 2"
//               placeholder="Enter Address Line 2"
//               {...form.getInputProps("currentAddressLine2")}
//             />
//             <TextInput
//               label="City"
//               placeholder="Enter City"
//               {...form.getInputProps("currentCity")}
//             />
//             <TextInput
//               label="Pin Code"
//               placeholder="Enter Pin Code"
//               {...form.getInputProps("currentZipCode")}
//             />
//             <TextInput
//               label="District"
//               placeholder="Enter District"
//               {...form.getInputProps("currentDistrict")}
//             />
//             <TextInput
//               label="State"
//               placeholder="Enter State"
//               {...form.getInputProps("currentState")}
//             />
//             <TextInput
//               label="Country"
//               placeholder="Enter Country"
//               {...form.getInputProps("currentCountry")}
//             />
//           </SimpleGrid>

//           <Divider my="lg" />
//           <Title style={{ marginLeft: "20px" }} order={3}>
//             License Details
//           </Title>

//           <SimpleGrid
//             style={{
//               marginLeft: "20px",
//               marginTop: "10px",
//               marginRight: "20px",
//             }}
//             cols={4}
//             spacing="lg"
//           >
//             <TextInput
//               label="License Number"
//               placeholder="Enter License Number"
//               type="text"
//               {...form.getInputProps("licenseNumber")}
//               required
//             />
//             <TextInput
//               label="License Type"
//               placeholder="Enter License Type"
//               {...form.getInputProps("licenseType")}
//               required
//             />
//             <TextInput
//               label="License Issuing Authority"
//               placeholder="Enter License Issuing Authority"
//               {...form.getInputProps("licenseIssuingAuthority")}
//               required
//             />
//             <TextInput
//               label="License Issuance Date"
//               placeholder="Select date"
//               style={{ width: "100%" }}
//               type="date"
//               {...form.getInputProps("licenseIssuanceDate")}
//               required
//             />
//             <TextInput
//               label="License Expiry Date"
//               placeholder="Select date"
//               style={{ width: "100%" }}
//               type="date"
//               {...form.getInputProps("licenseExpiryDate")}
//               required
//             />
//             <TextInput
//               label="Endorsements"
//               placeholder="Enter Endorsements"
//               style={{ width: "100%" }}
//               {...form.getInputProps("endorsement")}
//             />
//           </SimpleGrid>

//           <Divider my="lg" />
//           <Title style={{ marginLeft: "20px" }} order={3}>
//             Employment Details
//           </Title>

//           <SimpleGrid
//             style={{
//               marginLeft: "20px",
//               marginTop: "10px",
//               marginRight: "20px",
//             }}
//             cols={4}
//             spacing="lg"
//             mb="md"
//           >
//             <TextInput
//               label="Date of Joining"
//               placeholder="Select date"
//               style={{ width: "100%" }}
//               type="date"
//               {...form.getInputProps("dateOfJoining")}
//               required
//             />
//             <TextInput
//               label="Employment Type"
//               placeholder="Enter Employment Type"
//               {...form.getInputProps("employmentType")}
//               required
//             />
//             <TextInput
//               label="Driver Code"
//               disabled
//               placeholder="Enter Driver Code"
//               {...form.getInputProps("driverCode")}
//               required
//             />
//             <Select
//               label="Assigned Depot/Branch"
//               placeholder="Enter Assigned Depot/Branch"
//               data={branches}
//               {...form.getInputProps("assignedDepot")}
//               searchable
//             />
//           </SimpleGrid>

//           <Divider my="lg" />
//           <Title style={{ marginLeft: "20px" }} order={3}>
//             Work Experience
//           </Title>

//           <SimpleGrid
//             style={{
//               marginLeft: "20px",
//               marginTop: "10px",
//               marginRight: "20px",
//             }}
//             cols={2}
//             spacing="lg"
//             mb="md"
//           >
//             <TextInput
//               label="Total Driving Experience"
//               placeholder="YY/MM"
//               {...form.getInputProps("totalDrivingExperience")}
//               required
//             />
//             <MultiSelect
//               label="Vehicle Types Operated"
//               placeholder="Select"
//               data={[
//                 "LMV (Light Motor Vehicle)",
//                 "HMV (Heavy Motor Vehicle)",
//                 "MCWG (Motorcycle With Gear)",
//                 "MCWOG (Motorcycle Without Gear)",
//                 "HTV (Heavy Transport Vehicle)",
//                 "LMV-NT (Light Motor Vehicle - Non-Transport)",
//                 "LMV-TR (Light Motor Vehicle - Transport)",
//                 "HGMV (Heavy Goods Motor Vehicle)",
//                 "HPMV (Heavy Passenger Motor Vehicle)",
//                 "Hazardous Material Vehicle",
//                 "E-Rickshaw/E-Cart",
//                 "Tractor",
//                 "Forklift",
//                 "Trailer",
//                 "Ambulance",
//                 "Fire Engine",
//               ]}
//               {...form.getInputProps("vehicleTypesOperated")}
//               required
//             />
//           </SimpleGrid>
//           <Title style={{ marginLeft: "20px" }} order={4}>
//             Previous Employers
//           </Title>
//           {form.values.previousEmployers.map((employer, index) => (
//             <div key={index}>
//               <SimpleGrid
//                 style={{
//                   marginLeft: "20px",
//                   marginTop: "10px",
//                   marginRight: "20px",
//                 }}
//                 cols={3}
//                 spacing="lg"
//                 mb="md"
//               >
//                 <TextInput
//                   label="Employer Name"
//                   placeholder="Enter employer name"
//                   value={employer.employerName}
//                   onChange={(e) =>
//                     handlePreviousEmployerChange(index, "employerName", e.target.value)
//                   }
//                   error={form.errors.previousEmployers?.[index]?.employerName || null}
//                   required
//                 />
//                 <TextInput
//                   label="Company Name"
//                   placeholder="Enter Company Name"
//                   value={employer.companyName}
//                   onChange={(e) =>
//                     handlePreviousEmployerChange(index, "companyName", e.target.value)
//                   }
//                   error={form.errors.previousEmployers?.[index]?.companyName || null}
//                   required
//                 />
//                 <TextInput
//                   label="Duration"
//                   placeholder="Enter Duration"
//                   value={employer.duration}
//                   onChange={(e) =>
//                     handlePreviousEmployerChange(index, "duration", e.target.value)
//                   }
//                   error={form.errors.previousEmployers?.[index]?.duration || null}
//                   required
//                 />
//                 <MultiSelect
//                   label="Vehicle Types Operated"
//                   placeholder="Select"
//                   data={[
//                     "LMV (Light Motor Vehicle)",
//                     "HMV (Heavy Motor Vehicle)",
//                     "MCWG (Motorcycle With Gear)",
//                     "MCWOG (Motorcycle Without Gear)",
//                     "HTV (Heavy Transport Vehicle)",
//                     "LMV-NT (Light Motor Vehicle - Non-Transport)",
//                     "LMV-TR (Light Motor Vehicle - Transport)",
//                     "HGMV (Heavy Goods Motor Vehicle)",
//                     "HPMV (Heavy Passenger Motor Vehicle)",
//                     "Hazardous Material Vehicle",
//                     "E-Rickshaw/E-Cart",
//                     "Tractor",
//                     "Forklift",
//                     "Trailer",
//                     "Ambulance",
//                     "Fire Engine",
//                   ]}
//                   value={employer.vehicleTypesOperated}
//                   onChange={(value) =>
//                     handlePreviousEmployerChange(index, "vehicleTypesOperated", value)
//                   }
//                   required
//                 />
//                 <TextInput
//                   label="Years Of Experience"
//                   placeholder="Enter Years Of Experience"
//                   value={employer.yearsOfExperience}
//                   onChange={(e) =>
//                     handlePreviousEmployerChange(index, "yearsOfExperience", e.target.value)
//                   }
//                   error={form.errors.previousEmployers?.[index]?.yearsOfExperience || null}
//                   required
//                 />
//               </SimpleGrid>
//               <SimpleGrid
//                 style={{
//                   marginLeft: "20px",
//                   marginTop: "10px",
//                   marginRight: "20px",
//                 }}
//                 cols={1}
//                 spacing="lg"
//                 mb="md"
//               >
//                 <Textarea
//                   label="Reason for Leaving"
//                   placeholder="Enter Reason"
//                   value={employer.reasonForLeaving}
//                   onChange={(e) =>
//                     handlePreviousEmployerChange(index, "reasonForLeaving", e.target.value)
//                   }
//                   required
//                   error={form.errors.previousEmployers?.[index]?.reasonForLeaving || null}
//                 />
//               </SimpleGrid>
//               <Group
//                 style={{
//                   margin: "20px",
//                 }}
//               >
//                 <Button
//                   onClick={() => removeEmployer(index)}
//                   color="red"
//                   variant="outline"
//                 >
//                   Remove Employer
//                 </Button>
//               </Group>
//             </div>
//           ))}
//           <Group
//             style={{
//               margin: "20px",
//               justifyContent: "flex-start",
//             }}
//           >
//             <Button onClick={addEmployer}>Add Employer</Button>
//           </Group>

//           <Divider my="lg" />
//           <Title style={{ marginLeft: "20px" }} order={3}>
//             Compliance Details
//           </Title>

//           <SimpleGrid
//             style={{
//               marginLeft: "20px",
//               marginTop: "10px",
//               marginRight: "20px",
//             }}
//             cols={4}
//             spacing="lg"
//             mb="md"
//           >
//             <Select
//               label="Medical Certificate Status"
//               placeholder="Select"
//               data={["Valid", "Expired", "Pending"]}
//               {...form.getInputProps("medicalCertificateStatus")}
//               required
//             />
//             <Select
//               label="Background Check"
//               placeholder="Select"
//               data={["Completed", "Pending", "Failed"]}
//               {...form.getInputProps("backgroundCheck")}
//               required
//             />
//             <TextInput
//               label="Insurance Coverage"
//               placeholder="Enter Policy Number"
//               {...form.getInputProps("insuranceCoverage")}
//               required
//             />
//             <TextInput
//               label="Training Certifications"
//               placeholder="Enter Types"
//               {...form.getInputProps("trainingCertificationDetails")}
//             />
//           </SimpleGrid>
//           <SimpleGrid
//             style={{
//               marginLeft: "20px",
//               marginTop: "10px",
//               marginRight: "20px",
//             }}
//             cols={1}
//             spacing="lg"
//             mb="md"
//           >
//             <Textarea
//               label="Accident/Incident Report"
//               placeholder="Write here"
//               {...form.getInputProps("accidentReport")}
//               required
//             />
//           </SimpleGrid>

//           <Divider my="lg" />
//           <Title style={{ marginLeft: "20px" }} order={3}>
//             Document Management
//           </Title>
//           <SimpleGrid
//             style={{
//               marginLeft: "20px",
//               marginTop: "10px",
//               marginRight: "20px",
//             }}
//             cols={3}
//             spacing="lg"
//             mb="md"
//           >
//             <FileInput
//               label="Driver's License"
//               placeholder={
//                 <>
//                   <IconUpload size={16} style={{ marginRight: 8 }} />
//                   Upload Driver's License
//                 </>
//               }
//               value={form.values.driverLicense || null}
//               onChange={(file) => form.setFieldValue("driverLicense", file)}
//             />
//             <FileInput
//               label="Passport"
//               placeholder={
//                 <>
//                   <IconUpload size={16} style={{ marginRight: 8 }} />
//                   Upload Passport
//                 </>
//               }
//               value={form.values.passport || null}
//               onChange={(file) => form.setFieldValue("passport", file)}
//             />
//             <FileInput
//               label="Aadhar Card"
//               placeholder={
//                 <>
//                   <IconUpload size={16} style={{ marginRight: 8 }} />
//                   Upload Aadhar Card
//                 </>
//               }
//               value={form.values.aadharCard || null}
//               onChange={(file) => form.setFieldValue("aadharCard", file)}
//             />
//             <FileInput
//               label="Medical Fitness Certificate"
//               placeholder={
//                 <>
//                   <IconUpload size={16} style={{ marginRight: 8 }} />
//                   Upload Medical Fitness Certificate
//                 </>
//               }
//               value={form.values.medicalCertificateFitness || null}
//               onChange={(file) => form.setFieldValue("medicalCertificateFitness", file)}
//             />
//             <FileInput
//               label="Insurance Policy Certificate"
//               placeholder={
//                 <>
//                   <IconUpload size={16} style={{ marginRight: 8 }} />
//                   Upload Insurance Policy Certificate
//                 </>
//               }
//               value={form.values.insurancePolicyCertificate || null}
//               onChange={(file) => form.setFieldValue("insurancePolicyCertificate", file)}
//             />
//             <FileInput
//               label="Address Proof Certificate"
//               placeholder={
//                 <>
//                   <IconUpload size={16} style={{ marginRight: 8 }} />
//                   Upload Address Proof Certificate
//                 </>
//               }
//               value={form.values.addressProof || null}
//               onChange={(file) => form.setFieldValue("addressProof", file)}
//             />
//           </SimpleGrid>

//           <Divider my="lg" />
//           <Title style={{ marginLeft: "20px" }} order={3}>
//             Additional Information
//           </Title>

//           <SimpleGrid
//             style={{
//               marginLeft: "20px",
//               marginTop: "10px",
//               marginRight: "20px",
//             }}
//             cols={4}
//             spacing="lg"
//             mb="md"
//           >
//             <FileInput
//               label="Driver's Photo"
//               placeholder={
//                 <>
//                   <IconUpload size={16} style={{ marginRight: 8 }} />
//                   Upload Driver's Photo
//                 </>
//               }
//               value={form.values.driverPhoto || null}
//               onChange={(file) => form.setFieldValue("driverPhoto", file)}
//             />
//             <Select
//               label="Marital Status"
//               placeholder="Select Marital Status"
//               data={["Married", "Unmarried"]}
//               {...form.getInputProps("maritalStatus")}
//               required
//             />
//             <MultiSelect
//               label="Languages Known"
//               placeholder="Select Languages"
//               data={["Hindi", "English", "Marathi"]}
//               {...form.getInputProps("languagesKnown")}
//               required
//             />
//             <Select
//               label="Blood Group"
//               placeholder="Select Blood Group"
//               data={["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]}
//               {...form.getInputProps("bloodGroup")}
//               required
//             />
//           </SimpleGrid>

//           <Group
//             style={{
//               margin: "20px",
//               justifyContent: "space-between",
//             }}
//           >
//             <Button
//               type="button"
//               variant="outline"
//               onClick={() => form.reset()}
//               disabled={loading}
//             >
//               Cancel
//             </Button>
//             <Button type="submit" disabled={loading}>
//               {loading ? "Submitting..." : "Submit"}
//             </Button>
//           </Group>
//         </Container>
//       </Paper>
//     </form>
//   );
// };

// export default DriverManagementForm;

import React, { useState } from "react";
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
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { IconPlus, IconUpload, IconCheck, IconX } from "@tabler/icons-react";
import { notifications } from "@mantine/notifications";
import axios from "axios";

const TOKEN = localStorage.getItem('authToken');
// const TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJzYWtzaGlrYWxlODI3QGdtYWlsLmNvbSIsInVzZXJJZCI6MSwicm9sZSI6IkNBUlJJRVIiLCJpYXQiOjE3NDY0NDE4MTgsImV4cCI6MTc0NjUyODIxOH0.FPh3IWuCVtbtW0fYCKeopHh0DPZle57jGTL9EmRMc0Y";

const DriverManagementForm = () => {
  const [loading, setLoading] = useState(false);
  const [sameAsPermanent, setSameAsPermanent] = useState(false);
  const [branches, setBranches] = useState([]);

  // Function to generate a random code
  const generateCode = (length = 8) => {
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let result = "";
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * characters.length);
      result += characters[randomIndex];
    }
    return result;
  };

  const form = useForm({
    initialValues: {
      driverId: "",
      // Personal Details
      driverName: "",
      dateOfBirth: "",
      gender: "",
      email: "",
      phoneNumber: "",
      driverStatus: "AVAILABLE",
      // Address Details
      // Permanent
      permanentAddressLine1: "",
      permanentAddressLine2: "",
      permanentStreetName: "",
      permanentCity: "",
      permanentState: "",
      permanentCountry: "",
      permanentZipCode: "",
      permanentDistrict: "",
      // Current
      currentAddressLine1: "",
      currentAddressLine2: "",
      currentStreetName: "",
      currentCity: "",
      currentState: "",
      currentCountry: "",
      currentZipCode: "",
      currentDistrict: "",
      // License Details
      licenseNumber: "",
      licenseType: "",
      licenseIssuingAuthority: "",
      licenseIssuanceDate: "",
      licenseExpiryDate: "",
      endorsement: null,
      // Employment Details
      dateOfJoining: "",
      employmentType: "",
      driverCode: `${generateCode(10)}`,
      assignedDepot: "",
      // Work Experience
      totalDrivingExperience: "",
      vehicleTypesOperated: [],
      // Previous Employers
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
      // Compliance Details
      medicalCertificateStatus: "",
      backgroundCheck: "",
      insuranceCoverage: "",
      trainingCertificationDetails: "",
      accidentReport: "",
      // Document Management
      driverLicense: null,
      passport: null,
      aadharCard: null,
      medicalCertificateFitness: null,
      insurancePolicyCertificate: null,
      addressProof: null,
      // Additional Information
      driverPhoto: null,
      maritalStatus: "",
      languagesKnown: [],
      bloodGroup: "",
    },

    validate: {
      driverName: (value) => (value.length > 0 ? null : "Driver Name is required"),
      email: (value) => (/^\S+@\S+$/.test(value) ? null : "Invalid email format"),
      phoneNumber: (value) => {
        // Allow +91 followed by 10 digits, with optional spaces
        const phoneRegex = /^\+91\s?[0-9]{10}$/;
        return phoneRegex.test(value) ? null : "Invalid Indian phone number (e.g., +91 9876543210)";
      },
      licenseNumber: (value) => (value.length > 0 ? null : "License number is required"),
      permanentZipCode: (value) => (/^[0-9]{6}$/.test(value) ? null : "Invalid Zip Code"),
    },
  });

  const handlePreviousEmployerChange = (index, field, value) => {
    const updatedEmployers = [...form.values.previousEmployers];
    updatedEmployers[index][field] = value;
    form.setFieldValue("previousEmployers", updatedEmployers);
  };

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

  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${year}-${month}-${day}`; // API expects YYYY-MM-DD
  };

  const handleCheckboxOnClick = (event) => {
    if (event) {
      // Copy values from permanent address to current address
      form.setFieldValue("currentStreetName", form.values.permanentStreetName);
      form.setFieldValue("currentAddressLine1", form.values.permanentAddressLine1);
      form.setFieldValue("currentAddressLine2", form.values.permanentAddressLine2);
      form.setFieldValue("currentCity", form.values.permanentCity);
      form.setFieldValue("currentState", form.values.permanentState);
      form.setFieldValue("currentCountry", form.values.permanentCountry);
      form.setFieldValue("currentZipCode", form.values.permanentZipCode);
      form.setFieldValue("currentDistrict", form.values.permanentDistrict);
    } else {
      // Clear current address fields when checkbox is unchecked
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
    console.log("Form values:", values);
    console.log("Form errors:", form.errors);
    console.log("Loading:", loading);

    setLoading(true);
    try {
      const formData = new FormData();

      // Log FormData content
      const logFormData = () => {
        for (let [key, value] of formData.entries()) {
          console.log(`FormData: ${key}=${value}`);
        }
      };

      // Normalize phone number (remove spaces, ensure +91 prefix)
      let normalizedPhoneNumber = values.phoneNumber.replace(/\s/g, "");
      if (!normalizedPhoneNumber.startsWith("+91")) {
        normalizedPhoneNumber = `+91${normalizedPhoneNumber}`;
      }

      // Personal Details
      formData.append("driverName", values.driverName);
      formData.append("dateOfBirth", formatDate(values.dateOfBirth));
      formData.append("gender", values.gender);
      formData.append("email", values.email);
      formData.append("phoneNumber", normalizedPhoneNumber);
      formData.append("driverStatus", values.driverStatus);

      // Address Details
      formData.append("permanentAddressLine1", values.permanentAddressLine1);
      formData.append("permanentAddressLine2", values.permanentAddressLine2 || "");
      formData.append("permanentCity", values.permanentCity);
      formData.append("permanentDistrict", values.permanentDistrict);
      formData.append("permanentState", values.permanentState);
      formData.append("permanentCountry", values.permanentCountry);
      formData.append("permanentPinCode", values.permanentZipCode); // Map to API field
      formData.append("currentAddressLine1", values.currentAddressLine1 || "");
      formData.append("currentAddressLine2", values.currentAddressLine2 || "");
      formData.append("currentCity", values.currentCity || "");
      formData.append("currentDistrict", values.currentDistrict || "");
      formData.append("currentState", values.currentState || "");
      formData.append("currentCountry", values.currentCountry || "");
      formData.append("currentPinCode", values.currentZipCode || ""); // Map to API field

      // License Details
      formData.append("licenseNumber", values.licenseNumber);
      formData.append("licenseType", values.licenseType);
      formData.append("licenseIssuingAuthority", values.licenseIssuingAuthority);
      formData.append("licenseIssuanceDate", formatDate(values.licenseIssuanceDate));
      formData.append("licenseExpiryDate", formatDate(values.licenseExpiryDate));
      formData.append("endorsement", values.endorsement || "");

      // Employment Details
      formData.append("dateOfJoining", formatDate(values.dateOfJoining));
      formData.append("employmentType", values.employmentType);
      formData.append("driverCode", values.driverCode);
      formData.append("assignedDepot", values.assignedDepot);

      // Work Experience
      formData.append("totalDrivingExperience", values.totalDrivingExperience);
      formData.append("vehicleTypesOperated", values.vehicleTypesOperated.join(","));

      // Previous Employers (serialize as JSON or adjust based on API requirements)
      formData.append("previousEmployers", JSON.stringify(values.previousEmployers));

      // Compliance Details
      formData.append("medicalCertificateStatus", values.medicalCertificateStatus);
      formData.append("backgroundCheck", values.backgroundCheck);
      formData.append("insuranceCoverage", values.insuranceCoverage);
      formData.append("trainingCertificationDetails", values.trainingCertificationDetails || "");
      formData.append("accidentReport", values.accidentReport || "");

      // Document Management (File Uploads)
      if (values.driverLicense) formData.append("driverLicense", values.driverLicense);
      if (values.passport) formData.append("passport", values.passport);
      if (values.aadharCard) formData.append("aadharCard", values.aadharCard);
      if (values.medicalCertificateFitness) formData.append("medicalCertificateFitness", values.medicalCertificateFitness);
      if (values.insurancePolicyCertificate) formData.append("insurancePolicyCertificate", values.insurancePolicyCertificate);
      if (values.addressProof) formData.append("addressProof", values.addressProof);

      // Additional Information
      if (values.driverPhoto) formData.append("driverPhoto", values.driverPhoto);
      formData.append("maritalStatus", values.maritalStatus);
      formData.append("languagesKnown", values.languagesKnown.join(","));
      formData.append("bloodGroup", values.bloodGroup);

      // Additional fields from API response
      formData.append("password", "securePassword123"); // Hardcoded for now; replace with user input or secure generation

      logFormData();

      const response = await axios.post("http://localhost:9090/carrier/drivers", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          "Authorization": `Bearer ${TOKEN}`,
        },
      });

      console.log("API Response:", response.data);
      notifications.show({
        message: "Driver details submitted successfully!",
        color: "green",
      });

      // Reset form after successful submission
      form.reset();
      setSameAsPermanent(false);
    } catch (error) {
      console.error("Submission Error:", error.response?.data || error.message);
      notifications.show({
        message: error.response?.data?.message || "Failed to submit driver details. Please try again.",
        color: "red",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Paper
        shadow="xs"
        padding="md"
        pt={20}
        style={{ maxWidth: "100%", height: "100%", position: "relative" }}
      >
        <Container
          mt={30}
          pb={30}
          size="md"
          style={{ maxWidth: "100%", width: "100%" }}
        >
          <Title style={{ marginLeft: "20px" }} order={3}>
            Personal Details
          </Title>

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
            <Select
              label="Gender"
              placeholder="Select Gender"
              data={["Male", "Female", "Other"]}
              {...form.getInputProps("gender")}
              required
            />
            <TextInput
              label="Phone Number"
              placeholder="Enter Phone Number (e.g., +91 9876543210)"
              type="tel"
              {...form.getInputProps("phoneNumber")}
              required
            />
            <TextInput
              label="Email"
              placeholder="Enter email address"
              {...form.getInputProps("email")}
              required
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
              label ="City"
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
              style={{ width: "100%" }}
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
            <Select
              label="Assigned Depot/Branch"
              placeholder="Enter Assigned Depot/Branch"
              data={branches}
              {...form.getInputProps("assignedDepot")}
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
                    handlePreviousEmployerChange(index, "employerName", e.target.value)
                  }
                  error={form.errors.previousEmployers?.[index]?.employerName || null}
                  required
                />
                <TextInput
                  label="Company Name"
                  placeholder="Enter Company Name"
                  value={employer.companyName}
                  onChange={(e) =>
                    handlePreviousEmployerChange(index, "companyName", e.target.value)
                  }
                  error={form.errors.previousEmployers?.[index]?.companyName || null}
                  required
                />
                <TextInput
                  label="Duration"
                  placeholder="Enter Duration"
                  value={employer.duration}
                  onChange={(e) =>
                    handlePreviousEmployerChange(index, "duration", e.target.value)
                  }
                  error={form.errors.previousEmployers?.[index]?.duration || null}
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
                    handlePreviousEmployerChange(index, "vehicleTypesOperated", value)
                  }
                  required
                />
                <TextInput
                  label="Years Of Experience"
                  placeholder="Enter Years Of Experience"
                  value={employer.yearsOfExperience}
                  onChange={(e) =>
                    handlePreviousEmployerChange(index, "yearsOfExperience", e.target.value)
                  }
                  error={form.errors.previousEmployers?.[index]?.yearsOfExperience || null}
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
                    handlePreviousEmployerChange(index, "reasonForLeaving", e.target.value)
                  }
                  required
                  error={form.errors.previousEmployers?.[index]?.reasonForLeaving || null}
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
            Document Management
          </Title>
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
            <FileInput
              label="Driver's License"
              placeholder={
                <>
                  <IconUpload size={16} style={{ marginRight: 8 }} />
                  Upload Driver's License
                </>
              }
              value={form.values.driverLicense || null}
              onChange={(file) => form.setFieldValue("driverLicense", file)}
            />
            <FileInput
              label="Passport"
              placeholder={
                <>
                  <IconUpload size={16} style={{ marginRight: 8 }} />
                  Upload Passport
                </>
              }
              value={form.values.passport || null}
              onChange={(file) => form.setFieldValue("passport", file)}
            />
            <FileInput
              label="Aadhar Card"
              placeholder={
                <>
                  <IconUpload size={16} style={{ marginRight: 8 }} />
                  Upload Aadhar Card
                </>
              }
              value={form.values.aadharCard || null}
              onChange={(file) => form.setFieldValue("aadharCard", file)}
            />
            <FileInput
              label="Medical Fitness Certificate"
              placeholder={
                <>
                  <IconUpload size={16} style={{ marginRight: 8 }} />
                  Upload Medical Fitness Certificate
                </>
              }
              value={form.values.medicalCertificateFitness || null}
              onChange={(file) => form.setFieldValue("medicalCertificateFitness", file)}
            />
            <FileInput
              label="Insurance Policy Certificate"
              placeholder={
                <>
                  <IconUpload size={16} style={{ marginRight: 8 }} />
                  Upload Insurance Policy Certificate
                </>
              }
              value={form.values.insurancePolicyCertificate || null}
              onChange={(file) => form.setFieldValue("insurancePolicyCertificate", file)}
            />
            <FileInput
              label="Address Proof Certificate"
              placeholder={
                <>
                  <IconUpload size={16} style={{ marginRight: 8 }} />
                  Upload Address Proof Certificate
                </>
              }
              value={form.values.addressProof || null}
              onChange={(file) => form.setFieldValue("addressProof", file)}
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
              type="button"
              variant="outline"
              onClick={() => form.reset()}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Submitting..." : "Submit"}
            </Button>
          </Group>
        </Container>
      </Paper>
    </form>
  );
};

export default DriverManagementForm;