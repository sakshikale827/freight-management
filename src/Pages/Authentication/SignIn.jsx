// import { useState } from 'react';
// import {
//   Button,
//   Paper,
//   Stack,
//   Text,
//   TextInput,
//   PasswordInput,
//   Anchor,
//   Group,
// } from '@mantine/core';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../../AuthContext.jsx';
// import { Notifications } from '@mantine/notifications';

// const SignIn = () => {
//   const [form, setForm] = useState({
//     email: '',
//     password: '',
//   });
//   const [error, setError] = useState(null);
//   const navigate = useNavigate();
//   const { setRole } = useAuth();

//   const handleRegisterClick = () => {
//     navigate('/signup');
//   };

//   const handleChange = (field, value) => {
//     setForm((prev) => ({ ...prev, [field]: value }));
//   };

//   const handleLoginSubmit = async (event) => {
//     event.preventDefault();
//     setError(null);

//     try {
//       const response = await fetch('http://localhost:9090/user/login', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           email: form.email,
//           password: form.password,
//         }),
//       });

//       if (!response.ok) {
//         throw new Error('Invalid email or password');
//       }

//       const data = await response.json();
//       const token = data.token;

//       localStorage.setItem("authToken", token);

//       const payload = JSON.parse(atob(token.split(".")[1]));
//       const userRole = payload.role ? payload.role.toLowerCase() : null;

//       if (!userRole) {
//         throw new Error('Role not found in token');
//       }

//       setRole(userRole);

//       console.log('Login successful, token stored:', token, 'role:', userRole);

//       // Navigate based on role
//       switch (userRole) {
//         case 'shipper':
//           navigate('/dashboard', { replace: true });
//           break;
//         case 'carrier':
//           navigate('/carrierdashboard', { replace: true });
//           break;
//         case 'customer':
//           navigate('/orders', { replace: true });
//           break;
//           case 'warehouse_manager':
//             navigate('/storagemanagement', { replace: true });
//             break;
//         default:
//           navigate('/signin', { replace: true });
//       }

//       Notifications.show({
//         title: 'Success',
//         message: 'Logged in successfully!',
//         color: 'green',
//       });
//     } catch (error) {
//       console.error('Login error:', error.message);
//       setError(error.message || 'Login failed. Please try again.');
//       Notifications.show({
//         title: 'Error',
//         message: error.message || 'Login failed. Please try again.',
//         color: 'red',
//       });
//     }
//   };

//   const handleForgotPasswordClick = () => {
//     navigate('/forgot-password');
//   };

//   return (
//     <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', padding: '10px' }}>
//       <div>
//         <Paper radius="md" p="xl" withBorder style={{ width: '500px' }}>
//           <Text size="lg" fw={500} align="center">Login</Text>
//           {error && (
//             <Text color="red" size="sm" mt="sm" align="center">
//               {error}
//             </Text>
//           )}
//           <form onSubmit={handleLoginSubmit}>
//             <Stack>
//               <TextInput
//                 label="Email"
//                 placeholder="hello@example.com"
//                 value={form.email}
//                 onChange={(event) => handleChange('email', event.currentTarget.value)}
//                 required
//                 radius="md"
//               />
//               <PasswordInput
//                 label="Password"
//                 placeholder="Enter your password"
//                 value={form.password}
//                 onChange={(event) => handleChange('password', event.currentTarget.value)}
//                 required
//                 radius="md"
//               />
//             </Stack>
//             <Button type="submit" fullWidth mt="lg">
//               Login
//             </Button>
//             <Group position="apart" mt="md">
//               <Anchor component="button" type="button" size="xs" onClick={handleForgotPasswordClick}>
//                 Forgot password?
//               </Anchor>
//               <Anchor component="button" type="button" size="xs" onClick={handleRegisterClick}>
//                 Don't have an account? Register
//               </Anchor>
//             </Group>
//           </form>
//         </Paper>
//       </div>
//     </div>
//   );
// };

// export default SignIn;



