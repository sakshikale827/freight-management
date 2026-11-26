// import React, { useState, useEffect } from 'react'
// import { Button, Grid, TextInput, Autocomplete, FileInput, Text, Select } from '@mantine/core';
// import { IconUpload } from "@tabler/icons-react";

// const EditVehicleAcquisitionForm = ({ selectedRecord, onSubmit,btnLoading }) => {
//     const [formData, setFormData] = useState(selectedRecord || {});
//     const handleChange = (field, value) => {
//         setFormData((prev) => ({
//             ...prev,
//             [field]: value,
//         }));
//     };

//     const handleFileChange = (file) => {
//         setFormData((prev) => ({ ...prev, vehicleDocument: file }));
//     };

//     useEffect(() => {
//         setFormData(selectedRecord || {});
//     }, [selectedRecord]);

//     return (
//         <div>
//             <Grid>
//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Vehicle Number"
//                         placeholder="Enter vehicle number"
//                         value={formData.vehicleNumber || ""}
//                         onChange={(e) => handleChange("vehicleNumber", e.target.value)}
//                     />
//                 </Grid.Col>
//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Vehicle Name"
//                         placeholder="Enter vehicle name"
//                         value={formData.vehicleName || ""}
//                         onChange={(e) => handleChange("vehicleName", e.target.value)}

//                     />
//                 </Grid.Col>
//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Vehicle Type"
//                         placeholder="Enter vehicle type"
//                         value={formData.vehicleType || ""}
//                         onChange={(e) => handleChange("vehicleType", e.target.value)}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Vehicle Capacity"
//                         placeholder="Enter Vehicle Capacity"
//                         value={formData.vehicleCapacity || ""}
//                         onChange={(e) => handleChange("vehicleCapacity", e.target.value)}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Year of Manufacture"
//                         placeholder="Enter year (e.g., 2023)"
//                         value={formData.yearOfManufacture || ""}
//                         onChange={(e) => handleChange("yearOfManufacture", e.target.value)}

//                     />
//                 </Grid.Col>
//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Purchase Date"
//                         placeholder="Enter purchase date"
//                         type="date"
//                         value={formData.purchaseDate || ""}
//                         onChange={(e) => handleChange("purchaseDate", e.target.value)}

//                     />
//                 </Grid.Col>
//                 <Grid.Col span={6}>
//                     {/* <Autocomplete
//                         label="Vehicle Status"
//                         placeholder="Select status"
//                         data={["New", "Repurchased", "Existing"]}
//                         value={formData.status || ""}
//                         onChange={(value) => handleChange("status", value)}


//                     /> */}
//                     <Select 
//                         label="Vehicle Status"
//                         placeholder="Select status"
//                         data={["ON_TRIP", "AVAILABLE", "UNAVAILABLE"]}
//                         value={formData.status || ""}
//                         onChange={(value) => handleChange("status", value)}
//                     />
//                 </Grid.Col>
//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Vendor Name"
//                         placeholder="Enter vendor name"
//                         value={formData.vendorName || ""}
//                         onChange={(e) => handleChange("vendorName", e.target.value)}

//                     />
//                 </Grid.Col>
//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Warranty Period (in months)"
//                         placeholder="Enter warranty period"
//                         value={formData.warrantyPeriod || ""}
//                         onChange={(e) => handleChange("warrantyPeriod", e.target.value)}
//                         hideControls
//                     />
//                 </Grid.Col>
//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Purchase Price"
//                         placeholder="Enter purchase price"
//                         value={formData.purchasePrice || ""}
//                         onChange={(e) => handleChange("purchasePrice", e.target.value)}
//                         hideControls
//                     />
//                 </Grid.Col>
//                 <Grid.Col>
//                     <FileInput
//                         label="Vehicle Document"
//                         icon={<IconUpload size={16} />}
//                         placeholder={
//                             selectedRecord && selectedRecord.document
//                                 ? selectedRecord.document.split("/").pop().split("?")[0] // Extracts file name from URL
//                                 : "Upload Document"
//                         }
//                         value={formData.vehicleDocument instanceof File ? formData.vehicleDocument : null}
//                         onChange={(file) => handleFileChange(file)}
//                     />
//                 </Grid.Col>

