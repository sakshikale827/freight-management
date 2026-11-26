// import React, { useState } from "react";
// import { TextInput, Button, Container, Grid, Stack, Paper, Input, FileInput } from "@mantine/core";

// const WarehouseForm = () => {
//     const [formData, setFormData] = useState({
//         fullName: "",
//         companyName: "",
//         email: "",
//         password: "",
//         warehouseLocation: "",
//         pin: "",
//         state: "",
//         district: "",
//         joiningDate: "",
//         document: null,
//     });

//     const [loading, setLoading] = useState(false);

//     const handleChange = (e) => {
//         const { name, value, type, files } = e.target;
//         if (type === "file") {
//             setFormData({ ...formData, [name]: files[0] });
//         } else {
//             setFormData({ ...formData, [name]: value });
//         }
//     };

//     const fetchLocationDetails = async (pin) => {
//         if (pin.length === 6) {
//             setLoading(true);
//             try {
//                 const response = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
//                 const data = await response.json();
//                 if (data[0].Status === "Success") {
//                     const { District, State, Pincode } = data[0].PostOffice[0];
//                     setFormData((prevData) => ({
//                         ...prevData,
//                         district: District,
//                         state: State,
//                         pin: Pincode,
//                     }));
//                 } else {
//                     alert("Invalid PIN Code");
//                 }
//             } catch (error) {
//                 alert("Error fetching location details");
//             }
//             setLoading(false);
//         }
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         const submittedData = new FormData();
//         Object.entries(formData).forEach(([key, value]) => {
//             submittedData.append(key, value);
//         });

//         try {
//             const response = await fetch("/api/warehouse", {
//                 method: "POST",
//                 body: submittedData,
//             });
//             const result = await response.json();
//             console.log("Server Response:", result);
//         } catch (error) {
//             console.error("Error submitting form:", error);
//         }
//     };

//     return (
//         <Paper>
//             <form onSubmit={handleSubmit}>
//                 <Grid>
//                     <Grid.Col span={6}>
//                         <TextInput label="Full Name" placeholder="Enter full name" name="fullName" value={formData.fullName} onChange={handleChange} required />
//                     </Grid.Col>
//                     <Grid.Col span={6}>
//                         <TextInput label="Company Name" placeholder="Enter company name" name="companyName" value={formData.companyName} onChange={handleChange} required />
//                     </Grid.Col>
//                 </Grid>
//                 <Grid>
//                     <Grid.Col span={6}>
//                         <TextInput label="Email" name="email" placeholder="hello@example.com" type="email" value={formData.email} onChange={handleChange} required />
//                     </Grid.Col>
//                     <Grid.Col span={6}>
//                         <TextInput label="Create Password" name="password" placeholder="Create password" type="password" value={formData.password} onChange={handleChange} required />
//                     </Grid.Col>
//                 </Grid>
//                 {/* Document Upload Field */}
//                 <FileInput my="sm" name="document" label="Upload Docs" onChange={handleChange} accept=".pdf,.doc,.docx,.jpg,.png" placeholder={'Upload Document'} required />
//                 {/* Joining Date Field */}
//                 <TextInput my="sm" label="Joining Date" type="date" name="joiningDate" value={formData.joiningDate} onChange={handleChange} required />


//                 <TextInput my={'sm'} label="Warehouse Location" placeholder="Enter warehouse address in Details" name="warehouseLocation" value={formData.warehouseLocation} onChange={handleChange} required />
//                 <Grid>
//                     <Grid.Col span={4}>
//                         <TextInput label="PIN Code" name="pin" value={formData.pin} placeholder="Enter Pin" maxLength={6} onChange={handleChange} onBlur={(e) => fetchLocationDetails(e.target.value)} required />
//                     </Grid.Col>
//                     <Grid.Col span={4}>
//                         <TextInput label="State" name="state" value={formData.state} placeholder="Enter State (Enter Pin First)" readOnly />
//                     </Grid.Col>
//                     <Grid.Col span={4}>
//                         <TextInput label="District" name="district" value={formData.district} placeholder="Enter District (Enter Pin First)" readOnly />
//                     </Grid.Col>
//                 </Grid>
//                 <Button type="submit" mt={20}>Send Invitation</Button>
//             </form>
//         </Paper>
//     );
// };
// export default WarehouseForm;


