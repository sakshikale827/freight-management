import { useState, useRef } from "react";
import {
  Card,
  TextInput,
  Button,
  Group,
  Divider,
  Title,
  Paper,
  SimpleGrid,
  ActionIcon,
  Text,
  rem,
} from "@mantine/core";
import { IconEdit } from "@tabler/icons-react";
import { Logo } from "../Sidebar/Logo";

export default function General() {
  const [isEditing, setIsEditing] = useState(false);
  const [Ispush, setIspush] = useState(false);

  const [formData, setFormData] = useState({
    logo: "",
    companyName: "",
    regAddress: "",
    gstNo: "",
    cinNo: "",
    incorporationDate: "",
    type: "",
    panNo: "",
    tanNo: "",
    email: "",
    phoneNo: "",
    websiteLink: "",
    bankAccNo: "",
    ifscCode: "",
    bankName: "",
    accountHolderName: "",
    currency: "",
  });

  const fileInputRef = useRef(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleLogoChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData((prevData) => ({ ...prevData, logo: file }));
    }
  };

  const renderInput = (label, name, type = "text") => (
    <TextInput
      label={label}
      name={name}
      value={formData[name]}
      onChange={handleInputChange}
      placeholder={label}
      disabled={!isEditing}
      type={type}
    />
  );

  return (
    <div>
      <Paper
        shadow="xs"
        padding="md"
        pt={20}
        pb={20}
        style={{ maxWidth: "100%", height: "100%", position: "relative" }}
      >
        {isEditing && (
          <Group
            position="right"
            mt="md"
            style={{
              position: "absolute",
              top: 5,
              right: 140,
            }}
          >
            {Ispush ? (
              <Button>Submit</Button>
            ) : (
              <>
                <Button variant="outline" onClick={() => setIsEditing(false)}>
                  Cancel
                </Button>
                <Button>Save Changes</Button>
              </>
            )}
          </Group>
        )}

        <ActionIcon
          onClick={() => setIsEditing(!isEditing)}
          variant="filled"
          style={{
            position: "absolute",
            top: 20,
            right: 20,
            cursor: "pointer",
            width: "100px",
            height: "2.7vw",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Group spacing={5} align="center">
            <Text>Edit</Text>
            <IconEdit size={24} />
          </Group>
        </ActionIcon>

        <Group position="apart" align="center" style={{ marginLeft: "20px" }}>
          <Logo style={{ width: rem(100), height: rem(30) }} />

          <Button
            onClick={() => fileInputRef.current.click()}
            disabled={!isEditing}
          >
            Change Logo
          </Button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleLogoChange}
            className="hidden"
            accept="image/*"
            style={{ display: "none" }}
          />
        </Group>

        <Divider my="lg" />
        <Title style={{ marginLeft: "20px" }} order={3}>
          Company Details
        </Title>

        <SimpleGrid
          style={{ marginLeft: "20px", marginTop: "10px", marginRight: "20px" }}
          cols={4}
          spacing="lg"
          mb="md"
        >
          {renderInput("Company Name", "company")}
          {renderInput("Reg. Address", "regAddress")}
          {renderInput("GST No", "gstNo")}
          {renderInput("CIN No", "cinNo")}
        </SimpleGrid>

        <SimpleGrid
          style={{ marginLeft: "20px", marginTop: "10px", marginRight: "20px" }}
          cols={4}
          spacing="lg"
        >
          <TextInput
            label="Company Incorporation Date"
            value={formData.incorporationDate}
            onChange={(e) =>
              setFormData({ ...formData, incorporationDate: e.target.value })
            }
            disabled={!isEditing}
            type="date"
          />
          {renderInput("Type", "type")}
          {renderInput("PAN No", "panNo")}
          {renderInput("TAN No", "tanNo")}
        </SimpleGrid>

        <Divider my="lg" />
        <Title style={{ marginLeft: "20px" }} order={4}>
          Contact Info
        </Title>
        <Group
          style={{ marginLeft: "20px", marginTop: "10px", marginRight: "20px" }}
          grow
        >
          {renderInput("Email", "email", "email")}
          {renderInput("Phone No", "phoneNo", "tel")}
          {renderInput("Site Url", "websiteLink", "url")}
        </Group>

        <Divider my="lg" />
        <Title style={{ marginLeft: "20px" }} order={4}>
          Bank Details
        </Title>
        <Group
          style={{ marginLeft: "20px", marginTop: "10px", marginRight: "20px" }}
          grow
        >
          {renderInput("Bank Account No", "bankAccNo")}
          {renderInput("IFSC Code", "ifscCode")}
          {renderInput("Bank Name", "bankName")}
          {renderInput("Account Holder Name", "accountHolderName")}
        </Group>
      </Paper>
    </div>
  );
}
