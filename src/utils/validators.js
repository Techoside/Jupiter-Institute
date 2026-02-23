// Validation functions

// Validate email
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

// Validate password
export const validatePassword = (password) => {
  // At least 8 characters, 1 uppercase, 1 lowercase, 1 number, 1 special character
  if (password.length < 8) {
    return "Password must be at least 8 characters long";
  }
  if (!/[A-Z]/.test(password)) {
    return "Password must contain at least one uppercase letter";
  }
  if (!/[a-z]/.test(password)) {
    return "Password must contain at least one lowercase letter";
  }
  if (!/[0-9]/.test(password)) {
    return "Password must contain at least one number";
  }
  if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
    return "Password must contain at least one special character";
  }
  return null;
};

// Validate phone number
export const validatePhone = (phone) => {
  // Remove any non-digit characters for validation
  const cleanPhone = phone.replace(/\D/g, "");
  const re = /^[6-9]\d{9}$/;
  return re.test(cleanPhone);
};

// Sanitize phone number - remove all non-digit characters
export const sanitizePhone = (phone) => {
  return phone.replace(/\D/g, "");
};

// Validate required field
export const validateRequired = (value, fieldName = "This field") => {
  if (!value || value.trim() === "") {
    return `${fieldName} is required`;
  }
  return null;
};

// Validate name
export const validateName = (name) => {
  if (!name || name.trim().length < 2) {
    return "Name must be at least 2 characters long";
  }
  if (name.trim().length > 100) {
    return "Name must be less than 100 characters";
  }
  // Allow only letters, spaces, hyphens, and apostrophes
  if (!/^[a-zA-Z\s'-]+$/.test(name)) {
    return "Name can only contain letters, spaces, hyphens, and apostrophes";
  }
  // Prevent script tags and suspicious patterns
  if (/<|>|\{|\}|\[|\]|\||\\|\/|script|onclick|onerror/i.test(name)) {
    return "Name contains invalid characters";
  }
  return null;
};

// Password strength checker
export const getPasswordStrength = (password) => {
  if (!password) return { strength: 0, label: "", color: "" };

  let strength = 0;

  if (password.length >= 8) strength++;
  if (password.length >= 12) strength++;
  if (/[a-z]/.test(password)) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^a-zA-Z0-9]/.test(password)) strength++;

  if (strength <= 2) {
    return { strength: 33, label: "Weak", color: "#EF4444" };
  } else if (strength <= 4) {
    return { strength: 66, label: "Medium", color: "#F59E0B" };
  } else {
    return { strength: 100, label: "Strong", color: "#22C55E" };
  }
};