// import React, { useState } from "react";
// import { TextInput, Button, Container, Grid, Stack, Paper, Input, FileInput, Select, Textarea, Autocomplete } from "@mantine/core";

// const CreateWearHouseManagerForm = () => {
//     const [formData, setFormData] = useState({
//         fullName: "",
//         companyName: "",
//         email: "",
//         password: "",
//         confirmPassword: "",
//         warehouseLocation: "",
//         city: '',
//         pin: "",
//         state: "",
//         district: "",
//         joiningDate: "",
//         document: null,
//         addressLine1: "",
//         addressLine2: "",
//         country: "",
//     });
//     const [countryOptions, setCountryOptions] = useState([]);

//     const [loading, setLoading] = useState(false);
//     const [pinRequiredError, setPinRequiredError] = useState(false);
//     const requirePinFirst = () => {
//         if (!formData.pin || formData.pin.length !== 6 || !formData.district) {
//             setPinRequiredError(true);
//             return true; // prevent action
//         }
//         setPinRequiredError(false);
//         return false;
//     };

//     const handleChange = (eOrName, value) => {
//         if (typeof eOrName === "string") {
//             // For components like <Select />
//             setFormData({ ...formData, [eOrName]: value });
//         } else {
//             const { name, value, type, files } = eOrName.target;
//             if (type === "file") {
//                 setFormData({ ...formData, [name]: files[0] });
//             } else {
//                 setFormData({ ...formData, [name]: value });
//             }
//         }
//     };


//     const fetchLocationDetails = async (pin) => {
//         if (pin.length === 6) {
//             setLoading(true);
//             try {
//                 const response = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
//                 const data = await response.json();
//                 if (data[0].Status === "Success") {
//                     const { District, State, Pincode } = data[0].PostOffice[0];
//                     const countries = [...new Set(data[0].PostOffice.map(po => po.Country))];

//                     setCountryOptions(countries.map(country => ({ value: country, label: country })));

//                     setFormData((prevData) => ({
//                         ...prevData,
//                         district: District,
//                         state: State,
//                         pin: Pincode,
//                     }));

//                     // ✅ Clear the PIN-related error
//                     setPinRequiredError(false);
//                 } else {
//                     alert("Invalid PIN Code");
//                 }
//             } catch (error) {
//                 alert("Error fetching location details");
//             }
//             setLoading(false);
//         }
//     };


//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         if (formData.password !== formData.confirmPassword) {
//             alert("Passwords do not match!");
//             return;
//         }

//         const submittedData = new FormData();
//         Object.entries(formData).forEach(([key, value]) => {
//             submittedData.append(key, value);
//         });

//         try {
//             const response = await fetch("/api/warehouse", {
//                 method: "POST",
//                 body: submittedData,
//             });

//             const result = await response.json();
//             console.log("Server Response:", result);
//         } catch (error) {
//             console.error("Error submitting form:", error);
//         }
//     };

//     return (
//         <Paper>
//             <form onSubmit={handleSubmit}>
//                 <Grid>
//                     <Grid.Col span={6}>
//                         <TextInput label="Full Name" placeholder="Enter full name" name="fullName" value={formData.fullName} onChange={handleChange} required />
//                     </Grid.Col>
//                     <Grid.Col span={6}>
//                         <TextInput label="Designation" placeholder="Designation" name="companyName" value={formData.designation} onChange={handleChange} required />
//                     </Grid.Col>
//                 </Grid>
//                 <Grid>
//                     <Grid.Col span={6}>
//                         <TextInput label="Email" name="email" placeholder="hello@example.com" type="email" value={formData.email} onChange={handleChange} required />
//                     </Grid.Col>
//                     <Grid.Col span={6}>
//                         <TextInput label="Create Password" name="password" placeholder="Create password" type="password" value={formData.password} onChange={handleChange} required />
//                     </Grid.Col>
//                 </Grid>

//                 <Grid align="center">
//                     <Grid.Col span={6}>
//                         <TextInput label="Confirm Password" name="confirmPassword" placeholder="Re-enter password" type="password" value={formData.confirmPassword} onChange={handleChange} required />
//                     </Grid.Col>
//                     <Grid.Col span={6}>
//                         <TextInput label="Joining Date" type="date" name="joiningDate" value={formData.joiningDate} onChange={handleChange} required />
//                     </Grid.Col>
//                 </Grid>


