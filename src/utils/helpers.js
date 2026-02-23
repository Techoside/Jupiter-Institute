import React from "react";
import katex from "katex";

// Helper functions

// Format time in MM:SS format
export const formatTime = (seconds) => {
  if (seconds < 0) return "00:00";
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs
    .toString()
    .padStart(2, "0")}`;
};

// Format date
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

// Format date with time
export const formatDateTime = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

// Calculate percentage
export const calculatePercentage = (obtained, total) => {
  if (total === 0) return 0;
  return ((obtained / total) * 100).toFixed(2);
};

// Get grade based on percentage
export const getGrade = (percentage) => {
  if (percentage >= 90) return "A+";
  if (percentage >= 80) return "A";
  if (percentage >= 70) return "B+";
  if (percentage >= 60) return "B";
  if (percentage >= 50) return "C";
  if (percentage >= 40) return "D";
  return "F";
};

// Highlight search terms in text
export const highlightText = (text, searchTerm) => {
  if (!searchTerm || !text) return text;

  const regex = new RegExp(
    `(${searchTerm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`,
    "gi"
  );
  const parts = text.split(regex);

  return parts.map((part, index) =>
    regex.test(part) ? (
      <mark key={index} className="search-highlight">
        {part}
      </mark>
    ) : (
      part
    )
  );
};

// Get difficulty badge color
export const getDifficultyColor = (difficulty) => {
  switch (difficulty?.toLowerCase()) {
    case "easy":
      return "success";
    case "medium":
      return "warning";
    case "hard":
      return "error";
    default:
      return "info";
  }
};

// Get question status
export const getQuestionStatus = (response) => {
  if (!response?.isVisited) return "not-visited";
  if (response.selectedOption && response.isMarkedForReview)
    return "answered-marked";
  if (response.selectedOption) return "answered";
  if (response.isMarkedForReview) return "marked";
  return "not-answered";
};

// Get status color
export const getStatusColor = (status) => {
  switch (status) {
    case "answered":
      return "#22C55E"; // green
    case "not-answered":
      return "#EF4444"; // red
    case "marked":
      return "#F59E0B"; // orange
    case "answered-marked":
      return "#A855F7"; // purple
    case "not-visited":
      return "#9CA3AF"; // gray
    default:
      return "#9CA3AF";
  }
};

// Truncate text
export const truncateText = (text, maxLength) => {
  if (!text) return "";
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + "...";
};

// Generate initials from name
export const getInitials = (name) => {
  if (!name) return "U";
  const parts = name.trim().split(" ");
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
};

// Store auth token (with basic obfuscation - use secure HTTP-only cookies in production)
export const setAuthToken = (token) => {
  // Encode token to add basic obfuscation layer
  try {
    const encoded = btoa(token);
    localStorage.setItem("authToken", encoded);
    // Set expiration time (e.g., 24 hours)
    const expiry = new Date().getTime() + 24 * 60 * 60 * 1000;
    localStorage.setItem("tokenExpiry", expiry.toString());
  } catch (error) {
    console.error("Error storing token:", error);
    localStorage.setItem("authToken", token);
  }
};

// Get auth token
export const getAuthToken = () => {
  try {
    // Check token expiration
    const expiry = localStorage.getItem("tokenExpiry");
    if (expiry && new Date().getTime() > parseInt(expiry)) {
      removeAuthToken();
      return null;
    }
    const encoded = localStorage.getItem("authToken");
    if (!encoded) return null;
    return atob(encoded);
  } catch (error) {
    console.error("Error retrieving token:", error);
    return localStorage.getItem("authToken");
  }
};

// Remove auth token
export const removeAuthToken = () => {
  localStorage.removeItem("authToken");
  localStorage.removeItem("tokenExpiry");
};

// Store user data
export const setUserData = (user) => {
  localStorage.setItem("userData", JSON.stringify(user));
};

// Get user data
export const getUserData = () => {
  const data = localStorage.getItem("userData");
  if (!data || data === "undefined" || data === "null") return null;
  try {
    return JSON.parse(data);
  } catch (error) {
    console.error("Error parsing user data:", error);
    return null;
  }
};

// Remove user data
export const removeUserData = () => {
  localStorage.removeItem("userData");
};

// Check if user is authenticated
export const isAuthenticated = () => {
  return !!getAuthToken();
};

// Sanitize user input to prevent XSS attacks
export const sanitizeInput = (input) => {
  if (typeof input !== "string") return input;

  return input
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .replace(/\//g, "&#x2F;");
};

// Validate and sanitize URL to prevent open redirects
export const sanitizeRedirectUrl = (url) => {
  if (!url) return "/dashboard";

  // Only allow relative URLs or same-origin URLs
  try {
    // If it's a relative path, it's safe
    if (url.startsWith("/") && !url.startsWith("//")) {
      return url;
    }

    // Check if it's a same-origin URL
    const urlObj = new URL(url, window.location.origin);
    if (urlObj.origin === window.location.origin) {
      return urlObj.pathname + urlObj.search + urlObj.hash;
    }

    // If external URL, reject and return default
    console.warn("Prevented redirect to external URL:", url);
    return "/dashboard";
  } catch (error) {
    console.error("Invalid URL:", url);
    return "/dashboard";
  }
};

// Render text with KaTeX math expressions
// Supports both inline math ($...$) and display math ($$...$$)
export const renderMathText = (text) => {
  if (!text) return null;

  const parts = [];
  let lastIndex = 0;

  // First, find all display math blocks ($$...$$)
  const displayMathRegex = /\$\$([\s\S]*?)\$\$/g;
  let match;
  const displayMatches = [];

  while ((match = displayMathRegex.exec(text)) !== null) {
    displayMatches.push({
      start: match.index,
      end: match.index + match[0].length,
      content: match[1],
      type: "display",
    });
  }

  // Then find all inline math blocks ($...$) that are not part of display blocks
  const inlineMathRegex = /\$([^$\n]+?)\$/g;
  const inlineMatches = [];

  while ((match = inlineMathRegex.exec(text)) !== null) {
    // Check if this inline match is inside a display match
    const matchStart = match.index;
    const matchEnd = match.index + match[0].length;
    const isInsideDisplay = displayMatches.some(
      (dm) => matchStart >= dm.start && matchStart < dm.end
    );

    if (!isInsideDisplay) {
      inlineMatches.push({
        start: matchStart,
        end: matchEnd,
        content: match[1],
        type: "inline",
      });
    }
  }

  // Combine and sort all matches
  const allMatches = [...displayMatches, ...inlineMatches].sort(
    (a, b) => a.start - b.start
  );

  // Build the result
  allMatches.forEach((match, index) => {
    // Add text before the match
    if (match.start > lastIndex) {
      parts.push(text.substring(lastIndex, match.start));
    }

    // Add the rendered math
    try {
      // Sanitize math content - remove potentially dangerous patterns
      const sanitizedContent = match.content
        .replace(/<script[^>]*>.*?<\/script>/gi, "")
        .replace(/javascript:/gi, "")
        .replace(/on\w+\s*=/gi, "");

      const html = katex.renderToString(sanitizedContent, {
        displayMode: match.type === "display",
        throwOnError: false,
        output: "html",
        trust: false, // Disable \href and \url for security
        strict: "warn",
      });

      parts.push(
        React.createElement("span", {
          key: `math-${index}`,
          dangerouslySetInnerHTML: { __html: html },
          className:
            match.type === "display" ? "katex-display" : "katex-inline",
        })
      );
    } catch (e) {
      // If rendering fails, show the original text
      parts.push(text.substring(match.start, match.end));
    }

    lastIndex = match.end;
  });

  // Add remaining text
  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }

  // If no math found, return original text
  if (parts.length === 0) {
    return text;
  }

  return React.createElement(React.Fragment, null, ...parts);
};