//             </Grid>
//             <Button type="submit" onClick={() => onSubmit(formData)} mt={"15"} loading={btnLoading}>
//                 Submit
//             </Button>
//         </div>
//     )
// }

// export default EditVehicleAcquisitionForm


// import React, { useState, useEffect } from 'react';
// import { Button, Grid, TextInput, FileInput, Select } from '@mantine/core';
// import { IconUpload } from "@tabler/icons-react";

// const EditVehicleAcquisitionForm = ({ selectedRecord, onSubmit, btnLoading }) => {
//     const [formData, setFormData] = useState(selectedRecord || {});

//     const handleChange = (field, value) => {
//         setFormData((prev) => ({
//             ...prev,
//             [field]: value,
//         }));
//     };

//     const handleFileChange = (file) => {
//         setFormData((prev) => ({ ...prev, vehicleDocument: file }));
//     };

//     useEffect(() => {
//         setFormData(selectedRecord || {});
//     }, [selectedRecord]);

//     return (
//         <div>
//             <Grid>
//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Vehicle Number"
//                         placeholder="Enter vehicle number"
//                         value={formData.vehicleNumber || ""}
//                         onChange={(e) => handleChange("vehicleNumber", e.target.value)}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Vehicle Name"
//                         placeholder="Enter vehicle name"
//                         value={formData.vehicleName || ""}
//                         onChange={(e) => handleChange("vehicleName", e.target.value)}
//                     />
//                 </Grid.Col>

//                 {/* Email and OTP fields */}
//                 <Grid.Col span={6}>
//                     <TextInput
//                         required
//                         label="Email"
//                         placeholder="Enter your email"
//                         value={formData.email || ""}
//                         onChange={(e) => handleChange("email", e.target.value)}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <Button
//                         mt={22}
//                         variant="outline"
//                         onClick={() => console.log("Send OTP to:", formData.email)}
//                     >
//                         Send OTP
//                     </Button>
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Enter OTP"
//                         placeholder="Enter the OTP"
//                         value={formData.otp || ""}
//                         onChange={(e) => handleChange("otp", e.target.value)}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <Button
//                         mt={22}
//                         color="green"
//                         variant="light"
//                         onClick={() => console.log("Verify OTP:", formData.otp)}
//                     >
//                         Verify OTP
//                     </Button>
//                 </Grid.Col>
//                 {/* End of OTP section */}

//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Vehicle Type"
//                         placeholder="Enter vehicle type"
//                         value={formData.vehicleType || ""}
//                         onChange={(e) => handleChange("vehicleType", e.target.value)}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Vehicle Capacity"
//                         placeholder="Enter Vehicle Capacity"
//                         value={formData.vehicleCapacity || ""}
//                         onChange={(e) => handleChange("vehicleCapacity", e.target.value)}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Year of Manufacture"
//                         placeholder="Enter year (e.g., 2023)"
//                         value={formData.yearOfManufacture || ""}
//                         onChange={(e) => handleChange("yearOfManufacture", e.target.value)}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Purchase Date"
//                         placeholder="Enter purchase date"
//                         type="date"
//                         value={formData.purchaseDate || ""}
//                         onChange={(e) => handleChange("purchaseDate", e.target.value)}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <Select
//                         label="Vehicle Status"
//                         placeholder="Select status"
//                         data={["ON_TRIP", "AVAILABLE", "UNAVAILABLE"]}
//                         value={formData.status || ""}
//                         onChange={(value) => handleChange("status", value)}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Vendor Name"
//                         placeholder="Enter vendor name"
//                         value={formData.vendorName || ""}
//                         onChange={(e) => handleChange("vendorName", e.target.value)}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Warranty Period (in months)"
//                         placeholder="Enter warranty period"
//                         value={formData.warrantyPeriod || ""}
//                         onChange={(e) => handleChange("warrantyPeriod", e.target.value)}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Purchase Price"
//                         placeholder="Enter purchase price"
//                         value={formData.purchasePrice || ""}
//                         onChange={(e) => handleChange("purchasePrice", e.target.value)}
//                     />
//                 </Grid.Col>

