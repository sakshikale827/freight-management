// import React, { useState } from 'react';
// import {
//     Button, TextInput, PasswordInput, Select, Checkbox,
//     Box, Stack, Group, Anchor, Grid, Card, Title, Divider
// } from '@mantine/core';
// import { useNavigate } from 'react-router-dom';

// const WarehouseManagerForm = () => {
//     const navigate = useNavigate();
//     const [form, setForm] = useState({
//         fullName: '', email: '', companyName: '', phoneNumber: '',
//         otp: '', password: '', confirmPassword: '', aadhar: '', panNumber: '',
//         warehouseLocation: '', storageCapacity: '', equipmentAvailable: '',
//         addressLine1: '', addressLine2: '', state: '', district: '', pin: '',
//         terms: false,
//     });

//     const [passwordMatchError, setPasswordMatchError] = useState(false);
//     const [districtOptions, setDistrictOptions] = useState([]);
//     const [stateOptions, setStateOptions] = useState([]);
//     const [pinError, setPinError] = useState('');

//     const handleChange = (field, value) => {
//         setForm((prev) => ({ ...prev, [field]: value }));

//         if (field === 'password' || field === 'confirmPassword') {
//             setPasswordMatchError(
//                 field === 'confirmPassword' && value && value !== form.password
//                     ? "Passwords do not match"
//                     : ""
//             );
//         }

//         if (field === 'pin') {
//             if (!/^\d*$/.test(value)) return;
//             if (value.length > 6) {
//                 setPinError('PIN code must be exactly 6 digits');
//                 setDistrictOptions([]);
//                 setStateOptions([]);
//                 setForm((prev) => ({ ...prev, state: '', district: '' }));
//                 return;
//             } else {
//                 setPinError('');
//             }

//             if (value.length === 6) {
//                 fetch(`https://api.postalpincode.in/pincode/${value}`)
//                     .then((res) => res.json())
//                     .then((data) => {
//                         if (data[0].Status === 'Success') {
//                             const districts = [...new Set(data[0].PostOffice.map(po => po.District))];
//                             const state = data[0].PostOffice[0].State;

//                             setDistrictOptions(districts.map(district => ({ value: district, label: district })));
//                             setStateOptions([{ value: state, label: state }]);
//                             setForm((prev) => ({ ...prev, state, district: districts[0] || '' }));
//                             setPinError('');
//                         } else {
//                             setPinError('Invalid PIN code or not found');
//                             setDistrictOptions([]);
//                             setStateOptions([]);
//                             setForm((prev) => ({ ...prev, state: '', district: '' }));
//                         }
//                     })
//                     .catch(() => setPinError('Error fetching PIN details'));
//             }
//         }
//     };

//     const handleSubmit = (event) => {
//         event.preventDefault();
//         if (form.password !== form.confirmPassword) {
//             setPasswordMatchError("Passwords do not match");
//             return;
//         }
//         if (!form.pin || form.pin.length !== 6) {
//             setPinError('Please enter a valid 6-digit PIN code');
//             return;
//         }
//         console.log('Form submitted:', form);
//     };

//     return (
//         <Box
//             style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#f4f5f7', padding: '20px' }}
//         >
//             <Card shadow="md" radius="md" p="xl" style={{ maxWidth: '600px', width: '100%', background: '#fff' }}>
//                 <Title order={2} align="center" mb="xs" style={{ color: '#333' }}>
//                     Warehouse Manager Registration
//                 </Title>
//                 <Divider mb="md" />

//                 <form onSubmit={handleSubmit}>
//                     <Stack spacing="sm">
//                         <TextInput label="Full Name" placeholder="Enter your full name" value={form.fullName} onChange={(e) => handleChange('fullName', e.target.value)} required />

//                         <Grid>
//                             <Grid.Col span={6}>
//                                 <TextInput label="Company Email" placeholder="hello@company.com" value={form.companyName} onChange={(e) => handleChange('companyName', e.target.value)} required />
//                             </Grid.Col>
//                             <Grid.Col span={6}>
//                                 <TextInput label="Personal Email" placeholder="hello@example.com" value={form.email} onChange={(e) => handleChange('email', e.target.value)} />
//                             </Grid.Col>
//                         </Grid>

//                         <Grid>
//                             <Grid.Col span={6}>
//                                 <PasswordInput label="Password" placeholder="Enter your password" onChange={(e) => handleChange('password', e.target.value)} required />
//                             </Grid.Col>
//                             <Grid.Col span={6}>
//                                 <PasswordInput label="Confirm Password" placeholder="Confirm your password" value={form.confirmPassword} required onChange={(e) => handleChange('confirmPassword', e.target.value)} error={passwordMatchError} />
//                             </Grid.Col>
//                         </Grid>

