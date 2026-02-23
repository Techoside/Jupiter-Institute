import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import TestCard from "../components/TestCard";
import LoadingSpinner from "../components/LoadingSpinner";
import testService from "../services/testService";
import "../styles/dashboard.css";

const TestSeries = () => {
  const { user } = useAuth();
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    type: "all", // all, free, premium
    search: "",
  });
  const [filtersExpanded, setFiltersExpanded] = useState(false);
  const [pagination, setPagination] = useState(null);
  const [subscriptionInfo, setSubscriptionInfo] = useState({
    subscribed: false,
    validTill: null,
  });

  useEffect(() => {
    fetchTests();
  }, [filters]);

  const fetchTests = async () => {
    setLoading(true);
    try {
      // Get user's course from auth context
      const userCourse = user?.course;

      let result;
      // If user has a course, fetch test series for that course
      if (userCourse) {
        result = await testService.getTestSeriesByCourse(userCourse);
        if (result.success) {
          if (result.pagination) {
            setPagination(result.pagination);
          }
          // Store subscription info
          setSubscriptionInfo({
            subscribed: result.subscribed || false,
            validTill: result.subscriptionValidTill || null,
          });
        }
      } else {
        // Fallback to all test series if no course specified
        result = await testService.getAllTestSeries();
      }

      if (result.success) {
        // Transform API data to match frontend structure
        const transformedData = result.data.map((test) => {
          // Calculate total duration and questions from sections
          const totalDuration =
            test.sections?.reduce(
              (sum, section) => sum + (section.duration_minutes || 0),
              0
            ) || 0;

          const totalQuestions =
            test.sections?.reduce(
              (sum, section) => sum + (section.total_questions || 0),
              0
            ) || 0;

          // Map course to category format (e.g., "JEE" -> "jee-main")
          const category =
            test.course?.toLowerCase().replace(/\s+/g, "-") || "all";

          return {
            id: test.id,
            name: test.title,
            description: test.description,
            category: category,
            subject: "all", // API doesn't provide subject, defaulting to "all"
            type: test.type?.toLowerCase() || "free",
            difficulty: "medium", // API doesn't provide difficulty
            duration: totalDuration,
            totalQuestions: totalQuestions,
            totalMarks: totalQuestions * 4, // Calculated based on positive marks
            sections:
              test.sections?.map((section) => ({
                id: section.id,
                name: section.name,
                duration: section.duration_minutes,
                questionsCount: section.total_questions,
                positiveMarks: section.positive_marks,
                negativeMarks: section.negative_marks,
              })) || [],
          };
        });

        let filtered = transformedData;

        // Apply search filter
        if (filters.search.trim()) {
          filtered = filtered.filter(
            (t) =>
              t.name?.toLowerCase().includes(filters.search.toLowerCase()) ||
              t.description
                ?.toLowerCase()
                .includes(filters.search.toLowerCase())
          );
        }

        // Filter by type
        if (filters.type !== "all") {
          filtered = filtered.filter((t) => t.type === filters.type);
        }

        setTests(filtered);
      } else {
        console.error("Failed to fetch tests:", result.message);
        // Fall back to empty array on error
        setTests([]);
      }
    } catch (error) {
      console.error("Error fetching tests:", error);
      setTests([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchChange = (e) => {
    const searchValue = e.target.value;
    setFilters({ ...filters, search: searchValue });
  };

  return (
    <>
      <div
        className="test-series-layout"
        style={{ display: "block", width: "100%", maxWidth: "100%" }}
      >
        {/* Main Content */}
        <div
          className="test-series-main"
          style={{ marginLeft: 0, width: "100%", maxWidth: "100%" }}
        >
          <div
            className="main-content-container"
            style={{ maxWidth: "100%", padding: "20px" }}
          >
            {/* Header */}
            <div className="test-series-header">
              <h1>
                <i className="fas fa-graduation-cap"></i> Test Series
                {user?.course && (
                  <span style={{ color: "#667eea", marginLeft: "8px" }}>
                    - {user.course}
                  </span>
                )}
              </h1>
              <p>
                {user?.course
                  ? `Explore test series designed for ${user.course} preparation`
                  : "Comprehensive test preparation across all subjects and categories"}
              </p>
            </div>

            {/* Subscription Status Banner */}
            {subscriptionInfo.subscribed && subscriptionInfo.validTill && (
              <div
                style={{
                  backgroundColor: "#d1fae5",
                  border: "1px solid #10b981",
                  borderRadius: "8px",
                  padding: "12px 16px",
                  marginBottom: "20px",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                <i
                  className="fas fa-check-circle"
                  style={{ color: "#10b981", fontSize: "20px" }}
                ></i>
                <div style={{ flex: 1 }}>
                  <strong style={{ color: "#065f46" }}>
                    Premium Access Active
                  </strong>
                  <div style={{ fontSize: "14px", color: "#047857" }}>
                    Your subscription is valid until{" "}
                    {new Date(subscriptionInfo.validTill).toLocaleDateString(
                      "en-US",
                      {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      }
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* {!subscriptionInfo.subscribed && (
              <div
                style={{
                  backgroundColor: "#fef3c7",
                  border: "1px solid #f59e0b",
                  borderRadius: "8px",
                  padding: "12px 16px",
                  marginBottom: "20px",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                <i
                  className="fas fa-info-circle"
                  style={{ color: "#d97706", fontSize: "20px" }}
                ></i>
                <div style={{ flex: 1 }}>
                  <strong style={{ color: "#92400e" }}>
                    Unlock Premium Tests
                  </strong>
                  <div style={{ fontSize: "14px", color: "#b45309" }}>
                    Subscribe to access all premium test series
                  </div>
                </div>
                <Link
                  to="/subscriptions"
                  className="btn btn-warning "
                  style={{ whiteSpace: "nowrap" }}
                >
                  View Plans
                </Link>
              </div>
            )} */}

            {/* Search and Filters Section */}
            <div className="search-filters-section">
              <div className="search-filters-top">
                <div
                  className="search-container"
                  style={{ flex: 1, maxWidth: "100%" }}
                >
                  <div
                    className="search-box"
                    style={{ width: "100%", maxWidth: "100%" }}
                  >
                    <i className="fas fa-search search-icon"></i>
                    <input
                      type="text"
                      placeholder="Search test series by name or description..."
                      value={filters.search}
                      onChange={handleSearchChange}
                      className="search-input"
                      style={{ width: "100%" }}
                    />
                  </div>
                </div>

                <div className="filters-toggle">
                  <button
                    className={`filters-toggle-btn ${
                      filtersExpanded ? "expanded" : ""
                    }`}
                    onClick={() => setFiltersExpanded(!filtersExpanded)}
                  >
                    <i className="fas fa-filter"></i> Filters
                    <i
                      className={`fas fa-chevron-${
                        filtersExpanded ? "up" : "down"
                      } toggle-icon`}
                    ></i>
                  </button>

                  <button
                    className="clear-filters-btn"
                    onClick={() => setFilters({ type: "all", search: "" })}
                  >
                    <i className="fas fa-times"></i> Clear
                  </button>
                </div>
              </div>

              <div
                className={`filters-container ${
                  filtersExpanded ? "expanded" : "collapsed"
                }`}
              >
                {/* Type Filter */}
                <div className="filter-group">
                  <label className="filter-label">
                    <i className="fas fa-tags"></i> Type
                  </label>
                  <div className="filter-options">
                    <button
                      className={`filter-btn ${
                        filters.type === "all" ? "active" : ""
                      }`}
                      onClick={() => setFilters({ ...filters, type: "all" })}
                    >
                      All Types
                    </button>
                    <button
                      className={`filter-btn ${
                        filters.type === "free" ? "active" : ""
                      }`}
                      onClick={() => setFilters({ ...filters, type: "free" })}
                    >
                      <i className="fas fa-unlock"></i> Free
                    </button>
                    <button
                      className={`filter-btn ${
                        filters.type === "premium" ? "active" : ""
                      }`}
                      onClick={() =>
                        setFilters({ ...filters, type: "premium" })
                      }
                    >
                      <i className="fas fa-crown"></i> Premium
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Test Results Section */}
            <div className="test-results-section">
              <div className="results-header">
                <h3>
                  <i
                    className={`fas ${
                      filters.search.trim() ? "fa-search" : "fa-list"
                    }`}
                  ></i>
                  {filters.search.trim() ? (
                    <span>Search Results for "{filters.search}"</span>
                  ) : (
                    <span>
                      {filters.type === "free"
                        ? "Free Test Series"
                        : filters.type === "premium"
                        ? "Premium Test Series"
                        : "All Test Series"}
                    </span>
                  )}
                </h3>
                <div className="results-count">
                  {tests.length} test{tests.length !== 1 ? "s" : ""} found
                  {pagination && pagination.total > 0 && (
                    <span style={{ marginLeft: "8px", color: "#6b7280" }}>
                      (Page {pagination.current_page} of {pagination.last_page})
                    </span>
                  )}
                </div>
              </div>{" "}
              {/* Test Grid */}
              {loading ? (
                <LoadingSpinner />
              ) : tests.length > 0 ? (
                <div className="test-grid">
                  {tests.map((test) => (
                    <TestCard
                      key={test.id}
                      test={test}
                      userSubscribed={subscriptionInfo.subscribed}
                      searchTerm={filters.search.trim()}
                    />
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <div className="empty-state-icon">
                    <i className="fas fa-search"></i>
                  </div>
                  <h3>No test series found</h3>
                  <p>
                    Try adjusting your filters or search query to find more
                    tests
                  </p>
                  <button
                    className="btn btn-primary"
                    onClick={() => {
                      setFilters({ type: "all", search: "" });
                    }}
                  >
                    <i className="fas fa-refresh"></i> Reset Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TestSeries;
