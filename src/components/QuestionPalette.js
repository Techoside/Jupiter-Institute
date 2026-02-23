import React from "react";
import { getStatusColor } from "../utils/helpers";
import "../styles/components.css";

const QuestionPalette = ({
  questions,
  responses,
  currentQuestion,
  onQuestionClick,
  getQuestionStatus,
}) => {
  const getLegendItems = () => [
    { status: "answered", label: "Answered", color: "#22C55E" },
    { status: "not-answered", label: "Not Answered", color: "#EF4444" },
    { status: "marked", label: "Marked", color: "#F59E0B" },
    { status: "answered-marked", label: "Answered & Marked", color: "#A855F7" },
    { status: "not-visited", label: "Not Visited", color: "#9CA3AF" },
  ];

  return (
    <div className="question-palette">
      <h4 className="palette-title">Question Palette</h4>

      <div className="palette-grid">
        {questions.map((question, index) => {
          const status = getQuestionStatus(question.id);
          const isCurrent = index === currentQuestion;

          return (
            <div
              key={question.id}
              className={`palette-item ${status} ${isCurrent ? "current" : ""}`}
              onClick={() => onQuestionClick(index)}
              title={`Question ${index + 1} - ${status.replace(/-/g, " ")}`}
            >
              {index + 1}
            </div>
          );
        })}
      </div>

      <div className="palette-legend">
        {getLegendItems().map((item) => (
          <div key={item.status} className="legend-item">
            <div
              className="legend-color"
              style={{
                backgroundColor: item.color,
                borderColor: item.color,
              }}
            ></div>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuestionPalette;