//                         <Grid>
//                             <Grid.Col span={6}>
//                                 <TextInput label="Phone Number" type="number" placeholder="Enter your phone number" value={form.phoneNumber} onChange={(e) => handleChange('phoneNumber', e.target.value)} required />
//                             </Grid.Col>
//                             <Grid.Col span={6}>
//                                 <Button fullWidth mt={24}>Send OTP</Button>
//                             </Grid.Col>
//                         </Grid>

//                         <Grid>
//                             <Grid.Col span={6}>
//                                 <TextInput label="OTP" type="number" placeholder="Enter OTP" value={form.otp} onChange={(e) => handleChange('otp', e.target.value)} required />
//                             </Grid.Col>
//                             <Grid.Col span={6}>
//                                 <Button fullWidth mt={24}>Verify OTP</Button>
//                             </Grid.Col>
//                         </Grid>

//                         <Grid>
//                             <Grid.Col span={6}>
//                                 <TextInput label="Aadhar Number" placeholder="xxxx-xxxx-xxxx" value={form.aadhar} onChange={(e) => handleChange('aadhar', e.target.value)} />
//                             </Grid.Col>
//                             <Grid.Col span={6}>
//                                 <TextInput label="PAN Number" placeholder="Enter your PAN number" value={form.panNumber} onChange={(e) => handleChange('panNumber', e.target.value)} required />
//                             </Grid.Col>
//                         </Grid>

                        

//                         <Checkbox label="I accept terms and conditions" checked={form.terms} onChange={(e) => handleChange('terms', e.currentTarget.checked)} required />

//                         <Button type="submit" fullWidth mt="md" color="blue">Register</Button>

//                         <Group position="center" mt="md">
//                             <Anchor component="button" size="sm" onClick={() => navigate('/signin')}>
//                                 Already have an account? Login
//                             </Anchor>
//                         </Group>
//                     </Stack>
//                 </form>
//             </Card>
//         </Box>
//     );
// };

// export default WarehouseManagerForm;


// import React, { useState } from 'react';
// import {
//     Button, TextInput, PasswordInput, Select, Checkbox,
//     Box, Stack, Group, Anchor, Grid, Card, Title, Divider
// } from '@mantine/core';
// import { useNavigate } from 'react-router-dom';

// const WarehouseManagerForm = () => {
//     const navigate = useNavigate();
//     const [form, setForm] = useState({
//         fullName: '', email: '', companyName: '', phoneNumber: '',
//         otp: '', password: '', confirmPassword: '', aadhar: '', panNumber: '',
//         warehouseLocation: '', storageCapacity: '', equipmentAvailable: '',
//         addressLine1: '', addressLine2: '', city: '', pin: '', district: '',
//         state: '', country: '', terms: false,
//     });

//     const [passwordMatchError, setPasswordMatchError] = useState(false);
//     const [districtOptions, setDistrictOptions] = useState([]);
//     const [stateOptions, setStateOptions] = useState([]);
//     const [pinError, setPinError] = useState('');

//     const handleChange = (field, value) => {
//         setForm((prev) => ({ ...prev, [field]: value }));

//         if (field === 'password' || field === 'confirmPassword') {
//             setPasswordMatchError(
//                 field === 'confirmPassword' && value && value !== form.password
//                     ? "Passwords do not match"
//                     : ""
//             );
//         }

//         if (field === 'pin') {
//             if (!/^\d*$/.test(value)) return;
//             if (value.length > 6) {
//                 setPinError('PIN code must be exactly 6 digits');
//                 setDistrictOptions([]);
//                 setStateOptions([]);
//                 setForm((prev) => ({ ...prev, state: '', district: '' }));
//                 return;
//             } else {
//                 setPinError('');
//             }

//             if (value.length === 6) {
//                 fetch(`https://api.postalpincode.in/pincode/${value}`)
//                     .then((res) => res.json())
//                     .then((data) => {
//                         if (data[0].Status === 'Success') {
//                             const districts = [...new Set(data[0].PostOffice.map(po => po.District))];
//                             const state = data[0].PostOffice[0].State;

//                             setDistrictOptions(districts.map(district => ({ value: district, label: district })));
//                             setStateOptions([{ value: state, label: state }]);
//                             setForm((prev) => ({ ...prev, state, district: districts[0] || '' }));
//                             setPinError('');
//                         } else {
//                             setPinError('Invalid PIN code or not found');
//                             setDistrictOptions([]);
//                             setStateOptions([]);
//                             setForm((prev) => ({ ...prev, state: '', district: '' }));
//                         }
//                     })
//                     .catch(() => setPinError('Error fetching PIN details'));
//             }
//         }
//     };

//     const handleSubmit = (event) => {
//         event.preventDefault();
//         if (form.password !== form.confirmPassword) {
//             setPasswordMatchError("Passwords do not match");
//             return;
//         }
//         if (!form.pin || form.pin.length !== 6) {
//             setPinError('Please enter a valid 6-digit PIN code');
//             return;
//         }
//         console.log('Form submitted:', form);
//         navigate('/signin')
//     };

