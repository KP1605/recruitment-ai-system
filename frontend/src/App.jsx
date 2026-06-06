import { Navigate, Route, Routes } from "react-router-dom";

import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminDashboard from "./pages/AdminDashboard";
import DashboardPage from "./pages/DashboardPage";
import CandidatesPage from "./pages/CandidatesPage";
import CallTrackingPage from "./pages/CallTrackingPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import HyderabadPage from "./pages/HyderabadPage";
import InterviewsPage from "./pages/InterviewsPage";
import LoginPage from "./pages/LoginPage";
import PaymentsPage from "./pages/PaymentsPage";
import PipelinePage from "./pages/PipelinePage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import ProfilePage from "./pages/ProfilePage";
import SignupPage from "./pages/SignupPage";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password/:uid/:token" element={<ResetPasswordPage />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route
          path="profile"
          element={
            <ProtectedRoute allowedRoles={["HR", "ACCOUNTS", "HYDERABAD", "ADMIN"]}>
              <ProfilePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="admin"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="admin-dashboard"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="dashboard"
          element={
            <ProtectedRoute allowedRoles={["HR", "ADMIN"]}>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="candidates"
          element={
            <ProtectedRoute allowedRoles={["HR", "ADMIN"]}>
              <CandidatesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="call-tracking"
          element={
            <ProtectedRoute allowedRoles={["HR", "ADMIN"]}>
              <CallTrackingPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="interviews"
          element={
            <ProtectedRoute allowedRoles={["HYDERABAD", "ADMIN"]}>
              <InterviewsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="pipeline"
          element={
            <ProtectedRoute allowedRoles={["HYDERABAD", "ADMIN"]}>
              <PipelinePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="payments"
          element={
            <ProtectedRoute allowedRoles={["ACCOUNTS", "ADMIN"]}>
              <PaymentsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="hyderabad"
          element={
            <ProtectedRoute allowedRoles={["HYDERABAD", "ADMIN"]}>
              <HyderabadPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="hyderabad-team"
          element={
            <ProtectedRoute allowedRoles={["HYDERABAD", "ADMIN"]}>
              <HyderabadPage />
            </ProtectedRoute>
          }
        />
      </Route>
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
