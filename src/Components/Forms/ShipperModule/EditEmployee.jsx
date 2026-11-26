// import React, { useEffect, useState } from "react";
// import {
//   TextInput,
//   Button,
//   Grid,
//   Paper,
//   FileInput,
//   Select,
//   Textarea,
// } from "@mantine/core";

// const EditWarehouseManagerForm = ({ initialData }) => {
//   const [formData, setFormData] = useState({
//     fullName: "",
//     designation: "",
//     email: "",
//     warehouseLocation: "",
//     city: "",
//     pin: "",
//     state: "",
//     district: "",
//     joiningDate: "",
//     document: null,
//     addressLine1: "",
//     addressLine2: "",
//     country: "",
//   });

//   const [countryOptions, setCountryOptions] = useState([]);
//   const [loading, setLoading] = useState(false);

//   // ✅ Corrected useEffect
//   useEffect(() => {
//     if (initialData) {
//       setFormData(initialData);
//     }
//   }, [initialData]);

//   const handleChange = (e) => {
//     const { name, value, type, files } = e.target;
//     if (type === "file") {
//       setFormData({ ...formData, [name]: files[0] });
//     } else {
//       setFormData({ ...formData, [name]: value });
//     }
//   };

//   const fetchLocationDetails = async (pin) => {
//     if (pin.length === 6) {
//       setLoading(true);
//       try {
//         const response = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
//         const data = await response.json();
//         if (data[0].Status === "Success") {
//           const { District, State, Pincode } = data[0].PostOffice[0];
//           const countries = [...new Set(data[0].PostOffice.map(po => po.Country))];

//           setCountryOptions(countries.map(country => ({ value: country, label: country })));
//           setFormData((prevData) => ({
//             ...prevData,
//             district: District,
//             state: State,
//             pin: Pincode,
//           }));
//         } else {
//           alert("Invalid PIN Code");
//         }
//       } catch (error) {
//         alert("Error fetching location details");
//       }
//       setLoading(false);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const submittedData = new FormData();
//     Object.entries(formData).forEach(([key, value]) => {
//       submittedData.append(key, value);
//     });

//     try {
//       const response = await fetch(`/api/warehouse/${initialData.id}`, {
//         method: "PUT",
//         body: submittedData,
//       });

//       const result = await response.json();
//       console.log("Update Response:", result);
//     } catch (error) {
//       console.error("Error updating form:", error);
//     }
//   };

//   return (
//     <Paper>
//       <form onSubmit={handleSubmit}>
//         <Grid>
//           <Grid.Col span={6}>
//             <TextInput
//               label="Full Name"
//               name="fullName"
//               value={formData.fullName}
//               onChange={handleChange}
//               required
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="Designation"
//               name="designation"
//               value={formData.designation}
//               onChange={handleChange}
//               required
//             />
//           </Grid.Col>
//         </Grid>

//         <Grid>
//           <Grid.Col span={6}>
//             <TextInput
//               label="Email"
//               name="email"
//               type="email"
//               value={formData.email}
//               onChange={handleChange}
//               required
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="Joining Date"
//               name="joiningDate"
//               type="date"
//               value={formData.joiningDate}
//               onChange={handleChange}
//               required
//             />
//           </Grid.Col>
//         </Grid>

//         <FileInput
//           my="sm"
//           name="document"
//           label="Upload Document"
//           onChange={(file) =>
//             setFormData((prev) => ({ ...prev, document: file }))
//           }
//           accept=".pdf,.doc,.docx,.jpg,.png"
//           placeholder="Upload Document"
//         />

//         <Textarea
//           my="sm"
//           label="Warehouse Address (Address Line 1)"
//           name="warehouseLocation"
//           value={formData.warehouseLocation}
//           onChange={handleChange}
//           required
//         />

//         <Grid>
//           <Grid.Col span={12}>
//             <TextInput
//               label="Address Line 2"
//               name="addressLine2"
//               value={formData.addressLine2}
//               onChange={handleChange}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="City"
//               name="city"
//               value={formData.city}
//               onChange={handleChange}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="PIN Code"
//               name="pin"
//               value={formData.pin}
//               maxLength={6}
//               onChange={handleChange}
//               onBlur={(e) => fetchLocationDetails(e.target.value)}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="District"
//               name="district"
//               value={formData.district}
//               readOnly
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="State"
//               name="state"
//               value={formData.state}
//               readOnly
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="Country"
//               name="country"
//               value={formData.country}
//               placeholder="Select Country"
//             />
//           </Grid.Col>
//         </Grid>

