import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import authService from "../services/authService";
import testService from "../services/testService";
import LoadingSpinner from "../components/LoadingSpinner";
import "../styles/dashboard.css";

const Profile = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("history");
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [attemptsSummary, setAttemptsSummary] = useState([]);
  const [collapsedSeries, setCollapsedSeries] = useState({});
  const [stats, setStats] = useState({
    testsAttempted: 0,
    avgScore: 0,
    totalMarks: 0,
    bestScore: 0,
    streakDays: 0,
    totalTimeSpent: 0,
  });

  useEffect(() => {
    fetchTestHistory();
  }, []);

  const fetchTestHistory = async () => {
    try {
      setLoadingHistory(true);
      const response = await testService.getTestAttemptsSummary();

      if (response.success && response.data?.data) {
        const summaryData = response.data.data || [];
        setAttemptsSummary(summaryData);
        
        // Calculate stats from the real data
        const allAttempts = summaryData.flatMap(series => series.attempts || []);
        const totalAttempts = allAttempts.length;
        
        const totalPercentage = allAttempts.reduce(
          (sum, attempt) => sum + (attempt.summary?.percentage || 0),
          0
        );
        const avgScore = totalAttempts > 0 ? Math.round(totalPercentage / totalAttempts) : 0;
        
        const totalMarks = allAttempts.reduce(
          (sum, attempt) => sum + (attempt.summary?.marks_obtained || 0),
          0
        );
        
        const bestScore = allAttempts.reduce(
          (max, attempt) => Math.max(max, attempt.summary?.percentage || 0),
          0
        );
        
        const totalTimeSpent = allAttempts.reduce(
          (sum, attempt) => sum + (attempt.time_taken ? Math.round(attempt.time_taken / 60) : 0),
          0
        );
        
        setStats({
          testsAttempted: totalAttempts,
          avgScore,
          totalMarks,
          bestScore: Math.round(bestScore),
          streakDays: 0, // Can be calculated based on dates if needed
          totalTimeSpent,
        });
      }
    } catch (error) {
      console.error("Error fetching test history:", error);
      setAttemptsSummary([]);
    } finally {
      setLoadingHistory(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatTime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const getGradeColor = (percentage) => {
    if (percentage >= 90) return "var(--success)";
    if (percentage >= 75) return "var(--warning)";
    if (percentage >= 60) return "var(--info)";
    return "var(--error)";
  };

  const toggleSeriesCollapse = (seriesId) => {
    setCollapsedSeries(prev => ({
      ...prev,
      [seriesId]: !prev[seriesId]
    }));
  };

  const getGradeBadgeStyle = (grade) => {
    switch(grade) {
      case 'A+':
      case 'A':
        return { backgroundColor: '#22c55e', color: 'white' };
      case 'B+':
      case 'B':
        return { backgroundColor: '#3b82f6', color: 'white' };
      case 'C+':
      case 'C':
        return { backgroundColor: '#f59e0b', color: 'white' };
      case 'D':
      case 'F':
        return { backgroundColor: '#ef4444', color: 'white' };
      default:
        return { backgroundColor: '#6b7280', color: 'white' };
    }
  };

  return (
    <div className="profile-layout">
      {/* Profile Header */}
      <div className="profile-header">
        <div className="profile-header-content">
          <div className="profile-avatar-section">
            <div className="profile-avatar-large">
              {user?.name?.charAt(0)?.toUpperCase()}
            </div>
            <div className="profile-info">
              <h1 className="profile-name">{user?.name}</h1>
              <p className="profile-email">{user?.email}</p>
              <div className="profile-badges">
                <span className="profile-badge">
                  <i className="fas fa-calendar"></i>
                  Joined{" "}
                  {formatDate(
                    user?.createdAt ||
                      user?.created_at ||
                      new Date().toISOString()
                  )}
                </span>
                <span className="profile-badge">
                  <i className="fas fa-fire"></i>
                  {stats.streakDays} day streak
                </span>
              </div>
            </div>
          </div>

          <div className="profile-quick-stats">
            <div className="quick-stat">
              <div className="stat-value" style={{color:'white'}}>{stats.testsAttempted}</div>
              <div className="stat-label" style={{color:'white'}}>Tests</div>
            </div>
            <div className="quick-stat">
              <div className="stat-value" style={{color:'white'}}>{stats.avgScore}%</div>
              <div className="stat-label" style={{color:'white'}}>Avg Score</div>
            </div>
            <div className="quick-stat">
              <div className="stat-value" style={{color:'white'}}>{stats.bestScore}%</div>
              <div className="stat-label" style={{color:'white'}}>Best Score</div>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Navigation Tabs */}
      <div className="profile-tabs">
        <button
          className={`profile-tab ${activeTab === "history" ? "active" : ""}`}
          onClick={() => setActiveTab("history")}
        >
          <i className="fas fa-history"></i> Test History
        </button>
        <button
          className={`profile-tab ${activeTab === "settings" ? "active" : ""}`}
          onClick={() => setActiveTab("settings")}
        >
          <i className="fas fa-cog"></i> Settings
        </button>
      </div>

      {/* Profile Content */}
      <div className="profile-content">
        {activeTab === "history" && (
          <div className="profile-history">
            <div className="history-header">
              <h2>
                <i className="fas fa-history"></i> Test History
              </h2>
              <p style={{ marginTop: "8px", color: "var(--text-light)" }}>
                View all your test attempts and track your progress
              </p>
            </div>

            {loadingHistory ? (
              <LoadingSpinner />
            ) : attemptsSummary.length === 0 ? (
              <div className="no-test-selected">
                <div className="no-test-icon">
                  <i className="fas fa-clipboard-check"></i>
                </div>
                <h3>No Tests Attempted</h3>
                <p>You haven't attempted any tests yet. Start practicing now!</p>
                <button
                  className="btn btn-primary"
                  onClick={() => navigate("/test-series")}
                >
                  <i className="fas fa-plus"></i> Browse Tests
                </button>
              </div>
            ) : (
              <div className="test-history-list">
                {attemptsSummary.map((testSeries) => (
                  <div key={testSeries.test_series_id} className="test-series-history-section">
                    {/* Test Series Header */}
                    <div className="series-history-header">
                      <div className="series-header-left">
                        <h3>
                          <i className="fas fa-book"></i> {testSeries.test_series_title}
                        </h3>
                        <div className="series-stats-badges">
                          <span className="series-badge">
                            <i className="fas fa-redo"></i> {testSeries.total_attempts} Attempt{testSeries.total_attempts > 1 ? "s" : ""}
                          </span>
                          <span 
                            className="series-badge"
                            style={{
                              backgroundColor: getGradeColor(testSeries.overall_summary.percentage),
                              color: "white"
                            }}
                          >
                            Grade {testSeries.overall_summary.grade}
                          </span>
                        </div>
                      </div>
                      <button
                        className="collapse-expand-btn"
                        onClick={() => toggleSeriesCollapse(testSeries.test_series_id)}
                        aria-label={collapsedSeries[testSeries.test_series_id] ? "Expand attempts" : "Collapse attempts"}
                      >
                        <i className={`fas fa-chevron-${collapsedSeries[testSeries.test_series_id] ? 'down' : 'up'}`}></i>
                        {collapsedSeries[testSeries.test_series_id] ? 'Expand' : 'Collapse'}
                      </button>
                    </div>

                    {/* Overall Summary for this Series */}
                    <div className="series-overall-summary">
                      <div className="summary-stat-item">
                        <span className="summary-stat-label">Overall Score</span>
                        <span className="summary-stat-value">
                          {testSeries.overall_summary.marks_obtained}/{testSeries.overall_summary.max_marks}
                        </span>
                      </div>
                      <div className="summary-stat-item">
                        <span className="summary-stat-label">Percentage</span>
                        <span 
                          className="summary-stat-value"
                          style={{ color: getGradeColor(testSeries.overall_summary.percentage) }}
                        >
                          {testSeries.overall_summary.percentage}%
                        </span>
                      </div>
                      <div className="summary-stat-item">
                        <span className="summary-stat-label">Correct</span>
                        <span className="summary-stat-value" style={{ color: "var(--success)" }}>
                          {testSeries.overall_summary.correct}
                        </span>
                      </div>
                      <div className="summary-stat-item">
                        <span className="summary-stat-label">Incorrect</span>
                        <span className="summary-stat-value" style={{ color: "var(--error)" }}>
                          {testSeries.overall_summary.incorrect}
                        </span>
                      </div>
                      <div className="summary-stat-item">
                        <span className="summary-stat-label">Skipped</span>
                        <span className="summary-stat-value" style={{ color: "var(--warning)" }}>
                          {testSeries.overall_summary.skipped}
                        </span>
                      </div>
                    </div>

                    {/* Individual Attempts */}
                    {testSeries.attempts && testSeries.attempts.length > 0 && (
                      <div 
                        className={`attempts-list-container ${collapsedSeries[testSeries.test_series_id] ? 'collapsed' : 'expanded'}`}
                      >
                        <div className="attempts-grid">
                          {[...testSeries.attempts]
                            .sort((a, b) => {
                              const dateA = a.submitted_at ? new Date(a.submitted_at) : new Date(0);
                              const dateB = b.submitted_at ? new Date(b.submitted_at) : new Date(0);
                              return dateB - dateA;
                            })
                            .map((attempt, index) => {
                              const summary = attempt.summary || {};
                              const percentage = summary.percentage || 0;
                              const totalQuestions = summary.max_marks || 0;
                              
                              return (
                                <div key={attempt.attempt_id || index} className="attempt-card-modern">
                                  {/* Card Header */}
                                  <div className="attempt-card-header">
                                    <div className="attempt-icon">
                                      <i className="fas fa-file-alt"></i>
                                    </div>
                                    <div className="attempt-header-info">
                                      <div className="attempt-title-row">
                                        <h4>Attempt #{attempt.attempt_no || index + 1}</h4>
                                        {summary.grade && (
                                          <span
                                            className="grade-badge-modern"
                                            style={getGradeBadgeStyle(summary.grade)}
                                          >
                                            {summary.grade}
                                          </span>
                                        )}
                                      </div>
                                      <div className="attempt-date">
                                        <i className="fas fa-calendar"></i> {formatDate(attempt.submitted_at)}
                                      </div>
                                    </div>
                                    <div className="attempt-percentage-circle">
                                      <svg viewBox="0 0 120 120" className="percentage-svg">
                                        <circle
                                          cx="60"
                                          cy="60"
                                          r="54"
                                          fill="none"
                                          stroke="#e5e7eb"
                                          strokeWidth="8"
                                        />
                                        <circle
                                          cx="60"
                                          cy="60"
                                          r="54"
                                          fill="none"
                                          stroke={getGradeColor(percentage)}
                                          strokeWidth="8"
                                          strokeDasharray={`${(percentage / 100) * 339.292} 339.292`}
                                          strokeLinecap="round"
                                          transform="rotate(-90 60 60)"
                                        />
                                      </svg>
                                      <div className="percentage-text" style={{ color: getGradeColor(percentage) }}>
                                        {percentage.toFixed(2)}%
                                      </div>
                                    </div>
                                  </div>

                                  {/* Card Stats */}
                                  <div className="attempt-card-stats">
                                    <div className="stat-col">
                                      <div className="stat-item-modern score">
                                        <div className="stat-icon-circle">
                                          <i className="fas fa-bullseye"></i>
                                        </div>
                                        <div className="stat-content">
                                          <div className="stat-value-modern">{summary.marks_obtained || 0}/{totalQuestions}</div>
                                          <div className="stat-label-modern">Score</div>
                                        </div>
                                      </div>
                                      <div className="stat-item-modern correct">
                                        <div className="stat-icon-circle success">
                                          <i className="fas fa-check"></i>
                                        </div>
                                        <div className="stat-content">
                                          <div className="stat-value-modern">{summary.correct || 0}</div>
                                          <div className="stat-label-modern">Correct</div>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="stat-col">
                                      <div className="stat-item-modern incorrect">
                                        <div className="stat-icon-circle error">
                                          <i className="fas fa-times"></i>
                                        </div>
                                        <div className="stat-content">
                                          <div className="stat-value-modern">{summary.incorrect || 0}</div>
                                          <div className="stat-label-modern">Incorrect</div>
                                        </div>
                                      </div>
                                      <div className="stat-item-modern skipped">
                                        <div className="stat-icon-circle warning">
                                          <i className="fas fa-minus"></i>
                                        </div>
                                        <div className="stat-content">
                                          <div className="stat-value-modern">{summary.skipped || 0}</div>
                                          <div className="stat-label-modern">Skipped</div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Card Actions */}
                                  <button
                                    className="review-answers-btn"
                                    onClick={() => navigate(`/review-answers/${attempt.attempt_id}`)}
                                  >
                                    <i className="fas fa-eye"></i> Review Answers
                                  </button>
                                </div>
                              );
                            })}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "settings" && (
          <div className="profile-settings">
            <div className="settings-header">
              <h2>
                <i className="fas fa-user"></i> Profile Information
              </h2>
              <p style={{ marginTop: "8px", color: "var(--text-light)" }}>
                View your profile details
              </p>
            </div>

            <div className="settings-form">
              <div className="form-section">
                <h3>Personal Information</h3>
                <div className="form-row">
                  <div className="profile-info-item">
                    <label className="profile-info-label">
                      <i className="fas fa-user"></i> Full Name
                    </label>
                    <div className="profile-info-value">
                      {user?.name || "Not provided"}
                    </div>
                  </div>
                  <div className="profile-info-item">
                    <label className="profile-info-label">
                      <i className="fas fa-envelope"></i> Email
                    </label>
                    <div className="profile-info-value">
                      {user?.email || "Not provided"}
                    </div>
                  </div>
                </div>

                <div className="form-row">
                  <div className="profile-info-item">
                    <label className="profile-info-label">
                      <i className="fas fa-phone"></i> Phone
                    </label>
                    <div className="profile-info-value">
                      {user?.contact_number || "Not provided"}
                    </div>
                  </div>
                  <div className="profile-info-item">
                    <label className="profile-info-label">
                      <i className="fas fa-book"></i> Course
                    </label>
                    <div className="profile-info-value">
                      {user?.course || "Not provided"}
                    </div>
                  </div>
                </div>

                <div className="form-row">
                  <div className="profile-info-item">
                    <label className="profile-info-label">
                      <i className="fas fa-map-marker-alt"></i> City
                    </label>
                    <div className="profile-info-value">
                      {user?.city || "Not provided"}
                    </div>
                  </div>
                  <div className="profile-info-item">
                    <label className="profile-info-label">
                      <i className="fas fa-map"></i> State
                    </label>
                    <div className="profile-info-value">
                      {user?.state || "Not provided"}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;