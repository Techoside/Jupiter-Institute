import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { fetchDashboardStatsAPI } from "../../utils/api";
import "./Dashboard.css";

function Dashboard() {
  const [stats, setStats] = useState({
    registered_users: 0,
    test_series_count: 0,
    plan_count: 0,
    courses: [],
    active_subscription: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadDashboardStats = async () => {
      try {
        setLoading(true);
        const response = await fetchDashboardStatsAPI();
        if (response.success) {
          setStats(response.data);
        } else {
          setError("Failed to load dashboard statistics");
        }
      } catch (err) {
        console.error("Error loading dashboard stats:", err);
        setError("Error loading dashboard statistics");
      } finally {
        setLoading(false);
      }
    };

    loadDashboardStats();
  }, []);

  if (loading) {
    return (
      <div className="dashboard">
        <div className="dashboard-header">
          <h2>Dashboard Overview</h2>
        </div>
        <div style={{ textAlign: "center", padding: "50px" }}>
          <p>Loading dashboard statistics...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard">
        <div className="dashboard-header">
          <h2>Dashboard Overview</h2>
        </div>
        <div style={{ textAlign: "center", padding: "50px", color: "red" }}>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Dashboard Overview</h2>
        <Link to="/admin/test-series/create" className="btn-primary">
          + Create Test Series
        </Link>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div
            className="stat-icon"
            style={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            }}
          >
            <i className="bi bi-journal-text"></i>
          </div>
          <div className="stat-content">
            <h3>{stats.test_series_count}</h3>
            <p>Total Test Series</p>
          </div>
        </div>

        <div className="stat-card">
          <div
            className="stat-icon"
            style={{
              background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
            }}
          >
            <i className="bi bi-people"></i>
          </div>
          <div className="stat-content">
            <h3>{stats.registered_users}</h3>
            <p>Registered Users</p>
          </div>
        </div>

        <div className="stat-card">
          <div
            className="stat-icon"
            style={{
              background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
            }}
          >
            <i className="bi bi-credit-card"></i>
          </div>
          <div className="stat-content">
            <h3>{stats.active_subscription}</h3>
            <p>Active Subscribers</p>
          </div>
        </div>

        <div className="stat-card">
          <div
            className="stat-icon"
            style={{
              background: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
            }}
          >
            <i className="bi bi-card-list"></i>
          </div>
          <div className="stat-content">
            <h3>{stats.plan_count}</h3>
            <p>Total Plans</p>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <div className="card-header">
            <h3>Available Courses</h3>
          </div>
          <div className="activity-list">
            {stats.courses && stats.courses.length > 0 ? (
              stats.courses.map((course) => (
                <div key={course.id} className="activity-item">
                  <div className="activity-content">
                    <p className="activity-action">{course.course_name}</p>
                    <p className="activity-details">
                      <span className="user-name">
                        Created: {new Date(course.created_at).toLocaleDateString()}
                      </span>
                    </p>
                  </div>
                  <span className="activity-time">ID: {course.id}</span>
                </div>
              ))
            ) : (
              <div style={{ padding: "20px", textAlign: "center", color: "#666" }}>
                <p>No courses available</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
