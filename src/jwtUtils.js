export const getUserRole = () => {
  const token = localStorage.getItem("authToken");
  if (!token) return null;

  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.role ? payload.role.toLowerCase() : null;
  } catch (error) {
    console.error("Error decoding JWT:", error);
    return null;
  }
};