// Security utilities for the application

/**
 * Content Security Policy helpers
 */
export const CSP_NONCE = () => {
  // Generate a random nonce for inline scripts (if needed)
  return btoa(
    String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16)))
  );
};

/**
 * Sanitize HTML content to prevent XSS
 */
export const sanitizeHTML = (html) => {
  const div = document.createElement("div");
  div.textContent = html;
  return div.innerHTML;
};

/**
 * Validate JSON to prevent prototype pollution
 */
export const safeJSONParse = (jsonString, fallback = null) => {
  try {
    const parsed = JSON.parse(jsonString);
    // Check for __proto__ or constructor pollution
    if (parsed && typeof parsed === "object") {
      if (
        "__proto__" in parsed ||
        "constructor" in parsed ||
        "prototype" in parsed
      ) {
        console.error("Potential prototype pollution detected");
        return fallback;
      }
    }
    return parsed;
  } catch (error) {
    console.error("JSON parse error:", error);
    return fallback;
  }
};

/**
 * Rate limiting helper (client-side)
 */
class RateLimiter {
  constructor(maxAttempts = 5, windowMs = 60000) {
    this.maxAttempts = maxAttempts;
    this.windowMs = windowMs;
    this.attempts = new Map();
  }

  canAttempt(key) {
    const now = Date.now();
    const attempts = this.attempts.get(key) || [];

    // Remove old attempts outside the window
    const recentAttempts = attempts.filter(
      (time) => now - time < this.windowMs
    );

    if (recentAttempts.length >= this.maxAttempts) {
      return false;
    }

    recentAttempts.push(now);
    this.attempts.set(key, recentAttempts);
    return true;
  }

  reset(key) {
    this.attempts.delete(key);
  }
}

// Create rate limiters for different actions
export const loginRateLimiter = new RateLimiter(5, 300000); // 5 attempts per 5 minutes
export const otpRateLimiter = new RateLimiter(3, 180000); // 3 attempts per 3 minutes
export const apiRateLimiter = new RateLimiter(30, 60000); // 30 requests per minute

/**
 * Validate file upload (for future use)
 */
export const validateFileUpload = (file, options = {}) => {
  const {
    maxSize = 5 * 1024 * 1024, // 5MB default
    allowedTypes = ["image/jpeg", "image/png", "image/gif", "application/pdf"],
  } = options;

  if (!file) {
    return { valid: false, error: "No file provided" };
  }

  if (file.size > maxSize) {
    return {
      valid: false,
      error: `File size exceeds ${maxSize / (1024 * 1024)}MB`,
    };
  }

  if (!allowedTypes.includes(file.type)) {
    return { valid: false, error: "File type not allowed" };
  }

  return { valid: true };
};

/**
 * Secure random string generator
 */
export const generateSecureToken = (length = 32) => {
  const array = new Uint8Array(length);
  crypto.getRandomValues(array);
  return Array.from(array, (byte) => byte.toString(16).padStart(2, "0")).join(
    ""
  );
};

/**
 * Detect potential SQL injection patterns (basic check)
 */
export const containsSQLInjection = (input) => {
  if (typeof input !== "string") return false;

  const sqlPatterns = [
    /(\b(SELECT|INSERT|UPDATE|DELETE|DROP|CREATE|ALTER|EXEC|EXECUTE|UNION|DECLARE)\b)/gi,
    /(--|;|\/\*|\*\/|xp_|sp_)/gi,
    /('|('')|;|--|\|{2})/gi,
  ];

  return sqlPatterns.some((pattern) => pattern.test(input));
};

/**
 * Detect potential script injection
 */
export const containsScriptInjection = (input) => {
  if (typeof input !== "string") return false;

  const scriptPatterns = [
    /<script[^>]*>.*?<\/script>/gi,
    /javascript:/gi,
    /on\w+\s*=/gi, // onclick, onerror, etc.
    /<iframe/gi,
    /<object/gi,
    /<embed/gi,
  ];

  return scriptPatterns.some((pattern) => pattern.test(input));
};

/**
 * Comprehensive input validation
 */
export const validateInput = (input, type = "text") => {
  if (!input) return { valid: true };

  // Check for SQL injection
  if (containsSQLInjection(input)) {
    return {
      valid: false,
      error: "Input contains potentially harmful SQL patterns",
    };
  }

  // Check for script injection
  if (containsScriptInjection(input)) {
    return {
      valid: false,
      error: "Input contains potentially harmful script patterns",
    };
  }

  // Type-specific validation
  switch (type) {
    case "email":
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input)) {
        return { valid: false, error: "Invalid email format" };
      }
      break;
    case "phone":
      if (!/^[6-9]\d{9}$/.test(input.replace(/\D/g, ""))) {
        return { valid: false, error: "Invalid phone number format" };
      }
      break;
    case "alphanumeric":
      if (!/^[a-zA-Z0-9\s]+$/.test(input)) {
        return { valid: false, error: "Input must be alphanumeric" };
      }
      break;
    default:
      // text type or unknown - already validated above
      break;
  }

  return { valid: true };
};

/**
 * Prevent timing attacks on string comparison
 */
export const secureCompare = (a, b) => {
  if (typeof a !== "string" || typeof b !== "string") {
    return false;
  }

  if (a.length !== b.length) {
    return false;
  }

  let result = 0;
  for (let i = 0; i < a.length; i++) {
    result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }

  return result === 0;
};

/**
 * Check if running in secure context (HTTPS)
 */
export const isSecureContext = () => {
  return window.isSecureContext || window.location.protocol === "https:";
};

/**
 * Detect if user is using a secure browser
 */
export const detectBrowserSecurity = () => {
  const warnings = [];

  // Check for HTTPS
  if (!isSecureContext() && window.location.hostname !== "localhost") {
    warnings.push("Not using HTTPS - connection is not secure");
  }

  // Check if localStorage is available
  try {
    localStorage.setItem("test", "test");
    localStorage.removeItem("test");
  } catch (e) {
    warnings.push("localStorage is not available or disabled");
  }

  // Check if cookies are enabled
  if (!navigator.cookieEnabled) {
    warnings.push("Cookies are disabled");
  }

  return {
    isSecure: warnings.length === 0,
    warnings,
  };
};

const securityUtils = {
  CSP_NONCE,
  sanitizeHTML,
  safeJSONParse,
  loginRateLimiter,
  otpRateLimiter,
  apiRateLimiter,
  validateFileUpload,
  generateSecureToken,
  containsSQLInjection,
  containsScriptInjection,
  validateInput,
  secureCompare,
  isSecureContext,
  detectBrowserSecurity,
};

export default securityUtils;
