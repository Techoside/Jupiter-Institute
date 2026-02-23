import React from "react";
import "../styles/components.css";

const LoadingSpinner = ({ size = "md" }) => {
  return (
    <div className="loading-container">
      <div className={`spinner ${size === "sm" ? "spinner-sm" : ""}`}></div>
    </div>
  );
};

export default LoadingSpinner;