//                 {/* Document Upload Field */}
//                 <FileInput my="sm" name="document" label="Upload Docs" onChange={handleChange} accept=".pdf,.doc,.docx,.jpg,.png" placeholder={'Upload Document'} required />

//                 {/* Warehouse Location */}
//                 <Textarea my={'sm'} label="Warehouse Address (Address Line 1)" placeholder="Enter warehouse address in Details" name="warehouseLocation" value={formData.warehouseLocation} onChange={handleChange} required />
//                 <Grid>

//                     <Grid.Col span={12}>
//                         <TextInput
//                             label="Address Line 2"
//                             placeholder="Landmark, Nearby"
//                             value={formData.addressLine2}
//                             onChange={(e) => handleChange(e)}
//                             name="addressLine2"
//                         />
//                     </Grid.Col>

//                     <Grid.Col span={6}>
//                         <TextInput
//                             label="City"
//                             value={formData.district}
//                             name="city"
//                             placeholder="Enter City"
//                             readOnly
//                             required
//                             onChange={(e) => handleChange('city', e.currentTarget.value)}
//                             onFocus={() => requirePinFirst()}
//                             error={pinRequiredError ? "Please enter PIN code to fetch City" : null}
//                         />
//                     </Grid.Col>

//                     <Grid.Col span={6}>
//                         <TextInput required label="PIN Code" name="pin" value={formData.pin} placeholder="Enter Pin" maxLength={6} onChange={handleChange} onBlur={(e) => fetchLocationDetails(e.target.value)} />
//                     </Grid.Col>
//                     <Grid.Col span={6}>
//                         <TextInput required label="District" name="district" value={formData.district} placeholder="Enter District (Enter Pin First)" readOnly onFocus={() => requirePinFirst()}
//                             error={pinRequiredError ? "Please enter PIN code to fetch District" : null}
//                         />
//                     </Grid.Col>
//                     <Grid.Col span={6}>
//                         <TextInput  required label="State" name="state" value={formData.state} placeholder="Enter State (Enter Pin First)" onFocus={() => requirePinFirst()}
//                             error={pinRequiredError ? "Please enter PIN code to fetch State" : null}
//                             readOnly />
//                     </Grid.Col>
//                     <Grid.Col span={6}>
//                         <Select
//                             label="Country"
//                             data={countryOptions}
//                             value={formData.country}
//                             placeholder="Select Country"
//                             onChange={(value) => handleChange('country', value)}
//                             required
//                             onFocus={() => requirePinFirst()}
//                             error={pinRequiredError ? "Please enter PIN code to fetch Country" : null}
//                         />

//                     </Grid.Col>
//                 </Grid>
//                 <Button type="submit" mt={20}>Send Invitation</Button>
//             </form>
//         </Paper>
//     );
// };

// export default CreateWearHouseManagerForm;



// import React, { useState } from "react";
// import { TextInput, Button, Container, Grid, Stack, Paper, Input, FileInput, Select, Textarea, Autocomplete } from "@mantine/core";

// const CreateWearHouseManagerForm = () => {
//     const [formData, setFormData] = useState({
//         fullName: "",
//         designation: "", // <- changed from companyName
//         email: "",
//         password: "",
//         confirmPassword: "",
//         warehouseLocation: "",
//         city: "",
//         pin: "",
//         state: "",
//         district: "",
//         joiningDate: "",
//         document: null,
//         addressLine1: "", // optional
//         addressLine2: "",
//         country: "",
//     });


//     const [countryOptions, setCountryOptions] = useState([]);

//     const [loading, setLoading] = useState(false);
//     const [pinRequiredError, setPinRequiredError] = useState(false);
//     const requirePinFirst = () => {
//         if (!formData.pin || formData.pin.length !== 6 || !formData.district) {
//             setPinRequiredError(true);
//             return true; // prevent action
//         }
//         setPinRequiredError(false);
//         return false;
//     };

