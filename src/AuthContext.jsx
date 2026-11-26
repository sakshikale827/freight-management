import { createContext, useContext, useEffect, useState } from "react";
import { getUserRole } from "./jwtUtils";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [role, setRole] = useState(getUserRole());

  useEffect(() => {
    const handleStorageChange = () => {
      const newRole = getUserRole();
      console.log("AuthProvider: Role updated =", newRole);
      setRole(newRole);
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  return (
    <AuthContext.Provider value={{ role, setRole }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);