//     return (
//         <Box
//             style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh',  padding: '20px' }}
//         >
//             <Card shadow="md" radius="md" p="xl" style={{ maxWidth: '600px', width: '100%' }}>
//                 <Title order={2} align="center" mb="xs" >
//                     Warehouse Manager Registration
//                 </Title>
//                 <Divider mb="md" />

//                 <form onSubmit={handleSubmit}>
//                     <Stack spacing="sm">
//                         <TextInput label="Full Name" placeholder="Enter your full name" value={form.fullName} onChange={(e) => handleChange('fullName', e.target.value)} required />

//                         <Grid>
//                             <Grid.Col span={6}>
//                                 <TextInput label="Company Email" placeholder="hello@company.com" value={form.companyName} onChange={(e) => handleChange('companyName', e.target.value)} required />
//                             </Grid.Col>
//                             <Grid.Col span={6}>
//                                 <TextInput label="Personal Email" placeholder="hello@example.com" value={form.email} onChange={(e) => handleChange('email', e.target.value)} />
//                             </Grid.Col>
//                         </Grid>

//                         <Grid>
//                             <Grid.Col span={6}>
//                                 <PasswordInput label="Password" placeholder="Enter your password" onChange={(e) => handleChange('password', e.target.value)} required />
//                             </Grid.Col>
//                             <Grid.Col span={6}>
//                                 <PasswordInput label="Confirm Password" placeholder="Confirm your password" value={form.confirmPassword} required onChange={(e) => handleChange('confirmPassword', e.target.value)} error={passwordMatchError} />
//                             </Grid.Col>
//                         </Grid>

//                         <Grid>
//                             <Grid.Col span={6}>
//                                 <TextInput label="Phone Number" type="number" placeholder="Enter your phone number" value={form.phoneNumber} onChange={(e) => handleChange('phoneNumber', e.target.value)} required />
//                             </Grid.Col>
//                             <Grid.Col span={6}>
//                                 <Button fullWidth mt={24}>Send OTP</Button>
//                             </Grid.Col>
//                         </Grid>

//                         <Grid>
//                             <Grid.Col span={6}>
//                                 <TextInput label="OTP" type="number" placeholder="Enter OTP" value={form.otp} onChange={(e) => handleChange('otp', e.target.value)} required />
//                             </Grid.Col>
//                             <Grid.Col span={6}>
//                                 <Button fullWidth mt={24}>Verify OTP</Button>
//                             </Grid.Col>
//                         </Grid>

//                         <Grid>
//                             <Grid.Col span={6}>
//                                 <TextInput label="Aadhar Number" placeholder="xxxx-xxxx-xxxx" value={form.aadhar} onChange={(e) => handleChange('aadhar', e.target.value)} />
//                             </Grid.Col>
//                             <Grid.Col span={6}>
//                                 <TextInput label="PAN Number" placeholder="Enter your PAN number" value={form.panNumber} onChange={(e) => handleChange('panNumber', e.target.value)} required />
//                             </Grid.Col>
//                         </Grid>

//                         {/* Address Line 1 & Address Line 2 in one grid */}
//                         <Grid>
//                             <Grid.Col span={6}>
//                                 <TextInput label="Address Line 1" placeholder="Street, Area" value={form.addressLine1} onChange={(e) => handleChange('addressLine1', e.target.value)} required />
//                             </Grid.Col>
//                             <Grid.Col span={6}>
//                                 <TextInput label="Address Line 2" placeholder="Landmark, Nearby" value={form.addressLine2} onChange={(e) => handleChange('addressLine2', e.target.value)} />
//                             </Grid.Col>
//                         </Grid>

//                         {/* City, PIN, District in one grid */}
//                         <Grid>
//                             <Grid.Col span={4}>
//                                 <TextInput label="City" placeholder="Enter your city" value={form.city} onChange={(e) => handleChange('city', e.target.value)} required />
//                             </Grid.Col>
//                             <Grid.Col span={4}>
//                                 <TextInput label="PIN Code" placeholder="Enter PIN" value={form.pin} onChange={(e) => handleChange('pin', e.target.value)} error={pinError} required />
//                             </Grid.Col>
//                             <Grid.Col span={4}>
//                                 <Select label="District" data={districtOptions} value={form.district} onChange={(value) => handleChange('district', value)} required />
//                             </Grid.Col>
//                         </Grid>

//                         {/* State and Country in one grid */}
//                         <Grid>
//                             <Grid.Col span={6}>
//                                 <Select label="State" data={stateOptions} value={form.state} onChange={(value) => handleChange('state', value)} required />
//                             </Grid.Col>
//                             <Grid.Col span={6}>
//                                 <TextInput label="Country" placeholder="Enter country" value={form.country} onChange={(e) => handleChange('country', e.target.value)} required />
//                             </Grid.Col>
//                         </Grid>

