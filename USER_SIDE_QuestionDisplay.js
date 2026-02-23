/**
 * USER SIDE - Complete Question Display Component Example
 *
 * This is a complete example showing how to use EquationRenderer
 * in a question display component for test-taking interface.
 *
 * Copy this to your user-side project and modify as needed.
 */

import React, { useState } from "react";
import EquationRenderer from "./EquationRenderer"; // Adjust path as needed

function QuestionDisplay({ questions, onSubmit }) {
  const [answers, setAnswers] = useState({});

  const handleOptionSelect = (questionId, option) => {
    setAnswers({
      ...answers,
      [questionId]: option,
    });
  };

  const handleSubmit = () => {
    onSubmit(answers);
  };

  const renderContent = (content) => {
    if (!content) return null;

    // Check if content contains LaTeX/Chemistry equations
    const hasEquation =
      content.includes("\\ce{") ||
      content.includes("\\frac{") ||
      content.includes("\\sqrt{") ||
      content.includes("\\");

    if (hasEquation) {
      return <EquationRenderer latex={content} displayMode={false} />;
    }

    return <span>{content}</span>;
  };

  return (
    <div className="test-container">
      <h2 className="test-title">Test Questions</h2>

      {questions.map((question, qIndex) => (
        <div key={question._id || qIndex} className="question-card">
          {/* Question Number */}
          <div className="question-header">
            <span className="question-number">Question {qIndex + 1}</span>
            <span className="question-marks">Marks: {question.marks || 1}</span>
          </div>

          {/* Question Text - English */}
          <div className="question-text">
            {renderContent(question.questionEng)}
          </div>

          {/* Question Text - Hindi (if available) */}
          {question.questionHindi && (
            <div className="question-text-hindi">
              {renderContent(question.questionHindi)}
            </div>
          )}

          {/* Question Image (if any) */}
          {question.questionImage && (
            <div className="question-image-container">
              <img
                src={question.questionImage}
                alt="Question illustration"
                className="question-image"
              />
            </div>
          )}

          {/* Options */}
          <div className="options-container">
            {["optionA", "optionB", "optionC", "optionD"].map((optKey, idx) => {
              const option = question[optKey];
              if (!option) return null;

              const optionText =
                typeof option === "object" ? option.text : option;
              const optionLabel = String.fromCharCode(65 + idx); // A, B, C, D
              const isSelected = answers[question._id] === optKey;

              return (
                <div
                  key={optKey}
                  className={`option-item ${isSelected ? "selected" : ""}`}
                  onClick={() => handleOptionSelect(question._id, optKey)}
                >
                  <input
                    type="radio"
                    name={`question-${question._id}`}
                    id={`${question._id}-${optKey}`}
                    checked={isSelected}
                    onChange={() => handleOptionSelect(question._id, optKey)}
                  />
                  <label htmlFor={`${question._id}-${optKey}`}>
                    <span className="option-label">{optionLabel}.</span>
                    <span className="option-content">
                      {renderContent(optionText)}
                    </span>
                  </label>
                </div>
              );
            })}
          </div>

          {/* Solution/Explanation (if showing answers) */}
          {question.showSolution && question.solution && (
            <div className="solution-container">
              <div className="solution-header">
                <strong>Solution:</strong>
                <span
                  className={`answer-badge ${
                    answers[question._id] === question.correctOption
                      ? "correct"
                      : "incorrect"
                  }`}
                >
                  {answers[question._id] === question.correctOption
                    ? "✓ Correct"
                    : "✗ Incorrect"}
                </span>
              </div>
              <div className="solution-content">
                {renderContent(question.solution)}
              </div>
              <div className="correct-answer">
                Correct Answer:{" "}
                {question.correctOption?.toUpperCase().replace("OPTION", "")}
              </div>
            </div>
          )}
        </div>
      ))}

      {/* Submit Button */}
      <div className="submit-container">
        <button
          className="submit-button"
          onClick={handleSubmit}
          disabled={Object.keys(answers).length === 0}
        >
          Submit Test
        </button>
        <div className="answer-count">
          Answered: {Object.keys(answers).length} / {questions.length}
        </div>
      </div>
    </div>
  );
}

export default QuestionDisplay;

/**
 * RECOMMENDED CSS (Add to your stylesheet)
 */

/*
.test-container {
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
  background: #f5f5f5;
}

.test-title {
  text-align: center;
  margin-bottom: 30px;
  color: #333;
}

.question-card {
  background: white;
  padding: 24px;
  margin-bottom: 24px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.question-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 2px solid #e0e0e0;
}

.question-number {
  font-weight: 600;
  font-size: 18px;
  color: #2196F3;
}

.question-marks {
  font-size: 14px;
  color: #666;
  background: #f0f0f0;
  padding: 4px 12px;
  border-radius: 12px;
}

.question-text {
  font-size: 16px;
  line-height: 1.8;
  margin-bottom: 12px;
  color: #333;
}

.question-text-hindi {
  font-size: 16px;
  line-height: 1.8;
  margin-bottom: 16px;
  color: #555;
  padding-left: 12px;
  border-left: 3px solid #FF9800;
}

.question-image-container {
  margin: 16px 0;
  text-align: center;
}

.question-image {
  max-width: 100%;
  height: auto;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.options-container {
  margin-top: 20px;
}

.option-item {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  margin-bottom: 12px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.option-item:hover {
  background-color: #f8f9fa;
  border-color: #2196F3;
}

.option-item.selected {
  background-color: #E3F2FD;
  border-color: #2196F3;
}

.option-item input[type="radio"] {
  margin-right: 12px;
  cursor: pointer;
}

.option-item label {
  display: flex;
  align-items: center;
  cursor: pointer;
  flex: 1;
}

.option-label {
  font-weight: 600;
  margin-right: 8px;
  color: #2196F3;
  min-width: 24px;
}

.option-content {
  display: inline-block;
  line-height: 1.6;
}

.solution-container {
  margin-top: 20px;
  padding: 16px;
  background: #f9f9f9;
  border-left: 4px solid #4CAF50;
  border-radius: 4px;
}

.solution-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.answer-badge {
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
}

.answer-badge.correct {
  background: #4CAF50;
  color: white;
}

.answer-badge.incorrect {
  background: #f44336;
  color: white;
}

.solution-content {
  margin-bottom: 12px;
  line-height: 1.6;
}

.correct-answer {
  font-weight: 600;
  color: #4CAF50;
  font-size: 14px;
}

.submit-container {
  text-align: center;
  margin-top: 30px;
  padding: 20px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.submit-button {
  background: #4CAF50;
  color: white;
  border: none;
  padding: 14px 48px;
  font-size: 16px;
  font-weight: 600;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.3s;
}

.submit-button:hover:not(:disabled) {
  background: #45a049;
}

.submit-button:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.answer-count {
  margin-top: 12px;
  color: #666;
  font-size: 14px;
}

.katex {
  font-size: 1.1em;
}

.katex-display {
  margin: 12px 0;
  overflow-x: auto;
  overflow-y: hidden;
}

.equation-error {
  color: #f44336;
  background: #ffebee;
  padding: 4px 8px;
  border-radius: 4px;
  font-family: monospace;
}
*/
