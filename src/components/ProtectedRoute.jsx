import React from "react";
import { Navigate } from "react-router-dom";
import useAuth from "../context/hooks/useAuth";

const ProtectedRoute = ({ children, requiredRole }) => {
  const { user } = useAuth();

  // If not logged in → go to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // If role restriction exists
  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default ProtectedRoute;
