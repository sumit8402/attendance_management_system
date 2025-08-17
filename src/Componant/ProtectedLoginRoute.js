import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedLoginRoute = ({ children }) => {
    const isAuthenticated = localStorage.getItem('authToken');
    return isAuthenticated ? <Navigate to="/dashboard" /> : children;
};

export default ProtectedLoginRoute;