import { useState, useEffect } from "react";
import {
  Card,
  Container,
  Title,
  Button,
  Group,
  TextInput,
  Grid,
  Avatar,
  Center,
  ActionIcon,
  Text,
} from "@mantine/core";
import { IconEdit } from "@tabler/icons-react";
import PageHeader from "../../Components/PageHeader/PageHeader";

const MyProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [userId, setUserId] = useState(null);
  const [role, setRole] = useState(null);

  const [user, setUser] = useState({
    fullName: "",
    companyName: "",
    personalEmail: "",
    companyEmail: "",
    phoneNumber: "",
    aadharNumber: "",
    panNumber: "",
    location: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    pin: "",
    district: "",
    country: "",
    profileImage: "",
    gstNumber: "",
    cin: "",
    tan: "",
    state: "",
  });

  const [editData, setEditData] = useState(user);
  const [selectedImage, setSelectedImage] = useState(null);

  // Function to decode JWT payload
  const decodeJWT = (token) => {
    try {
      const base64Url = token.split(".")[1];
      const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split("")
          .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
          .join("")
      );
      return JSON.parse(jsonPayload);
    } catch (err) {
      throw new Error("Invalid token format.");
    }
  };

  // Fetch user details on component mount
  useEffect(() => {
    const fetchUserDetails = async () => {
      setLoading(true);
      setError("");
      try {
        const authToken = localStorage.getItem("authToken");
        if (!authToken) {
          throw new Error("Authentication token not found. Please log in.");
        }

        const payload = decodeJWT(authToken);
        if (!payload.userId || !payload.role) {
          throw new Error("Token missing userId or role.");
        }

        setUserId(payload.userId);
        setRole(payload.role);

        const response = await fetch(
          `http://localhost:9090/user/${payload.userId}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch user details.");
        }

        const data = await response.json();
        setUser({
          fullName: data.fullName || "",
          companyName: data.companyName || "",
          personalEmail: data.personalEmail || "",
          companyEmail: data.email || "",
          phoneNumber: data.phone || "",
          aadharNumber: data.aadharNumber || "",
          panNumber: data.panNumber || "",
          location: data.address?.state || "",
          addressLine1: data.address?.addressLine || "",
          addressLine2: data.address?.addressLine2 || "",
          city: data.address?.city || "",
          pin: data.address?.pinCode || "",
          district: data.address?.district || "",
          country: data.address?.country || "",
          profileImage: data.profileImage || "",
          gstNumber: data.gstNumber || "",
          cin: data.cin || "",
          tan: data.tan || "",
          state: data.address?.state || "",
        });
        setEditData({
          fullName: data.fullName || "",
          companyName: data.companyName || "",
          personalEmail: data.personalEmail || "",
          companyEmail: data.email || "",
          phoneNumber: data.phone || "",
          aadharNumber: data.aadharNumber || "",
          panNumber: data.panNumber || "",
          location: data.address?.state || "",
          addressLine1: data.address?.addressLine || "",
          addressLine2: data.address?.addressLine2 || "",
          city: data.address?.city || "",
          pin: data.address?.pinCode || "",
          district: data.address?.district || "",
          country: data.address?.country || "",
          profileImage: data.profileImage || "",
          gstNumber: data.gstNumber || "",
          cin: data.cin || "",
          tan: data.tan || "",
          state: data.address?.state || "",
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUserDetails();
  }, []);

  const handleChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setSelectedImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    setLoading(true);
    setError("");
    try {
      const authToken = localStorage.getItem("authToken");
      if (!authToken) {
        throw new Error("Authentication token not found. Please log in.");
      }

      if (!userId || !role) {
        throw new Error("User ID or role not available.");
      }

      const updatedData = {
        fullName: editData.fullName,
        companyName: editData.companyName,
        personalEmail: editData.personalEmail,
        email: editData.companyEmail,
        phone: editData.phoneNumber,
        aadharNumber: editData.aadharNumber,
        panNumber: editData.panNumber,
        address: {
          addressLine: editData.addressLine1,
          addressLine2: editData.addressLine2,
          district: editData.district,
          state: editData.state,
          city: editData.city,
          country: editData.country,
          pinCode: editData.pin,
        },
        profileImage: selectedImage || editData.profileImage,
        gstNumber: editData.gstNumber,
        cin: editData.cin,
        tan: editData.tan,
      };

      const response = await fetch(
        `http://localhost:9090/user/update/${userId}/${role}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatedData),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update user details.");
      }

      setUser(editData);
      setSelectedImage(null);
      setIsEditing(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container w="100%" fluid style={{ marginTop: "30px" }}>
      {/* <PageHeader title="Customer Profile" withActions={true} /> */}
      <Card shadow="lg" padding="lg" radius="md" mt={30} withBorder>
        {loading && (
          <Text align="center" color="dimmed">
            Loading...
          </Text>
        )}
        {error && (
          <Text color="red" align="center" mb="md">
            {error}
          </Text>
        )}
        <Center>
          <div style={{ position: "relative" }}>
            <Avatar
              src={selectedImage || user.profileImage}
              size={120}
              radius={100}
            />
            {isEditing && (
              <>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  style={{ display: "none" }}
                  id="profile-image-upload"
                />
                <ActionIcon
                  size="lg"
                  radius="xl"
                  variant="filled"
                  color="blue"
                  style={{
                    position: "absolute",
                    bottom: 5,
                    right: 5,
                    cursor: "pointer",
                  }}
                  onClick={() =>
                    document.getElementById("profile-image-upload").click()
                  }
                >
                  <IconEdit size={16} />
                </ActionIcon>
              </>
            )}
          </div>
        </Center>

        <Grid mt="lg">
          <Grid.Col span={6}>
            <TextInput
              label="Full Name"
              name="fullName"
              value={editData.fullName}
              onChange={handleChange}
              disabled={!isEditing || loading}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Company Name"
              name="companyName"
              value={editData.companyName}
              onChange={handleChange}
              disabled={!isEditing || loading}
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <TextInput
              label="Personal Email"
              name="personalEmail"
              value={editData.personalEmail}
              onChange={handleChange}
              disabled={!isEditing || loading}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Company Email"
              name="companyEmail"
              value={editData.companyEmail}
              onChange={handleChange}
              disabled={!isEditing || loading}
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <TextInput
              label="Phone Number"
              name="phoneNumber"
              value={editData.phoneNumber}
              onChange={handleChange}
              disabled={!isEditing || loading}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Aadhar Number"
              name="aadharNumber"
              value={editData.aadharNumber}
              onChange={handleChange}
              disabled={!isEditing || loading}
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <TextInput
              label="PAN Number"
              name="panNumber"
              value={editData.panNumber}
              onChange={handleChange}
              disabled={!isEditing || loading}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="GST Number"
              name="gstNumber"
              value={editData.gstNumber}
              onChange={handleChange}
              disabled={!isEditing || loading}
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <TextInput
              label="CIN"
              name="cin"
              value={editData.cin}
              onChange={handleChange}
              disabled={!isEditing || loading}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="TAN"
              name="tan"
              value={editData.tan}
              onChange={handleChange}
              disabled={!isEditing || loading}
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <TextInput
              label="State"
              name="state"
              value={editData.state}
              onChange={handleChange}
              disabled={!isEditing || loading}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Address Line 1"
              name="addressLine1"
              value={editData.addressLine1}
              onChange={handleChange}
              disabled={!isEditing || loading}
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <TextInput
              label="Address Line 2"
              name="addressLine2"
              value={editData.addressLine2}
              onChange={handleChange}
              disabled={!isEditing || loading}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="City"
              name="city"
              value={editData.city}
              onChange={handleChange}
              disabled={!isEditing || loading}
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <TextInput
              label="District"
              name="district"
              value={editData.district}
              onChange={handleChange}
              disabled={!isEditing || loading}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="PIN Code"
              name="pin"
              value={editData.pin}
              onChange={handleChange}
              disabled={!isEditing || loading}
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <TextInput
              label="Country"
              name="country"
              value={editData.country}
              onChange={handleChange}
              disabled={!isEditing || loading}
            />
          </Grid.Col>
        </Grid>

        <Center mt="md">
          {isEditing ? (
            <Button onClick={handleSave} disabled={loading} loading={loading}>
              Save
            </Button>
          ) : (
            <Button onClick={() => setIsEditing(true)} disabled={loading}>
              Edit Profile
            </Button>
          )}
        </Center>
      </Card>
    </Container>
  );
};

export default MyProfile;


// import { useState } from "react";
// import {
//   Card,
//   Container,
//   Title,
//   Button,
//   Group,
//   TextInput,
//   Grid,
//   Avatar,
//   Center,
//   ActionIcon,
// } from "@mantine/core";
// import { IconEdit } from "@tabler/icons-react";
// import PageHeader from "../../Components/PageHeader/PageHeader";

// const MyProfile = () => {
//   const [isEditing, setIsEditing] = useState(false);

//   const [user, setUser] = useState({
//     fullName: "Vicky Rathod",
//     companyName: "Tech Corp Pvt Ltd",
//     personalEmail: "vikasrathod.comp@gmail.com",
//     companyEmail: "vikas.rathod@techcorp.com",
//     phoneNumber: "9359041543",
//     aadharNumber: "1234-5678-9012",
//     panNumber: "ABCDE1234F",
//     location: "Kharadi",
//     addressLine1: "Flat No. 302",
//     addressLine2: "Sunshine Apartments",
//     city: "Pune",
//     pin: "411014",
//     district: "Pune",
//     country: "India",
//     profileImage: "https://via.placeholder.com/150",
//   });

//   const [editData, setEditData] = useState(user);
//   const [selectedImage, setSelectedImage] = useState(null);

//   const handleChange = (e) => {
//     setEditData({ ...editData, [e.target.name]: e.target.value });
//   };

//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onload = () => setSelectedImage(reader.result);
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleSave = () => {
//     setUser({
//       ...editData,
//       profileImage: selectedImage || user.profileImage,
//     });
//     setSelectedImage(null);
//     setIsEditing(false);
//   };

//   return (
//     // <Container size="lg" style={{ margin: "30px 0px", width: "100%" }}>
//        <Container w="100%" fluid style={{ marginTop: '30px' }}>
//        {/* <PageHeader title="Customer Profile" withActions={true} /> */}
//       {/* <Group position="center" mt="md" style={{ marginBottom: "20px" }}>
//         <Title order={3}></Title>
//       </Group> */}
//       <Card shadow="lg" padding="lg" radius="md" mt={30} withBorder>
//         <Center>
//           <div style={{ position: "relative" }}>
//             <Avatar
//               src={selectedImage || user.profileImage}
//               size={120}
//               radius={100}
//             />
//             {isEditing && (
//               <>
//                 <input
//                   type="file"
//                   accept="image/*"
//                   onChange={handleImageChange}
//                   style={{ display: "none" }}
//                   id="profile-image-upload"
//                 />
//                 <ActionIcon
//                   size="lg"
//                   radius="xl"
//                   variant="filled"
//                   color="blue"
//                   style={{
//                     position: "absolute",
//                     bottom: 5,
//                     right: 5,
//                     cursor: "pointer",
//                   }}
//                   onClick={() =>
//                     document.getElementById("profile-image-upload").click()
//                   }
//                 >
//                   <IconEdit size={16} />
//                 </ActionIcon>
//               </>
//             )}
//           </div>
//         </Center>

//         <Grid mt="lg">
//           <Grid.Col span={6}>
//             <TextInput
//               label="Full Name"
//               name="fullName"
//               value={editData.fullName}
//               onChange={handleChange}
//               disabled={!isEditing}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="Company Name"
//               name="companyName"
//               value={editData.companyName}
//               onChange={handleChange}
//               disabled={!isEditing}
//             />
//           </Grid.Col>

//           <Grid.Col span={6}>
//             <TextInput
//               label="Personal Email"
//               name="personalEmail"
//               value={editData.personalEmail}
//               onChange={handleChange}
//               disabled={!isEditing}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="Company Email"
//               name="companyEmail"
//               value={editData.companyEmail}
//               onChange={handleChange}
//               disabled={!isEditing}
//             />
//           </Grid.Col>

//           <Grid.Col span={6}>
//             <TextInput
//               label="Phone Number"
//               name="phoneNumber"
//               value={editData.phoneNumber}
//               onChange={handleChange}
//               disabled={!isEditing}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="Aadhar Number"
//               name="aadharNumber"
//               value={editData.aadharNumber}
//               onChange={handleChange}
//               disabled={!isEditing}
//             />
//           </Grid.Col>

//           <Grid.Col span={6}>
//             <TextInput
//               label="PAN Number"
//               name="panNumber"
//               value={editData.panNumber}
//               onChange={handleChange}
//               disabled={!isEditing}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="Location"
//               name="location"
//               value={editData.location}
//               onChange={handleChange}
//               disabled={!isEditing}
//             />
//           </Grid.Col>

//           <Grid.Col span={6}>
//             <TextInput
//               label="Address Line 1"
//               name="addressLine1"
//               value={editData.addressLine1}
//               onChange={handleChange}
//               disabled={!isEditing}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="Address Line 2"
//               name="addressLine2"
//               value={editData.addressLine2}
//               onChange={handleChange}
//               disabled={!isEditing}
//             />
//           </Grid.Col>

//           <Grid.Col span={6}>
//             <TextInput
//               label="City"
//               name="city"
//               value={editData.city}
//               onChange={handleChange}
//               disabled={!isEditing}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="PIN Code"
//               name="pin"
//               value={editData.pin}
//               onChange={handleChange}
//               disabled={!isEditing}
//             />
//           </Grid.Col>
//           <Grid.Col span={6}>
//             <TextInput
//               label="District"
//               name="district"
//               value={editData.district}
//               onChange={handleChange}
//               disabled={!isEditing}
//             />
//           </Grid.Col>

//           <Grid.Col span={6}>
//             <TextInput
//               label="Country"
//               name="country"
//               value={editData.country}
//               onChange={handleChange}
//               disabled={!isEditing}
//             />
//           </Grid.Col>
//         </Grid>

//         <Center mt="md">
//           {isEditing ? (
//             <Button onClick={handleSave}>Save</Button>
//           ) : (
//             <Button onClick={() => setIsEditing(true)}>Edit Profile</Button>
//           )}
//         </Center>
//       </Card>
//     </Container>
//   );
// };

// export default MyProfile;
