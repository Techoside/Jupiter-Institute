import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import LoadingSpinner from "../components/LoadingSpinner";
import Modal from "../components/Modal";
import { getDifficultyColor } from "../utils/helpers";
import testService from "../services/testService";
import "../styles/dashboard.css";

const TestDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [test, setTest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showStartModal, setShowStartModal] = useState(false);
  const [startingTest, setStartingTest] = useState(false);
  const [subscriptionInfo, setSubscriptionInfo] = useState({
    subscribed: false,
    validTill: null,
  });

  useEffect(() => {
    fetchTestDetails();
    // Also fetch subscription status for this course
    checkSubscription();
  }, [id]);

  const checkSubscription = async () => {
    if (user?.course) {
      const result = await testService.getTestSeriesByCourse(user.course);
      if (result.success) {
        setSubscriptionInfo({
          subscribed: result.subscribed || false,
          validTill: result.subscriptionValidTill || null,
        });
      }
    }
  };

  const fetchTestDetails = async () => {
    setLoading(true);
    try {
      const result = await testService.getTestDetails(id);

      if (result.success) {
        const apiData = result.data;

        // Calculate total duration and questions from sections
        const totalDuration =
          apiData.sections?.reduce(
            (sum, section) => sum + (section.duration_minutes || 0),
            0
          ) || 0;

        const totalQuestions =
          apiData.sections?.reduce(
            (sum, section) => sum + (section.total_questions || 0),
            0
          ) || 0;

        // Calculate total marks (assuming positive marks from first section)
        const positiveMarks = apiData.sections?.[0]?.positive_marks || 4;
        const totalMarks = totalQuestions * positiveMarks;

        // Transform API data to match frontend structure
        const transformedTest = {
          id: apiData.id,
          name: apiData.title,
          description: apiData.description,
          type: apiData.type?.toLowerCase() || "free",
          difficulty: "medium", // API doesn't provide difficulty
          duration: totalDuration,
          totalQuestions: totalQuestions,
          totalMarks: totalMarks,
          attemptsAllowed: 3, // API doesn't provide this
          published: apiData.visibility === "published",
          sections:
            apiData.sections?.map((section) => ({
              id: section.id,
              name: section.name,
              duration: section.duration_minutes,
              questionsCount: section.total_questions,
              positiveMarks: section.positive_marks,
              negativeMarks: section.negative_marks,
            })) || [],
          instructions: [
            `This test consists of ${totalQuestions} questions divided into ${
              apiData.sections?.length || 0
            } sections`,
            "Each section has its own time limit",
            "Once you submit a section, you cannot go back to it",
            `Each correct answer carries ${positiveMarks} marks`,
            `Each wrong answer deducts ${
              apiData.sections?.[0]?.negative_marks || 1
            } mark`,
            "You can change language (English/Hindi) anytime during the test",
            "Questions can be marked for review and answered later",
            "Your test will be auto-submitted when time expires",
          ],
          previousAttempts: [], // API doesn't provide previous attempts in this response
        };

        setTest(transformedTest);
      } else {
        console.error("Failed to fetch test details:", result.message);
        setTest(null);
      }
    } catch (error) {
      console.error("Error fetching test details:", error);
      setTest(null);
    } finally {
      setLoading(false);
    }
  };

  const handleStartTest = () => {
    const isPremium = test.type === "premium";
    const isLocked = isPremium && !subscriptionInfo.subscribed;

    if (isLocked) {
      navigate("/subscriptions");
      return;
    }

    setShowStartModal(true);
  };

  const confirmStartTest = async () => {
    setStartingTest(true);
    try {
      // Call start API
      const result = await testService.startTestAttempt(id);

      if (result.success) {
        const { attempt_id, attempt_no } = result.data;
        // Store attempt_id in localStorage for the test interface to use
        localStorage.setItem(`test_${id}_attemptId`, attempt_id.toString());
        localStorage.setItem(`test_${id}_attemptNo`, attempt_no.toString());

        setShowStartModal(false);
        navigate(`/test/${id}/start`);
      } else {
        alert(result.message || "Failed to start test. Please try again.");
        setStartingTest(false);
      }
    } catch (error) {
      console.error("Error starting test:", error);
      alert("An error occurred while starting the test. Please try again.");
      setStartingTest(false);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!test) {
    return (
      <div
        className="container"
        style={{ padding: "60px 20px", textAlign: "center" }}
      >
        <h2>Test not found</h2>
        <Link to="/dashboard" className="btn btn-primary mt-2">
          Back to Dashboard
        </Link>
      </div>
    );
  }

  const isPremium = test.type === "premium";
  const isLocked = isPremium && !subscriptionInfo.subscribed;

  return (
    <>
      <div className="test-details-container">
        <div className="container">
          {/* Header */}
          <div className="test-details-header">
            <div className="test-details-title-row">
              <div className="test-details-title">
                <h1>{test.name}</h1>
                <div className="test-details-badges">
                  {isPremium ? (
                    <span className="badge badge-warning">
                      {isLocked ? "🔒 Premium" : "⭐ Premium"}
                    </span>
                  ) : (
                    <span className="badge badge-success">Free</span>
                  )}
                  {isLocked && (
                    <span className="badge badge-danger">
                      Subscription Required
                    </span>
                  )}
                </div>
              </div>
            </div>

            <p className="test-details-description">{test.description}</p>

            <div className="test-details-meta">
              <div className="test-meta-item">
                <i className="far fa-clock"></i>
                <span className="test-meta-label">Duration:</span>
                <span className="test-meta-value">{test.duration} minutes</span>
              </div>
              <div className="test-meta-item">
                <i className="fas fa-file-alt"></i>
                <span className="test-meta-label">Questions:</span>
                <span className="test-meta-value">{test.totalQuestions}</span>
              </div>
              <div className="test-meta-item">
                <i className="fas fa-bullseye"></i>
                <span className="test-meta-label">Total Marks:</span>
                <span className="test-meta-value">{test.totalMarks}</span>
              </div>
              <div className="test-meta-item">
                <i className="fas fa-redo"></i>
                <span className="test-meta-label">Attempts:</span>
                <span className="test-meta-value">{test.attemptsAllowed}</span>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="test-details-body">
            <div className="test-details-main">
              {/* Sections */}
              <div className="details-card">
                <h3>Test Sections</h3>
                <div className="sections-list">
                  {test.sections.map((section) => (
                    <div key={section.id} className="section-item">
                      <div className="section-item-header">
                        <span className="section-item-name">
                          {section.name}
                        </span>
                        <span className="badge badge-primary">
                          {section.questionsCount} Questions
                        </span>
                      </div>
                      <div className="section-item-details">
                        <span>
                          <i className="far fa-clock"></i> {section.duration}{" "}
                          mins
                        </span>
                        <span>
                          <i className="fas fa-check"></i> +
                          {section.positiveMarks} marks
                        </span>
                        <span>
                          <i className="fas fa-times"></i> -
                          {section.negativeMarks} mark
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Instructions */}
              <div className="details-card">
                <h3>Important Instructions</h3>
                <ul className="instructions-list">
                  {test.instructions.map((instruction, index) => (
                    <li key={index}>{instruction}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="test-details-sidebar">
              {/* Action Card */}
              <div className="details-card action-card">
                <h3>Ready to Start?</h3>
                <p
                  style={{
                    fontSize: "13px",
                    color: "var(--text-secondary)",
                    marginBottom: "16px",
                  }}
                >
                  Make sure you have a stable internet connection and enough
                  time to complete the test.
                </p>
                <button
                  className={`btn ${
                    isLocked ? "btn-warning" : "btn-primary"
                  } w-100 mb-2`}
                  onClick={handleStartTest}
                >
                  {isLocked ? "🔒 Subscribe to Unlock" : "Start Test Now"}
                </button>
                {isLocked && (
                  <Link to="/subscriptions" className="btn btn-secondary w-100">
                    View Plans
                  </Link>
                )}
              </div>

              {/* Previous Attempts */}
              {test.previousAttempts && test.previousAttempts.length > 0 && (
                <div className="details-card">
                  <h3>Previous Attempts</h3>
                  <ul className="previous-attempts">
                    {test.previousAttempts.map((attempt) => (
                      <li key={attempt.id} className="attempt-item">
                        <div className="attempt-date">
                          {new Date(attempt.date).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </div>
                        <div className="attempt-score">
                          <span className="score-value">
                            {attempt.score}/{attempt.totalMarks}
                          </span>
                          <span className="rank-value">
                            Rank: #{attempt.rank}
                          </span>
                        </div>
                        <Link
                          to={`/test/${id}/result/${attempt.id}`}
                          className="btn btn-secondary btn-sm w-100"
                        >
                          View Result
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* View All Attempts Link */}
              <div className="details-card">
                <Link
                  to={`/test/${id}/attempts`}
                  className="btn btn-secondary w-100"
                >
                  <i className="fas fa-history"></i> View Attempt History
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Start Test Modal */}
      <Modal
        isOpen={showStartModal}
        onClose={() => !startingTest && setShowStartModal(false)}
        title="Start Test?"
        footer={
          <>
            <button
              className="btn btn-secondary"
              onClick={() => setShowStartModal(false)}
              disabled={startingTest}
            >
              Cancel
            </button>
            <button
              className="btn btn-primary"
              onClick={confirmStartTest}
              disabled={startingTest}
            >
              {startingTest ? "Starting..." : "Yes, Start Now"}
            </button>
          </>
        }
      >
        <p>
          Are you sure you want to start this test? Once started, the timer will
          begin and you must complete the test within the given time.
        </p>
        <div className="alert alert-info mt-2">
          <strong>Note:</strong> Make sure you have {test.duration} minutes
          available to complete this test.
        </div>
      </Modal>
    </>
  );
};

export default TestDetails;