//                         <Checkbox label="I accept terms and conditions" checked={form.terms} onChange={(e) => handleChange('terms', e.currentTarget.checked)} required />

//                         <Button type="submit" fullWidth mt="md">Register</Button>
//                     </Stack>
//                 </form>
//             </Card>
//         </Box>
//     );
// };

// export default WarehouseManagerForm;



import React, { useState, useEffect } from 'react';
import {
  Button, TextInput, PasswordInput, Select, Checkbox,
  Box, Stack, Grid, Card, Title, Divider
} from '@mantine/core';
import { useNavigate, useLocation } from 'react-router-dom';
import { notifications } from '@mantine/notifications';


const WarehouseManagerForm = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({
    fullName: '', email: '', companyName: '', phoneNumber: '',
    otp: '', password: '', confirmPassword: '', aadhar: '', panNumber: '',
    warehouseLocation: '', storageCapacity: '', equipmentAvailable: '',
    addressLine1: '', addressLine2: '', city: '', pin: '', district: '',
    state: '', country: '', terms: false,
  });

  const [passwordMatchError, setPasswordMatchError] = useState('');
  const [districtOptions, setDistrictOptions] = useState([]);
  const [stateOptions, setStateOptions] = useState([]);
  const [pinError, setPinError] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [phoneError, setPhoneError] = useState('');

  useEffect(() => {
    const token = new URLSearchParams(location.search).get('token');
    if (token) {
      fetch(`http://localhost:9090/user/verify?token=${token}`)
        .then(res => res.json())
        .then(data => {
            console.log("✅ Fetched data:", data);
          setForm(prev => ({
            ...prev,
            fullName: data.fullName || '',
            email: data.email || '',
            district: data.district || '',
            warehouseLocation: data.warehouseLocation || '',
            state: data.state || '',
            pin: data.pinCode || '',
            city: data.city || '',
          country: data.country || '',
          addressLine2: data.addressLine2 || ''
          }));

          if (data.pinCode && data.pinCode.length === 6) {
            fetch(`https://api.postalpincode.in/pincode/${data.pinCode}`)
              .then(res => res.json())
              .then(dataPin => {
                if (dataPin[0].Status === 'Success') {
                  const districts = [...new Set(dataPin[0].PostOffice.map(po => po.District))];
                  const stateName = dataPin[0].PostOffice[0].State;
                  setDistrictOptions(districts.map(district => ({ value: district, label: district })));
                  setStateOptions([{ value: stateName, label: stateName }]);
                }
              })
              .catch(error => console.error('PIN Fetch Error:', error));
          }
        })
        .catch(error => console.error('Token Verification Error:', error));
    }
  }, [location.search]);

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));

    if (field === 'password' || field === 'confirmPassword') {
      if (form.password && value && field === 'confirmPassword') {
        setPasswordMatchError(form.password !== value ? "Passwords do not match" : "");
      }
    }

    if (field === 'phoneNumber') {
      const onlyDigits = value.replace(/\D/g, ''); // Remove non-digits
      if (onlyDigits.length <= 10) {
        setForm(prev => ({ ...prev, phoneNumber: onlyDigits }));
      }
      const isValid = /^\d{10}$/.test(onlyDigits);
      setPhoneError(isValid ? '' : 'Phone number must be exactly 10 digits');
      return;
    }
   
    if (field === 'pin') {
      if (!/^\d*$/.test(value)) return;
      if (value.length > 6) {
        setPinError('PIN code must be exactly 6 digits');
        setDistrictOptions([]);
        setStateOptions([]);
        setForm(prev => ({ ...prev, state: '', district: '' }));
        return;
      } else {
        setPinError('');
      }

      if (value.length === 6) {
        fetch(`https://api.postalpincode.in/pincode/${value}`)
          .then(res => res.json())
          .then(data => {
            if (data[0].Status === 'Success') {
              const districts = [...new Set(data[0].PostOffice.map(po => po.District))];
              const stateName = data[0].PostOffice[0].State;
              setDistrictOptions(districts.map(district => ({ value: district, label: district })));
              setStateOptions([{ value: stateName, label: stateName }]);
              setForm(prev => ({ ...prev, state: stateName, district: districts[0] || '' }));
            } else {
              setPinError('Invalid PIN code');
            }
          })
          .catch(() => setPinError('Error fetching PIN details'));
      }
    }
  };

  const sendOtp = () => {
    if (!form.email) {
      notifications.show({
        title: "Missing Email",
        message: "Please enter email first.",
        color: "orange",
      });      
      return;
    }
    fetch(`http://localhost:9090/user/send-otp?email=${form.email}`, {
      method: 'POST',
    })
      .then(res => res.text())
      .then(message => {
        notifications.show({
          title: 'OTP Sent',
          message,
          color: 'blue',
        });
        setOtpSent(true);
      })
      .catch(err => {
        console.error('Send OTP Error:', err);
        notifications.show({
          title: 'Error',
          message: 'Failed to send OTP',
          color: 'red',
        });
      });
  };

  const verifyOtp = () => {
    if (!form.email || !form.otp) {
      alert("Please enter both email and OTP");
      return;
    }
    fetch(`http://localhost:9090/user/verify-otp?email=${form.email}&otp=${form.otp}`, {
      method: 'POST',
    })
      .then(res => res.text())
      .then(message => {
        notifications.show({
          title: 'Success',
          message: message,
          color: 'green',
        });
        setOtpVerified(true);
      })
      .catch(err => {
        console.error('Verify OTP Error:', err);
        notifications.show({
          title: 'Error',
          message: 'Failed to verify OTP',
          color: 'red',
        });
      });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  
    if (form.password !== form.confirmPassword) {
      setPasswordMatchError('Passwords do not match');
      return;
    }
  
    if (!form.pin || form.pin.length !== 6) {
      setPinError('Please enter a valid 6-digit PIN code');
      return;
    }
  
    if (!otpVerified) {
      notifications.show({
        message: 'verify OTP',
        color: 'red',
      });
      return;
    }
  
    const requestBody = {
      fullName: form.fullName,
      email: form.email,
      phone: form.phoneNumber,
      password: form.password,
      aadharNumber: form.aadhar,
      panNumber: form.panNumber,
      designation: "", // static as per provided example
      addressLine: form.addressLine1,
      addressLine2: form.addressLine2,
      city: form.city,
      district: form.district,
      state: form.state,
      country: form.country,
      pinCode: form.pin,
      companyName: form.companyName,
      personalEmail: form.email,
      gstNumber: "", // dummy/static unless added to form
      cin: "",       // dummy/static unless added to form
      tan: "",        // dummy/static unless added to form
      shipperId: "",            // static or fetched from context/session
    };
  
    fetch('http://localhost:9090/user/register/warehouse_manager', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    })
      .then(res => {
        if (!res.ok) throw new Error('Failed to register');
        return res.json();
      })
      .then(data => {
        notifications.show({
          title: 'Success',
          message: 'Warehouse Manager Registered Successfully',
          color: 'green',
        });
        console.log('✅ Response:', data);
        navigate('/signin');
      })
      .catch(err => {
        console.error('❌ Registration Error:', err);
        notifications.show({
          title: 'Registration Failed',
          message: 'Error during registration',
          color: 'red',
        });
      });
  };
  
  return (
    <Box style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', padding: '20px' }}>
      <Card shadow="md" radius="md" p="xl" style={{ maxWidth: '600px', width: '100%' }}>
        <Title order={2} align="center" mb="xs">
          Warehouse Manager Registration
        </Title>
        <Divider mb="md" />

        <form onSubmit={handleSubmit}>
          <Stack spacing="sm">
            <TextInput label="Full Name" placeholder="Enter your full name" value={form.fullName} onChange={(e) => handleChange('fullName', e.target.value)} required />

            <Grid>
              <Grid.Col span={6}>
                <TextInput label="Company Name" placeholder="Your company" value={form.companyName} onChange={(e) => handleChange('companyName', e.target.value)} required />
              </Grid.Col>
              <Grid.Col span={6}>
               {/* <TextInput label="Phone Number" type="number" placeholder="Enter your phone" value={form.phoneNumber} onChange={(e) => handleChange('phoneNumber', e.target.value)}  error={phoneError} required /> */}
                <TextInput
                  label="Phone Number"
                  type="text"
                  placeholder="Enter your phone"
                  value={form.phoneNumber}
                  onChange={(e) => handleChange('phoneNumber', e.target.value)}
                  error={phoneError}
                  maxLength={10}
                  required
                />

              </Grid.Col>
            </Grid>

            <Grid>
              <Grid.Col span={6}>
                <PasswordInput label="Password" placeholder="Password" value={form.password} onChange={(e) => handleChange('password', e.target.value)} required />
              </Grid.Col>
              <Grid.Col span={6}>
                <PasswordInput label="Confirm Password" placeholder="Confirm Password" value={form.confirmPassword} onChange={(e) => handleChange('confirmPassword', e.target.value)} error={passwordMatchError} required />
              </Grid.Col>
            </Grid>

            <Grid>
              <Grid.Col span={6}>
                <TextInput label="Personal Email" placeholder="hello@example.com" value={form.email} onChange={(e) => handleChange('email', e.target.value)} />
              </Grid.Col>
              <Grid.Col span={6}>
                <Button fullWidth mt={24} onClick={sendOtp}>Send OTP (Email)</Button>
              </Grid.Col>
            </Grid>

            <Grid>
              <Grid.Col span={6}>
                <TextInput label="OTP" type="number" placeholder="Enter OTP" value={form.otp} onChange={(e) => handleChange('otp', e.target.value)} required />
              </Grid.Col>
              <Grid.Col span={6}>
                <Button fullWidth mt={24} onClick={verifyOtp}>Verify OTP</Button>
              </Grid.Col>
            </Grid>

            <Grid>
              <Grid.Col span={6}>
                <TextInput label="Aadhar Number" placeholder="xxxx-xxxx-xxxx" value={form.aadhar} onChange={(e) => handleChange('aadhar', e.target.value)} />
              </Grid.Col>
              <Grid.Col span={6}>
                <TextInput label="PAN Number" placeholder="ABCDE1234F" value={form.panNumber} onChange={(e) => handleChange('panNumber', e.target.value)} required />
              </Grid.Col>
            </Grid>

            <Grid>
              <Grid.Col span={6}>
                <TextInput label="Address Line 1" placeholder="Street, Area" value={form.addressLine1} onChange={(e) => handleChange('addressLine1', e.target.value)} required />
              </Grid.Col>
              <Grid.Col span={6}>
                <TextInput label="Address Line 2" placeholder="Landmark" value={form.addressLine2} onChange={(e) => handleChange('addressLine2', e.target.value)} />
              </Grid.Col>
            </Grid>

            <Grid>
              <Grid.Col span={4}>
                <TextInput label="City" placeholder="City" value={form.city} onChange={(e) => handleChange('city', e.target.value)} required />
              </Grid.Col>
              <Grid.Col span={4}>
                <TextInput label="PIN Code" placeholder="6-digit PIN" value={form.pin} onChange={(e) => handleChange('pin', e.target.value)} error={pinError} required />
              </Grid.Col>
              <Grid.Col span={4}>
                <Select label="District" placeholder="District" data={districtOptions} value={form.district} onChange={(value) => handleChange('district', value)} required />
              </Grid.Col>
            </Grid>

            <Grid>
              <Grid.Col span={6}>
                <Select label="State" placeholder="State" data={stateOptions} value={form.state} onChange={(value) => handleChange('state', value)} required />
              </Grid.Col>
              <Grid.Col span={6}>
                <TextInput label="Country" placeholder="Country" value={form.country} onChange={(e) => handleChange('country', e.target.value)} required />
              </Grid.Col>
            </Grid>

            <Checkbox label="I accept terms and conditions" checked={form.terms} onChange={(e) => handleChange('terms', e.currentTarget.checked)} required />

            <Button type="submit" fullWidth mt="md">Register</Button>
          </Stack>
        </form>
      </Card>
    </Box>
  );
};

