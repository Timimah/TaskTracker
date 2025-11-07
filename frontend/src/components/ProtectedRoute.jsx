import { Navigate } from "react-router-dom";
import useAuthStore from "../store/authStore";

const ProtectedRoute = ({ children, requireManager = false }) => {
  const { isAuthenticated, user } = useAuthStore();

  console.log("ProtectedRoute check:", {
    isAuthenticated,
    user,
    requireManager,
  }); // Debug log

  if (!isAuthenticated) {
    console.log("Not authenticated, redirecting to login");
    return <Navigate to="/login" replace />;
  }

  // Check if route requires Manager role
  if (requireManager) {
    // First check user object from store
    if (user && user.role === "Manager") {
      console.log("Manager access granted via user object");
      return children;
    }

    // Fallback: check localStorage
    const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
    if (storedUser.role === "Manager") {
      console.log("Manager access granted via localStorage");
      return children;
    }

    console.log("Not a manager, redirecting to dashboard");
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default ProtectedRoute;
