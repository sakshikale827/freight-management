// import { useState } from 'react';
// import {
//     Button,
//     Paper,
//     Text,
//     TextInput,
//     PasswordInput,
//     Anchor,
//     Group,
//     Checkbox,
//     Select,
//     Grid,
//     Box,
//     FileInput,
//     Stack
// } from '@mantine/core';
// import { useNavigate } from 'react-router-dom';

// const CarrierForm = () => {
//     const [form, setForm] = useState({
//         fullName: '',
//         email: '',
//         companyEmail: '',
//         password: '',
//         confirmPassword: '',
//         phoneNumber: '',
//         otp: '',
//         companyName: '',
//         panNumber: '',
//         cin: '',
//         tan: '',
//         gst: '',
//         vehicleType: '',
//         vehicleRegNumber: '',
//         insuranceDetails: null,
//         addressLine1: '',
//         addressLine2: '',
//         state: '',
//         district: '',
//         country: '',
//         city: '',
//         pin: '',
//         terms: false,
//     });

//     const navigate = useNavigate();
//     const [passwordMatchError, setPasswordMatchError] = useState(false);
//     const [districtOptions, setDistrictOptions] = useState([]);
//     const [countryOptions, setCountryOptions] = useState([]);
//     const [stateOptions, setStateOptions] = useState([]);
//     const [pinError, setPinError] = useState('');
//     const handleChange = (field, value) => {
//         setForm((prev) => ({ ...prev, [field]: value }));
//         // Real-time password validation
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
//                             const countries = [...new Set(data[0].PostOffice.map(po => po.Country))];
//                             const state = data[0].PostOffice[0].State;

//                             setDistrictOptions(districts.map(district => ({ value: district, label: district })));
//                             setCountryOptions(countries.map(country => ({ value: country, label: country })));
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
//                     .catch((err) => {
//                         console.error('Error fetching PIN code data:', err);
//                         setPinError('Error fetching PIN details');
//                     });
//             }
//         }
//     };

//     const handleSubmit = (event) => {
//         event.preventDefault();
//         if (form.password !== form.confirmPassword) {
//             setPasswordMatchError(true);
//             return;
//         }
//         if (!form.pin || form.pin.length !== 6) {
//             setPinError('Please enter a valid 6-digit PIN code');
//             return;
//         }
//         console.log('Form submitted:', form);
//     };

//     return (
//         <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '10px' }}>
//             <Box radius="md" p="xl" pt={0} style={{ width: '600px' }}>
//                 <form onSubmit={handleSubmit}>
//                     <Stack>
//                         <Grid mt={10}>
//                             <Grid.Col span={6}>
//                                 <TextInput label="Full Name" placeholder="Enter your full name" required onChange={(e) => handleChange('fullName', e.target.value)} />
//                             </Grid.Col>
//                             <Grid.Col span={6}>
//                                 <TextInput label="Company Name" placeholder="Enter company name" onChange={(e) => handleChange('companyName', e.target.value)} />
//                             </Grid.Col>
//                         </Grid>

//                         <Grid>
//                             {/* <Grid.Col span={6}>
//                                 <TextInput required label="Company Email" placeholder="hello@company.com" onChange={(e) => handleChange('companyEmail', e.target.value)} />
//                             </Grid.Col> */}
                             
//                             <Grid.Col span={6}>
//                                 <TextInput label="Personal Email" placeholder="hello@example.com" onChange={(e) => handleChange('email', e.target.value)} />
//                             </Grid.Col>
//                             <Grid.Col span={6}>
//                                 <TextInput type='number' label="Phone Number" value={form.phoneNumber} placeholder="Enter your phonenumber" onChange={(e) => handleChange('phoneNumber', e.currentTarget.value)} required />
//                             </Grid.Col>
//                         </Grid>
                      