export default WarehouseManagerForm;





// import React, { useState, useEffect } from 'react';
// import {
//   Button, TextInput, PasswordInput, Select, Checkbox,
//   Box, Stack, Grid, Card, Title, Divider
// } from '@mantine/core';
// import { useNavigate, useLocation } from 'react-router-dom';

// const WarehouseManagerForm = () => {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const [form, setForm] = useState({
//     fullName: '', email: '', personalEmail: '', companyName: '',
//     phone: '', password: '', confirmPassword: '', aadharNumber: '',
//     panNumber: '', designation: '', addressLine: '',
//     addressLine2: '', city: '', pinCode: '', district: '', state: '',
//     country: '', gstNumber: '', cin: '', tan: '', shipperId: 1,
//     otp: '', terms: true
//   });

//   const [passwordMatchError, setPasswordMatchError] = useState('');
//   const [districtOptions, setDistrictOptions] = useState([]);
//   const [stateOptions, setStateOptions] = useState([]);
//   const [pinError, setPinError] = useState('');
//   const [otpSent, setOtpSent] = useState(false);
//   const [otpVerified, setOtpVerified] = useState(false);

 
//   useEffect(() => {
//     const token = new URLSearchParams(location.search).get('token');
//     if (token) {
//       fetch(`http://localhost:9090/user/verify?token=${token}`)
//         .then(res => res.json())
//         .then(data => {
//           console.log("✅ Data fetched:", data);
  
