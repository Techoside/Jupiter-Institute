import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import "./App.css";
import "./styles/SweetAlert.css";

// Auth
import Login from "./pages/Auth/Login";

// Admin Pages
import AdminLayout from "./components/Layout/AdminLayout";
import Dashboard from "./pages/Dashboard/Dashboard";
import TestSeriesList from "./pages/TestSeries/TestSeriesList";
import CreateTestSeries from "./pages/TestSeries/CreateTestSeries";
import EditTestSeries from "./pages/TestSeries/EditTestSeries";
import AddSection from "./pages/TestSeries/AddSection";
import SectionsManager from "./pages/TestSeries/SectionsManager";
import AddQuestion from "./pages/TestSeries/AddQuestionNew";
import EditQuestion from "./pages/TestSeries/EditQuestion";
import ViewQuestions from "./pages/TestSeries/ViewQuestions";
import Courses from "./pages/Courses/Courses";
import Results from "./pages/Results/Results";
import Leaderboard from "./pages/Results/Leaderboard";
import StudentResults from "./pages/Results/StudentResults";
import Subscriptions from "./pages/Subscriptions/Subscriptions";
import Users from "./pages/Users/Users";
import Settings from "./pages/Settings/Settings";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check for existing authentication on app load
  useEffect(() => {
    const token = localStorage.getItem("authToken");
    const storedUserData = localStorage.getItem("userData");

    if (token && storedUserData) {
      setIsAuthenticated(true);
      setUserData(JSON.parse(storedUserData));
    }

    setLoading(false);
  }, []);

  const handleLogin = (loginData) => {
    setIsAuthenticated(true);
    setUserData(loginData.user);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserData(null);
    localStorage.removeItem("authToken");
    localStorage.removeItem("userData");
  };

  // Show loading spinner while checking authentication
  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <div>Loading...</div>
      </div>
    );
  }

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route
            path="/login"
            element={
              isAuthenticated ? (
                <Navigate to="/admin/dashboard" />
              ) : (
                <Login onLogin={handleLogin} />
              )
            }
          />

          <Route
            path="/admin"
            element={
              isAuthenticated ? (
                <AdminLayout onLogout={handleLogout} />
              ) : (
                <Navigate to="/login" />
              )
            }
          >
            <Route index element={<Navigate to="/admin/dashboard" />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="test-series" element={<TestSeriesList />} />
            <Route path="test-series/create" element={<CreateTestSeries />} />
            <Route path="test-series/:id/edit" element={<EditTestSeries />} />
            <Route
              path="test-series/:id/sections"
              element={<SectionsManager />}
            />
            <Route
              path="test-series/:id/add-section"
              element={<AddSection />}
            />
            <Route
              path="test-series/:seriesId/section/:sectionId/add-question"
              element={<AddQuestion />}
            />
            <Route
              path="test-series/:seriesId/section/:sectionId/edit-question/:questionId"
              element={<EditQuestion />}
            />
            <Route
              path="test-series/:seriesId/section/:sectionId/questions"
              element={<ViewQuestions />}
            />
            <Route path="courses" element={<Courses />} />
            <Route path="users" element={<Users />} />
            <Route path="subscriptions" element={<Subscriptions />} />
            <Route path="results" element={<Results />} />
            <Route path="results/leaderboard" element={<Leaderboard />} />
            <Route path="results/students" element={<StudentResults />} />
            <Route path="settings" element={<Settings />} />
          </Route>

          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
