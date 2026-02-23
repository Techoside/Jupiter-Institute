import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import LoadingSpinner from "../components/LoadingSpinner";
import { formatDate } from "../utils/helpers";
import testService from "../services/testService";
import "../styles/dashboard.css";

const MyTests = () => {
  const navigate = useNavigate();
  const [attemptedTests, setAttemptedTests] = useState([]);
  const [attemptsSummary, setAttemptsSummary] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTest, setSelectedTest] = useState(null);
  const [activeView, setActiveView] = useState("overview"); // overview, leaderboard
  const [leaderboard, setLeaderboard] = useState([]);
  const [loadingLeaderboard, setLoadingLeaderboard] = useState(false);
  const [sortBy, setSortBy] = useState("score"); // score, time, date
  const [filterBy, setFilterBy] = useState("all"); // all, physics, chemistry, etc.
  const [expandedSeries, setExpandedSeries] = useState({}); // Track expanded/collapsed series
  const [userRanks, setUserRanks] = useState({}); // Store user ranks for each test series

  useEffect(() => {
    fetchAttemptedTests();
    fetchAttemptsSummary();
  }, []);

  useEffect(() => {
    // Fetch leaderboards to get user ranks
    if (attemptsSummary.length > 0) {
      fetchAllUserRanks();
    }
  }, [attemptsSummary]);

  const fetchAttemptedTests = async () => {
    try {
      setLoading(true);
      const response = await testService.getOverallSummary();

      /* console.log("Fetched Tests:", response); */

      if (response.success) {
        // Map the API response to match the expected format
        const formattedTests = response.data.data || [];
        setAttemptedTests(formattedTests);
      } else {
        console.error("Failed to fetch tests:", response.message);
        setAttemptedTests([]);
      }
    } catch (error) {
      console.error("Error fetching attempted tests:", error);
      setAttemptedTests([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchAttemptsSummary = async () => {
    try {
      const response = await testService.getTestAttemptsSummary();

      /* console.log("Attempts Summary:", response); */

      if (response.success && response.data?.data) {
        // Extract the array from nested data structure
        const summaryData = response.data.data || [];
        setAttemptsSummary(summaryData);

        // Initialize all series as expanded by default
        const initialExpanded = {};
        summaryData.forEach((series) => {
          initialExpanded[series.test_series_id] = true;
        });
        setExpandedSeries(initialExpanded);
      } else {
        console.error("Failed to fetch attempts summary:", response.message);
        setAttemptsSummary([]);
      }
    } catch (error) {
      console.error("Error fetching attempts summary:", error);
      setAttemptsSummary([]);
    }
  };

  const fetchAllUserRanks = async () => {
    const ranks = {};
    for (const series of attemptsSummary) {
      try {
        const response = await testService.getTestSeriesLeaderboard(
          series.test_series_id,
        );
        if (response.success && response?.data?.leaderboard) {
          const userEntry = response.data.leaderboard.find(
            (entry) => entry.is_current_user,
          );
          if (userEntry) {
            ranks[series.test_series_id] = userEntry.rank;
          }
        }
      } catch (error) {
        console.error(
          `Error fetching rank for series ${series.test_series_id}:`,
          error,
        );
      }
    }
    setUserRanks(ranks);
  };

  const toggleSeriesExpansion = (seriesId) => {
    setExpandedSeries((prev) => ({
      ...prev,
      [seriesId]: !prev[seriesId],
    }));
  };

  const fetchLeaderboard = async (testSeriesId) => {
    try {
      setLoadingLeaderboard(true);
      const response = await testService.getTestSeriesLeaderboard(testSeriesId);

      /* console.log("Leaderboard:", response); */

      if (response.success && response?.data?.leaderboard) {
        const leaderboardData = response.data.leaderboard || [];
        setLeaderboard(leaderboardData);
      } else {
        console.error("Failed to fetch leaderboard:", response.message);
        setLeaderboard([]);
      }
    } catch (error) {
      console.error("Error fetching leaderboard:", error);
      setLeaderboard([]);
    } finally {
      setLoadingLeaderboard(false);
    }
  };

  const getPerformanceColor = (percentage) => {
    if (percentage >= 90) return "var(--success)";
    if (percentage >= 75) return "var(--warning)";
    if (percentage >= 60) return "var(--info)";
    return "var(--error)";
  };

  const formatTime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const getSubjectIcon = (subject) => {
    const icons = {
      physics: "fas fa-atom",
      chemistry: "fas fa-flask",
      biology: "fas fa-microscope",
      maths: "fas fa-calculator",
      mathematics: "fas fa-calculator",
    };
    return icons[subject.toLowerCase()] || "fas fa-book";
  };

  const filteredTests = attemptedTests.filter((test) => {
    if (filterBy === "all") return true;
    return test.subject.toLowerCase() === filterBy.toLowerCase();
  });

  const sortedTests = [...filteredTests].sort((a, b) => {
    switch (sortBy) {
      case "score":
        return b.percentage - a.percentage;
      case "time":
        return new Date(b.date) - new Date(a.date); // Descending order (newest first)
      case "rank":
        return a.rank - b.rank;
      default:
        return new Date(b.date) - new Date(a.date); // Descending order (newest first)
    }
  });

  if (loading) return <LoadingSpinner />;

  return (
    <div className="my-tests-layout">
      {/* Header Section */}
      <div className="my-tests-header">
        <div className="my-tests-header-content">
          <div className="header-title-section">
            <h1>
              <i className="fas fa-clipboard-check"></i> My Tests
            </h1>
            <p>Track your progress and compare with others</p>
          </div>

          <div className="header-stats">
            <div className="header-stat">
              <div className="stat-value" style={{ color: "white" }}>
                {attemptsSummary.reduce(
                  (total, series) => total + (series.total_attempts || 0),
                  0,
                )}
              </div>
              <div className="stat-label" style={{ color: "white" }}>
                Tests Taken
              </div>
            </div>
            <div className="header-stat">
              <div className="stat-value" style={{ color: "white" }}>
                {(() => {
                  const allAttempts = attemptsSummary.flatMap(
                    (series) => series.attempts || [],
                  );
                  const totalPercentage = allAttempts.reduce(
                    (sum, attempt) => sum + (attempt.summary?.percentage || 0),
                    0,
                  );
                  return allAttempts.length > 0
                    ? Math.round(totalPercentage / allAttempts.length)
                    : 0;
                })()}
                %
              </div>
              <div className="stat-label" style={{ color: "white" }}>
                Avg Score
              </div>
            </div>
            <div className="header-stat">
              <div className="stat-value" style={{ color: "white" }}>
                {(() => {
                  const ranks = Object.values(userRanks).filter(
                    (rank) => rank && rank > 0,
                  );
                  return ranks.length > 0 ? `#${Math.min(...ranks)}` : "N/A";
                })()}
              </div>
              <div className="stat-label" style={{ color: "white" }}>
                Best Rank
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Controls Section */}
      <div className="my-tests-controls">
        <div className="controls-content">
          <div className="view-toggle">
            <button
              className={`toggle-btn ${
                activeView === "overview" ? "active" : ""
              }`}
              onClick={() => setActiveView("overview")}
            >
              <i className="fas fa-list"></i> Test Overview
            </button>
            <button
              className={`toggle-btn ${
                activeView === "leaderboard" ? "active" : ""
              }`}
              onClick={() => setActiveView("leaderboard")}
            >
              <i className="fas fa-trophy"></i> Leaderboards
            </button>
          </div>

          <div className="filters">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="filter-select"
            >
              <option value="time">Sort by Date</option>
              <option value="score">Sort by Score</option>
              <option value="rank">Sort by Rank</option>
            </select>

            <select
              value={filterBy}
              onChange={(e) => setFilterBy(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Subjects</option>
              <option value="physics">Physics</option>
              <option value="chemistry">Chemistry</option>
              <option value="biology">Biology</option>
              <option value="maths">Mathematics</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="my-tests-content">
        {activeView === "overview" && (
          <div className="tests-overview">
            {attemptsSummary.length === 0 ? (
              <div className="no-test-selected">
                <div className="no-test-icon">
                  <i className="fas fa-clipboard-check"></i>
                </div>
                <h3>No Tests Attempted</h3>
                <p>
                  You haven't attempted any tests yet. Start practicing now!
                </p>
                <button
                  className="btn btn-primary"
                  onClick={() => navigate("/test-series")}
                >
                  <i className="fas fa-plus"></i> Browse Tests
                </button>
              </div>
            ) : (
              attemptsSummary.map((testSeries) => (
                <div
                  key={testSeries.test_series_id}
                  className="test-series-section"
                >
                  {/* Test Series Header */}
                  <div className="test-series-header">
                    <div className="series-title-section">
                      <div className="series-title-row">
                        <h2>
                          <i className="fas fa-book"></i>{" "}
                          {testSeries.test_series_title}
                        </h2>
                        <div className="series-actions">
                          <button
                            className="expand-collapse-btn"
                            onClick={() =>
                              toggleSeriesExpansion(testSeries.test_series_id)
                            }
                            aria-label={
                              expandedSeries[testSeries.test_series_id]
                                ? "Collapse"
                                : "Expand"
                            }
                          >
                            <i
                              className={`fas fa-chevron-${
                                expandedSeries[testSeries.test_series_id]
                                  ? "up"
                                  : "down"
                              }`}
                            ></i>
                            {expandedSeries[testSeries.test_series_id]
                              ? "Collapse"
                              : "Expand"}{" "}
                            Attempts
                          </button>
                          <button
                            className="leaderboard-btn"
                            onClick={() => {
                              setSelectedTest(testSeries);
                              setActiveView("leaderboard");
                              fetchLeaderboard(testSeries.test_series_id);
                            }}
                          >
                            <i className="fas fa-trophy"></i>
                            Leaderboard
                          </button>
                        </div>
                      </div>
                      <div className="series-meta">
                        <span>
                          <i className="fas fa-redo"></i>{" "}
                          {testSeries.total_attempts} Attempt
                          {testSeries.total_attempts > 1 ? "s" : ""}
                        </span>
                      </div>
                    </div>

                    {/* Overall Summary Card */}
                    <div className="overall-summary-card">
                      <div className="summary-header">
                        <h4>Overall Performance</h4>
                        <span
                          className="grade-badge"
                          style={{
                            backgroundColor:
                              testSeries.overall_summary.grade === "A"
                                ? "var(--success)"
                                : testSeries.overall_summary.grade === "B"
                                  ? "var(--info)"
                                  : testSeries.overall_summary.grade === "C"
                                    ? "var(--warning)"
                                    : "var(--error)",
                          }}
                        >
                          Grade {testSeries.overall_summary.grade}
                        </span>
                      </div>
                      <div className="summary-stats">
                        <div className="summary-stat">
                          <span className="stat-label">Score</span>
                          <span className="stat-value">
                            {testSeries.overall_summary.marks_obtained}/
                            {testSeries.overall_summary.max_marks}
                          </span>
                        </div>
                        <div className="summary-stat">
                          <span className="stat-label">Percentage</span>
                          <span
                            className="stat-value"
                            style={{
                              color: getPerformanceColor(
                                testSeries.overall_summary.percentage,
                              ),
                            }}
                          >
                            {testSeries.overall_summary.percentage}%
                          </span>
                        </div>
                        <div className="summary-stat">
                          <span className="stat-label">Correct</span>
                          <span
                            className="stat-value"
                            style={{ color: "var(--success)" }}
                          >
                            {testSeries.overall_summary.correct}
                          </span>
                        </div>
                        <div className="summary-stat">
                          <span className="stat-label">Incorrect</span>
                          <span
                            className="stat-value"
                            style={{ color: "var(--error)" }}
                          >
                            {testSeries.overall_summary.incorrect}
                          </span>
                        </div>
                        <div className="summary-stat">
                          <span className="stat-label">Skipped</span>
                          <span
                            className="stat-value"
                            style={{ color: "var(--warning)" }}
                          >
                            {testSeries.overall_summary.skipped}
                          </span>
                        </div>
                        <div className="summary-stat">
                          <span className="stat-label">Total Questions</span>
                          <span className="stat-value">
                            {testSeries.overall_summary.total_questions}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Individual Attempt Cards */}
                  {expandedSeries[testSeries.test_series_id] && (
                    <div className="tests-grid">
                      {testSeries.attempts &&
                        [...testSeries.attempts]
                          .sort((a, b) => {
                            // Sort attempts in descending order by date (newest first)
                            const dateA = a.submitted_at
                              ? new Date(a.submitted_at)
                              : new Date(0);
                            const dateB = b.submitted_at
                              ? new Date(b.submitted_at)
                              : new Date(0);
                            return dateB - dateA;
                          })
                          .map((attempt, index) => {
                            const summary = attempt.summary || {};
                            return (
                              <div
                                key={attempt.attempt_id || index}
                                className="test-overview-card"
                              >
                                <div className="test-card-header">
                                  <div className="test-info">
                                    <div className="test-subject-icon">
                                      <i className="fas fa-file-alt"></i>
                                    </div>
                                    <div className="test-details">
                                      <h3>
                                        Attempt #
                                        {attempt.attempt_no || index + 1}
                                        {summary.grade && (
                                          <span
                                            className="grade-badge-small"
                                            style={{
                                              backgroundColor:
                                                summary.grade === "A"
                                                  ? "var(--success)"
                                                  : summary.grade === "B"
                                                    ? "var(--info)"
                                                    : summary.grade === "C"
                                                      ? "var(--warning)"
                                                      : "var(--error)",
                                              marginLeft: "8px",
                                              padding: "2px 8px",
                                              borderRadius: "4px",
                                              fontSize: "12px",
                                              color: "white",
                                              fontWeight: "600",
                                            }}
                                          >
                                            {summary.grade}
                                          </span>
                                        )}
                                      </h3>
                                      <div className="test-meta">
                                        <span>
                                          <i className="fas fa-calendar"></i>{" "}
                                          {attempt.submitted_at
                                            ? formatDate(attempt.submitted_at)
                                            : "N/A"}
                                        </span>
                                        {attempt.time_taken && (
                                          <span>
                                            <i className="fas fa-clock"></i>{" "}
                                            {formatTime(
                                              Math.round(
                                                attempt.time_taken / 60,
                                              ),
                                            )}
                                          </span>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                  <div className="test-score-badge">
                                    <div
                                      className="score-circle"
                                      style={{
                                        borderColor: getPerformanceColor(
                                          summary.percentage || 0,
                                        ),
                                      }}
                                    >
                                      <span
                                        style={{
                                          color: getPerformanceColor(
                                            summary.percentage || 0,
                                          ),
                                          fontSize: "13px",
                                        }}
                                      >
                                        {summary.percentage
                                          ? summary.percentage.toFixed(2)
                                          : 0}
                                        %
                                      </span>
                                    </div>
                                  </div>
                                </div>

                                <div className="test-stats-grid">
                                  <div className="stat-item">
                                    <div className="stat-icon">
                                      <i className="fas fa-bullseye"></i>
                                    </div>
                                    <div className="stat-info">
                                      <span className="stat-value">
                                        {summary.marks_obtained || 0}/
                                        {summary.max_marks || 0}
                                      </span>
                                      <span className="stat-label">Score</span>
                                    </div>
                                  </div>

                                  <div className="stat-item">
                                    <div className="stat-icon">
                                      <i className="fas fa-check-circle"></i>
                                    </div>
                                    <div className="stat-info">
                                      <span
                                        className="stat-value"
                                        style={{ color: "rgb(34, 197, 94)" }}
                                      >
                                        {summary.correct || 0}
                                      </span>
                                      <span className="stat-label">
                                        Correct
                                      </span>
                                    </div>
                                  </div>

                                  <div className="stat-item">
                                    <div className="stat-icon">
                                      <i className="fas fa-times-circle"></i>
                                    </div>
                                    <div className="stat-info">
                                      <span
                                        className="stat-value"
                                        style={{ color: "rgb(239, 68, 68)" }}
                                      >
                                        {summary.incorrect || 0}
                                      </span>
                                      <span className="stat-label">
                                        Incorrect
                                      </span>
                                    </div>
                                  </div>

                                  <div className="stat-item">
                                    <div className="stat-icon">
                                      <i className="fas fa-minus-circle"></i>
                                    </div>
                                    <div className="stat-info">
                                      <span
                                        className="stat-value"
                                        style={{ color: "rgb(251, 146, 60)" }}
                                      >
                                        {summary.skipped || 0}
                                      </span>
                                      <span className="stat-label">
                                        Skipped
                                      </span>
                                    </div>
                                  </div>
                                </div>

                                <div className="test-actions">
                                  <button
                                    className="btn btn-primary"
                                    onClick={() =>
                                      navigate(
                                        `/review-answers/${attempt.attempt_id}`,
                                      )
                                    }
                                  >
                                    <i className="fas fa-eye"></i> Review
                                    Answers
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {activeView === "leaderboard" && (
          <div className="leaderboard-view">
            <div className="leaderboard-header">
              <div className="leaderboard-title">
                <button
                  className="back-btn"
                  onClick={() => setActiveView("overview")}
                >
                  <i className="fas fa-arrow-left"></i>
                </button>
                <div>
                  <h2>
                    <i className="fas fa-trophy"></i>
                    {selectedTest
                      ? selectedTest.name
                      : "Select a test to view leaderboard"}
                  </h2>
                  {selectedTest && (
                    <p>Leaderboard for {formatDate(selectedTest.date)}</p>
                  )}
                </div>
              </div>

              {selectedTest && (
                <div className="leaderboard-stats">
                  <div className="lb-stat">
                    <span className="lb-stat-value">{leaderboard.length}</span>
                    <span className="lb-stat-label">Participants</span>
                  </div>
                  <div className="lb-stat">
                    <span className="lb-stat-value">#{selectedTest.rank}</span>
                    <span className="lb-stat-label">Your Rank</span>
                  </div>
                </div>
              )}
            </div>

            {selectedTest ? (
              <div className="leaderboard-content">
                {loadingLeaderboard ? (
                  <LoadingSpinner />
                ) : (
                  <div className="leaderboard-table">
                    <div className="leaderboard-table-header">
                      <div className="lb-col-rank">Rank</div>
                      <div className="lb-col-user">Student</div>
                      <div className="lb-col-score">Score</div>
                      <div className="lb-col-percentage">Percentage</div>
                      <div className="lb-col-time">Time</div>
                    </div>

                    <div className="leaderboard-table-body">
                      {leaderboard.map((entry, index) => {
                        const bestAttempt = entry.best_attempt || {};
                        const summary = bestAttempt.summary || {};
                        // Create initials from user name
                        const getInitials = (name) => {
                          return name
                            ? name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")
                                .toUpperCase()
                            : "?";
                        };

                        return (
                          <div
                            key={entry.user_id || index}
                            className={`leaderboard-row ${
                              entry.isCurrentUser ? "current-user" : ""
                            } ${entry.rank <= 3 ? "top-performer" : ""}`}
                          >
                            <div className="lb-col-rank">
                              <div className="rank-badge">
                                {entry.rank <= 3 && (
                                  <i
                                    className={`fas fa-medal ${
                                      entry.rank === 1
                                        ? "gold"
                                        : entry.rank === 2
                                          ? "silver"
                                          : "bronze"
                                    }`}
                                  ></i>
                                )}
                                <span>#{entry.rank}</span>
                              </div>
                            </div>

                            <div className="lb-col-user">
                              <div className="user-info">
                                <div className="user-avatar">
                                  {getInitials(entry.user_name)}
                                </div>
                                <div className="user-name">
                                  {entry.user_name || "Unknown"}
                                  {entry.isCurrentUser && (
                                    <span className="you-badge">You</span>
                                  )}
                                </div>
                              </div>
                            </div>

                            <div className="lb-col-score">
                              <strong>
                                {entry.score || 0}/{summary.max_marks || 0}
                              </strong>
                            </div>

                            <div className="lb-col-percentage">
                              <span
                                style={{
                                  color: getPerformanceColor(
                                    entry.percentage || 0,
                                  ),
                                }}
                              >
                                {entry.percentage
                                  ? entry.percentage.toFixed(2)
                                  : 0}
                                %
                              </span>
                            </div>

                            <div className="lb-col-time">
                              {entry.time_taken_human || "N/A"}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="no-test-selected">
                <div className="no-test-icon">
                  <i className="fas fa-trophy"></i>
                </div>
                <h3>Select a Test</h3>
                <p>Choose a test from the overview to view its leaderboard</p>
                <button
                  className="btn btn-primary"
                  onClick={() => setActiveView("overview")}
                >
                  <i className="fas fa-arrow-left"></i> Go to Overview
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyTests;