//     // const handleChange = (eOrName, value) => {
//     //     if (typeof eOrName === "string") {
//     //         // For components like <Select />
//     //         setFormData({ ...formData, [eOrName]: value });
//     //     } else {
//     //         const { name, value, type, files } = eOrName.target;
//     //         if (type === "file") {
//     //             setFormData({ ...formData, [name]: files[0] });
//     //         } else {
//     //             setFormData({ ...formData, [name]: value });
//     //         }
//     //     }
//     // };
//     const handleChange = (eOrName, value) => {
//         if (typeof eOrName === "string") {
//           // Called like: handleChange("city", "Nagpur")
//           setFormData({ ...formData, [eOrName]: value });
//         } else if (eOrName && eOrName.target) {
//           // Called like: handleChange(e)
//           const { name, value, type, files } = eOrName.target;
//           if (type === "file") {
//             setFormData({ ...formData, [name]: files[0] });
//           } else {
//             setFormData({ ...formData, [name]: value });
//           }
//         } else {
//           console.warn("handleChange called with unexpected argument:", eOrName);
//         }
//       };



//     const fetchLocationDetails = async (pin) => {
//         if (pin.length === 6) {
//             setLoading(true);
//             try {
//                 const response = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
//                 const data = await response.json();
//                 if (data[0].Status === "Success") {
//                     const { District, State, Pincode } = data[0].PostOffice[0];
//                     const countries = [...new Set(data[0].PostOffice.map(po => po.Country))];

//                     setCountryOptions(countries.map(country => ({ value: country, label: country })));

//                     setFormData((prevData) => ({
//                         ...prevData,
//                         district: District,
//                         state: State,
//                         pin: Pincode,
//                     }));

//                     // ✅ Clear the PIN-related error
//                     setPinRequiredError(false);
//                 } else {
//                     alert("Invalid PIN Code");
//                 }
//             } catch (error) {
//                 alert("Error fetching location details");
//             }
//             setLoading(false);
//         }
//     };


//     const handleSubmit = async (e) => {
//         e.preventDefault();

//         if (formData.password !== formData.confirmPassword) {
//             alert("Passwords do not match!");
//             return;
//         }

//         const submittedData = new FormData();

//         submittedData.append("fullName", formData.fullName);
//         submittedData.append("email", formData.email);
//         submittedData.append("password", formData.password);
//         submittedData.append("designation", formData.designation); // mapping corrected
//         submittedData.append("warehouseLocation", formData.warehouseLocation);
//         submittedData.append("addressLine2", formData.addressLine2);
//         submittedData.append("state", formData.state);
//         submittedData.append("city", formData.city);
//         submittedData.append("district", formData.district);
//         submittedData.append("pinCode", formData.pin); // mapped to pinCode
//         submittedData.append("dateOfJoining", formData.joiningDate); // mapped to dateOfJoining

//         if (formData.document) {
//             submittedData.append("document", formData.document);
//         }

//         try {
//             const response = await fetch("http://localhost:9090/user/invite", {
//                 method: "POST",
//                 body: submittedData,
//             });

//             if (response.ok) {
//                 const result = await response.text();
//                 alert(result); // or toast message
//                 console.log("Server Response:", result);
//             } else {
//                 const errorText = await response.text();
//                 console.error("Server Error:", errorText);
//                 alert("Failed to send invitation.");
//             }
//         } catch (error) {
//             console.error("Error submitting form:", error);
//             alert("Error submitting form.");
//         }
//     };


//     return (
//         <Paper>
//             <form onSubmit={handleSubmit}>
//                 <Grid>
//                     <Grid.Col span={6}>
//                         <TextInput label="Full Name" placeholder="Enter full name" name="fullName" value={formData.fullName} onChange={handleChange} required />
//                     </Grid.Col>
//                     <Grid.Col span={6}>
//                         {/* <TextInput label="Designation" placeholder="Designation" name="designation" value={formData.designation} onChange={handleChange} required /> */}
//                         <TextInput
//                             label="Designation"
//                             placeholder="Designation"
//                             name="designation"
//                             value={formData.designation}
//                             onChange={handleChange}
//                         />
//                     </Grid.Col>
//                 </Grid>
//                 <Grid>
//                     <Grid.Col span={6}>
//                         <TextInput label="Email" name="email" placeholder="hello@example.com" type="email" value={formData.email} onChange={handleChange} required />
//                     </Grid.Col>
//                     <Grid.Col span={6}>
//                         <TextInput label="Create Password" name="password" placeholder="Create password" type="password" value={formData.password} onChange={handleChange} required />
//                     </Grid.Col>
//                 </Grid>

