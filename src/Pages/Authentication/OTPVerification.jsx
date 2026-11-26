import React, { useRef, useState, useEffect } from "react";
import {
  TextInput,
  Flex,
  Box,
  Title,
  Text,
  Button,
  Stack,
  Paper,
  Center,
} from "@mantine/core";
import { Navigate, useNavigate } from "react-router-dom";

const OTPVerification = () => {
  const length = 6;
  const [otp, setOtp] = useState(Array(length).fill(""));
  const inputsRef = useRef([]);
  const [timer, setTimer] = useState(180); // 3 minutes in seconds
  const [otpExpired, setOtpExpired] = useState(false);


  const Navigate = useNavigate();

  useEffect(() => {
    if (timer <= 0) {
      setOtpExpired(true);
      return;
    }

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (value, index) => {
    const val = value.replace(/[^0-9]/g, "").slice(0, 1);
    const newOtp = [...otp];
    newOtp[index] = val;
    setOtp(newOtp);

    if (val && index < length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleResendOTP = () => {
    setTimer(180);
    setOtpExpired(false);
    setOtp(Array(length).fill(""));
    inputsRef.current[0]?.focus();
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60)
      .toString()
      .padStart(2, "0");
    const seconds = (time % 60).toString().padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  return (
    <Center h="100vh" bg="gray.0">
      <Paper p="xl" shadow="md" radius="md" withBorder w={400}>
        <Stack spacing="lg" align="center">
          <Box>
            <Title order={2} align="center">
              Verify OTP
            </Title>
            <Text size="sm" color="dimmed" align="center">
              Enter the 6-digit code sent to your phone
            </Text>
          </Box>

          <Flex justify="space-between" wrap="nowrap" w="100%">
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                value={digit}
                onChange={(e) => handleChange(e.target.value, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                maxLength={1}
                ref={(el) => (inputsRef.current[index] = el)}
                radius="md"
                size="md"
                styles={{
                  input: {
                    width: 40,
                    height: 40,
                    textAlign: "center",
                    fontSize: 20,
                    border: "1px solid #ced4da",
                  },
                }}
              />
            ))}
          </Flex>

          <Box w="100%">
            {otpExpired ? (
              <Text color="red" size="sm" ta="right" fw={500}>
                OTP expired
              </Text>
            ) : (
              <Text color="red" size="sm" ta="right" fw={600}>
                {formatTime(timer)}
              </Text>
            )}
          </Box>

          <Button fullWidth color="blue" disabled={otpExpired}
          
          onClick={()=>Navigate("/reset-password")}
          >
            Verify OTP
          </Button>
          <Button
            variant="light"
            color="blue"
            fullWidth
            onClick={handleResendOTP}
            disabled={!otpExpired}
          >
            Resend OTP
          </Button>
        </Stack>
      </Paper>
    </Center>
  );
};

export default OTPVerification;
