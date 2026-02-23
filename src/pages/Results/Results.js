import React, { useState } from "react";
import { showInfo } from "../../utils/sweetAlert";
import "./Results.css";

function Results() {
  const [filter, setFilter] = useState({
    testSeries: "all",
    dateRange: "all",
    searchUser: "",
  });

  // Mock data
  const [results] = useState([
    {
      id: 1,
      userName: "Rahul Kumar",
      email: "rahul@example.com",
      testName: "JEE Mains Full Mock Test 1",
      score: 285,
      maxScore: 360,
      percentage: 79.17,
      rank: 45,
      totalAttempts: 1250,
      date: "2024-11-15",
      timeTaken: "175 min",
    },
    {
      id: 2,
      userName: "Priya Sharma",
      email: "priya@example.com",
      testName: "NEET Physics Section Test",
      score: 156,
      maxScore: 180,
      percentage: 86.67,
      rank: 12,
      totalAttempts: 890,
      date: "2024-11-16",
      timeTaken: "58 min",
    },
    {
      id: 3,
      userName: "Amit Patel",
      email: "amit@example.com",
      testName: "Chemistry Organic Test",
      score: 142,
      maxScore: 200,
      percentage: 71.0,
      rank: 156,
      totalAttempts: 650,
      date: "2024-11-17",
      timeTaken: "82 min",
    },
    {
      id: 4,
      userName: "Sneha Gupta",
      email: "sneha@example.com",
      testName: "Mathematics Advanced Test",
      score: 198,
      maxScore: 240,
      percentage: 82.5,
      rank: 34,
      totalAttempts: 780,
      date: "2024-11-18",
      timeTaken: "145 min",
    },
  ]);

  const handleFilterChange = (e) => {
    setFilter({
      ...filter,
      [e.target.name]: e.target.value,
    });
  };

  const exportResults = (format) => {
    showInfo(`Exporting results as ${format.toUpperCase()}...`);
    // In production, this would trigger actual file download
  };

  const filteredResults = results.filter((result) => {
    const matchesSearch =
      result.userName.toLowerCase().includes(filter.searchUser.toLowerCase()) ||
      result.email.toLowerCase().includes(filter.searchUser.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="results-page">
      <div className="page-header">
        <div>
          <h2>Test Results & Rankings</h2>
          <p>View and analyze student performance</p>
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
            <label>Search User</label>
            <input
              type="text"
              name="searchUser"
              value={filter.searchUser}
              onChange={handleFilterChange}
              placeholder="Search by name or email..."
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
              <option value="jee">JEE Tests</option>
              <option value="neet">NEET Tests</option>
              <option value="other">Other Tests</option>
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
        </div>
      </div>

      <div className="results-stats">
        <div className="stat-box">
          <h3>{filteredResults.length}</h3>
          <p>Total Results</p>
        </div>
        <div className="stat-box">
          <h3>
            {(
              filteredResults.reduce((sum, r) => sum + r.percentage, 0) /
              filteredResults.length
            ).toFixed(2)}
            %
          </h3>
          <p>Average Score</p>
        </div>
        <div className="stat-box">
          <h3>{Math.max(...filteredResults.map((r) => r.score))}</h3>
          <p>Highest Score</p>
        </div>
        <div className="stat-box">
          <h3>{Math.min(...filteredResults.map((r) => r.score))}</h3>
          <p>Lowest Score</p>
        </div>
      </div>

      <div className="results-table-container">
        <table className="results-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>User</th>
              <th>Test Name</th>
              <th>Score</th>
              <th>Percentage</th>
              <th>Time Taken</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredResults.map((result) => (
              <tr key={result.id}>
                <td>
                  <span className="rank-badge">#{result.rank}</span>
                </td>
                <td>
                  <div className="user-info">
                    <strong>{result.userName}</strong>
                    <small>{result.email}</small>
                  </div>
                </td>
                <td>{result.testName}</td>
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
                <td>{result.timeTaken}</td>
                <td>{result.date}</td>
                <td>
                  <button className="btn-view-details">View Details</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredResults.length === 0 && (
        <div className="empty-state">
          <p>No results found</p>
        </div>
      )}
    </div>
  );
}

export default Results;