//                 <Grid align="center">
//                     <Grid.Col span={6}>
//                         <TextInput label="Confirm Password" name="confirmPassword" placeholder="Re-enter password" type="password" value={formData.confirmPassword} onChange={handleChange} required />
//                     </Grid.Col>
//                     <Grid.Col span={6}>
//                         <TextInput label="Joining Date" type="date" name="joiningDate" value={formData.joiningDate} onChange={handleChange} required />
//                     </Grid.Col>
//                 </Grid>


//                 {/* Document Upload Field */}
//                 <FileInput
//                     my="sm"
//                     label="Upload Docs"
//                     accept=".pdf,.doc,.docx,.jpg,.png"
//                     placeholder="Upload Document"
//                     onChange={(file) => setFormData({ ...formData, document: file })}
//                     required
//                 />


//                 {/* Warehouse Location */}
//                 <Textarea my={'sm'} label="Warehouse Address (Address Line 1)" placeholder="Enter warehouse address in Details" name="warehouseLocation" value={formData.warehouseLocation} onChange={handleChange} required />
//                 <Grid>

//                     <Grid.Col span={12}>
//                         {/* <TextInput
//                             label="Address Line 2"
//                             placeholder="Landmark, Nearby"
//                             value={formData.addressLine2}
//                             onChange={(e) => handleChange(e)}
//                             name="addressLine2"
//                         /> */}
//                         <TextInput
//                             label="Address Line 2"
//                             name="addressLine2"
//                             value={formData.addressLine2}
//                             placeholder="Landmark"
//                             onChange={handleChange}
//                         />
//                     </Grid.Col>

//                     <Grid.Col span={6}>
//                         {/* <TextInput
//                             label="City"
//                             value={formData.city}
//                             name="city"
//                             placeholder="Enter City"
//                             required
//                             onChange={(e) => handleChange('city', e.currentTarget.value)}
//                             onFocus={() => requirePinFirst()}
//                             error={pinRequiredError ? "Please enter PIN code to fetch City" : null}
//                         /> */}
//                         <TextInput
//                             label="City"
//                             name="city"
//                             value={formData.city}
//                             onChange={handleChange}
//                         />
//                     </Grid.Col>

//                     <Grid.Col span={6}>
//                         <TextInput required label="PIN Code" name="pin" value={formData.pin} placeholder="Enter Pin" maxLength={6} onChange={handleChange} onBlur={(e) => fetchLocationDetails(e.target.value)} />
//                     </Grid.Col>
//                     <Grid.Col span={6}>
//                         <TextInput required label="District" name="district" value={formData.district} placeholder="Enter District (Enter Pin First)" readOnly onFocus={() => requirePinFirst()}
//                             error={pinRequiredError ? "Please enter PIN code to fetch District" : null}
//                         />
//                     </Grid.Col>
//                     <Grid.Col span={6}>
//                         <TextInput  required label="State" name="state" value={formData.state} placeholder="Enter State (Enter Pin First)" onFocus={() => requirePinFirst()}
//                             error={pinRequiredError ? "Please enter PIN code to fetch State" : null}
//                             readOnly />
//                     </Grid.Col>
//                     <Grid.Col span={6}>
//                         <Select
//                             label="Country"
//                             data={countryOptions}
//                             value={formData.country}
//                             placeholder="Select Country"
//                             onChange={(value) => handleChange('country', value)}
//                             required
//                             onFocus={() => requirePinFirst()}
//                              error={pinRequiredError ? "Please enter PIN code to fetch Country" : null}
//                         />

//                     </Grid.Col>
//                 </Grid>
//                 <Button type="submit" mt={20}>Send Invitation</Button>
//             </form>
//         </Paper>
//     );
// };

// export default CreateWearHouseManagerForm;




import React, { useEffect, useState } from "react";
import { TextInput, Button, Container, Grid, Stack, Paper, Input, FileInput, Select, Textarea, Autocomplete } from "@mantine/core";
import { notifications } from "@mantine/notifications";