//         <Button type="submit" mt={20}>
//           Update Details
//         </Button>
//       </form>
//     </Paper>
//   );
// };

// export default EditWarehouseManagerForm;


// import React, { useEffect, useState } from "react";
// import {
//   TextInput,
//   Button,
//   Grid,
//   Paper,
//   FileInput,
//   Textarea,
//   Group,
// } from "@mantine/core";

// const EditWarehouseManagerForm = ({ initialData }) => {
//   const [formData, setFormData] = useState({
//     fullName: "",
//     designation: "",
//     email: "",
//     warehouseLocation: "",
//     city: "",
//     pin: "",
//     state: "",
//     district: "",
//     joiningDate: "",
//     document: null,
//     addressLine1: "",
//     addressLine2: "",
//     country: "",
//   });

//   const [countryOptions, setCountryOptions] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [pinRequiredError, setPinRequiredError] = useState(false); // ✅ error state
//   const [otpSent, setOtpSent] = useState(false);
//   const [serverOtp, setServerOtp] = useState("");
//   const [enteredOtp, setEnteredOtp] = useState("");
//   const [otpVerified, setOtpVerified] = useState(false);
//   const [otpError, setOtpError] = useState("");

//   useEffect(() => {
//     if (initialData) {
//       setFormData(initialData);
//     }
//   }, [initialData]);

//   const handleChange = (e) => {
//     const { name, value, type, files } = e.target;
//     if (type === "file") {
//       setFormData({ ...formData, [name]: files[0] });
//     } else {
//       setFormData({ ...formData, [name]: value });
//     }
//   };

//   const fetchLocationDetails = async (pin) => {
//     if (pin.length === 6) {
//       setLoading(true);
//       try {
//         const response = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
//         const data = await response.json();
//         if (data[0].Status === "Success") {
//           const { District, State, Pincode } = data[0].PostOffice[0];
//           const countries = [...new Set(data[0].PostOffice.map(po => po.Country))];

//           setCountryOptions(countries.map(country => ({ value: country, label: country })));

//           setFormData((prevData) => ({
//             ...prevData,
//             district: District,
//             state: State,
//             pin: Pincode,
//             country: countries[0] || "",
//           }));

//           setPinRequiredError(false); // ✅ clear error
//         } else {
//           alert("Invalid PIN Code");
//         }
//       } catch (error) {
//         alert("Error fetching location details");
//       }
//       setLoading(false);
//     }
//   };