//           setForm(prev => ({
//             ...prev,
//             fullName: data.fullName || '',
//             email: data.email || '',
//             addressLine: data.addressLine || '',
//             addressLine2: data.addressLine2 || '',
//             city: data.city || '',
//             district: data.district || '',
//             state: data.state || '',
//             country: data.country || '',
//             pinCode: data.pinCode || '',
//             warehouseLocation: data.warehouseLocation || '',
//             designation: data.designation || 'emp',
//             shipperId: data.invitedByUserId || 1, // 👈 important
//           }));
  
//           if (data.pinCode && data.pinCode.length === 6) {
//             fetch(`https://api.postalpincode.in/pincode/${data.pinCode}`)
//               .then(res => res.json())
//               .then(dataPin => {
//                 if (dataPin[0].Status === 'Success') {
//                   const districts = [...new Set(dataPin[0].PostOffice.map(po => po.District))];
//                   const stateName = dataPin[0].PostOffice[0].State;
//                   setDistrictOptions(districts.map(district => ({ value: district, label: district })));
//                   setStateOptions([{ value: stateName, label: stateName }]);
//                 }
//               })
//               .catch(error => console.error('PIN Fetch Error:', error));
//           }
//         })
//         .catch(error => console.error('Token Verification Error:', error));
//     }
//   }, [location.search]);
  


