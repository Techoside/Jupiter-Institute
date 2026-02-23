import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { TestProvider } from "./context/TestContext";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";
import ScrollToTop from "./components/ScrollToTop";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Auth Pages
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";

// Main Pages
import LandingPage from "./pages/LandingPage";
import CoursePlans from "./pages/CoursePlans";
import Dashboard from "./pages/Dashboard";
import TestSeries from "./pages/TestSeries";
import TestDetails from "./pages/TestDetails";
import TestInterface from "./pages/TestInterface";
import Results from "./pages/Results";
import AttemptHistory from "./pages/AttemptHistory";
import ReviewAnswers from "./pages/ReviewAnswers";
import Subscriptions from "./pages/Subscriptions";
import MyTests from "./pages/MyTests";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import TermsConditions from "./pages/TermsConditions";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import HelpCenter from "./pages/HelpCenter";
import ContactUs from "./pages/ContactUs";
import FAQ from "./pages/FAQ";
import ReportIssue from "./pages/ReportIssue";
import RefundPolicy from "./pages/RefundPolicy";
import CookiePolicy from "./pages/CookiePolicy";

import "./styles/global.css";
import "./App.css";

function AppContent() {
  const location = useLocation();
  const isTestInterface =
    location.pathname.includes("/test/") &&
    location.pathname.includes("/start");
  const isLandingPage = location.pathname === "/";
  const isCoursePlansPage =
    location.pathname.includes("/course/") &&
    location.pathname.includes("/plans");

  return (
    <div className="App">
      <ScrollToTop />
      {!isTestInterface && !isLandingPage && !isCoursePlansPage && <Navbar />}
      <Routes>
        {/* Public Routes */}
        <Route
          path="/"
          element={
            <PublicRoute>
              <LandingPage />
            </PublicRoute>
          }
        />
        <Route path="/course/:courseId/plans" element={<CoursePlans />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/terms" element={<TermsConditions />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/help" element={<HelpCenter />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/report-issue" element={<ReportIssue />} />
        <Route path="/refund-policy" element={<RefundPolicy />} />
        <Route path="/cookie-policy" element={<CookiePolicy />} />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/test-series"
          element={
            <ProtectedRoute>
              <TestSeries />
            </ProtectedRoute>
          }
        />
        <Route
          path="/test/:id"
          element={
            <ProtectedRoute>
              <TestDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/test-details/:id"
          element={
            <ProtectedRoute>
              <TestDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/test/:id/start"
          element={
            <ProtectedRoute>
              <TestInterface />
            </ProtectedRoute>
          }
        />
        <Route
          path="/test/:id/result/:attemptId"
          element={
            <ProtectedRoute>
              <Results />
            </ProtectedRoute>
          }
        />
        <Route
          path="/test/:testSeriesId/attempts"
          element={
            <ProtectedRoute>
              <AttemptHistory />
            </ProtectedRoute>
          }
        />
        <Route
          path="/test/:testSeriesId/review/:attemptId"
          element={
            <ProtectedRoute>
              <ReviewAnswers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/review-answers/:attemptId"
          element={
            <ProtectedRoute>
              <ReviewAnswers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-tests"
          element={
            <ProtectedRoute>
              <MyTests />
            </ProtectedRoute>
          }
        />
        <Route
          path="/subscriptions"
          element={
            <ProtectedRoute>
              <Subscriptions />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          }
        />
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {!isTestInterface && !isLandingPage && <Footer />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <TestProvider>
          <AppContent />
        </TestProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