//   const handleFieldFocus = () => {
//     if (formData.pin.length !== 6) {
//       setPinRequiredError(true); // ✅ show error if pin not valid
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!otpVerified) {
//       setOtpError("Please verify the OTP before submitting.");
//       return;
//     }

//     const submittedData = new FormData();
//     Object.entries(formData).forEach(([key, value]) => {
//       submittedData.append(key, value);
//     });

//     try {
//       const response = await fetch(`/api/warehouse/${initialData.id}`, {
//         method: "PUT",
//         body: submittedData,
//       });

//       const result = await response.json();
//       console.log("Update Response:", result);
//     } catch (error) {
//       console.error("Error updating form:", error);
//     }
//   };
//   const handleSendOtp = () => {
//     const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
//     setServerOtp(generatedOtp);
//     setOtpSent(true);
//     setOtpVerified(false);
//     setOtpError("");

//     alert(`Simulated OTP sent to email: ${generatedOtp}`); // 👈 for demo only
//   };
//   const handleVerifyOtp = () => {
//     if (enteredOtp === serverOtp) {
//       setOtpVerified(true);
//       setOtpError("");
//     } else {
//       setOtpError("Incorrect OTP. Please try again.");
//     }
//   };

//   return (
//     <Paper>
//       <form onSubmit={handleSubmit}>
//         <Grid>
//           <Grid.Col span={6}>
//             <TextInput
//               label="Full Name"
//               name="fullName"
//               value={formData.fullName}
//               onChange={handleChange}
//               required
//               placeholder="Enter Full Name"
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="Designation"
//               name="designation"
//               placeholder="Enter Designation"
//               value={formData.designation}
//               onChange={handleChange}
//               required
//             />
//           </Grid.Col>
//         </Grid>

//         <Grid>
//           {/* <Grid.Col span={6}>
//             <TextInput
//               label="Email"
//               name="email"
//               type="email"
//               placeholder="Enter Email"
//               value={formData.email}
//               onChange={handleChange}
//               required
//               // readOnly
//               disabled
//             />
//           </Grid.Col> */}
//           <Grid.Col span={6}>
//             <TextInput
//               label="Email"
//               name="email"
//               type="email"
//               placeholder="Enter Email"
//               value={formData.email}
//               onChange={handleChange}
//               required
//               disabled
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="Joining Date"
//               name="joiningDate"
//               type="date"
//               value={formData.joiningDate}
//               onChange={handleChange}
//               required
//             />
//           </Grid.Col>
//         </Grid>

//           {!otpSent ? (
//             <Button size="xs" mt="xs" onClick={handleSendOtp}>
//               Send OTP
//             </Button>
//           ) : (
//             <Grid>
//               <Grid.Col span={6} >
//                 <TextInput
//                   label="Enter OTP"
//                   placeholder="Check your email"
//                   value={enteredOtp}
//                   onChange={(e) => setEnteredOtp(e.target.value)}
                  
//                 />
//               </Grid.Col>
//               <Grid.Col span={6}>
//                 <Button mt={25} mr={10} onClick={handleVerifyOtp}>Verify OTP</Button>
//                 <Button mt={25} variant="outline" onClick={handleSendOtp}>Resend</Button>
//               </Grid.Col>
//             </Grid>
//           )}

//           {otpError && (
//             <p style={{ color: "red", marginTop: 4 }}>{otpError}</p>
//           )}
//           {otpVerified && (
//             <p style={{ color: "green", marginTop: 4 }}>Email Verified ✅</p>
//           )}



//         <FileInput
//           my="sm"
//           name="document"
//           label="Upload Document"
//           onChange={(file) =>
//             setFormData((prev) => ({ ...prev, document: file }))
//           }
//           accept=".pdf,.doc,.docx,.jpg,.png"
//           placeholder="Upload Document"
//         />

//         <Textarea
//           my="sm"
//           label="Warehouse Address (Address Line 1)"
//           name="warehouseLocation"
//           placeholder="Enter warehouse address in Details"
//           value={formData.warehouseLocation}
//           onChange={handleChange}
//           required
//         />

//         <Grid>
//           <Grid.Col span={12}>
//             <TextInput
//               label="Address Line 2"
//               name="addressLine2"
//               placeholder="Landmark, Nearby"
//               value={formData.addressLine2}
//               onChange={handleChange}
//             />
//           </Grid.Col>

//           <Grid.Col span={6}>
//             <TextInput
//               label="City"
//               name="city"
//               placeholder="Enter City "
//               value={formData.city}
//               // onFocus={handleFieldFocus} // ✅ trigger error if no pin
//               onChange={handleChange}
//               required
//             // error={pinRequiredError ? "Please enter valid PIN code first" : false}
//             />
//           </Grid.Col>

//           <Grid.Col span={6}>
//             <TextInput
//               label="PIN Code"
//               name="pin"
//               placeholder="Enter Pin Code"
//               value={formData.pin}
//               maxLength={6}
//               onChange={handleChange}
//               required
//             // onBlur={(e) => fetchLocationDetails(e.target.value)}
//             />
//           </Grid.Col>

//           <Grid.Col span={6}>
//             <TextInput
//               label="District"
//               name="district"
//               placeholder="Enter District"
//               value={formData.district}
//               onChange={handleChange}
//               // onFocus={handleFieldFocus}
//               // readOnly
//               required
//             // error={pinRequiredError ? "Please enter valid PIN code first" : false}
//             />
//           </Grid.Col>

//           <Grid.Col span={6}>
//             <TextInput
//               label="State"
//               name="state"
//               placeholder="Enter State"
//               value={formData.state}
//               onChange={handleChange}
//               // onFocus={handleFieldFocus}
//               // readOnly
//               required
//             // error={pinRequiredError ? "Please enter valid PIN code first" : false}
//             />
//           </Grid.Col>

//           <Grid.Col span={6}>
//             <TextInput
//               label="Country"
//               name="country"
//               onChange={handleChange}
//               value={formData.country}
//               // onFocus={handleFieldFocus}
//               placeholder="Enter Country"
//               // readOnly
//               required
//             // error={pinRequiredError ? "Please enter valid PIN code first" : false}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <FileInput clearable label="Upload Profile Pic" placeholder="Upload Profile Pic" accept="image/png,image/jpeg" />
//           </Grid.Col>
//         </Grid>

//         <Button type="submit" mt={20}>
//           Update Details
//         </Button>
//       </form>
//     </Paper>
//   );
// };

// export default EditWarehouseManagerForm;




import React, { useEffect, useState } from "react";
import {
  TextInput,
  Button,
  Grid,
  Paper,
  FileInput,
  Textarea,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";

const EditWarehouseManagerForm = ({ initialData,onClose,refreshData }) => {
 
  const [formData, setFormData] = useState({
    fullName: initialData?.fullName || "",
    email: initialData?.email || "",
    warehouseLocation: initialData.address?.addressLine || "",
    addressLine2: initialData.address?.addressLine2 || "",
    city: initialData.address?.city || "",
    district: initialData.address?.district || "",
    state: initialData.address?.state || "",
    country: initialData.address?.country || "",
    pin: initialData.address?.pinCode || "",
    designation: initialData?.designation || "not available", // Ensure this is always defaulted
    joiningDate: initialData?.dateOfJoining || "", // Ensure dateOfJoining is defaulted as well
    cin: initialData?.cin || "", // Add missing fields with default
    companyName: initialData?.companyName || "", // Add missing fields with default
    gstNumber: initialData?.gstNumber || "", // Add missing fields with default
    tan: initialData?.tan || "", // Add missing fields with default
    documents: initialData?.documents || "", // Add missing fields with default
  });  
  
  
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [serverOtp, setServerOtp] = useState("");
  const [enteredOtp, setEnteredOtp] = useState("");
  const [otpVerified, setOtpVerified] = useState(false);
  const [otpError, setOtpError] = useState("");
  


  useEffect(() => {
    console.log(formData); // Log the form data to check its contents
  }, [formData]);
  

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === "file") {
      setFormData({ ...formData, [name]: files[0] || "" }); // Handle file upload with a fallback value
    } else {
      setFormData({ ...formData, [name]: value || "" }); // Ensure all values are never undefined
    }
  };
  

  const handleSendOtp = async () => {
    try {
      const response = await fetch(`http://localhost:9090/user/send-otp?email=${formData.email}`, {
        method: "POST",
      });
  
      if (response.ok) {
        setOtpSent(true);
        setOtpVerified(false);
        setEnteredOtp("");  
        setOtpError("");
        notifications.show({
          message: 'OTP sent to your email successfully.',
          color: 'green',
        });
      } else {
        notifications.show({
          message: 'failed to send OTP.',
          color: 'green',
        });
      }
    } catch (error) {
      console.error("Error sending OTP:", error);
      notifications.show({
        message: 'failed to send OTP.',
        color: 'green',
      });
    }
  };  
  

  // const handleVerifyOtp = async () => {
  //   if (!enteredOtp || !formData.email) {
  //     notifications.show({
  //       message: 'Please enter both email and OTP.',
  //       color: 'red',
  //     });
  //     return;
  //   }
  //   fetch(`http://localhost:9090/user/verify-otp?email=${formData.email}&otp=${enteredOtp}`, {
  //     method: 'POST',
  //   })
  //     .then(res => res.text())
  //     .then(text => {
  //       notifications.show({
  //         message: 'OTP verified successfully.',
  //         color: 'green',
  //       });
  //       if (text.trim() === "OTP Verified") {
  //         setOtpVerified(true);
  //       } else {
  //         setOtpVerified(false);
  //       }
  //     })
  //     .catch(err => {
  //       console.error('Verify OTP Error:', err);
  //       notifications.show({
  //         message: 'failed to verify OTP.',
  //         color: 'red',
  //       });
  //     });
    
  // };
  

  const handleVerifyOtp = async () => {
    if (!enteredOtp || !formData.email) {
      notifications.show({
        message: 'Please enter both email and OTP.',
        color: 'red',
      });
      return; // 🔴 Important: prevent further execution
    }
  
    try {
      const response = await fetch(
        `http://localhost:9090/user/verify-otp?email=${formData.email}&otp=${enteredOtp}`,
        {
          method: 'POST',
        }
      );
  
      const text = await response.text();
  
      if (text.trim() === "OTP Verified") {
        setOtpVerified(true);
        notifications.show({
          message: 'OTP verified successfully.',
          color: 'green',
        });
      } else {
        setOtpVerified(false);
        notifications.show({
          message: 'Incorrect OTP. Please try again.',
          color: 'red',
        });
      }
    } catch (err) {
      console.error('Verify OTP Error:', err);
      notifications.show({
        message: 'Failed to verify OTP. Please try later.',
        color: 'red',
      });
    }
  };  



  const handleSubmit = async (e) => {
    e.preventDefault();

    const requestBody = {
      email: formData.email,
      fullName: formData.fullName,
      phone: initialData.phone || "",
      password: initialData.password || "",
      aadharNumber: initialData.aadharNumber || "",
      panNumber: initialData.panNumber || "",
      addressLine: formData.warehouseLocation,
      addressLine2: formData.addressLine2,
      city: formData.city,
      district: formData.district,
      state: formData.state,
      country: formData.country,
      pinCode: formData.pin,
      companyName: initialData.companyName || "",
      personalEmail: initialData.personalEmail || "",
      gstNumber: initialData.gstNumber || "",
      cin: initialData.cin || "",
      tan: initialData.tan || "",
    };
  
    try {
      const response = await fetch(`http://localhost:9090/user/update/${initialData.id}/warehouse_manager`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });
  
      const result = await response.json();
      console.log("Update Response:", result);
      notifications.show({
        title: 'Success',
        message: 'Details updated successfully!',
        color: 'green',
      });

      if (onClose) {
        onClose(); // 🔒 Auto-close modal
      }
      if (refreshData) {
        refreshData(); // ✅ Refresh the table
      }

    } catch (error) {
      console.error("Error updating form:", error);
      notifications.show({
        title: 'Error',
        message: 'Failed to update details.',
        color: 'red',
      });
    }
  };
  
  

  return (
   <>
    
    <Paper>
      <form onSubmit={handleSubmit}>
        {/* --- your original fields --- */}
        <Grid>
          <Grid.Col span={6}>
            <TextInput
              label="Full Name"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              placeholder="Enter Full Name"
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Designation"
              name="designation"
              placeholder="Enter Designation"
              value={formData.designation}
              onChange={handleChange}
              required
            />
          </Grid.Col>
        </Grid>

        <Grid>
          <Grid.Col span={6}>
            <TextInput
              label="Email"
              name="email"
              type="email"
              placeholder="Enter Email"
              value={formData.email}
              onChange={handleChange}
              required
              
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Joining Date"
              name="joiningDate"
              type="date"
              value={formData.joiningDate}
              onChange={handleChange}
              required
            />
          </Grid.Col>
        </Grid>

        {!otpSent ? (
          <Button size="xs" mt="xs" onClick={handleSendOtp}>
            Send OTP
          </Button>
        ) : (
          <Grid>
            <Grid.Col span={6}>
              <TextInput
                label="Enter OTP"
                placeholder="Check your email"
                value={enteredOtp}
                onChange={(e) => setEnteredOtp(e.target.value)}
              />
            </Grid.Col>
            <Grid.Col span={6}>
              <Button mt={25} mr={10} onClick={handleVerifyOtp}>
                Verify OTP
              </Button>
              <Button mt={25} variant="outline" onClick={handleSendOtp}>
                Resend
              </Button>
            </Grid.Col>
          </Grid>
        )}

        {otpError && <p style={{ color: "red", marginTop: 4 }}>{otpError}</p>}
        {otpVerified && (
          <p style={{ color: "green", marginTop: 4 }}>Email Verified ✅</p>
        )}

        {/* Remaining fields */}
        <FileInput
          my="sm"
          name="document"
          label="Upload Document"
          onChange={(file) =>
            setFormData((prev) => ({ ...prev, document: file }))
          }
          accept=".pdf,.doc,.docx,.jpg,.png"
          placeholder="Upload Document"
        />

        <Textarea
          my="sm"
          label="Warehouse Address (Address Line 1)"
          name="warehouseLocation"
          placeholder="Enter warehouse address in Details"
          value={formData.warehouseLocation}
          onChange={handleChange}
          required
        />

        <Grid>
          <Grid.Col span={12}>
            <TextInput
              label="Address Line 2"
              name="addressLine2"
              placeholder="Landmark, Nearby"
              value={formData.addressLine2}
              onChange={handleChange}
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <TextInput
              label="City"
              name="city"
              placeholder="Enter City "
              value={formData.city}
              onChange={handleChange}
              required
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <TextInput
              label="PIN Code"
              name="pin"
              placeholder="Enter Pin Code"
              value={formData.pin}
              maxLength={6}
              onChange={handleChange}
              required
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <TextInput
              label="District"
              name="district"
              placeholder="Enter District"
              value={formData.district}
              onChange={handleChange}
              required
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <TextInput
              label="State"
              name="state"
              placeholder="Enter State"
              value={formData.state}
              onChange={handleChange}
              required
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <TextInput
              label="Country"
              name="country"
              onChange={handleChange}
              value={formData.country}
              placeholder="Enter Country"
              required
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <FileInput
              clearable
              label="Upload Profile Pic"
              placeholder="Upload Profile Pic"
              accept="image/png,image/jpeg"
            />
          </Grid.Col>
        </Grid>

        <Button type="submit" mt={20}>
          Update Details
        </Button>
      </form>
    </Paper>
    </>
  );
};

export default EditWarehouseManagerForm;