//   const handleChange = (field, value) => {
//     setForm(prev => ({ ...prev, [field]: value }));

//     if (field === 'password' || field === 'confirmPassword') {
//       if (form.password && value && field === 'confirmPassword') {
//         setPasswordMatchError(form.password !== value ? "Passwords do not match" : "");
//       }
//     }

//     if (field === 'pinCode') {
//       if (!/^\d*$/.test(value)) return;
//       if (value.length > 6) {
//         setPinError('PIN code must be exactly 6 digits');
//         setDistrictOptions([]);
//         setStateOptions([]);
//         setForm(prev => ({ ...prev, state: '', district: '' }));
//         return;
//       } else {
//         setPinError('');
//       }

//       if (value.length === 6) {
//         fetch(`https://api.postalpincode.in/pincode/${value}`)
//           .then(res => res.json())
//           .then(data => {
//             if (data[0].Status === 'Success') {
//               const districts = [...new Set(data[0].PostOffice.map(po => po.District))];
//               const stateName = data[0].PostOffice[0].State;
//               setDistrictOptions(districts.map(district => ({ value: district, label: district })));
//               setStateOptions([{ value: stateName, label: stateName }]);
//               setForm(prev => ({ ...prev, state: stateName, district: districts[0] || '' }));
//             } else {
//               setPinError('Invalid PIN code');
//             }
//           })
//           .catch(() => setPinError('Error fetching PIN details'));
//       }
//     }
//   };

//   const sendOtp = () => {
//     if (!form.personalEmail) {
//       alert("Please enter email first");
//       return;
//     }
//     fetch(`http://localhost:9090/user/send-otp?email=${form.personalEmail}`, {
//       method: 'POST',
//     })
//       .then(res => res.text())
//       .then(message => {
//         alert(message);
//         setOtpSent(true);
//       })
//       .catch(err => {
//         console.error('Send OTP Error:', err);
//         alert('Failed to send OTP');
//       });
//   };

//   const verifyOtp = () => {
//     if (!form.personalEmail || !form.otp) {
//       alert("Please enter both email and OTP");
//       return;
//     }
//     fetch(`http://localhost:9090/user/verify-otp?email=${form.personalEmail}&otp=${form.otp}`, {
//       method: 'POST',
//     })
//       .then(res => res.text())
//       .then(message => {
//         alert(message);
//         setOtpVerified(true);
//       })
//       .catch(err => {
//         console.error('Verify OTP Error:', err);
//         alert('Failed to verify OTP');
//       });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (form.password !== form.confirmPassword) {
//       setPasswordMatchError('Passwords do not match');
//       return;
//     }
//     if (!form.pinCode || form.pinCode.length !== 6) {
//       setPinError('Please enter a valid 6-digit PIN code');
//       return;
//     }
//     if (!otpVerified) {
//       alert("Please verify OTP first");
//       return;
//     }

//     const payload = {
//       fullName: form.fullName,
//       email: form.email,
//       phone: form.phone,
//       password: form.password,
//       aadharNumber: form.aadharNumber,
//       panNumber: form.panNumber,
//       designation: form.designation,
//       address: {
//         state: form.state,
//         district: form.district,
//         pinCode: form.pinCode
//       },
//       companyName: form.companyName,
//       personalEmail: form.personalEmail,
//       gstNumber: form.gstNumber,
//       cin: form.cin,
//       tan: form.tan,
//       shipperId: form.shipperId, // ✅ ensure shipperId is sent
//     };    
    

//     fetch('http://localhost:9090/user/register/warehouse_manager', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(payload),
//     })
//       .then(res => {
//         if (!res.ok) throw new Error('Registration failed');
//         return res.json();
//       })
//       .then(data => {
//         console.log('Registration successful:', data);
//         alert('Registration Successful');
//         navigate('/signin');
//       })
//       .catch(error => {
//         console.error('Registration error:', error);
//         alert('Registration failed: ' + error.message);
//       });
     

//   };

//   return (
//     <Box style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', padding: '20px' }}>
//       <Card shadow="md" radius="md" p="xl" style={{ maxWidth: '700px', width: '100%' }}>
//         <Title order={2} align="center" mb="xs">Warehouse Manager Registration</Title>
//         <Divider mb="md" />

