import { Text, Button } from "@mantine/core";
import { useNavigate } from "react-router-dom";

export default function Unauthorized() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <Text size="xl" weight={700} color="red">
        Unauthorized Access
      </Text>
      <Text size="md" color="dimmed" mt="sm">
        You do not have permission to access this page.
      </Text>
      <Button mt="md" onClick={() => navigate("/dashboard")}>
        Go to Dashboard
      </Button>
    </div>
  );
}