import React from "react";
import { useNavigate } from "react-router-dom";
import { getDifficultyColor, highlightText } from "../utils/helpers";
import "../styles/components.css";

const TestCard = ({ test, userSubscribed = false, searchTerm = "" }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    // Only navigate if test is not locked
    if (!isLocked) {
      navigate(`/test/${test.id}`);
    }
  };

  const handleActionClick = (e) => {
    e.stopPropagation();
    if (isLocked) {
      // Navigate to subscriptions page
      navigate("/subscriptions");
    } else {
      navigate(`/test/${test.id}`);
    }
  };

  const isPremium = test.type === "premium";
  const isLocked = isPremium && !userSubscribed;

  return (
    <div
      className="test-card"
      onClick={handleClick}
      style={{
        cursor: isLocked ? "not-allowed" : "pointer",
        opacity: isLocked ? 0.85 : 1,
      }}
    >
      <div className="test-card-header">
        <div style={{ flex: 1 }}>
          <h3 className="test-card-title">
            {highlightText(test.name, searchTerm)}
          </h3>
          <div style={{ display: "flex", gap: "6px", marginTop: "6px" }}>
            {isPremium ? (
              <span className="badge badge-warning">
                {isLocked ? "🔒 Premium" : "⭐ Premium"}
              </span>
            ) : (
              <span className="badge badge-success">Free</span>
            )}
          </div>
        </div>
      </div>

      <p className="test-card-description">
        {highlightText(test.description, searchTerm)}
      </p>

      <div className="test-card-meta">
        <div className="test-card-meta-item">
          <i className="far fa-clock"></i>
          <span>{test.duration} mins</span>
        </div>
        <div className="test-card-meta-item">
          <i className="fas fa-file-alt"></i>
          <span>{test.totalQuestions} questions</span>
        </div>
        <div className="test-card-meta-item">
          <i className="fas fa-chart-bar"></i>
          <span>{test.sections?.length || 0} sections</span>
        </div>
        <div className="test-card-meta-item">
          <i className="fas fa-bullseye"></i>
          <span>{test.totalMarks} marks</span>
        </div>
      </div>

      <div className="test-card-footer">
        <button
          className={`btn ${
            isLocked ? "btn-secondary" : "btn-primary"
          } btn-sm test-card-action`}
          onClick={handleActionClick}
        >
          {isLocked ? "🔒 Subscribe to Unlock" : "Start Test"}
        </button>
      </div>
    </div>
  );
};

export default TestCard;
