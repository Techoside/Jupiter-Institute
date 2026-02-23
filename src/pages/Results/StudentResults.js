import React, { useState } from "react";
import { showInfo } from "../../utils/sweetAlert";
import "./Results.css";

function StudentResults() {
  const [filter, setFilter] = useState({
    searchUser: "",
    testSeries: "all",
    dateRange: "all",
    minScore: "",
    maxScore: "",
  });

  // Mock student results data
  const [results] = useState([
    {
      id: 1,
      userName: "Rahul Kumar",
      email: "rahul@example.com",
      testName: "JEE Mains Full Mock Test 1",
      testSeries: "JEE Advanced",
      score: 285,
      maxScore: 360,
      percentage: 79.17,
      rank: 45,
      totalAttempts: 1250,
      date: "2024-11-15",
      timeTaken: "175 min",
      status: "completed",
    },
    {
      id: 2,
      userName: "Priya Sharma",
      email: "priya@example.com",
      testName: "NEET Physics Section Test",
      testSeries: "NEET",
      score: 156,
      maxScore: 180,
      percentage: 86.67,
      rank: 12,
      totalAttempts: 890,
      date: "2024-11-16",
      timeTaken: "58 min",
      status: "completed",
    },
    {
      id: 3,
      userName: "Amit Patel",
      email: "amit@example.com",
      testName: "Chemistry Organic Test",
      testSeries: "Foundation",
      score: 142,
      maxScore: 200,
      percentage: 71.0,
      rank: 156,
      totalAttempts: 650,
      date: "2024-11-17",
      timeTaken: "82 min",
      status: "completed",
    },
    {
      id: 4,
      userName: "Sneha Gupta",
      email: "sneha@example.com",
      testName: "Mathematics Advanced Test",
      testSeries: "JEE Advanced",
      score: 198,
      maxScore: 240,
      percentage: 82.5,
      rank: 34,
      totalAttempts: 780,
      date: "2024-11-18",
      timeTaken: "145 min",
      status: "completed",
    },
    {
      id: 5,
      userName: "Neha Singh",
      email: "neha@example.com",
      testName: "Biology Full Test",
      testSeries: "NEET",
      score: 0,
      maxScore: 200,
      percentage: 0,
      rank: null,
      totalAttempts: 450,
      date: "2024-11-19",
      timeTaken: "0 min",
      status: "in-progress",
    },
  ]);

  const handleFilterChange = (e) => {
    setFilter({
      ...filter,
      [e.target.name]: e.target.value,
    });
  };

  const exportResults = (format) => {
    showInfo(`Exporting student results as ${format.toUpperCase()}...`);
  };

  const filteredResults = results.filter((result) => {
    const matchesSearch =
      result.userName.toLowerCase().includes(filter.searchUser.toLowerCase()) ||
      result.email.toLowerCase().includes(filter.searchUser.toLowerCase()) ||
      result.testName.toLowerCase().includes(filter.searchUser.toLowerCase());
    
    const matchesTestSeries =
      filter.testSeries === "all" ||
      result.testSeries.toLowerCase() === filter.testSeries.toLowerCase();
    
    return matchesSearch && matchesTestSeries;
  });

  const completedResults = filteredResults.filter(r => r.status === 'completed');

  return (
    <div className="results-page">
      <div className="page-header">
        <div>
          <h2>Student Results</h2>
          <p>Individual student performance tracking</p>
        </div>
        <div className="export-buttons">
          <button className="btn-export" onClick={() => exportResults("pdf")}>
            <i className="bi bi-file-earmark-pdf"></i> Export PDF
          </button>
          <button className="btn-export" onClick={() => exportResults("excel")}>
            <i className="bi bi-file-earmark-spreadsheet"></i> Export Excel
          </button>
        </div>
      </div>

      <div className="filters-card">
        <div className="filters-grid">
          <div className="form-group">
            <label>Search</label>
            <input
              type="text"
              name="searchUser"
              value={filter.searchUser}
              onChange={handleFilterChange}
              placeholder="Search by student, email, or test..."
            />
          </div>

          <div className="form-group">
            <label>Test Series</label>
            <select
              name="testSeries"
              value={filter.testSeries}
              onChange={handleFilterChange}
            >
              <option value="all">All Test Series</option>
              <option value="jee advanced">JEE Advanced</option>
              <option value="neet">NEET</option>
              <option value="foundation">Foundation</option>
            </select>
          </div>

          <div className="form-group">
            <label>Date Range</label>
            <select
              name="dateRange"
              value={filter.dateRange}
              onChange={handleFilterChange}
            >
              <option value="all">All Time</option>
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </select>
          </div>

          <div className="form-group">
            <label>Status</label>
            <select
              name="status"
              value={filter.status}
              onChange={handleFilterChange}
            >
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="in-progress">In Progress</option>
            </select>
          </div>
        </div>
      </div>

      <div className="results-stats">
        <div className="stat-box">
          <h3>{filteredResults.length}</h3>
          <p>Total Results</p>
        </div>
        <div className="stat-box">
          <h3>
            {completedResults.length > 0
              ? (
                  completedResults.reduce((sum, r) => sum + r.percentage, 0) /
                  completedResults.length
                ).toFixed(2)
              : "0.00"}
            %
          </h3>
          <p>Average Score</p>
        </div>
        <div className="stat-box">
          <h3>
            {completedResults.length > 0
              ? Math.max(...completedResults.map((r) => r.score))
              : 0}
          </h3>
          <p>Highest Score</p>
        </div>
        <div className="stat-box">
          <h3>{completedResults.length}</h3>
          <p>Completed Tests</p>
        </div>
      </div>

      <div className="results-table-container">
        <table className="results-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Test Name</th>
              <th>Series</th>
              <th>Score</th>
              <th>Percentage</th>
              <th>Rank</th>
              <th>Time Taken</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredResults.map((result) => (
              <tr key={result.id}>
                <td>
                  <div className="user-info">
                    <strong>{result.userName}</strong>
                    <small>{result.email}</small>
                  </div>
                </td>
                <td>
                  <span className="test-name">{result.testName}</span>
                </td>
                <td>
                  <span className="series-badge">{result.testSeries}</span>
                </td>
                <td>
                  <span className="score-display">
                    {result.score}/{result.maxScore}
                  </span>
                </td>
                <td>
                  <span
                    className={`percentage-badge ${
                      result.percentage >= 80
                        ? "excellent"
                        : result.percentage >= 60
                        ? "good"
                        : result.percentage >= 40
                        ? "average"
                        : "poor"
                    }`}
                  >
                    {result.percentage.toFixed(2)}%
                  </span>
                </td>
                <td>
                  {result.rank ? (
                    <span className="rank-badge">#{result.rank}</span>
                  ) : (
                    <span className="text-muted">-</span>
                  )}
                </td>
                <td>{result.timeTaken}</td>
                <td>{result.date}</td>
                <td>
                  <span
                    className={`status-badge status-${result.status}`}
                  >
                    {result.status === "completed" ? "Completed" : "In Progress"}
                  </span>
                </td>
                <td>
                  <button className="btn-view-details" disabled={result.status !== "completed"}>
                    View Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredResults.length === 0 && (
        <div className="empty-state">
          <i className="bi bi-inbox" style={{ fontSize: "48px", color: "#ccc" }}></i>
          <p>No results found</p>
        </div>
      )}
    </div>
  );
}

export default StudentResults;
