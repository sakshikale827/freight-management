import React from 'react';
import {
  Container,
  Paper,
  PasswordInput,
  Title,
  Text,
  Button,
  Stack,
  Center,
} from '@mantine/core';

const ChangePassword = () => {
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
              <Title order={2}>Change Password</Title>
            </Center>

            <Text size="sm" color="dimmed" align="center">
              Update your current password to keep your account secure.
            </Text>

            <PasswordInput
              label="Current Password"
              placeholder="Enter current password"
              radius="sm"
              size="md"
              required
            />

            <PasswordInput
              label="New Password"
              placeholder="Enter new password"
              radius="sm"
              size="md"
              required
            />

            <PasswordInput
              label="Confirm Password"
              placeholder="Enter confirm password"
              radius="sm"
              size="md"
              required
            />

            <Button
              mt="md"
              radius="sm"
              size="md"
              variant="gradient"
              gradient={{ from: 'indigo', to: 'cyan' }}
            >
              Change Password
            </Button>
          </Stack>
        </Paper>
      </Container>
    </div>
  );
};

export default ChangePassword;