//                 {/* ✅ Total Km Driven Field */}
//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Total Km Driven"
//                         placeholder="Enter total kilometers driven"
//                         value={formData.totalKmDriven || ""}
//                         onChange={(e) => handleChange("totalKmDriven", e.target.value)}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <FileInput
//                         label="Vehicle Document"
//                         icon={<IconUpload size={16} />}
//                         placeholder={
//                             selectedRecord && selectedRecord.document
//                                 ? selectedRecord.document.split("/").pop().split("?")[0]
//                                 : "Upload Document"
//                         }
//                         value={formData.vehicleDocument instanceof File ? formData.vehicleDocument : null}
//                         onChange={(file) => handleFileChange(file)}
//                     />
//                 </Grid.Col>
//             </Grid>

//             <Button type="submit" onClick={() => onSubmit(formData)} mt="15" loading={btnLoading}>
//                 Submit
//             </Button>
//         </div>
//     );
// };

// export default EditVehicleAcquisitionForm;

// import React, { useState, useEffect } from 'react';
// import { Button, Grid, TextInput, FileInput, Select } from '@mantine/core';
// import { IconUpload } from "@tabler/icons-react";
// import { notifications } from "@mantine/notifications";
// import axios from "axios";

// const EditVehicleAcquisitionForm = ({ selectedRecord, onSubmit, btnLoading }) => {
//     const [formData, setFormData] = useState(selectedRecord || {});
//     const [isOtpVerified, setIsOtpVerified] = useState(false);

//     const handleChange = (field, value) => {
//         setFormData((prev) => ({
//             ...prev,
//             [field]: value,
//         }));
//     };

//     const handleFileChange = (file) => {
//         setFormData((prev) => ({ ...prev, vehicleDocument: file }));
//     };

//     const handleSendOTP = async () => {
//         if (!formData.email) {
//             notifications.show({
//                 title: "Error",
//                 message: "Please enter an email address.",
//                 color: "red",
//             });
//             return;
//         }
//         try {
//             await axios.post(`http://localhost:9090/carrier/vehicles/254/send-otp`);
//             notifications.show({
//                 title: "Success",
//                 message: "OTP sent to your email.",
//                 color: "green",
//             });
//         } catch (err) {
//             notifications.show({
//                 title: "Error",
//                 message: err.response?.data?.message || "Failed to send OTP.",
//                 color: "red",
//             });
//         }
//     };

//     const handleVerifyOTP = async () => {
//         if (!formData.email || !formData.otp) {
//             notifications.show({
//                 title: "Error",
//                 message: "Please enter both email and OTP.",
//                 color: "red",
//             });
//             return;
//         }
//         try {
//             await axios.post(
//                 `http://localhost:9090/user/verify-otp?email=${encodeURIComponent(formData.email)}&otp=${formData.otp}`
//             );
//             setIsOtpVerified(true);
//             notifications.show({
//                 title: "Success",
//                 message: "OTP verified successfully.",
//                 color: "green",
//             });
//         } catch (err) {
//             setIsOtpVerified(false);
//             notifications.show({
//                 title: "Error",
//                 message: err.response?.data?.message || "Invalid OTP.",
//                 color: "red",
//             });
//         }
//     };

//     useEffect(() => {
//         setFormData(selectedRecord || {});
//         setIsOtpVerified(false); // Reset OTP verification when selectedRecord changes
//     }, [selectedRecord]);