//                         <Grid>
//                             {/* <Grid.Col span={6}>
//                                 <TextInput type='number' label="Phone Number" value={form.phoneNumber} placeholder="Enter your phonenumber" onChange={(e) => handleChange('phoneNumber', e.currentTarget.value)} required />
//                             </Grid.Col> */}
//                             <Grid.Col span={6}>
//                                 <TextInput required label="Company Email" placeholder="hello@company.com" onChange={(e) => handleChange('companyEmail', e.target.value)} />
//                             </Grid.Col>
//                             <Grid.Col span={6}>
//                                 <Button mt={23} >Send OTP</Button>
//                             </Grid.Col>
//                         </Grid>
//                         <Grid>
//                             <Grid.Col span={6}><TextInput type='number' label="OTP" value={form.otp} placeholder="Enter OTP" onChange={(e) => handleChange('otp', e.currentTarget.value)} required />
//                             </Grid.Col>
//                             <Grid.Col span={6}><Button mt={23}>Verify OTP</Button></Grid.Col>
//                         </Grid>
//                         <Grid>
//                             <Grid.Col span={6}>
//                                 <PasswordInput placeholder="Enter your password" label="Create Password" required onChange={(e) => handleChange('password', e.target.value)} />
//                             </Grid.Col>
//                             <Grid.Col span={6}>
//                                 <PasswordInput placeholder="Confirm your password" label="Confirm Password" value={form.confirmPassword} required onChange={(e) => handleChange('confirmPassword', e.target.value)} error={passwordMatchError} />
//                             </Grid.Col>
//                         </Grid>
//                         <Grid>
//                             <Grid.Col span={6}>
//                                 <TextInput label="PAN Number" placeholder="Enter your Pan number" required onChange={(e) => handleChange('panNumber', e.target.value)} />
//                             </Grid.Col>
//                             <Grid.Col span={6}>
//                                 <TextInput label="CIN(Corporate Identification Number)" placeholder="Enter CIN" onChange={(e) => handleChange('cin', e.target.value)} />
//                             </Grid.Col>
//                         </Grid>
//                         <Grid>
//                             <Grid.Col span={6}>
//                                 <TextInput label="TAN" placeholder="Enter TAN" onChange={(e) => handleChange('tan', e.target.value)} />
//                             </Grid.Col>
//                             <Grid.Col span={6}>
//                                 <TextInput label="GST" placeholder="Enter GST" required onChange={(e) => handleChange('gst', e.target.value)} />
//                             </Grid.Col>
//                         </Grid>
//                         {/* <Grid>
//                         <Grid.Col span={6}>
//                             <Select label="Vehicle Type" placeholder="Select vehicle type" data={['Truck', 'Van', 'Train', 'Ship', 'Plane']} onChange={(value) => handleChange('vehicleType', value)} />
//                         </Grid.Col>
//                         <Grid.Col span={6}>
//                             <TextInput label="Vehicle Registration Number" placeholder='Vehicle Registration Number' onChange={(e) => handleChange('vehicleRegNumber', e.target.value)} />
//                         </Grid.Col>
//                     </Grid> */}
//                         {/* <FileInput my={'sm'} label="Insurance Details (Upload Document)" placeholder='Upload Insurance Details' onChange={(file) => handleChange('insuranceDetails', file)} /> */}
//                         <Grid>
//                             <Grid.Col span={6}>
//                                 <TextInput label="Address Line 1" placeholder='Enter your address' required onChange={(e) => handleChange('addressLine1', e.target.value)} />
//                             </Grid.Col>
//                             <Grid.Col span={6}>
//                                 <TextInput label="Address Line 2" placeholder='Enter your address' onChange={(e) => handleChange('addressLine2', e.target.value)} />
//                             </Grid.Col>
//                         </Grid>
//                         <Grid>
//                             <Grid.Col span={6}>
//                                 <TextInput
//                                     label="City"
//                                     value={form.city}
//                                     placeholder="Enter City"
//                                     onChange={(e) => handleChange('city', e.currentTarget.value)}
//                                     required
//                                 />
//                             </Grid.Col>
//                             <Grid.Col span={6}><TextInput maxLength={6} label="PIN" type='number' value={form.pin} placeholder="Enter Pin" onChange={(e) => handleChange('pin', e.currentTarget.value)} error={pinError} required />
//                                 {/* {pinError && <Text color="red" size="sm">{pinError}</Text>} */}
//                             </Grid.Col>
//                             <Grid.Col span={6}><Select label="District" data={districtOptions} value={form.district} placeholder="Enter District" onChange={(value) => handleChange('district', value)} required /></Grid.Col>
//                             <Grid.Col span={6}><Select label="State" data={stateOptions} value={form.state} placeholder="Enter State" onChange={(value) => handleChange('state', value)} required /></Grid.Col>
//                             <Grid.Col span={6}><Select label="Country" data={countryOptions} value={form.country} placeholder="Enter Country" onChange={(value) => handleChange('country', value)} required /></Grid.Col>
//                         </Grid>
//                         <Checkbox my={'md'} label="I accept terms and conditions" checked={form.terms} onChange={(e) => handleChange('terms', e.target.checked)} required />
//                         <Button type="submit" fullWidth>Submit</Button>
//                         <Group position="apart" mt="md">
//                             <Anchor component="button" type="button" size="xs" onClick={() => navigate('/signin')}>Already have an account? Login</Anchor>
//                         </Group>
//                     </Stack>
//                 </form>
//             </Box>
//         </div>
//     );
// };