/////////////without backend code/////////////////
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
  Select,
} from '@mantine/core';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../AuthContext.jsx';
import { Notifications } from '@mantine/notifications';

// Helper: builds a fake JWT-like token (header.payload.signature)
// so the rest of the app (which does atob(token.split('.')[1]))
// keeps working exactly like it did with a real backend token.
const createMockToken = (email, role) => {
  const header = btoa(JSON.stringify({ alg: 'none', typ: 'JWT' }));
  const payload = btoa(
    JSON.stringify({
      email,
      role,
      iat: Date.now(),
      mock: true,
    })
  );
  const signature = btoa('mock-signature');
  return `${header}.${payload}.${signature}`;
};

const SignIn = () => {
  const [form, setForm] = useState({
    email: '',
    password: '',
    role: 'shipper', // used only for the mocked login, since there's no backend to return a role
  });
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { setRole } = useAuth();

  const handleRegisterClick = () => {
    navigate('/signup');
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleLoginSubmit = async (event) => {
    event.preventDefault();
    setError(null);

    try {
      // --- BACKEND CALL REMOVED ---
      // No network request happens here anymore. We simulate a
      // successful login using the role picked in the dropdown below.

      if (!form.email || !form.password) {
        throw new Error('Please enter email and password');
      }

      const userRole = form.role;
      const token = createMockToken(form.email, userRole);

      localStorage.setItem('authToken', token);
      setRole(userRole);

      console.log('Mock login successful, token stored:', token, 'role:', userRole);

      // Navigate based on role
      switch (userRole) {
        case 'shipper':
          navigate('/dashboard', { replace: true });
          break;
        case 'carrier':
          navigate('/carrierdashboard', { replace: true });
          break;
        case 'customer':
          navigate('/orders', { replace: true });
          break;
        case 'warehouse_manager':
          navigate('/storagemanagement', { replace: true });
          break;
        default:
          navigate('/signin', { replace: true });
      }

      Notifications.show({
        title: 'Success',
        message: 'Logged in successfully! (mock login, no backend)',
        color: 'green',
      });
    } catch (error) {
      console.error('Login error:', error.message);
      setError(error.message || 'Login failed. Please try again.');
      Notifications.show({
        title: 'Error',
        message: error.message || 'Login failed. Please try again.',
        color: 'red',
      });
    }
  };

  const handleForgotPasswordClick = () => {
    navigate('/forgot-password');
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', padding: '10px' }}>
      <div>
        <Paper radius="md" p="xl" withBorder style={{ width: '500px' }}>
          <Text size="lg" fw={500} align="center">Login</Text>
          {error && (
            <Text color="red" size="sm" mt="sm" align="center">
              {error}
            </Text>
          )}
          <form onSubmit={handleLoginSubmit}>
            <Stack>
              <TextInput
                label="Email"
                placeholder="hello@example.com"
                value={form.email}
                onChange={(event) => handleChange('email', event.currentTarget.value)}
                required
                radius="md"
              />
              <PasswordInput
                label="Password"
                placeholder="Enter your password"
                value={form.password}
                onChange={(event) => handleChange('password', event.currentTarget.value)}
                required
                radius="md"
              />
              <Select
                label="Role (test only — no backend)"
                data={[
                  { value: 'shipper', label: 'Shipper' },
                  { value: 'carrier', label: 'Carrier' },
                  { value: 'customer', label: 'Customer' },
                  { value: 'warehouse_manager', label: 'Warehouse Manager' },
                ]}
                value={form.role}
                onChange={(value) => handleChange('role', value)}
                radius="md"
              />
            </Stack>
            <Button type="submit" fullWidth mt="lg">
              Login
            </Button>
            <Group position="apart" mt="md">
              <Anchor component="button" type="button" size="xs" onClick={handleForgotPasswordClick}>
                Forgot password?
              </Anchor>
              <Anchor component="button" type="button" size="xs" onClick={handleRegisterClick}>
                Don't have an account? Register
              </Anchor>
            </Group>
          </form>
        </Paper>
      </div>
    </div>
  );
};

export default SignIn;
