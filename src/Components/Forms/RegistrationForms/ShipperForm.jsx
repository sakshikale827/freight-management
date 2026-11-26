
import { useState } from 'react';
import {
    Button,
    Paper,
    Stack,
    Text,
    TextInput,
    PasswordInput,
    Anchor,
    Group,
    Checkbox,
    Select,
    Grid,
    Box,
    Notification,
} from '@mantine/core';
import { useNavigate } from 'react-router-dom';

const ShipperForm = () => {
    const [form, setForm] = useState({
        fullName: '',
        companyEmail: '',
        personalEmail: '',
        password: '',
        confirmPassword: '',
        phoneNumber: '',
        otp: '',
        companyName: '',
        aadhar: '',
        panNumber: '',
        cin: '',
        tan: '',
        gstNumber: '',
        businessType: '',
        warehouseAddress: '',
        officeAddressLine1: '', // Separate field for Office Address Line 1
        officeAddressLine2: '', // Separate field for Office Address Line 2
        state: '',
        district: '',
        country: '',
        city: '',
        pin: '',
        shipmentType: '',
        terms: false,
    });
    const [passwordMatchError, setPasswordMatchError] = useState('');
    const [districtOptions, setDistrictOptions] = useState([]);
    const [countryOptions, setCountryOptions] = useState([]);
    const [stateOptions, setStateOptions] = useState([]);
    const [pinError, setPinError] = useState('');
    const [otpSent, setOtpSent] = useState(false);
    const [otpVerified, setOtpVerified] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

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
                            const state = data[0].PostOffice[0].State;
                            const countries = [...new Set(data[0].PostOffice.map(po => po.Country))];

                            setCountryOptions(countries.map(country => ({ value: country, label: country })));
                            setDistrictOptions(districts.map(district => ({ value: district, label: district })));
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
            const response = await fetch('http://localhost:9090/user/register/SHIPPER', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    fullName: form.fullName,
                    email: form.companyEmail,
                    personalEmail: form.personalEmail,
                    password: form.password,
                    phone: form.phoneNumber,
                    companyName: form.companyName,
                    aadharNumber: form.aadhar,
                    panNumber: form.panNumber,
                    cin: form.cin,
                    tan: form.tan,
                    gstNumber: form.gstNumber,
                    businessType: form.businessType,
                    addressLine:form.officeAddressLine1,
                    addressLine2:form.officeAddressLine2,
                    state: form.state,
                    district: form.district,
                    country: form.country,
                    city: form.city,
                    pinCode: form.pin,
                    preferredShipmentType: form.shipmentType,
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
                        <Select
                            mt={10}
                            label="Preferred Shipment Type"
                            placeholder="Enter Shipment Type"
                            data={['Domestic']}
                            value={form.shipmentType}
                            onChange={(value) => handleChange('shipmentType', value)}
                            required
                        />
                        <Grid>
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
                                    placeholder="Enter your company name"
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
                                    value={form.personalEmail}
                                    placeholder="hello@example.com"
                                    onChange={(e) => handleChange('personalEmail', e.currentTarget.value)}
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
                                    value={form.companyEmail}
                                    placeholder="hello@company.com"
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
                                    required
                                    onChange={(e) => handleChange('password', e.target.value)}
                                    disabled={!otpVerified}
                                />
                            </Grid.Col>
                            <Grid.Col span={6}>
                                <PasswordInput
                                    placeholder="Confirm your password"
                                    label="Confirm Password"
                                    value={form.confirmPassword}
                                    required
                                    onChange={(e) => handleChange('confirmPassword', e.target.value)}
                                    error={passwordMatchError}
                                    disabled={!otpVerified}
                                />
                            </Grid.Col>
                        </Grid>
                        <Grid>
                            <Grid.Col span={6}>
                                <TextInput
                                    type="number"
                                    label="Aadhar Number"
                                    placeholder="xxxx-xxxx-xxxx"
                                    value={form.aadhar}
                                    onChange={(e) => handleChange('aadhar', e.currentTarget.value)}
                                    disabled={!otpVerified}
                                />
                            </Grid.Col>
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
                        </Grid>
                        <Grid>
                            <Grid.Col span={6}>
                                <TextInput
                                    label="CIN(Corporate Identification Number)"
                                    placeholder="Enter CIN"
                                    value={form.cin}
                                    onChange={(e) => handleChange('cin', e.currentTarget.value)}
                                    disabled={!otpVerified}
                                />
                            </Grid.Col>
                            <Grid.Col span={6}>
                                <TextInput
                                    label="TAN"
                                    placeholder="Enter TAN"
                                    value={form.tan}
                                    onChange={(e) => handleChange('tan', e.currentTarget.value)}
                                    disabled={!otpVerified}
                                />
                            </Grid.Col>
                        </Grid>
                        <Grid>
                            <Grid.Col span={6}>
                                <TextInput
                                    required
                                    label="GST"
                                    placeholder="Enter GST"
                                    value={form.gstNumber}
                                    onChange={(e) => handleChange('gstNumber', e.currentTarget.value)}
                                    disabled={!otpVerified}
                                />
                            </Grid.Col>
                            <Grid.Col span={6}>
                                <Select
                                    label="Business Type"
                                    placeholder="Enter Business Type"
                                    data={['Manufacturer', 'Distributor', 'Retailer', 'Individual']}
                                    value={form.businessType}
                                    onChange={(value) => handleChange('businessType', value)}
                                    required
                                    disabled={!otpVerified}
                                />
                            </Grid.Col>
                        </Grid>
                        <Grid>
                            <Grid.Col span={6}>
                                <TextInput
                                    label="Office Address Line 1"
                                    placeholder="Enter Office address"
                                    value={form.officeAddressLine1} // Use officeAddressLine1
                                    onChange={(e) => handleChange('officeAddressLine1', e.currentTarget.value)}
                                    required
                                    disabled={!otpVerified}
                                />
                            </Grid.Col>
                            <Grid.Col span={6}>
                                <TextInput
                                    label="Office Address Line 2"
                                    placeholder="Enter Office address"
                                    value={form.officeAddressLine2} // Use officeAddressLine2
                                    onChange={(e) => handleChange('officeAddressLine2', e.currentTarget.value)}
                                    required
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
                            label="I accept terms and conditions"
                            checked={form.terms}
                            onChange={(e) => handleChange('terms', e.currentTarget.checked)}
                            required
                            disabled={!otpVerified}
                        />
                    </Stack>
                    <Button
                        mt="md"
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
                </form>
            </Box>
        </div>
    );
};

export default ShipperForm;