// export default CarrierForm;
import { useState } from 'react';
import {
    Button,
    Paper,
    Text,
    TextInput,
    PasswordInput,
    Anchor,
    Group,
    Checkbox,
    Select,
    Grid,
    Box,
    Stack,
    Notification,
} from '@mantine/core';
import { useNavigate } from 'react-router-dom';

const CarrierForm = () => {
    const [form, setForm] = useState({
        fullName: '',
        email: '',
        companyEmail: '',
        password: '',
        confirmPassword: '',
        phoneNumber: '',
        otp: '',
        companyName: '',
        panNumber: '',
        cin: '',
        tan: '',
        gst: '',
        addressLine1: '',
        addressLine2: '',
        state: '',
        district: '',
        country: '',
        city: '',
        pin: '',
        terms: false,
    });

    const navigate = useNavigate();
    const [passwordMatchError, setPasswordMatchError] = useState('');
    const [districtOptions, setDistrictOptions] = useState([]);
    const [countryOptions, setCountryOptions] = useState([]);
    const [stateOptions, setStateOptions] = useState([]);
    const [pinError, setPinError] = useState('');
    const [otpSent, setOtpSent] = useState(false);
    const [otpVerified, setOtpVerified] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    // Handle input changes
    const handleChange = (field, value) => {
        setForm((prev) => ({ ...prev, [field]: value }));

        if (field === 'password' || field === 'confirmPassword') {
            setPasswordMatchError(
                field === 'confirmPassword' && value && value !== form.password
                    ? "Passwords do not match"
                    : ""
            );
        }

        if (field === 'pin') {
            if (!/^\d*$/.test(value)) return;

            if (value.length > 6) {
                setPinError('PIN code must be exactly 6 digits');
                setDistrictOptions([]);
                setStateOptions([]);
                setForm((prev) => ({ ...prev, state: '', district: '' }));
                return;
            } else {
                setPinError('');
            }

            if (value.length === 6) {
                fetch(`https://api.postalpincode.in/pincode/${value}`)
                    .then((res) => res.json())
                    .then((data) => {
                        if (data[0].Status === 'Success') {
                            const districts = [...new Set(data[0].PostOffice.map(po => po.District))];
                            const countries = [...new Set(data[0].PostOffice.map(po => po.Country))];
                            const state = data[0].PostOffice[0].State;

                            setDistrictOptions(districts.map(district => ({ value: district, label: district })));
                            setCountryOptions(countries.map(country => ({ value: country, label: country })));
                            setStateOptions([{ value: state, label: state }]);
                            setForm((prev) => ({ ...prev, state, district: districts[0] || '' }));
                            setPinError('');
                        } else {
                            setPinError('Invalid PIN code or not found');
                            setDistrictOptions([]);
                            setStateOptions([]);
                            setForm((prev) => ({ ...prev, state: '', district: '' }));
                        }
                    })
                    .catch((err) => {
                        console.error('Error fetching PIN code data:', err);
                        setPinError('Error fetching PIN details');
                    });
            }
        }
    };

    // Send OTP
    const handleSendOtp = async () => {
        if (!form.companyEmail) {
            setError('Please enter a company email');
            return;
        }
        setLoading(true);
        setError('');
        try {
            const response = await fetch(`http://localhost:9090/user/send-otp?email=${form.companyEmail}`, {
                method: 'POST',
            });
            if (response.ok) {
                setOtpSent(true);
                setError('OTP sent successfully');
            } else {
                const errorData = await response.json();
                setError(errorData.message || 'Failed to send OTP');
            }
        } catch (err) {
            setError('Error sending OTP. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // Verify OTP
    const handleVerifyOtp = async () => {
        if (!form.otp) {
            setError('Please enter OTP');
            return;
        }
        setLoading(true);
        setError('');
        try {
            const response = await fetch(`http://localhost:9090/user/verify-otp?email=${form.companyEmail}&otp=${form.otp}`, {
                method: 'POST',
            });
            if (response.ok) {
                setOtpVerified(true);
                setError('OTP verified successfully');
            } else {
                const errorData = await response.json();
                setError(errorData.message || 'Invalid OTP');
            }
        } catch (err) {
            setError('Error verifying OTP. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // Handle form submission
    const handleSubmit = async (event) => {
        event.preventDefault();
        setError('');

        if (!otpVerified) {
            setError('Please verify OTP before registering');
            return;
        }

        if (form.password !== form.confirmPassword) {
            setPasswordMatchError("Passwords do not match");
            return;
        }

        if (!form.pin || form.pin.length !== 6) {
            setPinError('Please enter a valid 6-digit PIN code');
            return;
        }

        setLoading(true);
        try {
            const response = await fetch('http://localhost:9090/user/register/CARRIER', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    fullName: form.fullName,
                    email: form.companyEmail,
                    personalEmail: form.email,
                    password: form.password,
                    phone: form.phoneNumber,
                    companyName: form.companyName,
                    panNumber: form.panNumber,
                    cin: form.cin,
                    tan: form.tan,
                    gstNumber: form.gst,
                    addressLine: form.addressLine1,
                    addressLine2: form.addressLine2,
                    state: form.state,
                    district: form.district,
                    country: form.country,
                    city: form.city,
                    pinCode: form.pin,
                }),
            });

            if (response.ok) {
                navigate('/signin');
            } else {
                const errorData = await response.json();
                setError(errorData.message || 'Registration failed');
            }
        } catch (err) {
            setError('Error during registration. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '10px' }}>
            <Box radius="md" p="xl" pt={0} style={{ width: '600px' }}>
                {error && (
                    <Notification color={otpVerified || otpSent ? 'green' : 'red'} onClose={() => setError('')}>
                        {error}
                    </Notification>
                )}
                <form onSubmit={handleSubmit}>
                    <Stack>
                        <Grid mt={10}>
                            <Grid.Col span={6}>
                                <TextInput
                                    label="Full Name"
                                    placeholder="Enter your full name"
                                    value={form.fullName}
                                    onChange={(e) => handleChange('fullName', e.currentTarget.value)}
                                    required
                                />
                            </Grid.Col>
                            <Grid.Col span={6}>
                                <TextInput
                                    label="Company Name"
                                    placeholder="Enter company name"
                                    value={form.companyName}
                                    onChange={(e) => handleChange('companyName', e.currentTarget.value)}
                                    required
                                />
                            </Grid.Col>
                        </Grid>
                        <Grid>
                            <Grid.Col span={6}>
                                <TextInput
                                    label="Personal Email"
                                    placeholder="hello@example.com"
                                    value={form.email}
                                    onChange={(e) => handleChange('email', e.currentTarget.value)}
                                />
                            </Grid.Col>
                            <Grid.Col span={6}>
                                <TextInput
                                    type="number"
                                    label="Phone Number"
                                    value={form.phoneNumber}
                                    placeholder="Enter your phonenumber"
                                    onChange={(e) => handleChange('phoneNumber', e.currentTarget.value)}
                                    required
                                />
                            </Grid.Col>
                        </Grid>
                        <Grid>
                            <Grid.Col span={6}>
                                <TextInput
                                    label="Company Email"
                                    placeholder="hello@company.com"
                                    value={form.companyEmail}
                                    onChange={(e) => handleChange('companyEmail', e.currentTarget.value)}
                                    required
                                    disabled={otpVerified}
                                />
                            </Grid.Col>
                            <Grid.Col span={6}>
                                <Button
                                    mt={23}
                                    onClick={handleSendOtp}
                                    disabled={otpSent || loading}
                                    loading={loading}
                                >
                                    Send OTP
                                </Button>
                            </Grid.Col>
                        </Grid>
                        <Grid>
                            <Grid.Col span={6}>
                                <TextInput
                                    type="number"
                                    label="OTP"
                                    value={form.otp}
                                    placeholder="Enter OTP"
                                    onChange={(e) => handleChange('otp', e.currentTarget.value)}
                                    required
                                    disabled={!otpSent || otpVerified}
                                />
                            </Grid.Col>
                            <Grid.Col span={6}>
                                <Button
                                    mt={23}
                                    onClick={handleVerifyOtp}
                                    disabled={!otpSent || otpVerified || loading}
                                    loading={loading}
                                >
                                    Verify OTP
                                </Button>
                            </Grid.Col>
                        </Grid>
                        <Grid>
                            <Grid.Col span={6}>
                                <PasswordInput
                                    placeholder="Enter your password"
                                    label="Create Password"
                                    value={form.password}
                                    onChange={(e) => handleChange('password', e.currentTarget.value)}
                                    required
                                    disabled={!otpVerified}
                                />
                            </Grid.Col>
                            <Grid.Col span={6}>
                                <PasswordInput
                                    placeholder="Confirm your password"
                                    label="Confirm Password"
                                    value={form.confirmPassword}
                                    onChange={(e) => handleChange('confirmPassword', e.currentTarget.value)}
                                    error={passwordMatchError}
                                    required
                                    disabled={!otpVerified}
                                />
                            </Grid.Col>
                        </Grid>
                        <Grid>
                            <Grid.Col span={6}>
                                <TextInput
                                    label="PAN Number"
                                    placeholder="Enter your Pan number"
                                    value={form.panNumber}
                                    onChange={(e) => handleChange('panNumber', e.currentTarget.value)}
                                    required
                                    disabled={!otpVerified}
                                />
                            </Grid.Col>
                            <Grid.Col span={6}>
                                <TextInput
                                    label="CIN(Corporate Identification Number)"
                                    placeholder="Enter CIN"
                                    value={form.cin}
                                    onChange={(e) => handleChange('cin', e.currentTarget.value)}
                                    disabled={!otpVerified}
                                />
                            </Grid.Col>
                        </Grid>
                        <Grid>
                            <Grid.Col span={6}>
                                <TextInput
                                    label="TAN"
                                    placeholder="Enter TAN"
                                    value={form.tan}
                                    onChange={(e) => handleChange('tan', e.currentTarget.value)}
                                    disabled={!otpVerified}
                                />
                            </Grid.Col>
                            <Grid.Col span={6}>
                                <TextInput
                                    label="GST"
                                    placeholder="Enter GST"
                                    value={form.gst}
                                    onChange={(e) => handleChange('gst', e.currentTarget.value)}
                                    required
                                    disabled={!otpVerified}
                                />
                            </Grid.Col>
                        </Grid>
                        <Grid>
                            <Grid.Col span={6}>
                                <TextInput
                                    label="Address Line 1"
                                    placeholder="Enter your address"
                                    value={form.addressLine1}
                                    onChange={(e) => handleChange('addressLine1', e.currentTarget.value)}
                                    required
                                    disabled={!otpVerified}
                                />
                            </Grid.Col>
                            <Grid.Col span={6}>
                                <TextInput
                                    label="Address Line 2"
                                    placeholder="Enter your address"
                                    value={form.addressLine2}
                                    onChange={(e) => handleChange('addressLine2', e.currentTarget.value)}
                                    disabled={!otpVerified}
                                />
                            </Grid.Col>
                        </Grid>
                        <Grid>
                            <Grid.Col span={6}>
                                <TextInput
                                    label="City"
                                    value={form.city}
                                    placeholder="Enter City"
                                    onChange={(e) => handleChange('city', e.currentTarget.value)}
                                    required
                                    disabled={!otpVerified}
                                />
                            </Grid.Col>
                            <Grid.Col span={6}>
                                <TextInput
                                    maxLength={6}
                                    label="PIN"
                                    type="number"
                                    value={form.pin}
                                    placeholder="Enter Pin"
                                    onChange={(e) => handleChange('pin', e.currentTarget.value)}
                                    error={pinError}
                                    required
                                    disabled={!otpVerified}
                                />
                            </Grid.Col>
                            <Grid.Col span={6}>
                                <Select
                                    label="District"
                                    data={districtOptions}
                                    value={form.district}
                                    placeholder="Enter District"
                                    onChange={(value) => handleChange('district', value)}
                                    required
                                    disabled={!otpVerified}
                                />
                            </Grid.Col>
                            <Grid.Col span={6}>
                                <Select
                                    label="State"
                                    data={stateOptions}
                                    value={form.state}
                                    placeholder="Enter State"
                                    onChange={(value) => handleChange('state', value)}
                                    required
                                    disabled={!otpVerified}
                                />
                            </Grid.Col>
                            <Grid.Col span={6}>
                                <Select
                                    label="Country"
                                    data={countryOptions}
                                    value={form.country}
                                    placeholder="Enter Country"
                                    onChange={(value) => handleChange('country', value)}
                                    required
                                    disabled={!otpVerified}
                                />
                            </Grid.Col>
                        </Grid>
                        <Checkbox
                            my={'md'}
                            label="I accept terms and conditions"
                            checked={form.terms}
                            onChange={(e) => handleChange('terms', e.currentTarget.checked)}
                            required
                            disabled={!otpVerified}
                        />
                        <Button
                            type="submit"
                            fullWidth
                            disabled={!otpVerified || loading}
                            loading={loading}
                        >
                            Register
                        </Button>
                        <Group position="apart" mt="md">
                            <Anchor
                                component="button"
                                type="button"
                                size="xs"
                                onClick={() => navigate('/signin')}
                            >
                                Already have an account? Login
                            </Anchor>
                        </Group>
                    </Stack>
                </form>
            </Box>
        </div>
    );
};

export default CarrierForm;