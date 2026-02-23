import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import LoadingSpinner from "../components/LoadingSpinner";
import testService from "../services/testService";
import { formatDate } from "../utils/helpers";
import "../styles/dashboard.css";

const Dashboard = () => {
  const [recentTests, setRecentTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalTests: 0,
    attempted: 0,
    avgScore: 0,
    bestRank: 0,
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const result = await testService.getDashboard();
      if (result.success) {
        setStats({
          totalTests: result.stats.total_tests_available || 0,
          attempted: result.stats.tests_attempted || 0,
          avgScore: result.stats.average_score || 0,
          bestRank: result.stats.best_rank || 0,
        });
        setRecentTests(result.recentTests || []);
      }
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  const getGradeColor = (grade) => {
    if (grade === "A+" || grade === "A") return "var(--success)";
    if (grade === "B+" || grade === "B") return "var(--primary)";
    if (grade === "C") return "var(--warning)";
    return "var(--error)";
  };

  return (
    <>
      <div className="dashboard">
        <div className="dashboard-container">
          {/* Welcome Section */}
          <div className="dashboard-hero">
            <h1>
              <i className="fas fa-tachometer-alt"></i> Dashboard
            </h1>
            <p>Welcome back! Continue your preparation journey</p>
          </div>

          {/* Stats Section */}
          <div className="dashboard-stats">
            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-book"></i>
              </div>
              <div className="stat-value">{stats.totalTests}</div>
              <div className="stat-label">Total Tests Available</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-check-circle"></i>
              </div>
              <div className="stat-value">{stats.attempted}</div>
              <div className="stat-label">Tests Attempted</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-chart-line"></i>
              </div>
              <div className="stat-value">{stats.avgScore}%</div>
              <div className="stat-label">Average Score</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-trophy"></i>
              </div>
              <div className="stat-value">#{stats.bestRank}</div>
              <div className="stat-label">Best Rank</div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="quick-actions-section">
            <h2>
              <i className="fas fa-bolt"></i> Quick Actions
            </h2>
            <div className="quick-actions-grid">
              <Link to="/test-series" className="action-card">
                <div className="action-icon">
                  <i className="fas fa-graduation-cap"></i>
                </div>
                <div className="action-content">
                  <h3>Browse Test Series</h3>
                  <p>Explore all available test series</p>
                </div>
                <div className="action-arrow">
                  <i className="fas fa-arrow-right"></i>
                </div>
              </Link>

              <Link to="/my-tests" className="action-card">
                <div className="action-icon">
                  <i className="fas fa-history"></i>
                </div>
                <div className="action-content">
                  <h3>My Tests</h3>
                  <p>View your test history and results</p>
                </div>
                <div className="action-arrow">
                  <i className="fas fa-arrow-right"></i>
                </div>
              </Link>

              <Link to="/subscriptions" className="action-card">
                <div className="action-icon">
                  <i className="fas fa-crown"></i>
                </div>
                <div className="action-content">
                  <h3>Upgrade to Premium</h3>
                  <p>Access premium tests and features</p>
                </div>
                <div className="action-arrow">
                  <i className="fas fa-arrow-right"></i>
                </div>
              </Link>

              <Link to="/profile" className="action-card">
                <div className="action-icon">
                  <i className="fas fa-user"></i>
                </div>
                <div className="action-content">
                  <h3>Manage Profile</h3>
                  <p>Update your profile and settings</p>
                </div>
                <div className="action-arrow">
                  <i className="fas fa-arrow-right"></i>
                </div>
              </Link>
            </div>
          </div>

          {/* Recent Tests Section */}
          <div className="recent-tests-section">
            <div className="section-header">
              <h2>
                <i className="fas fa-clock"></i> Recent Test Attempts
              </h2>
              <Link to="/my-tests" className="view-all-btn">
                View All <i className="fas fa-arrow-right"></i>
              </Link>
            </div>

            {loading ? (
              <LoadingSpinner />
            ) : recentTests.length > 0 ? (
              <div className="recent-attempts-list">
                {recentTests.map((test) => (
                  <div key={test.attempt_id} className="recent-attempt-card">
                    <div className="attempt-info">
                      <h4>{test.test_series_title}</h4>
                      <p className="attempt-meta">
                        <span>Attempt #{test.attempt_no}</span>
                        <span className="separator">•</span>
                        <span>{formatDate(test.submitted_at)}</span>
                      </p>
                    </div>
                    <div className="attempt-stats">
                      <div className="attempt-score">
                        <span className="score-value">{test.score}</span>
                        <span className="score-label">Score</span>
                      </div>
                      <div className="attempt-percentage">
                        <span className="percentage-value">
                          {test.percentage}%
                        </span>
                        <span className="percentage-label">Percentage</span>
                      </div>
                      <div
                        className="attempt-grade"
                        style={{ backgroundColor: getGradeColor(test.grade) }}
                      >
                        {test.grade}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-state-icon">
                  <i className="fas fa-clipboard-list"></i>
                </div>
                <h3>No tests attempted yet</h3>
                <p>Start your preparation by taking your first test</p>
                <Link to="/test-series" className="btn btn-primary">
                  <i className="fas fa-play"></i> Start Testing
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