const CreateWearHouseManagerForm = ({ onClose }) => {
  const userId = localStorage.getItem("userId");
  const [warehouseOptions, setWarehouseOptions] = useState([]);
  const [isWarehouseLoading, setIsWarehouseLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    designation: "",
    email: "",
    password: "",
    confirmPassword: "",
    warehouseLocation: "",
    city: "",
    pin: "",
    state: "",
    district: "",
    joiningDate: "",
    document: null,
    addressLine1: "",
    addressLine2: "",
    country: "",
    invitedByUserId: userId, // Added this
    warehouseId: ""
  });

  const [countryOptions, setCountryOptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pinRequiredError, setPinRequiredError] = useState(false);
  const token = localStorage.getItem("authToken");
  useEffect(() => {
    const fetchWarehouses = async () => {
      setIsWarehouseLoading(true);
      try {
        const res = await fetch("http://localhost:9090/warehouse/address", {
          headers: {
            "Authorization": `Bearer ${token}`, // Add Bearer Token
            "Content-Type": "application/json"
          }
        });
        const data = await res.json();
        console.log("API Response:", data);
        const options = data.map(warehouse => ({
          label: warehouse.warehouseName,
          value: String(warehouse.id) // Convert to string
        }));
        console.log("Mapped Options:", options);
        setWarehouseOptions(options);
      } catch (error) {
        console.error("Failed to fetch warehouse data:", error);
        notifications.show({
          message: "Failed to load warehouses",
          color: "red",
        });
      } finally {
        setIsWarehouseLoading(false);
      }
    };

    fetchWarehouses();
  }, []);


  const requirePinFirst = () => {
    if (!formData.pin || formData.pin.length !== 6 || !formData.district) {
      setPinRequiredError(true);
      return true;
    }
    setPinRequiredError(false);
    return false;
  };

  const handleChange = (eOrName, value) => {
    if (typeof eOrName === "string") {
      setFormData({ ...formData, [eOrName]: value });
    } else if (eOrName && eOrName.target) {
      const { name, value, type, files } = eOrName.target;
      if (type === "file") {
        setFormData({ ...formData, [name]: files[0] });
      } else {
        setFormData({ ...formData, [name]: value });
      }
    } else {
      console.warn("handleChange called with unexpected argument:", eOrName);
    }
  };

  const fetchLocationDetails = async (pin) => {
    if (pin.length === 6) {
      setLoading(true);
      try {
        const response = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
        const data = await response.json();
        if (data[0].Status === "Success") {
          const { District, State, Pincode } = data[0].PostOffice[0];
          const countries = [...new Set(data[0].PostOffice.map(po => po.Country))];

          setCountryOptions(countries.map(country => ({ value: country, label: country })));

          setFormData((prevData) => ({
            ...prevData,
            district: District,
            state: State,
            pin: Pincode,
          }));

          setPinRequiredError(false);
        } else {
          alert("Invalid PIN Code");
        }
      } catch (error) {
        alert("Error fetching location details");
      }
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      notifications.show({
        message: "Passwords do not match!",
        color: "red",
      });
      return;
    }

    const submittedData = new FormData();

    submittedData.append("fullName", formData.fullName);
    submittedData.append("email", formData.email);
    submittedData.append("password", formData.password);
    submittedData.append("designation", formData.designation);
    submittedData.append("warehouseLocation", formData.warehouseLocation);
    submittedData.append("addressLine2", formData.addressLine2);
    submittedData.append("state", formData.state);
    submittedData.append("city", formData.city);
    submittedData.append("district", formData.district);
    submittedData.append("pinCode", formData.pin);
    submittedData.append("country", formData.country);
    submittedData.append("dateOfJoining", formData.joiningDate);
    submittedData.append("invitedByUserId", formData.invitedByUserId); // important!
    submittedData.append("warehouseId", formData.warehouseId); // Long


    if (formData.document) {
      submittedData.append("document", formData.document);
    }

    try {
      const response = await fetch("http://localhost:9090/user/invite", {
        method: "POST",
        body: submittedData,
      });

      if (response.ok) {
        const result = await response.text();
        notifications.show({
          message: result || "Invitation sent successfully!",
          color: "green",
        });
        console.log("Server Response:", result);
        onClose?.();
      } else {
        const errorText = await response.text();
        console.error("Server Error:", errorText);
        notifications.show({
          message: "Failed to send invitation. See console for details.",
          color: "red",
        });
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      notifications.show({
        message: "Error submitting form. Check console for details.",
        color: "red",
      });
    }
  };

  return (
    <Paper p="lg">

      <form onSubmit={handleSubmit}>
        <Grid>
          <Grid.Col span={6}>
            <TextInput label="Full Name" name="fullName" placeholder="Full name" value={formData.fullName} onChange={handleChange} required />
          </Grid.Col>
          {/* <Grid.Col span={6}>
            <TextInput label="Designation" name="designation" placeholder="Designation" value={formData.designation} onChange={handleChange} required />
          </Grid.Col> */}
          <Grid.Col span={6}>
            <Autocomplete
              label="Designation"
              name="designation"
              placeholder="Select designation"
              value={formData.designation}
              onChange={(value) => handleChange({ target: { name: 'designation', value } })}
              data={[
                { value: 'Warehouse Manager', label: 'Warehouse Manager' },
                { value: 'supervisor', label: 'Supervisor' },
                { value: 'Warehouse Worker', label: 'Warehouse Worker' },
                { value: 'Logistics Coordinator', label: 'Logistics Coordinator' },
                // Add more designation options as needed
              ]}
              required
            />
          </Grid.Col>
        </Grid>

        <Grid>
          <Grid.Col span={6}>
            <TextInput label="Email" name="email" type="email" placeholder="email" value={formData.email} onChange={handleChange} required />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput label="Create Password" name="password" type="password" placeholder="Create password" value={formData.password} onChange={handleChange} required />
          </Grid.Col>
        </Grid>

        <Grid>
          <Grid.Col span={6}>
            <TextInput label="Confirm Password" name="confirmPassword" type="password" placeholder="Confirm password" value={formData.confirmPassword} onChange={handleChange} required />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput label="Joining Date" type="date" name="joiningDate" placeholder="Joining Date" value={formData.joiningDate} onChange={handleChange} required />
          </Grid.Col>
        </Grid>

        <FileInput
          my="sm"
          label="Upload Document"
          accept=".pdf,.doc,.docx,.jpg,.png"
          placeholder="Upload document"
          onChange={(file) => setFormData({ ...formData, document: file })}
          required
        />

        <Textarea
          my="sm"
          label="Warehouse Address (Line 1)"
          name="warehouseLocation"
          value={formData.warehouseLocation}
          onChange={handleChange}
          placeholder="Enter warehouse address"
          required
        />

        <Grid>
          <Grid.Col span={12}>
            <TextInput
              label="Address Line 2"
              name="addressLine2"
              value={formData.addressLine2}
              onChange={handleChange}
              placeholder="Landmark"
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <TextInput
              label="City"
              name="city"
              placeholder="City"
              value={formData.city}
              onChange={handleChange}
              onFocus={() => requirePinFirst()}
              error={pinRequiredError ? "Please enter PIN code first" : null}
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <TextInput
              label="PIN Code"
              name="pin"
              value={formData.pin}
              placeholder="pin code"
              maxLength={6}
              onChange={handleChange}
              onBlur={(e) => fetchLocationDetails(e.target.value)}
              required
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <TextInput
              label="District"
              name="district"
              placeholder="district"
              value={formData.district}
              readOnly
              onFocus={() => requirePinFirst()}
              error={pinRequiredError ? "Please enter PIN code first" : null}
              required
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <TextInput
              label="State"
              name="state"
              placeholder="State"
              value={formData.state}
              readOnly
              onFocus={() => requirePinFirst()}
              error={pinRequiredError ? "Please enter PIN code first" : null}
              required
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <Select
              label="Country"
              data={countryOptions}
              value={formData.country}
              placeholder="Select country"
              onChange={(value) => handleChange("country", value)}
              onFocus={() => requirePinFirst()}
              error={pinRequiredError ? "Please enter PIN code first" : null}
              required
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <TextInput
              label="Invited By (User ID)"
              name="invitedByUserId"
              value={formData.invitedByUserId}
              onChange={handleChange}
              placeholder="Enter your User ID"
              required
              disabled
            />
          </Grid.Col>


        </Grid>
        <Grid>
          <Grid.Col span={6}>
            <Select
              label="Warehouse"
              name="warehouseId"
              data={warehouseOptions}
              value={formData.warehouseId}
              onChange={(value) => handleChange("warehouseId", value)}
              placeholder={isWarehouseLoading ? "Loading warehouses..." : "Select warehouse"}
              disabled={isWarehouseLoading || warehouseOptions.length === 0}
              required
            />
          </Grid.Col>
        </Grid>
        <Button type="submit" mt="md" loading={loading}>
          Send Invitation
        </Button>
      </form>

    </Paper>
  );
};

export default CreateWearHouseManagerForm;
