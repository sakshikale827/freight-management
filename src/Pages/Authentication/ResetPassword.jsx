import React, { useState } from 'react';
import {
  Container,
  Paper,
  PasswordInput,
  Title,
  Text,
  Button,
  Anchor,
  Stack,
  Center,
  Box,
} from '@mantine/core';
import { useNavigate, useLocation } from 'react-router-dom';

const ResetPassword = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Assume email and OTP are passed via location.state from ForgotPassword
  const { email = '', otp = '' } = location.state || {};

  const handleResetPassword = async () => {
    setError('');
    setLoading(true);

    // Basic password validation
    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters long');
      setLoading(false);
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:9090/user/change-password?email=${encodeURIComponent(email)}&otp=${encodeURIComponent(otp)}&newPassword=${encodeURIComponent(newPassword)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      if (!response.ok) {
        throw new Error('Failed to reset password. Please try again.');
      }

      // On success, navigate to sign-in page
      navigate('/signin');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#f1f3f5',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
      }}
    >
      <Container style={{ width: '520px', maxWidth: '100%' }}>
        <Paper radius="md" p="xl" withBorder shadow="md" bg="white">
          <Stack spacing="sm">
            <Center>
              <Title order={2}>Reset Password</Title>
            </Center>

            <Text size="sm" color="dimmed" align="center">
              Set a new password for your account.
            </Text>

            <PasswordInput
              label="New Password"
              placeholder="Enter your new password"
              radius="sm"
              size="md"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.currentTarget.value)}
            />

            <PasswordInput
              label="Confirm Password"
              placeholder="Repeat your new password"
              radius="sm"
              size="md"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.currentTarget.value)}
            />

            {error && (
              <Text color="red" size="xs" style={{ marginTop: 5 }}>
                {error}
              </Text>
            )}

            <Button
              mt="md"
              radius="sm"
              size="md"
              variant="gradient"
              gradient={{ from: 'indigo', to: 'cyan' }}
              onClick={handleResetPassword}
              disabled={loading || !newPassword || !confirmPassword}
              loading={loading}
            >
              Reset Password
            </Button>

            <Box mt="md" style={{ textAlign: 'center' }}>
              <Anchor href="/signin" size="sm" color="blue">
                Back to login
              </Anchor>
            </Box>
          </Stack>
        </Paper>
      </Container>
    </div>
  );
};

export default ResetPassword;



// import React from 'react';
// import {
//   Container,
//   Paper,
//   PasswordInput,
//   Title,
//   Text,
//   Button,
//   Anchor,
//   Stack,
//   Center,
//   Box,
// } from '@mantine/core';
// import { Navigate, useNavigate } from 'react-router-dom';

// const ResetPassword = () => {
//   const Navigate = useNavigate();
//   return (
//     <div
//       style={{
//         minHeight: '100vh',
//         background: '#f1f3f5',
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: 'center',
//         padding: '2rem',
//       }}
//     >
//       <Container style={{width:"520px", maxWidth:"100%"}}>
//         <Paper radius="md" p="xl" withBorder shadow="md" bg="white">
//           <Stack spacing="sm">
//             <Center>
//               <Title order={2}>Reset Password</Title>
//             </Center>

//             <Text size="sm" color="dimmed" align="center">
//               Set a new password for your account.
//             </Text>

//             <PasswordInput
//               label="New Password"
//               placeholder="Enter your new password"
//               radius="sm"
//               size="md"
//               required
//             />

//             <PasswordInput
//               label="Confirm Password"
//               placeholder="Repeat your new password"
//               radius="sm"
//               size="md"
//               required
//             />

//             <Button
//               mt="md"
//               radius="sm"
//               size="md"
//               variant="gradient"
//               gradient={{ from: 'indigo', to: 'cyan' }}
//               onClick={()=>Navigate("/signin")}
//             >
//               Reset Password
//             </Button>

//             {/* <Box mt="md" style={{ textAlign: 'center' }}>
//               <Anchor href="/login" size="sm" color="blue">
//                 Back to login
//               </Anchor>
//             </Box> */}
//           </Stack>
//         </Paper>
//       </Container>
//     </div>
//   );
// };

// export default ResetPassword;
