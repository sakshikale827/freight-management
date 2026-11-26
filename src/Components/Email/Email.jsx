import React, { useState, useRef } from 'react';
import {
  Button,
  TextInput,
  PasswordInput,
  Group,
  Stack,
  Container,
  Text,
  Paper,
} from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { IconCheck, IconX } from '@tabler/icons-react';
// import classes from '../NotificationCss/Demo.module.css';

const Email = () => {
  const [smtpServer, setSmtpServer] = useState('');
  const [smtpPort, setSmtpPort] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [password, setPassword] = useState('');
  const [isSaveEnabled, setIsSaveEnabled] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const messageRef = useRef(null);

  const scrollToMessage = () => {
    messageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleOutgoingTestConnection = () => {
    const id = notifications.show({
      loading: true,
      title: 'Testing Connection',
      message: 'Testing SMTP connection...',
      autoClose: false,
      withCloseButton: false,
    });

    setTimeout(() => {
      if (smtpServer && smtpPort && emailAddress && password) {
        notifications.update({
          id,
          title: 'Success 🌟',
          message: 'Outgoing server connection successful!',
          icon: <IconCheck style={{ width: 18, height: 18 }} />,
          loading: false,
          autoClose: 3000,
          classNames: classes,
        });
        setIsSaveEnabled(true);
        setErrorMessage('');
        setSuccessMessage('Test connection successful!');
      } else {
        notifications.update({
          id,
          color: 'red',
          title: 'Error',
          message: 'Please provide correct configuration',
          icon: <IconX style={{ width: 18, height: 18 }} />,
          loading: false,
          autoClose: 3000,
          classNames: classes,
        });
        setIsSaveEnabled(false);
        setErrorMessage('Missing or invalid configuration.');
        scrollToMessage();
      }
    }, 1000);
  };

  const handleSaveConfiguration = () => {
    const id = notifications.show({
      loading: true,
      title: 'Saving Configuration',
      message: 'Saving SMTP configuration...',
      autoClose: false,
      withCloseButton: false,
    });

    setTimeout(() => {
      notifications.update({
        id,
        color: 'teal',
        title: 'Success',
        message: 'SMTP configuration saved successfully!',
        icon: <IconCheck />,
        autoClose: 3000,
      });
      setSuccessMessage('Configuration saved!');
      setErrorMessage('');
      scrollToMessage();
    }, 1000);
  };

  return (
    <Paper shadow="xs" padding="md" pt={20} style={{ maxWidth: '100%', height: '100vh' }}>
      <Container size="xs" style={{ marginTop: 20 }}>
        <form style={{ marginTop: 20 }}>
          <Stack spacing="md">
            <TextInput label="Email Protocol" value="SMTP (for sending emails)" readOnly />
            <TextInput
              label="SMTP Server"
              placeholder="Enter SMTP server"
              value={smtpServer}
              onChange={(event) => setSmtpServer(event.target.value)}
              required
            />
            <TextInput
              label="SMTP Port"
              placeholder="Enter SMTP port"
              value={smtpPort}
              onChange={(event) => setSmtpPort(event.target.value)}
              required
            />
            <TextInput
              label="Email Address"
              placeholder="Enter your email"
              value={emailAddress}
              onChange={(event) => setEmailAddress(event.target.value)}
              required
            />
            <PasswordInput
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
            <TextInput label="Security Method" value="TLS/SSL" readOnly />

            <Group position="apart" mt="md" style={{ marginBottom: 20 }}>
              <Button variant="outline" color="blue" onClick={handleOutgoingTestConnection}>
                Test Connection
              </Button>
              <Button color="blue" disabled={!isSaveEnabled} onClick={handleSaveConfiguration}>
                Save Configuration
              </Button>
            </Group>

            {errorMessage && (
              <Text color="red" ref={messageRef}>
                {errorMessage}
              </Text>
            )}
            {successMessage && (
              <Text color="green" ref={messageRef}>
                {successMessage}
              </Text>
            )}
          </Stack>
        </form>
      </Container>
    </Paper>
  );
};

export default Email;
