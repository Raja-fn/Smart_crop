import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/login.jsx";
import Register from "./pages/register.jsx";
import Dashboard from "./pages/farmer/dashboard.jsx";
import CropForm from "./pages/farmer/CropForm.jsx";
import DiseaseUpload from "./pages/farmer/DiseaseUpload.jsx";
import useAuth from "./context/hooks/useAuth";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Navbar from "./components/Navbar.jsx";

function App() {

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Farmer Routes */}
        <Route
          path="/dashboard"
          element={<ProtectedRoute><Navbar /><Dashboard /></ProtectedRoute>}
        />
        <Route
          path="/crop"
          element={<ProtectedRoute><Navbar /><CropForm /></ProtectedRoute>}
        />
        <Route
          path="/disease"
          element={<ProtectedRoute><Navbar /><DiseaseUpload /></ProtectedRoute>}
        />

        {/* Default Redirect */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Fallback for undefined routes */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;

