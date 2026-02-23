import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import { fetchTestSeriesAPI, deleteTestSeriesAPI } from "../../utils/api";
import "./TestSeriesList.css";

function TestSeriesList() {
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [testSeries, setTestSeries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Helper function to safely render values that might be objects
  const safeRender = (value, fallback = "N/A") => {
    if (value === null || value === undefined) return fallback;
    if (typeof value === "object") {
      if (Array.isArray(value)) return value.length;
      return fallback; // Don't render objects directly
    }
    return value;
  };

  // Date formatting utility
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";

    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return "N/A";

      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch (error) {
      return "N/A";
    }
  };

  // Fetch test series from API
  useEffect(() => {
    const fetchTestSeries = async () => {
      try {
        setLoading(true);
        setError("");
        const response = await fetchTestSeriesAPI();
        if (response && response.success) {
          console.log("Test series data:", response.data); // Debug log to see data structure
          setTestSeries(response.data || []);
        } else {
          setError(response?.message || "Failed to fetch test series");
        }
      } catch (error) {
        console.error("Error fetching test series:", error);
        setError("Network error. Please check your connection and try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchTestSeries();
  }, []);

  const filteredTests = testSeries.filter((test) => {
    const matchesFilter =
      filter === "all" ||
      test.type === filter ||
      test.visibility === filter ||
      (filter === "published" &&
        (test.status === "published" || test.visibility === "published")) ||
      (filter === "draft" &&
        (test.status === "draft" || test.visibility === "draft"));

    const matchesSearch =
      (test.title || test.name || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      (test.description || "").toLowerCase().includes(searchTerm.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const handleDelete = async (id, title) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: `You are about to delete "${
        title || "this test series"
      }". This action cannot be undone!`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      try {
        // Show loading state
        Swal.fire({
          title: "Deleting...",
          text: "Please wait while we delete the test series.",
          icon: "info",
          allowOutsideClick: false,
          allowEscapeKey: false,
          allowEnterKey: false,
          showConfirmButton: false,
          didOpen: () => {
            Swal.showLoading();
          },
        });

        const response = await deleteTestSeriesAPI(id);

        if (response && response.success) {
          // Remove from local state to update UI immediately
          setTestSeries(testSeries.filter((test) => test.id !== id));

          // Show success message
          await Swal.fire({
            title: "Deleted!",
            text: "Test series has been deleted successfully.",
            icon: "success",
            confirmButtonColor: "#28a745",
            timer: 3000,
            timerProgressBar: true,
          });
        } else {
          throw new Error(response?.message || "Failed to delete test series");
        }
      } catch (error) {
        console.error("Error deleting test series:", error);
        await Swal.fire({
          title: "Error!",
          text:
            error.message ||
            "Failed to delete the test series. Please try again.",
          icon: "error",
          confirmButtonColor: "#dc3545",
        });
      }
    }
  };

  return (
    <div className="test-series-list">
      <div className="page-header">
        <div>
          <h2>Test Series Management</h2>
          <p>Create and manage your test series</p>
        </div>
        <Link to="/admin/test-series/create" className="btn-primary">
          + Create New Test Series
        </Link>
      </div>

      {error && (
        <div
          className="error-message"
          style={{
            color: "#dc3545",
            marginBottom: "1rem",
            padding: "0.75rem",
            backgroundColor: "#f8d7da",
            border: "1px solid #f5c6cb",
            borderRadius: "4px",
          }}
        >
          {error}
          <button
            onClick={() => window.location.reload()}
            style={{
              marginLeft: "1rem",
              padding: "0.25rem 0.5rem",
              backgroundColor: "#dc3545",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <div style={{ textAlign: "center", padding: "2rem" }}>
          <p>Loading test series...</p>
        </div>
      ) : (
        <>
          <div className="filters-section">
            <div className="search-box">
              <input
                type="text"
                placeholder="Search test series..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="filter-buttons">
              <button
                className={`filter-btn ${filter === "all" ? "active" : ""}`}
                onClick={() => setFilter("all")}
              >
                All
              </button>
              <button
                className={`filter-btn ${
                  filter === "published" ? "active" : ""
                }`}
                onClick={() => setFilter("published")}
              >
                Published
              </button>
              <button
                className={`filter-btn ${filter === "draft" ? "active" : ""}`}
                onClick={() => setFilter("draft")}
              >
                Draft
              </button>
              <button
                className={`filter-btn ${filter === "free" ? "active" : ""}`}
                onClick={() => setFilter("free")}
              >
                Free
              </button>
              <button
                className={`filter-btn ${filter === "premium" ? "active" : ""}`}
                onClick={() => setFilter("premium")}
              >
                Premium
              </button>
            </div>
          </div>

          <div className="test-series-grid">
            {filteredTests.map((test) => (
              <div key={test.id} className="test-card">
                <div className="test-card-header">
                  <h3>
                    {safeRender(
                      test.title || test.name,
                      "Untitled Test Series"
                    )}
                  </h3>
                  <div className="badges">
                    <span className={`badge badge-${test.type}`}>
                      {test.type === "premium" ? "💎 Premium" : "🆓 Free"}
                    </span>
                    <span
                      className={`badge badge-${
                        test.visibility || test.status
                      }`}
                    >
                      {test.visibility === "published" ||
                      test.status === "published" ? (
                        <>
                          <i className="bi bi-check-circle"></i> Published
                        </>
                      ) : (
                        <>
                          <i className="bi bi-journal-text"></i> Draft
                        </>
                      )}
                    </span>
                  </div>
                </div>

                <p className="test-description">
                  {safeRender(test.description, "No description available")}
                </p>

                <div className="test-stats">
                  <div className="stat">
                    <span className="stat-label">Sections</span>
                    <span className="stat-value">
                      {safeRender(test.sections, 0)}
                    </span>
                  </div>
                  <div className="stat">
                    <span className="stat-label">Questions</span>
                    <span className="stat-value">
                      {safeRender(test.questions, 0)}
                    </span>
                  </div>
                  <div className="stat">
                    <span className="stat-label">Created</span>
                    <span className="stat-value">
                      {formatDate(test.created_at || test.createdAt)}
                    </span>
                  </div>
                </div>

                <div className="test-actions">
                  <Link
                    to={`/admin/test-series/${test.id}/edit`}
                    className="btn-secondary"
                  >
                    Edit
                  </Link>
                  <Link
                    to={`/admin/test-series/${test.id}/sections`}
                    className="btn-secondary"
                  >
                    Manage Sections
                  </Link>
                  <button
                    onClick={() =>
                      handleDelete(test.id, test.title || test.name)
                    }
                    className="btn-danger"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredTests.length === 0 && !loading && (
            <div className="empty-state">
              <p>No test series found</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default TestSeriesList;
