import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import LoadingSpinner from "../components/LoadingSpinner";
import MathRenderer from "../components/MathRenderer";
import { calculatePercentage, getGrade, formatDate } from "../utils/helpers";
import testService from "../services/testService";

const Results = () => {
  const { id, attemptId } = useParams();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchResult();
  }, [attemptId]);

  const fetchResult = async () => {
    setLoading(true);
    try {
      // Fetch summary from API
      const summaryResponse = await testService.getTestSummary(attemptId);
      /* console.log("Summary Response:", summaryResponse); */

      if (summaryResponse.success) {
        const summary = summaryResponse.data.summary;
        /* console.log("Summary Data:", summary); */
        if (!summary) {
          alert("No results found for this attempt.");
          setLoading(false);
          return;
        }

        // Transform to component structure
        const transformedResult = {
          testId: id,
          attemptId: attemptId,
          testName: "Test", // Will need test details API for this
          attemptDate: new Date().toISOString(),
          attemptNo: 1,
          totalMarks: summary.max_marks,
          obtainedMarks: summary.marks_obtained,
          totalQuestions: summary.total_questions,
          correct: summary.correct,
          incorrect: summary.incorrect,
          unattempted: summary.skipped,
          rank: null,
          totalParticipants: null,
          percentile: null,
          timeTaken: null,
          percentage: summary.percentage,
          grade: summary.grade,
          sectionWise: [],
        };

        setResult(transformedResult);
      } else {
        console.error("Failed to fetch result:", summaryResponse.message);
        console.error("Full response:", summaryResponse);
        alert(summaryResponse.message || "Failed to load result.");
      }
    } catch (error) {
      console.error("Error fetching result:", error);
      console.error("Error details:", error.message, error.stack);
      alert("An error occurred while loading the result.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  if (!result) {
    return (
      <div
        className="container"
        style={{ padding: "60px 20px", textAlign: "center" }}
      >
        <h2>Result not found</h2>
        <Link to={`/test-details/${id}`} className="btn btn-primary mt-2">
          Back to Test
        </Link>
      </div>
    );
  }

  // Use values from API if available, otherwise calculate
  const percentage =
    result.percentage !== undefined
      ? result.percentage
      : calculatePercentage(result.obtainedMarks, result.totalMarks);
  const grade = result.grade || getGrade(percentage);

  return (
    <div
      className="container"
      style={{ padding: "24px 0", minHeight: "calc(100vh - 120px)" }}
    >
      {/* Result Header */}
      <div className="card mb-3">
        <div style={{ textAlign: "center", padding: "24px" }}>
          <h1 style={{ marginBottom: "8px" }}>{result.testName}</h1>
          <p className="text-muted">
            Attempted on {formatDate(result.attemptDate)}
          </p>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "32px",
              marginTop: "24px",
              flexWrap: "wrap",
            }}
          >
            <div>
              <div
                style={{
                  fontSize: "36px",
                  fontWeight: "700",
                  color: "var(--primary)",
                }}
              >
                {result.obtainedMarks}/{result.totalMarks}
              </div>
              <div className="text-muted text-small">Score</div>
            </div>
            <div>
              <div
                style={{
                  fontSize: "36px",
                  fontWeight: "700",
                  color: "var(--success)",
                }}
              >
                {percentage}%
              </div>
              <div className="text-muted text-small">Percentage</div>
            </div>
            <div>
              <div
                style={{
                  fontSize: "36px",
                  fontWeight: "700",
                  color: "var(--warning)",
                }}
              >
                {grade}
              </div>
              <div className="text-muted text-small">Grade</div>
            </div>
            <div>
              <div
                style={{
                  fontSize: "36px",
                  fontWeight: "700",
                  color: "var(--info)",
                }}
              >
                #{result.rank}
              </div>
              <div className="text-muted text-small">Rank</div>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Summary */}
      <div className="row mb-3">
        <div className="col-4">
          <div className="card">
            <div style={{ textAlign: "center", padding: "16px" }}>
              <div
                style={{
                  fontSize: "24px",
                  color: "var(--success)",
                  marginBottom: "4px",
                }}
              >
                ✓ {result.correct}
              </div>
              <div className="text-small text-muted">Correct</div>
            </div>
          </div>
        </div>
        <div className="col-4">
          <div className="card">
            <div style={{ textAlign: "center", padding: "16px" }}>
              <div
                style={{
                  fontSize: "24px",
                  color: "var(--error)",
                  marginBottom: "4px",
                }}
              >
                ✗ {result.incorrect}
              </div>
              <div className="text-small text-muted">Incorrect</div>
            </div>
          </div>
        </div>
        <div className="col-4">
          <div className="card">
            <div style={{ textAlign: "center", padding: "16px" }}>
              <div
                style={{
                  fontSize: "24px",
                  color: "var(--text-muted)",
                  marginBottom: "4px",
                }}
              >
                − {result.unattempted}
              </div>
              <div className="text-small text-muted">Unattempted</div>
            </div>
          </div>
        </div>
      </div>

      {/* Section-wise Performance */}
      {result.sectionWise && result.sectionWise.length > 0 && (
        <div className="card mb-3">
          <div className="card-header">
            <h3>Section-wise Performance</h3>
          </div>
          <div className="card-body">
            {result.sectionWise.map((section, idx) => (
              <div
                key={idx}
                style={{
                  padding: "12px 0",
                  borderBottom:
                    idx < result.sectionWise.length - 1
                      ? "1px solid var(--border-light)"
                      : "none",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "8px",
                  }}
                >
                  <strong>{section.section_name || section.name}</strong>
                  <span className="badge badge-primary">
                    {section.score || section.marks} marks
                  </span>
                </div>
                <div style={{ display: "flex", gap: "16px", fontSize: "12px" }}>
                  <span className="text-success">
                    ✓ {section.correct_count || section.correct}
                  </span>
                  <span className="text-error">
                    ✗ {section.incorrect_count || section.incorrect}
                  </span>
                  <span className="text-muted">
                    − {section.unattempted_count || section.unattempted}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Leaderboard */}
      {(result.rank || result.percentile || result.totalParticipants) && (
        <div className="card mb-3">
          <div className="card-header">
            <h3>Your Performance</h3>
          </div>
          <div className="card-body">
            <div
              style={{
                display: "flex",
                justifyContent: "space-around",
                textAlign: "center",
              }}
            >
              {result.rank && (
                <div>
                  <div style={{ fontSize: "20px", fontWeight: "600" }}>
                    #{result.rank}
                  </div>
                  <div className="text-small text-muted">Your Rank</div>
                </div>
              )}
              {result.percentile && (
                <div>
                  <div style={{ fontSize: "20px", fontWeight: "600" }}>
                    {result.percentile}%
                  </div>
                  <div className="text-small text-muted">Percentile</div>
                </div>
              )}
              {result.totalParticipants && (
                <div>
                  <div style={{ fontSize: "20px", fontWeight: "600" }}>
                    {result.totalParticipants}
                  </div>
                  <div className="text-small text-muted">
                    Total Participants
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div
        style={{
          marginTop: "24px",
          display: "flex",
          gap: "12px",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        <Link to="/dashboard" className="btn btn-secondary">
          Back to Dashboard
        </Link>
        <Link
          to={`/test/${id}/review/${attemptId}`}
          className="btn btn-primary"
        >
          Review Answers
        </Link>
        <Link to={`/test/${id}/attempts`} className="btn btn-secondary">
          View All Attempts
        </Link>
        <Link to={`/test-details/${id}`} className="btn btn-success">
          Retake Test
        </Link>
      </div>
    </div>
  );
};

export default Results;