//     return (
//         <div>
//             <Grid>
//                 {/* <Grid.Col span={6}>
//                     <TextInput
//                         label="Vehicle Number"
//                         placeholder="Enter vehicle number"
//                         value={formData.vehicleNumber || ""}
//                         onChange={(e) => handleChange "vehicleNumber", e.target.value)}

//                     /> */}
//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Vehicle Number"
//                         placeholder="Enter vehicle number"
//                         value={formData.vehicleNumber || ""}
//                         onChange={(e) => handleChange("vehicleNumber", e.target.value)}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Vehicle Name"
//                         placeholder="Enter vehicle name"
//                         value={formData.vehicleName || ""}
//                         onChange={(e) => handleChange("vehicleName", e.target.value)}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <TextInput
//                         required
//                         label="Email"
//                         placeholder="Enter your email"
//                         value={formData.email || ""}
//                         onChange={(e) => {
//                             handleChange("email", e.target.value);
//                             setIsOtpVerified(false); // Reset verification on email change
//                         }}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <Button
//                         mt={22}
//                         variant="outline"
//                         onClick={handleSendOTP}
//                         disabled={!formData.email}
//                     >
//                         Send OTP
//                     </Button>
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Enter OTP"
//                         placeholder="Enter the OTP"
//                         value={formData.otp || ""}
//                         onChange={(e) => {
//                             handleChange("otp", e.target.value);
//                             setIsOtpVerified(false); // Reset verification on OTP change
//                         }}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <Button
//                         mt={22}
//                         color="green"
//                         variant="light"
//                         onClick={handleVerifyOTP}
//                         disabled={!formData.email || !formData.otp}
//                     >
//                         Verify OTP
//                     </Button>
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Vehicle Type"
//                         placeholder="Enter vehicle type"
//                         value={formData.vehicleType || ""}
//                         onChange={(e) => handleChange("vehicleType", e.target.value)}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Vehicle Capacity"
//                         placeholder="Enter Vehicle Capacity"
//                         value={formData.vehicleCapacity || ""}
//                         onChange={(e) => handleChange("vehicleCapacity", e.target.value)}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Year of Manufacture"
//                         placeholder="Enter year (e.g., 2023)"
//                         value={formData.yearOfManufacture || ""}
//                         onChange={(e) => handleChange("yearOfManufacture", e.target.value)}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Purchase Date"
//                         placeholder="Enter purchase date"
//                         type="date"
//                         value={formData.purchaseDate || ""}
//                         onChange={(e) => handleChange("purchaseDate", e.target.value)}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <Select
//                         label="Vehicle Status"
//                         placeholder="Select status"
//                         data={["ON_TRIP", "AVAILABLE", "UNAVAILABLE"]}
//                         value={formData.status || ""}
//                         onChange={(value) => handleChange("status", value)}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Vendor Name"
//                         placeholder="Enter vendor name"
//                         value={formData.vendorName || ""}
//                         onChange={(e) => handleChange("vendorName", e.target.value)}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Warranty Period (in months)"
//                         placeholder="Enter warranty period"
//                         value={formData.warrantyPeriod || ""}
//                         onChange={(e) => handleChange("warrantyPeriod", e.target.value)}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Purchase Price"
//                         placeholder="Enter purchase price"
//                         value={formData.purchasePrice || ""}
//                         onChange={(e) => handleChange("purchasePrice", e.target.value)}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Total Km Driven"
//                         placeholder="Enter total kilometers driven"
//                         value={formData.totalKmDriven || ""}
//                         onChange={(e) => handleChange("totalKmDriven", e.target.value)}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <FileInput
//                         label="Vehicle Document"
//                         icon={<IconUpload size={16} />}
//                         placeholder={
//                             formData.vehicleDocument && typeof formData.vehicleDocument === 'string'
//                                 ? formData.vehicleDocument.split("/").pop().split("?")[0]
//                                 : "Upload Document"
//                         }
//                         value={formData.vehicleDocument instanceof File ? formData.vehicleDocument : null}
//                         onChange={(file) => handleFileChange(file)}
//                     />
//                 </Grid.Col>
//             </Grid>

