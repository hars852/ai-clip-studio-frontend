import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Layouts
import DashboardLayout from "../components/layout/DashboardLayout";
import AuthLayout from "../components/layout/AuthLayout";
import ProtectedRoute from "./ProtectedRoute";

// Pages
import Home from "../pages/home/Home";
import Dashboard from "../pages/dashboard/Dashboard";
import VideoLibrary from "../pages/video/VideoLibrary";
import Clips from "../pages/clips/Clips";
import VideoEditor from "../pages/editor/VideoEditor";
import Processing from "../pages/processing/Processing";
import Settings from "../pages/settings/Settings";

// Auth Pages
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import ForgotPassword from "../pages/auth/ForgotPassword";
import ResetPassword from "../pages/auth/ResetPassword";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public Home Landing */}
      <Route path="/" element={<Home />} />

      {/* Public Auth Routes */}
      <Route path="/auth" element={<AuthLayout />}>
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
        <Route path="reset-password" element={<ResetPassword />} />
        <Route index element={<Navigate to="/auth/login" replace />} />
      </Route>

      {/* Protected SaaS Application Routes */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="videos" element={<VideoLibrary />} />
        <Route path="clips" element={<Clips />} />
        <Route path="editor" element={<VideoEditor />} />
        <Route path="processing" element={<Processing />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      {/* Fallback Catch-all Route */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
