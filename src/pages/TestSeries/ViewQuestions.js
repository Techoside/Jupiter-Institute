import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import EquationRenderer from "../../components/EquationRenderer";
import { showError, showSuccess, showDeleteConfirmation } from "../../utils/sweetAlert";
import "katex/dist/katex.min.css";
import "./ViewQuestions.css";

function ViewQuestions() {
  const navigate = useNavigate();
  const { seriesId, sectionId } = useParams();

  const [questions, setQuestions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [section, setSection] = useState(null);
  const [error, setError] = useState("");
  const [viewLanguage, setViewLanguage] = useState("english"); // Language for viewing questions

  // Helper component to render text with equations
  const EquationPreview = ({ text }) => {
    if (!text) return <span className="empty-preview">No content</span>;

    // Split text by inline math \(...\) and display math $$...$$
    const parts = [];
    let lastIndex = 0;
    const inlineRegex = /\\\(([^\\]*(?:\\(?!\))[^\\]*)*)\\\)/g;
    const displayRegex = /\$\$([^$]+)\$\$/g;

    // Find all matches
    const allMatches = [];
    let match;

    // Reset regex indices
    inlineRegex.lastIndex = 0;
    displayRegex.lastIndex = 0;

    while ((match = inlineRegex.exec(text)) !== null) {
      allMatches.push({
        index: match.index,
        length: match[0].length,
        latex: match[1],
        type: "inline",
      });
    }

    while ((match = displayRegex.exec(text)) !== null) {
      allMatches.push({
        index: match.index,
        length: match[0].length,
        latex: match[1],
        type: "display",
      });
    }

    // Sort by index
    allMatches.sort((a, b) => a.index - b.index);

    // Build parts array
    allMatches.forEach((m) => {
      // Add text before match
      if (m.index > lastIndex) {
        parts.push({
          type: "text",
          content: text.substring(lastIndex, m.index),
        });
      }
      // Add equation
      parts.push({ type: m.type, content: m.latex });
      lastIndex = m.index + m.length;
    });

    // Add remaining text
    if (lastIndex < text.length) {
      parts.push({ type: "text", content: text.substring(lastIndex) });
    }

    if (parts.length === 0) {
      parts.push({ type: "text", content: text });
    }

    return (
      <div className="equation-preview">
        {parts.map((part, index) => {
          if (part.type === "text") {
            return <span key={index}>{part.content}</span>;
          } else if (part.type === "inline") {
            return (
              <EquationRenderer
                key={index}
                latex={part.content}
                displayMode={false}
              />
            );
          } else if (part.type === "display") {
            return (
              <EquationRenderer
                key={index}
                latex={part.content}
                displayMode={true}
              />
            );
          }
          return null;
        })}
      </div>
    );
  };

  // Helper function to clean up LaTeX expressions
  const cleanLatexExpression = (text) => {
    if (!text) return "";

    // Convert escaped backslashes back to single backslashes for proper LaTeX
    return text
      .replace(/\\\\([()])/g, "\\$1") // Fix \\\( and \\\) to \( and \)
      .replace(/\\\\\[/g, "\\[") // Fix \\\[ to \[
      .replace(/\\\\\]/g, "\\]") // Fix \\\] to \]
      .replace(/\\\\\{/g, "\\{") // Fix \\\{ to \{
      .replace(/\\\\\}/g, "\\}") // Fix \\\} to \}
      .replace(/\\\\\\/g, "\\\\"); // Fix quadruple backslashes to double
  };

  // Fetch questions for this section
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        setIsLoading(true);
        setError("");
        const token = localStorage.getItem("authToken");

        if (!token) {
          throw new Error("No authentication token found");
        }

        // Fetch section details first
        try {
          const sectionResponse = await fetch(
            `https://api.jupiterinstitution.com/api/sections/${sectionId}`,
            {
              method: "GET",
              headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
              },
            }
          );

          const sectionData = await sectionResponse.json();
          console.log("Section response:", sectionResponse.status, sectionData);

          if (sectionResponse.ok && sectionData.success && sectionData.data) {
            console.log("Setting section:", sectionData.data);
            setSection(sectionData.data);
          } else {
            console.warn(
              "Section fetch failed:",
              sectionResponse.status,
              sectionData
            );
          }
        } catch (sectionError) {
          console.error("Error fetching section details:", sectionError);
          // Continue to fetch questions even if section fetch fails
        }

        // Fetch questions
        const questionsResponse = await fetch(
          `https://api.jupiterinstitution.com/api/questions/section/${sectionId}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        const questionsData = await questionsResponse.json();
        console.log("Questions response:", questionsData);

        if (questionsResponse.ok && questionsData.success) {
          // Sort questions by ID in ascending order (first added = first shown)
          const sortedQuestions = (questionsData.data || []).sort(
            (a, b) => a.id - b.id
          );
          setQuestions(sortedQuestions);

          // If section name not loaded yet, try to get it from question data
          if (
            !section &&
            sortedQuestions.length > 0 &&
            sortedQuestions[0].section_name
          ) {
            setSection({ name: sortedQuestions[0].section_name });
          }
        } else {
          throw new Error(
            questionsData?.message ||
              `HTTP ${questionsResponse.status}: Failed to fetch questions`
          );
        }
      } catch (error) {
        console.error("Error fetching questions:", error);
        setError(`Error fetching questions: ${error.message}`);
      } finally {
        setIsLoading(false);
      }
    };

    if (sectionId) {
      fetchQuestions();
    }
  }, [sectionId]);

  const handleDeleteQuestion = async (questionId) => {
    const result = await showDeleteConfirmation("question");
    if (!result.isConfirmed) {
      return;
    }

    try {
      const token = localStorage.getItem("authToken");
      const response = await fetch(
        `https://api.jupiterinstitution.com/api/questions/${questionId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (response.ok) {
        setQuestions(questions.filter((q) => q.id !== questionId));
        showSuccess("Question deleted successfully!");
      } else {
        throw new Error("Failed to delete question");
      }
    } catch (error) {
      console.error("Error deleting question:", error);
      showError("Error deleting question: " + error.message);
    }
  };

  const handleEditQuestion = (questionId) => {
    navigate(`/admin/test-series/${seriesId}/section/${sectionId}/edit-question/${questionId}`);
  };

  // Check if any question has Hindi content
  const hasHindiContent = questions.some(
    (q) => q.question_hi || q.questionHindi
  );

  if (isLoading) {
    return (
      <div className="view-questions">
        <div className="loading">
          <p>Loading questions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="view-questions">
      <div className="page-header">
        <div>
          <h2>Section Questions</h2>
          <p>
            Section: <strong>{section?.name || "Loading..."}</strong>
          </p>
          <small>{questions.length} question(s) in this section</small>

          {/* Language Toggle for Viewing Questions - Only show if Hindi content exists */}
          {hasHindiContent && (
            <div className="view-language-toggle">
              <button
                className={viewLanguage === "english" ? "active" : ""}
                onClick={() => setViewLanguage("english")}
              >
                English
              </button>
              <button
                className={viewLanguage === "hindi" ? "active" : ""}
                onClick={() => setViewLanguage("hindi")}
              >
                हिंदी
              </button>
            </div>
          )}
        </div>
        <div className="header-actions">
          <button
            className="btn-primary"
            onClick={() =>
              navigate(
                `/admin/test-series/${seriesId}/section/${sectionId}/add-question`
              )
            }
          >
            + Add New Question
          </button>
          <button
            className="btn-secondary"
            onClick={() =>
              navigate(`/admin/test-series/${seriesId}/add-section`)
            }
          >
            ← Back to Sections
          </button>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      {!isLoading && questions.length === 0 && !error && (
        <div className="empty-state">
          <h3>No Questions Added</h3>
          <p>This section doesn't have any questions yet.</p>
          <button
            className="btn-primary"
            onClick={() =>
              navigate(
                `/admin/test-series/${seriesId}/section/${sectionId}/add-question`
              )
            }
          >
            Add Your First Question
          </button>
        </div>
      )}

      {questions.length > 0 && (
        <div
          className="questions-container"
          key={`questions-${questions.length}`}
        >
          <div className="questions-grid">
            {questions.map((question, index) => (
              <div
                key={`question-${question.id || index}-${questions.length}`}
                className="question-card"
              >
                <div className="question-header">
                  <div className="question-number">Q{index + 1}</div>
                  <div className="question-actions">
                    <button
                      className="btn-edit-small"
                      onClick={() => handleEditQuestion(question.id)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn-delete-small"
                      onClick={() => handleDeleteQuestion(question.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>

                <div className="question-content">
                  <div className="question-text">
                    <strong>Question:</strong>
                    <div className="math-content">
                      <EquationPreview
                        text={cleanLatexExpression(
                          viewLanguage === "english"
                            ? question.question_en ||
                                question.questionEng ||
                                "No question text"
                            : question.question_hi ||
                                question.questionHindi ||
                                "कोई प्रश्न नहीं"
                        )}
                      />
                    </div>
                  </div>

                  {/* Show options only for MCQ and MULTI_CORRECT questions */}
                  {question.question_type !== 'NUMERICAL' && question.options && question.options.length > 0 && (
                    <div className="question-options">
                      {question.options.map((option) => (
                        <div key={option.id} className="option-item">
                          <span className="option-label">{option.option_key}.</span>
                          <div className="math-content">
                            <EquationPreview
                              text={cleanLatexExpression(
                                viewLanguage === "english"
                                  ? option.option_en || "Option text"
                                  : option.option_hi || "विकल्प"
                              )}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Show numerical answer for NUMERICAL questions */}
                  {question.question_type === 'NUMERICAL' && question.numerical_value && (
                    <div className="numerical-answer">
                      <strong>Numerical Answer:</strong> {question.numerical_value}
                    </div>
                  )}

                  <div className="question-details">
                    {question.topic_name && (
                      <div className="question-topic">
                        <strong>Topic:</strong> {question.topic_name}
                      </div>
                    )}
                    {question.question_type && (
                      <div className="question-type">
                        <strong>Type:</strong> {question.question_type}
                      </div>
                    )}
                    {question.marks && (
                      <div className="question-marks">
                        <strong>Marks:</strong> {question.marks} 
                        {question.negative_marks && ` (Negative: ${question.negative_marks})`}
                      </div>
                    )}
                    {question.question_type !== 'NUMERICAL' && (
                      <div className="question-answer">
                        <strong>Correct Answer:</strong> {question.correct_answer || question.correct_option || "N/A"}
                      </div>
                    )}
                    {((viewLanguage === "english" &&
                      (question.explanation_en || question.explanationEng)) ||
                      (viewLanguage === "hindi" &&
                        (question.explanation_hi ||
                          question.explanationHindi))) && (
                      <div className="question-explanation">
                        <strong>Explanation:</strong>
                        <div className="math-content">
                          <EquationPreview
                            text={cleanLatexExpression(
                              viewLanguage === "english"
                                ? question.explanation_en ||
                                    question.explanationEng
                                : question.explanation_hi ||
                                    question.explanationHindi
                            )}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default ViewQuestions;