//             <Button
//                 type="submit"
//                 onClick={() => onSubmit(formData)}
//                 mt="15"
//                 loading={btnLoading}
//                 disabled={!isOtpVerified}
//             >
//                 Submit
//             </Button>
//         </div>
//     );
// };

// export default EditVehicleAcquisitionForm;


// import React, { useState, useEffect } from 'react';
// import { Button, Grid, TextInput, FileInput, Select } from '@mantine/core';
// import { IconUpload } from "@tabler/icons-react";
// import { notifications } from "@mantine/notifications";
// import axios from "axios";

// const EditVehicleAcquisitionForm = ({ selectedRecord, onSubmit, btnLoading }) => {
//     const [formData, setFormData] = useState(selectedRecord || {});
//     const [isOtpVerified, setIsOtpVerified] = useState(false);

//     const handleChange = (field, value) => {
//         setFormData((prev) => ({
//             ...prev,
//             [field]: value,
//         }));
//     };

//     const handleFileChange = (file) => {
//         setFormData((prev) => ({ ...prev, vehicleDocument: file }));
//     };

//     const handleSendOTP = async () => {
//         if (!formData.email) {
//             notifications.show({
//                 title: "Error",
//                 message: "Please enter an email address.",
//                 color: "red",
//             });
//             return;
//         }
//         try {
//             // Use the vehicleAcquisitionId from selectedRecord dynamically
//             const vehicleAcquisitionId = selectedRecord?.id || formData?.id || 'unknown';
//             await axios.post(`http://localhost:9090/carrier/vehicles/${vehicleAcquisitionId}/send-otp`);
//             notifications.show({
//                 title: "Success",
//                 message: "OTP sent to your email.",
//                 color: "green",
//             });
//         } catch (err) {
//             notifications.show({
//                 title: "Error",
//                 message: err.response?.data?.message || "Failed to send OTP.",
//                 color: "red",
//             });
//         }
//     };

//     const handleVerifyOTP = async () => {
//         if (!formData.email || !formData.otp) {
//             notifications.show({
//                 title: "Error",
//                 message: "Please enter both email and OTP.",
//                 color: "red",
//             });
//             return;
//         }
//         try {
//             await axios.post(
//                 `http://localhost:9090/user/verify-otp?email=${encodeURIComponent(formData.email)}&otp=${formData.otp}`
//             );
//             setIsOtpVerified(true);
//             notifications.show({
//                 title: "Success",
//                 message: "OTP verified successfully.",
//                 color: "green",
//             });
//         } catch (err) {
//             setIsOtpVerified(false);
//             notifications.show({
//                 title: "Error",
//                 message: err.response?.data?.message || "Invalid OTP.",
//                 color: "red",
//             });
//         }
//     };

//     useEffect(() => {
//         setFormData(selectedRecord || {});
//         setIsOtpVerified(false); // Reset OTP verification when selectedRecord changes
//     }, [selectedRecord]);

