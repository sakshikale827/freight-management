import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./AuthContext.jsx";

const ProtectedRoute = ({ allowedRoles }) => {
  const { role } = useAuth();
  console.log("ProtectedRoute: role =", role, "allowedRoles =", allowedRoles);

  if (!role) {
    console.log("ProtectedRoute: Redirecting to /signin (no role)");
    return <Navigate to="/signin" replace />;
  }

  const isRoleAllowed = allowedRoles.some((allowedRole) =>
    allowedRole.toLowerCase() === role.toLowerCase()
  );

  if (!isRoleAllowed) {
    console.log("ProtectedRoute: Redirecting to / (role not allowed)");
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;



// import { Navigate, Outlet } from "react-router-dom";
// import { useAuth } from "./AuthContext.jsx";

// const ProtectedRoute = ({ allowedRoles }) => {
//   const { role } = useAuth();
//   console.log("ProtectedRoute: role =", role, "allowedRoles =", allowedRoles);

//   if (!role) {
//     console.log("ProtectedRoute: Redirecting to /signin (no role)");
//     return <Navigate to="/signin" replace />;
//   }

//   const isRoleAllowed = allowedRoles.some((allowedRole) =>
//     allowedRole.toLowerCase() === role.toLowerCase()
//   );

//   if (!isRoleAllowed) {
//     console.log("ProtectedRoute: Redirecting to /unauthorized (role not allowed)");
//     return <Navigate to="/unauthorized" replace />;
//   }

//   return <Outlet />;
// };

// export default ProtectedRoute;