import React, { useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheckCircle,
  faExclamationTriangle,
  faInfoCircle,
  faTimes,
} from "@fortawesome/free-solid-svg-icons";

const Toast = ({ message, type = "success", onClose, duration = 3000 }) => {
  useEffect(() => {
    if (duration && onClose) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);

  const getIcon = () => {
    switch (type) {
      case "success":
        return faCheckCircle;
      case "error":
        return faExclamationTriangle;
      case "info":
        return faInfoCircle;
      default:
        return faCheckCircle;
    }
  };

  const getStyles = () => {
    const baseStyles = {
      position: "fixed",
      top: "20px",
      right: "20px",
      minWidth: "300px",
      maxWidth: "500px",
      padding: "16px 20px",
      borderRadius: "8px",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
      display: "flex",
      alignItems: "center",
      gap: "12px",
      zIndex: 9999,
      animation: "slideInRight 0.3s ease-out",
      fontSize: "14px",
      fontWeight: "500",
    };

    const typeStyles = {
      success: {
        background: "linear-gradient(135deg, #10b981, #059669)",
        color: "#fff",
      },
      error: {
        background: "linear-gradient(135deg, #ef4444, #dc2626)",
        color: "#fff",
      },
      info: {
        background: "linear-gradient(135deg, #3b82f6, #2563eb)",
        color: "#fff",
      },
    };

    return { ...baseStyles, ...typeStyles[type] };
  };

  return (
    <>
      <style>
        {`
          @keyframes slideInRight {
            from {
              transform: translateX(400px);
              opacity: 0;
            }
            to {
              transform: translateX(0);
              opacity: 1;
            }
          }
          
          @keyframes slideOutRight {
            from {
              transform: translateX(0);
              opacity: 1;
            }
            to {
              transform: translateX(400px);
              opacity: 0;
            }
          }
        `}
      </style>
      <div style={getStyles()}>
        <FontAwesomeIcon icon={getIcon()} style={{ fontSize: "20px" }} />
        <span style={{ flex: 1 }}>{message}</span>
        {onClose && (
          <button
            onClick={onClose}
            style={{
              background: "transparent",
              border: "none",
              color: "inherit",
              cursor: "pointer",
              padding: "4px",
              display: "flex",
              alignItems: "center",
              opacity: 0.8,
              transition: "opacity 0.2s",
            }}
            onMouseEnter={(e) => (e.target.style.opacity = "1")}
            onMouseLeave={(e) => (e.target.style.opacity = "0.8")}
          >
            <FontAwesomeIcon icon={faTimes} style={{ fontSize: "16px" }} />
          </button>
        )}
      </div>
    </>
  );
};

export default Toast;
