import React, { useState, useRef, useEffect } from "react";
import {
  Container,
  Paper,
  TextInput,
  Title,
  Text,
  Button,
  Anchor,
  Stack,
  Center,
  Box,
  Flex,
} from "@mantine/core";
import { useNavigate } from "react-router-dom";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [showOtp, setShowOtp] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputsRef = useRef([]);
  const [timer, setTimer] = useState(180); // 3 minutes
  const [canResend, setCanResend] = useState(false);
  const [email, setEmail] = useState("");
  const [error, setError] = useState(""); // Added for API error handling

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSendOtp = async () => {
    try {
      setError(""); // Clear any previous errors
      const response = await fetch(
        `http://localhost:9090/user/send-otp?email=${encodeURIComponent(email)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to send OTP. Please try again.");
      }

      // Assuming the API returns a success status
      setShowOtp(true);
      setOtp(["", "", "", "", "", ""]);
      setTimer(180);
      setCanResend(false);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    let interval;
    if (showOtp && timer > 0) {
      interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    } else if (timer === 0) {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [showOtp, timer]);

  const handleChange = (value, index) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < otp.length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const formatTime = () => {
    const mins = String(Math.floor(timer / 60)).padStart(2, "0");
    const secs = String(timer % 60).padStart(2, "0");
    return `${mins}:${secs}`;
  };

  const isOtpFilled = otp.every((val) => val.trim() !== "");

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f1f3f5",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
      }}
    >
      <Container style={{ width: "520px", maxWidth: "100%" }}>
        <Paper radius="md" p="xl" withBorder shadow="md" bg="white">
          <Stack spacing="sm">
            <Center>
              <Title order={2}>Forgot Password</Title>
            </Center>

            <Text size="sm" color="dimmed" align="center">
              Enter your email and click send interviewed receive an OTP.
            </Text>

            <Flex align="flex-start" gap="sm" wrap="nowrap">
              <Box style={{ flex: 1 }}>
                <TextInput
                  label="Email address"
                  placeholder="mailinator@gmail.com"
                  radius="sm"
                  size="md"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.currentTarget.value)}
                  error={false} // Don't show error message here
                />
              </Box>

              <Button
                radius="sm"
                size="md"
                variant="outline"
                onClick={handleSendOtp}
                disabled={!isValidEmail(email)}
                style={{ alignSelf: "end" }} // Align bottom of input box only
              >
                Send OTP
              </Button>
            </Flex>

            {email && !isValidEmail(email) && (
              <Text
                color="red"
                size="xs"
                style={{ marginTop: 5, marginLeft: 4 }}
              >
                Invalid email address
              </Text>
            )}

            {error && (
              <Text
                color="red"
                size="xs"
                style={{ marginTop: 5, marginLeft: 4 }}
              >
                {error}
              </Text>
            )}

            {showOtp && (
              <>
                <Flex justify="space-between" wrap="nowrap" w="100%" mt="sm">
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

                <Flex mt="xs" justify="flex-end" align="center" w="100%">
                  {canResend ? (
                    <Button
                      variant="subtle"
                      size="xs"
                      onClick={handleSendOtp}
                      styles={{
                        root: {
                          background: "none",
                          padding: 0,
                          height: "auto",
                        },
                      }}
                    >
                      Resend OTP
                    </Button>
                  ) : (
                    <Text size="sm" style={{ color: "red" }}>
                      {formatTime()}
                    </Text>
                  )}
                </Flex>
              </>
            )}

            <Button
              mt="md"
              radius="sm"
              size="md"
              variant="gradient"
              gradient={{ from: "indigo", to: "cyan" }}
              onClick={() => navigate("/reset-password", { state: { email, otp: otp.join('') } })}
              disabled={!isOtpFilled}
            >
              Verify OTP
            </Button>

            <Box mt="md" style={{ textAlign: "center" }}>
              <Anchor href="/signup" size="sm" color="blue">
                Back to login
              </Anchor>
            </Box>
          </Stack>
        </Paper>
      </Container>
    </div>
  );
};

export default ForgotPassword;

// import React, { useState, useRef, useEffect } from "react";
// import {
//   Container,
//   Paper,
//   TextInput,
//   Title,
//   Text,
//   Button,
//   Anchor,
//   Stack,
//   Center,
//   Box,
//   Flex,
// } from "@mantine/core";
// import { useNavigate } from "react-router-dom";

// const ForgotPassword = () => {
//   const navigate = useNavigate();
//   const [showOtp, setShowOtp] = useState(false);
//   const [otp, setOtp] = useState(["", "", "", "", "", ""]);
//   const inputsRef = useRef([]);
//   const [timer, setTimer] = useState(180); // 3 minutes
//   const [canResend, setCanResend] = useState(false);
//   const [email, setEmail] = useState("");

//   const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

//   const handleSendOtp = () => {
//     setShowOtp(true);
//     setOtp(["", "", "", "", "", ""]);
//     setTimer(180);
//     setCanResend(false);
//   };

//   useEffect(() => {
//     let interval;
//     if (showOtp && timer > 0) {
//       interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
//     } else if (timer === 0) {
//       setCanResend(true);
//     }
//     return () => clearInterval(interval);
//   }, [showOtp, timer]);

//   const handleChange = (value, index) => {
//     const newOtp = [...otp];
//     newOtp[index] = value;
//     setOtp(newOtp);

//     if (value && index < otp.length - 1) {
//       inputsRef.current[index + 1]?.focus();
//     }
//   };

//   const handleKeyDown = (e, index) => {
//     if (e.key === "Backspace" && !otp[index] && index > 0) {
//       inputsRef.current[index - 1]?.focus();
//     }
//   };

//   const formatTime = () => {
//     const mins = String(Math.floor(timer / 60)).padStart(2, "0");
//     const secs = String(timer % 60).padStart(2, "0");
//     return `${mins}:${secs}`;
//   };

//   const isOtpFilled = otp.every((val) => val.trim() !== "");

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         background: "#f1f3f5",
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//         padding: "2rem",
//       }}
//     >
//       <Container style={{ width: "520px", maxWidth: "100%" }}>
//         <Paper radius="md" p="xl" withBorder shadow="md" bg="white">
//           <Stack spacing="sm">
//             <Center>
//               <Title order={2}>Forgot Password</Title>
//             </Center>

//             <Text size="sm" color="dimmed" align="center">
//               Enter your email and click send to receive an OTP.
//             </Text>

//             <Flex align="flex-start" gap="sm" wrap="nowrap">
//               <Box style={{ flex: 1 }}>
//                 <TextInput
//                   label="Email address"
//                   placeholder="mailinator@gmail.com"
//                   radius="sm"
//                   size="md"
//                   required
//                   value={email}
//                   onChange={(e) => setEmail(e.currentTarget.value)}
//                   error={false} // Don't show error message here
//                 />
//               </Box>

//               <Button
//                 radius="sm"
//                 size="md"
//                 variant="outline"
//                 onClick={handleSendOtp}
//                 disabled={!isValidEmail(email)}
//                 style={{ alignSelf: "end" }} // Align bottom of input box only
//               >
//                 Send OTP
//               </Button>
//             </Flex>

//             {email && !isValidEmail(email) && (
//               <Text
//                 color="red"
//                 size="xs"
//                 style={{ marginTop: 5, marginLeft: 4 }}
//               >
//                 Invalid email address
//               </Text>
//             )}

//             {showOtp && (
//               <>
//                 <Flex justify="space-between" wrap="nowrap" w="100%" mt="sm">
//                   {otp.map((digit, index) => (
//                     <TextInput
//                       key={index}
//                       value={digit}
//                       onChange={(e) => handleChange(e.target.value, index)}
//                       onKeyDown={(e) => handleKeyDown(e, index)}
//                       maxLength={1}
//                       ref={(el) => (inputsRef.current[index] = el)}
//                       radius="md"
//                       size="md"
//                       styles={{
//                         input: {
//                           width: 40,
//                           height: 40,
//                           textAlign: "center",
//                           fontSize: 20,
//                           border: "1px solid #ced4da",
//                         },
//                       }}
//                     />
//                   ))}
//                 </Flex>

//                 <Flex mt="xs" justify="flex-end" align="center" w="100%">
//                   {canResend ? (
//                     <Button
//                       variant="subtle"
//                       size="xs"
//                       onClick={handleSendOtp}
//                       styles={{
//                         root: {
//                           background: "none",
//                           padding: 0,
//                           height: "auto",
//                         },
//                       }}
//                     >
//                       Resend OTP
//                     </Button>
//                   ) : (
//                     <Text size="sm" style={{ color: "red" }}>
//                       {formatTime()}
//                     </Text>
//                   )}
//                 </Flex>
//               </>
//             )}

//             <Button
//               mt="md"
//               radius="sm"
//               size="md"
//               variant="gradient"
//               gradient={{ from: "indigo", to: "cyan" }}
//               onClick={() => navigate("/reset-password")}
//               disabled={!isOtpFilled}
//             >
//               Verify OTP
//             </Button>

//             <Box mt="md" style={{ textAlign: "center" }}>
//               <Anchor href="/signup" size="sm" color="blue">
//                 Back to login
//               </Anchor>
//             </Box>
//           </Stack>
//         </Paper>
//       </Container>
//     </div>
//   );
// };

// export default ForgotPassword;