//     return (
//         <div>
//             <Grid>
//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Vehicle Number"
//                         placeholder="Enter vehicle number"
//                         value={formData.vehicleNumber || ""}
//                         onChange={(e) => handleChange("vehicleNumber", e.target.value)}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Vehicle Name"
//                         placeholder="Enter vehicle name"
//                         value={formData.vehicleName || ""}
//                         onChange={(e) => handleChange("vehicleName", e.target.value)}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <TextInput
//                         required
//                         label="Email"
//                         placeholder="Enter your email"
//                         value={formData.email || ""}
//                         onChange={(e) => {
//                             handleChange("email", e.target.value);
//                             setIsOtpVerified(false); // Reset verification on email change
//                         }}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <Button
//                         mt={22}
//                         variant="outline"
//                         onClick={handleSendOTP}
//                         disabled={!formData.email}
//                     >
//                         Send OTP
//                     </Button>
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Enter OTP"
//                         placeholder="Enter the OTP"
//                         value={formData.otp || ""}
//                         onChange={(e) => {
//                             handleChange("otp", e.target.value);
//                             setIsOtpVerified(false); // Reset verification on OTP change
//                         }}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <Button
//                         mt={22}
//                         color="green"
//                         variant="light"
//                         onClick={handleVerifyOTP}
//                         disabled={!formData.email || !formData.otp}
//                     >
//                         Verify OTP
//                     </Button>
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Vehicle Type"
//                         placeholder="Enter vehicle type"
//                         value={formData.vehicleType || ""}
//                         onChange={(e) => handleChange("vehicleType", e.target.value)}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Vehicle Capacity"
//                         placeholder="Enter Vehicle Capacity"
//                         value={formData.vehicleCapacity || ""}
//                         onChange={(e) => handleChange("vehicleCapacity", e.target.value)}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Year of Manufacture"
//                         placeholder="Enter year (e.g., 2023)"
//                         value={formData.yearOfManufacture || ""}
//                         onChange={(e) => handleChange("yearOfManufacture", e.target.value)}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Purchase Date"
//                         placeholder="Enter purchase date"
//                         type="date"
//                         value={formData.purchaseDate || ""}
//                         onChange={(e) => handleChange("purchaseDate", e.target.value)}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <Select
//                         label="Vehicle Status"
//                         placeholder="Select status"
//                         data={["ON_TRIP", "AVAILABLE", "UNAVAILABLE"]}
//                         value={formData.status || ""}
//                         onChange={(value) => handleChange("status", value)}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Vendor Name"
//                         placeholder="Enter vendor name"
//                         value={formData.vendorName || ""}
//                         onChange={(e) => handleChange("vendorName", e.target.value)}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Warranty Period (in months)"
//                         placeholder="Enter warranty period"
//                         value={formData.warrantyPeriod || ""}
//                         onChange={(e) => handleChange("warrantyPeriod", e.target.value)}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Purchase Price"
//                         placeholder="Enter purchase price"
//                         value={formData.purchasePrice || ""}
//                         onChange={(e) => handleChange("purchasePrice", e.target.value)}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <TextInput
//                         label="Total Km Driven"
//                         placeholder="Enter total kilometers driven"
//                         value={formData.totalKmDriven || ""}
//                         onChange={(e) => handleChange("totalKmDriven", e.target.value)}
//                     />
//                 </Grid.Col>

//                 <Grid.Col span={6}>
//                     <FileInput
//                         label="Vehicle Document"
//                         icon={<IconUpload size={16} />}
//                         placeholder={
//                             formData.vehicleDocument && typeof formData.vehicleDocument === 'string'
//                                 ? formData.vehicleDocument.split("/").pop().split("?")[0]
//                                 : "Upload Document"
//                         }
//                         value={formData.vehicleDocument instanceof File ? formData.vehicleDocument : null}
//                         onChange={(file) => handleFileChange(file)}
//                     />
//                 </Grid.Col>
//             </Grid>

//             <Button
//                 type="submit"
//                 onClick={() => onSubmit(formData)}
//                 mt="15"
//                 loading={btnLoading}
//                 disabled={!isOtpVerified}
//             >
//                 Submit
//             </Button>
//         </div>
//     );
// };

// export default EditVehicleAcquisitionForm;

import React, { useState, useEffect } from 'react';
import { Button, Grid, TextInput, FileInput, Select } from '@mantine/core';
import { IconUpload } from "@tabler/icons-react";
import { notifications } from "@mantine/notifications";
import axios from "axios";