//         <form onSubmit={handleSubmit}>
//           <Stack spacing="sm">
//             {/* <TextInput label="Full Name" placeholder="Enter your full name" value={form.fullName} onChange={(e) => handleChange('fullName', e.target.value)} required /> */}
//             <Grid>
//               <Grid.Col span={6}>
//                 <TextInput label="Full Name" placeholder="Enter your full name" value={form.fullName} onChange={(e) => handleChange('fullName', e.target.value)} required />
//               </Grid.Col>
//               <Grid.Col span={6}>
//                 <TextInput label="Email" placeholder="Email" value={form.email} onChange={(e) => handleChange('email', e.target.value)} />
//               </Grid.Col>
//             </Grid>

//             <Grid>
//               <Grid.Col span={6}>
//                 <TextInput label="Company Name" placeholder="Your company" value={form.companyName} onChange={(e) => handleChange('companyName', e.target.value)} required />
//               </Grid.Col>
//               <Grid.Col span={6}>
//                 <TextInput label="Phone Number" placeholder="Enter your phone" value={form.phone} onChange={(e) => handleChange('phone', e.target.value)} required />
//               </Grid.Col>
//             </Grid>

//             <Grid>
//               <Grid.Col span={6}>
//                 <PasswordInput label="Password" placeholder="Password" value={form.password} onChange={(e) => handleChange('password', e.target.value)} required />
//               </Grid.Col>
//               <Grid.Col span={6}>
//                 <PasswordInput label="Confirm Password" placeholder="Confirm Password" value={form.confirmPassword} onChange={(e) => handleChange('confirmPassword', e.target.value)} error={passwordMatchError} required />
//               </Grid.Col>
//             </Grid>

//             <Grid>
//             <Grid.Col span={6}>
//                 <TextInput label="Personal Email" placeholder="Personal Email" value={form.personalEmail} onChange={(e) => handleChange('personalEmail', e.target.value)} />
//               </Grid.Col>
//               <Grid.Col span={6}>
//                 <Button fullWidth mt={24} onClick={sendOtp}>Send OTP (Email)</Button>
//               </Grid.Col>
//             </Grid>

//             <Grid>
//               <Grid.Col span={6}>
//                 <TextInput label="OTP" placeholder="Enter OTP" value={form.otp} onChange={(e) => handleChange('otp', e.target.value)} required />
//               </Grid.Col>
//               <Grid.Col span={6}>
//                 <Button fullWidth mt={24} onClick={verifyOtp}>Verify OTP</Button>
//               </Grid.Col>
//             </Grid>

//             <Grid>
//               <Grid.Col span={6}>
//                 <TextInput label="Aadhar Number" placeholder="xxxx-xxxx-xxxx" value={form.aadharNumber} onChange={(e) => handleChange('aadharNumber', e.target.value)} />
//               </Grid.Col>
//               <Grid.Col span={6}>
//                 <TextInput label="PAN Number" placeholder="ABCDE1234F" value={form.panNumber} onChange={(e) => handleChange('panNumber', e.target.value)} required />
//               </Grid.Col>
//             </Grid>

//             <Grid>
//               <Grid.Col span={6}>
//                 <TextInput label="Address Line 1" placeholder="Street, Area" value={form.addressLine} onChange={(e) => handleChange('addressLine', e.target.value)} required />
//               </Grid.Col>
//               <Grid.Col span={6}>
//                 <TextInput label="Address Line 2" placeholder="Landmark" value={form.addressLine2} onChange={(e) => handleChange('addressLine2', e.target.value)} />
//               </Grid.Col>
//             </Grid>

//             <Grid>
//               <Grid.Col span={4}>
//                 <TextInput label="City" placeholder="City" value={form.city} onChange={(e) => handleChange('city', e.target.value)} required />
//               </Grid.Col>
//               <Grid.Col span={4}>
//                 <TextInput label="PIN Code" placeholder="6-digit PIN" value={form.pinCode} onChange={(e) => handleChange('pinCode', e.target.value)} error={pinError} required />
//               </Grid.Col>
//               <Grid.Col span={4}>
//                 <Select label="District" data={districtOptions} value={form.district} onChange={(value) => handleChange('district', value)} required />
//               </Grid.Col>
//             </Grid>

//             <Grid>
//               <Grid.Col span={6}>
//                 <Select label="State" data={stateOptions} value={form.state} onChange={(value) => handleChange('state', value)} required />
//               </Grid.Col>
//               <Grid.Col span={6}>
//                 <TextInput label="Country" placeholder="Country" value={form.country} onChange={(e) => handleChange('country', e.target.value)} required />
//               </Grid.Col>
//             </Grid>

//             <Checkbox label="I accept terms and conditions" checked={form.terms} onChange={(e) => handleChange('terms', e.currentTarget.checked)} required />

//             <Button type="submit" fullWidth mt="md">Register</Button>
//           </Stack>
//         </form>
//       </Card>
//     </Box>
//   );
// };

// export default WarehouseManagerForm;

