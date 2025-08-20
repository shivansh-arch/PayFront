import React from "react";
import { Navigate } from "react-router-dom";

export const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");

  if (!token) {
    // If token doesn't exist, redirect to SignIn page
    return <Navigate to="/signin" replace />;
  }

  return children; // Otherwise, render the component
};
