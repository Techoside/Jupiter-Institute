import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import LoadingSpinner from "../components/LoadingSpinner";
import MathRenderer from "../components/MathRenderer";
import testService from "../services/testService";
import "../styles/test.css";
import "katex/dist/katex.min.css";

const ReviewAnswers = () => {
  const { testSeriesId, attemptId } = useParams();
  const [loading, setLoading] = useState(true);
  const [reviewData, setReviewData] = useState(null);
  const [filter, setFilter] = useState("all"); // all, correct, incorrect, unattempted
  const [language, setLanguage] = useState("english");

  useEffect(() => {
    fetchReviewAnswers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attemptId]);

  const fetchReviewAnswers = async () => {
    setLoading(true);
    try {
      const result = await testService.reviewAnswers(attemptId);

      /* console.log("Review Answers API Response:", result); */

      if (result.success) {
        const questions = result.data?.data || [];
        /* console.log("Questions Data:", questions); */
        // Calculate counts from questions array
        const correctCount = questions.filter(
          (q) => q.status === "correct",
        ).length;
        const incorrectCount = questions.filter(
          (q) => q.status === "incorrect",
        ).length;
        const unattemptedCount = questions.filter(
          (q) =>
            q.status === "unattempted" ||
            !q.user_answer ||
            (Array.isArray(q.user_answer) && q.user_answer.length === 0) ||
            q.user_answer?.value === null ||
            q.user_answer?.value === undefined,
        ).length;

        // Calculate total score
        const totalScore = questions.reduce(
          (sum, q) => sum + (q.marks?.awarded || 0),
          0,
        );

        // Create reviewData object with calculated counts
        const processedData = {
          questions: questions,
          correct_count: correctCount,
          incorrect_count: incorrectCount,
          unattempted_count: unattemptedCount,
          overall_score: totalScore,
        };

        setReviewData(processedData);
      } else {
        console.error("Failed to fetch review answers:", result.message);
        alert(result.message || "Failed to load answer review.");
      }
    } catch (error) {
      console.error("Error fetching review answers:", error);
      alert("An error occurred while loading the answers.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!reviewData) {
    return (
      <div
        className="container"
        style={{ padding: "60px 20px", textAlign: "center" }}
      >
        <h2>Review data not found</h2>
        <Link
          to={`/test-details/${testSeriesId}`}
          className="btn btn-primary mt-2"
        >
          Back to Test
        </Link>
      </div>
    );
  }

  // Filter questions based on selected filter
  const filteredQuestions = (reviewData.questions || []).filter((q) => {
    if (filter === "correct") return q.status === "correct";
    if (filter === "incorrect") return q.status === "incorrect";
    if (filter === "unattempted") {
      return (
        q.status === "unattempted" ||
        !q.user_answer ||
        (Array.isArray(q.user_answer) && q.user_answer.length === 0) ||
        q.user_answer?.value === null ||
        q.user_answer?.value === undefined
      );
    }
    return true;
  });

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "english" ? "hindi" : "english"));
  };

  return (
    <div
      className="container"
      style={{ padding: "24px 20px", minHeight: "calc(100vh - 120px)" }}
    >
      {/* Header */}
      <div style={{ marginBottom: "24px" }}>
        <Link
          to={`/test/${testSeriesId}/attempts`}
          className="btn btn-secondary mb-2"
        >
          <i className="fas fa-arrow-left"></i> Back to Attempts
        </Link>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <div>
            <h1 style={{ marginBottom: "8px" }}>
              {reviewData.test_name || "Test"} - Answer Review
            </h1>
            <p style={{ color: "var(--text-secondary)" }}>
              Attempt #{reviewData.attempt_no || "N/A"}
            </p>
          </div>
          <button className="btn btn-secondary" onClick={toggleLanguage}>
            <i className="fas fa-language"></i>{" "}
            {language === "english" ? "Switch to Hindi" : "Switch to English"}
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "16px",
          marginBottom: "24px",
        }}
      >
        <div className="card" style={{ padding: "16px", textAlign: "center" }}>
          <div
            style={{
              fontSize: "32px",
              fontWeight: "bold",
              color: "var(--success)",
            }}
          >
            {reviewData.correct_count || 0}
          </div>
          <div style={{ fontSize: "14px", color: "var(--text-secondary)" }}>
            Correct
          </div>
        </div>
        <div className="card" style={{ padding: "16px", textAlign: "center" }}>
          <div
            style={{
              fontSize: "32px",
              fontWeight: "bold",
              color: "var(--error)",
            }}
          >
            {reviewData.incorrect_count || 0}
          </div>
          <div style={{ fontSize: "14px", color: "var(--text-secondary)" }}>
            Incorrect
          </div>
        </div>
        <div className="card" style={{ padding: "16px", textAlign: "center" }}>
          <div
            style={{
              fontSize: "32px",
              fontWeight: "bold",
              color: "var(--text-muted)",
            }}
          >
            {reviewData.unattempted_count || 0}
          </div>
          <div style={{ fontSize: "14px", color: "var(--text-secondary)" }}>
            Unattempted
          </div>
        </div>
        <div className="card" style={{ padding: "16px", textAlign: "center" }}>
          <div
            style={{
              fontSize: "32px",
              fontWeight: "bold",
              color: "var(--primary)",
            }}
          >
            {reviewData.overall_score || 0}
          </div>
          <div style={{ fontSize: "14px", color: "var(--text-secondary)" }}>
            Marks Scored
          </div>
        </div>
      </div>

      {/* Filter Buttons */}
      <div
        style={{
          marginBottom: "24px",
          display: "flex",
          gap: "8px",
          flexWrap: "wrap",
        }}
      >
        <button
          className={`btn ${
            filter === "all" ? "btn-primary" : "btn-secondary"
          }`}
          onClick={() => setFilter("all")}
        >
          All ({reviewData.questions?.length || 0})
        </button>
        <button
          className={`btn ${
            filter === "correct" ? "btn-primary" : "btn-secondary"
          }`}
          onClick={() => setFilter("correct")}
        >
          <i className="fas fa-check"></i> Correct (
          {reviewData.correct_count || 0})
        </button>
        <button
          className={`btn ${
            filter === "incorrect" ? "btn-primary" : "btn-secondary"
          }`}
          onClick={() => setFilter("incorrect")}
        >
          <i className="fas fa-times"></i> Incorrect (
          {reviewData.incorrect_count || 0})
        </button>
        <button
          className={`btn ${
            filter === "unattempted" ? "btn-primary" : "btn-secondary"
          }`}
          onClick={() => setFilter("unattempted")}
        >
          <i className="far fa-circle"></i> Unattempted (
          {reviewData.unattempted_count || 0})
        </button>
      </div>

      {/* Questions List */}
      <div style={{ display: "grid", gap: "24px" }}>
        {filteredQuestions.length === 0 ? (
          <div
            className="card"
            style={{ padding: "48px", textAlign: "center" }}
          >
            <p style={{ color: "var(--text-secondary)" }}>
              No questions to display for this filter.
            </p>
          </div>
        ) : (
          filteredQuestions.map((question, index) => {
            const isCorrect = question.status === "correct";
            const wasAttempted =
              question.user_answer &&
              (Array.isArray(question.user_answer)
                ? question.user_answer.length > 0
                : question.user_answer.value !== null &&
                  question.user_answer.value !== undefined);

            // Get correct and user answers
            const correctAnswer = question.correct_answer;
            const userAnswer = question.user_answer;

            // For MULTI_CORRECT and SINGLE_CORRECT, convert to arrays for easier handling
            const correctOptions = Array.isArray(correctAnswer)
              ? correctAnswer
              : [];
            const userOptions = Array.isArray(userAnswer) ? userAnswer : [];

            return (
              <div
                key={question.question_id || index}
                className="card"
                style={{
                  padding: "24px",
                  border: `2px solid ${
                    !wasAttempted
                      ? "var(--text-muted)"
                      : isCorrect
                        ? "var(--success)"
                        : "var(--error)"
                  }`,
                }}
              >
                {/* Question Header */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "16px",
                    flexWrap: "wrap",
                    gap: "8px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      gap: "8px",
                      alignItems: "center",
                    }}
                  >
                    <span style={{ fontWeight: "600" }}>
                      Question {index + 1}
                    </span>
                    {question.question_type && (
                      <span
                        className="badge"
                        style={{
                          backgroundColor: "var(--primary)",
                          color: "white",
                          fontSize: "10px",
                        }}
                      >
                        {question.question_type === "MULTI_CORRECT"
                          ? "Multi-Select"
                          : question.question_type === "NUMERICAL"
                            ? "Numerical"
                            : "Single-Select"}
                      </span>
                    )}
                    {question.marks && (
                      <span
                        className="badge"
                        style={{
                          backgroundColor: "var(--info)",
                          color: "white",
                          fontSize: "10px",
                        }}
                      >
                        +{question.marks.positive} / -{question.marks.negative}
                      </span>
                    )}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: "8px",
                      alignItems: "center",
                    }}
                  >
                    {question.section_name && (
                      <span className="badge badge-secondary">
                        {question.section_name}
                      </span>
                    )}
                    {!wasAttempted ? (
                      <span
                        className="badge"
                        style={{
                          backgroundColor: "var(--text-muted)",
                          color: "white",
                        }}
                      >
                        <i className="far fa-circle"></i> Unattempted
                      </span>
                    ) : isCorrect ? (
                      <span className="badge badge-success">
                        <i className="fas fa-check"></i> Correct (+
                        {question.marks?.awarded || 0})
                      </span>
                    ) : (
                      <span className="badge badge-danger">
                        <i className="fas fa-times"></i> Incorrect (
                        {question.marks?.awarded || 0})
                      </span>
                    )}
                  </div>
                </div>

                {/* Question Text */}
                {question.question && (
                  <div
                    style={{
                      marginBottom: "16px",
                      fontSize: "15px",
                      lineHeight: "1.6",
                    }}
                  >
                    <MathRenderer
                      text={
                        language === "english"
                          ? question.question.en
                          : question.question.hi
                      }
                    />
                  </div>
                )}

                {/* Question Image */}
                {question.image && (
                  <div style={{ marginBottom: "16px" }}>
                    <img
                      src={
                        question.image.startsWith("http")
                          ? question.image
                          : `https://api.jupiterinstitution.com${question.image}`
                      }
                      alt="Question"
                      style={{ maxWidth: "100%", borderRadius: "8px" }}
                    />
                  </div>
                )}

                {/* Options for MCQ */}
                {question.question_type !== "NUMERICAL" &&
                  question.options &&
                  question.options.length > 0 && (
                    <div
                      style={{
                        display: "grid",
                        gap: "12px",
                        marginBottom: "16px",
                      }}
                    >
                      {question.options.map((option) => {
                        const optionKey = option.option_key;
                        const optionText =
                          language === "english"
                            ? option.option_en
                            : option.option_hi;

                        const isSelected = userOptions.includes(optionKey);
                        const isCorrectOption =
                          correctOptions.includes(optionKey);

                        let backgroundColor = "transparent";
                        let borderColor = "var(--border)";

                        if (isCorrectOption) {
                          backgroundColor = "rgba(16, 185, 129, 0.1)";
                          borderColor = "var(--success)";
                        }
                        if (isSelected && !isCorrectOption) {
                          backgroundColor = "rgba(239, 68, 68, 0.1)";
                          borderColor = "var(--error)";
                        }

                        return (
                          <div
                            key={option.id}
                            style={{
                              padding: "12px 16px",
                              border: `2px solid ${borderColor}`,
                              borderRadius: "8px",
                              backgroundColor,
                              display: "flex",
                              alignItems: "center",
                              gap: "8px",
                            }}
                          >
                            <span
                              style={{ fontWeight: "600", minWidth: "24px" }}
                            >
                              {optionKey}.
                            </span>
                            {optionText ? (
                              <MathRenderer text={optionText} />
                            ) : (
                              <span style={{ color: "var(--text-muted)" }}>
                                No content
                              </span>
                            )}
                            {isSelected && (
                              <span
                                style={{
                                  marginLeft: "auto",
                                  fontSize: "12px",
                                  color: "var(--text-secondary)",
                                }}
                              >
                                (Your Answer)
                              </span>
                            )}
                            {isCorrectOption && (
                              <i
                                className="fas fa-check-circle"
                                style={{
                                  marginLeft: isSelected ? "8px" : "auto",
                                  color: "var(--success)",
                                }}
                              ></i>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                {/* Numerical Answer */}
                {question.question_type === "NUMERICAL" && (
                  <div style={{ marginBottom: "16px" }}>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "16px",
                      }}
                    >
                      <div
                        style={{
                          padding: "16px",
                          border: `2px solid ${wasAttempted && !isCorrect ? "var(--error)" : "var(--border)"}`,
                          borderRadius: "8px",
                          backgroundColor:
                            wasAttempted && !isCorrect
                              ? "rgba(239, 68, 68, 0.1)"
                              : "transparent",
                        }}
                      >
                        <div
                          style={{
                            fontSize: "12px",
                            color: "var(--text-secondary)",
                            marginBottom: "4px",
                          }}
                        >
                          Your Answer
                        </div>
                        <div
                          style={{
                            fontSize: "20px",
                            fontWeight: "600",
                            color: "var(--text-primary)",
                          }}
                        >
                          {wasAttempted ? userAnswer?.value : "Not Attempted"}
                        </div>
                      </div>
                      <div
                        style={{
                          padding: "16px",
                          border: "2px solid var(--success)",
                          borderRadius: "8px",
                          backgroundColor: "rgba(16, 185, 129, 0.1)",
                        }}
                      >
                        <div
                          style={{
                            fontSize: "12px",
                            color: "var(--text-secondary)",
                            marginBottom: "4px",
                          }}
                        >
                          Correct Answer
                        </div>
                        <div
                          style={{
                            fontSize: "20px",
                            fontWeight: "600",
                            color: "var(--success)",
                          }}
                        >
                          {correctAnswer?.value}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Explanation */}
                {question.explanation &&
                  (question.explanation.en || question.explanation.hi) && (
                    <div
                      style={{
                        padding: "16px",
                        backgroundColor: "var(--bg-secondary)",
                        borderRadius: "8px",
                        borderLeft: "4px solid var(--primary)",
                      }}
                    >
                      <h4
                        style={{
                          marginBottom: "8px",
                          fontSize: "14px",
                          fontWeight: "600",
                        }}
                      >
                        <i className="fas fa-lightbulb"></i> Explanation
                      </h4>
                      <MathRenderer
                        text={
                          language === "english"
                            ? question.explanation.en ||
                              "No explanation available"
                            : question.explanation.hi ||
                              "No explanation available"
                        }
                      />
                    </div>
                  )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default ReviewAnswers;