const EditVehicleAcquisitionForm = ({ selectedRecord, onSubmit, btnLoading }) => {
    const [formData, setFormData] = useState(selectedRecord || {});
    const [isOtpVerified, setIsOtpVerified] = useState(false);

    const handleChange = (field, value) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleFileChange = (file) => {
        setFormData((prev) => ({ ...prev, vehicleDocument: file }));
    };

    const handleSendOTP = async () => {
        if (!formData.email) {
            notifications.show({
                title: "Error",
                message: "Please enter an email address.",
                color: "red",
            });
            return;
        }
        if (!formData.acquisitionId) {
            notifications.show({
                title: "Error",
                message: "Vehicle Acquisition ID is missing.",
                color: "red",
            });
            return;
        }
        try {
            await axios.post(`http://localhost:9090/carrier/vehicles/${formData.acquisitionId}/send-otp`, null, {
                headers: {
                    Authorization: `Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJzYWtzaGlrYWxlODI3QGdtYWlsLmNvbSIsInVzZXJJZCI6MSwicm9sZSI6IkNBUlJJRVIiLCJpYXQiOjE3NDYyNzk5NDksImV4cCI6MTc0NjM2NjM0OX0.QbZPk5Wf9PDRHSgYTdNL6wkwPbRE5KQ0v0giavmUTc0`,
                },
            });
            notifications.show({
                title: "Success",
                message: "OTP sent to your email.",
                color: "green",
            });
        } catch (err) {
            notifications.show({
                title: "Error",
                message: err.response?.data?.message || "Failed to send OTP.",
                color: "red",
            });
        }
    };

    const handleVerifyOTP = async () => {
        if (!formData.email || !formData.otp) {
            notifications.show({
                title: "Error",
                message: "Please enter both email and OTP.",
                color: "red",
            });
            return;
        }
        try {
            await axios.post(
                `http://localhost:9090/user/verify-otp?email=${encodeURIComponent(formData.email)}&otp=${formData.otp}`,
                null,
                {
                    headers: {
                        Authorization: `Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJzYWtzaGlrYWxlODI3QGdtYWlsLmNvbSIsInVzZXJJZCI6MSwicm9sZSI6IkNBUlJJRVIiLCJpYXQiOjE3NDYyNzk5NDksImV4cCI6MTc0NjM2NjM0OX0.QbZPk5Wf9PDRHSgYTdNL6wkwPbRE5KQ0v0giavmUTc0`,
                    },
                }
            );
            setIsOtpVerified(true);
            notifications.show({
                title: "Success",
                message: "OTP verified successfully.",
                color: "green",
            });
        } catch (err) {
            setIsOtpVerified(false);
            notifications.show({
                title: "Error",
                message: err.response?.data?.message || "Invalid OTP.",
                color: "red",
            });
        }
    };

    useEffect(() => {
        // Ensure acquisitionId is included in formData when selectedRecord changes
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
            email: selectedRecord?.email || "",
            otp: selectedRecord?.otp || "",
        });
        setIsOtpVerified(false); // Reset OTP verification when selectedRecord changes
    }, [selectedRecord]);

    return (
        <div>
            <Grid>
                <Grid.Col span={6}>
                    <TextInput
                        label="Vehicle Number"
                        placeholder="Enter vehicle number"
                        value={formData.vehicleNumber || ""}
                        onChange={(e) => handleChange("vehicleNumber", e.target.value)}
                    />
                </Grid.Col>

                <Grid.Col span={6}>
                    <TextInput
                        label="Vehicle Name"
                        placeholder="Enter vehicle name"
                        value={formData.vehicleName || ""}
                        onChange={(e) => handleChange("vehicleName", e.target.value)}
                    />
                </Grid.Col>

                <Grid.Col span={6}>
                    <TextInput
                        required
                        label="Email"
                        placeholder="Enter your email"
                        value={formData.email || ""}
                        onChange={(e) => {
                            handleChange("email", e.target.value);
                            setIsOtpVerified(false); // Reset verification on email change
                        }}
                    />
                </Grid.Col>

                <Grid.Col span={6}>
                    <Button
                        mt={22}
                        variant="outline"
                        onClick={handleSendOTP}
                        disabled={!formData.email || !formData.acquisitionId}
                    >
                        Send OTP
                    </Button>
                </Grid.Col>

                <Grid.Col span={6}>
                    <TextInput
                        label="Enter OTP"
                        placeholder="Enter the OTP"
                        value={formData.otp || ""}
                        onChange={(e) => {
                            handleChange("otp", e.target.value);
                            setIsOtpVerified(false); // Reset verification on OTP change
                        }}
                    />
                </Grid.Col>

                <Grid.Col span={6}>
                    <Button
                        mt={22}
                        color="green"
                        variant="light"
                        onClick={handleVerifyOTP}
                        disabled={!formData.email || !formData.otp}
                    >
                        Verify OTP
                    </Button>
                </Grid.Col>

                <Grid.Col span={6}>
                    <TextInput
                        label="Vehicle Type"
                        placeholder="Enter vehicle type"
                        value={formData.vehicleType || ""}
                        onChange={(e) => handleChange("vehicleType", e.target.value)}
                    />
                </Grid.Col>

                <Grid.Col span={6}>
                    <TextInput
                        label="Vehicle Capacity"
                        placeholder="Enter Vehicle Capacity"
                        value={formData.vehicleCapacity || ""}
                        onChange={(e) => handleChange("vehicleCapacity", e.target.value)}
                    />
                </Grid.Col>

                <Grid.Col span={6}>
                    <TextInput
                        label="Year of Manufacture"
                        placeholder="Enter year (e.g., 2023)"
                        value={formData.yearOfManufacture || ""}
                        onChange={(e) => handleChange("yearOfManufacture", e.target.value)}
                    />
                </Grid.Col>

                <Grid.Col span={6}>
                    <TextInput
                        label="Purchase Date"
                        placeholder="Enter purchase date"
                        type="date"
                        value={formData.purchaseDate || ""}
                        onChange={(e) => handleChange("purchaseDate", e.target.value)}
                    />
                </Grid.Col>

                <Grid.Col span={6}>
                    <Select
                        label="Vehicle Status"
                        placeholder="Select status"
                        data={["ON_TRIP", "AVAILABLE", "UNAVAILABLE"]}
                        value={formData.status || ""}
                        onChange={(value) => handleChange("status", value)}
                    />
                </Grid.Col>

                <Grid.Col span={6}>
                    <TextInput
                        label="Vendor Name"
                        placeholder="Enter vendor name"
                        value={formData.vendorName || ""}
                        onChange={(e) => handleChange("vendorName", e.target.value)}
                    />
                </Grid.Col>

                <Grid.Col span={6}>
                    <TextInput
                        label="Warranty Period (in months)"
                        placeholder="Enter warranty period"
                        value={formData.warrantyPeriod || ""}
                        onChange={(e) => handleChange("warrantyPeriod", e.target.value)}
                    />
                </Grid.Col>

                <Grid.Col span={6}>
                    <TextInput
                        label="Purchase Price"
                        placeholder="Enter purchase price"
                        value={formData.purchasePrice || ""}
                        onChange={(e) => handleChange("purchasePrice", e.target.value)}
                    />
                </Grid.Col>

                <Grid.Col span={6}>
                    <TextInput
                        label="Total Km Driven"
                        placeholder="Enter total kilometers driven"
                        value={formData.totalKmDriven || ""}
                        onChange={(e) => handleChange("totalKmDriven", e.target.value)}
                    />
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
                        onChange={(file) => handleFileChange(file)}
                    />
                </Grid.Col>
            </Grid>

            <Button
                type="submit"
                onClick={() => onSubmit(formData)}
                mt="15"
                loading={btnLoading}
                disabled={!isOtpVerified}
            >
                Submit
            </Button>
        </div>
    );
};

export default EditVehicleAcquisitionForm;