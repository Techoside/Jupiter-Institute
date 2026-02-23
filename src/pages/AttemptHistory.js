import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import LoadingSpinner from "../components/LoadingSpinner";
import testService from "../services/testService";
import { formatDate } from "../utils/helpers";
import "../styles/dashboard.css";

const AttemptHistory = () => {
  const { testSeriesId } = useParams();
  const [loading, setLoading] = useState(true);
  const [attempts, setAttempts] = useState([]);
  const [testName, setTestName] = useState("");
  const [totalAttempts, setTotalAttempts] = useState(0);

  useEffect(() => {
    fetchAttemptHistory();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [testSeriesId]);

  const fetchAttemptHistory = async () => {
    setLoading(true);
    try {
      const result = await testService.getAttemptHistory(testSeriesId);

      /* console.log("Attempt history result:", result); */

      if (result.success) {
        // API returns: { success: true, data: { history: [...], total_attempts: n } }
        const attemptsData = result.data?.history || [];
        setAttempts(attemptsData);
        setTestName(result.data?.test_name || "Test");
        setTotalAttempts(result.data?.total_attempts || attemptsData.length);
      } else {
        console.error("Failed to fetch attempt history:", result.message);
      }
    } catch (error) {
      console.error("Error fetching attempt history:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div
      style={{
        padding: "32px 0",
        minHeight: "calc(100vh - 120px)",
        maxWidth: "1400px",
        margin: "0 auto",
        width: "100%",
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: "32px", padding: "0 32px" }}>
        <Link
          to={`/test-details/${testSeriesId}`}
          className="btn btn-secondary mb-2"
        >
          <i className="fas fa-arrow-left"></i> Back to Test Details
        </Link>
        <h1
          style={{ marginBottom: "8px", fontSize: "28px", fontWeight: "700" }}
        >
          {testName} - Attempt History
        </h1>
        <p style={{ color: "var(--text-secondary)", fontSize: "15px" }}>
          View all your previous attempts for this test ({totalAttempts}{" "}
          {totalAttempts === 1 ? "attempt" : "attempts"})
        </p>
      </div>

      {/* Attempts List */}
      {attempts.length === 0 ? (
        <div style={{ textAlign: "center", padding: "80px 32px" }}>
          <i
            className="fas fa-clipboard-list"
            style={{
              fontSize: "64px",
              color: "var(--text-muted)",
              marginBottom: "16px",
            }}
          ></i>
          <h3 style={{ color: "var(--text-secondary)" }}>No Attempts Yet</h3>
          <p style={{ color: "var(--text-muted)" }}>
            You haven't attempted this test yet.
          </p>
          <Link
            to={`/test-details/${testSeriesId}`}
            className="btn btn-primary mt-2"
          >
            Start Test
          </Link>
        </div>
      ) : (
        <div style={{ display: "grid", gap: "20px", padding: "0 32px" }}>
          {attempts.map((attempt, index) => {
            const percentage = attempt.percentage || 0;
            const grade = attempt.grade || "";

            // Calculate time taken
            const timeTaken =
              attempt.started_at && attempt.submitted_at
                ? Math.round(
                    (new Date(attempt.submitted_at) -
                      new Date(attempt.started_at)) /
                      1000 /
                      60,
                  )
                : null;

            return (
              <div
                key={attempt.attempt_id || index}
                className="card"
                style={{
                  padding: "28px 32px",
                  display: "grid",
                  gridTemplateColumns: "1fr auto auto",
                  alignItems: "center",
                  gap: "32px",
                  borderRadius: "12px",
                  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)",
                  transition: "all 0.3s ease",
                }}
              >
                {/* Attempt Info */}
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      marginBottom: "12px",
                    }}
                  >
                    <h3
                      style={{
                        margin: "0",
                        fontSize: "20px",
                        fontWeight: "600",
                      }}
                    >
                      Attempt #{attempt.attempt_no || index + 1}
                    </h3>
                    {grade && (
                      <span
                        style={{
                          backgroundColor:
                            grade === "A+" || grade === "A"
                              ? "#10B981"
                              : grade === "B" || grade === "C"
                                ? "#3B82F6"
                                : grade === "D"
                                  ? "#F59E0B"
                                  : "#EF4444",
                          color: "white",
                          fontSize: "12px",
                          fontWeight: "600",
                          padding: "4px 10px",
                          borderRadius: "6px",
                        }}
                      >
                        Grade: {grade}
                      </span>
                    )}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "6px",
                    }}
                  >
                    <p
                      style={{
                        color: "var(--text-secondary)",
                        fontSize: "14px",
                        margin: "0",
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                      }}
                    >
                      <i
                        className="far fa-calendar"
                        style={{ width: "14px" }}
                      ></i>
                      {formatDate(attempt.submitted_at)}
                    </p>
                    {timeTaken !== null && (
                      <p
                        style={{
                          color: "var(--text-secondary)",
                          fontSize: "14px",
                          margin: "0",
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                        }}
                      >
                        <i
                          className="far fa-clock"
                          style={{ width: "14px" }}
                        ></i>
                        Time taken: {timeTaken}{" "}
                        {timeTaken === 1 ? "minute" : "minutes"}
                      </p>
                    )}
                  </div>
                </div>

                {/* Score Info */}
                <div
                  style={{
                    display: "flex",
                    gap: "40px",
                    alignItems: "center",
                  }}
                >
                  <div style={{ textAlign: "center" }}>
                    <div
                      style={{
                        fontSize: "36px",
                        fontWeight: "700",
                        color: "#6366F1",
                        lineHeight: "1",
                        marginBottom: "6px",
                      }}
                    >
                      {attempt.score || 0}/{attempt.max_marks || 0}
                    </div>
                    <div
                      style={{
                        fontSize: "13px",
                        color: "var(--text-secondary)",
                        fontWeight: "500",
                      }}
                    >
                      Marks
                    </div>
                  </div>

                  <div style={{ textAlign: "center" }}>
                    <div
                      style={{
                        fontSize: "32px",
                        fontWeight: "700",
                        color:
                          percentage >= 75
                            ? "#10B981"
                            : percentage >= 50
                              ? "#F59E0B"
                              : "#EF4444",
                        lineHeight: "1",
                        marginBottom: "6px",
                      }}
                    >
                      {percentage.toFixed(2)}%
                    </div>
                    <div
                      style={{
                        fontSize: "13px",
                        color: "var(--text-secondary)",
                        fontWeight: "500",
                      }}
                    >
                      Percentage
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div>
                  <Link
                    to={`/review-answers/${attempt.attempt_id}`}
                    className="btn btn-primary"
                    style={{
                      padding: "12px 24px",
                      fontSize: "14px",
                      fontWeight: "600",
                      borderRadius: "8px",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      whiteSpace: "nowrap",
                    }}
                  >
                    <i className="fas fa-eye"></i> Review Answers
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AttemptHistory;
