import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { validateEmail, validateRequired } from "../../utils/validators";
import { loginRateLimiter } from "../../utils/security";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGraduationCap,
  faEnvelope,
  faLock,
  faRocket,
  faSpinner,
} from "@fortawesome/free-solid-svg-icons";
import Toast from "../../components/Toast";
import "../../styles/auth.css";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "", type: "" });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors = {};

    const emailError = validateRequired(formData.email, "Email");
    if (emailError) {
      newErrors.email = emailError;
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    const passwordError = validateRequired(formData.password, "Password");
    if (passwordError) {
      newErrors.password = passwordError;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    // Check rate limiting
    if (!loginRateLimiter.canAttempt("login")) {
      setToast({
        show: true,
        message: "Too many login attempts. Please try again in a few minutes.",
        type: "error",
      });
      return;
    }

    setLoading(true);

    const result = await login({
      email: formData.email.trim().toLowerCase(), // Normalize email
      password: formData.password, // Send password as-is
    });

    setLoading(false);

    if (result.success) {
      // Reset rate limiter on successful login
      loginRateLimiter.reset("login");
      setToast({
        show: true,
        message: "Login successful! Redirecting to dashboard...",
        type: "success",
      });
      setTimeout(() => {
        navigate("/dashboard");
      }, 1000);
    } else {
      setToast({
        show: true,
        message: result.message || "Login failed. Please try again.",
        type: "error",
      });
    }
  };

  return (
    <div className="auth-container">
      {toast.show && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast({ show: false, message: "", type: "" })}
        />
      )}
      <div className="auth-card">
        <div className="auth-header">
          <div
            style={{ fontSize: "48px", marginBottom: "16px", color: "#667eea" }}
          >
            <FontAwesomeIcon icon={faGraduationCap} />
          </div>
          <h1 className="auth-title">Welcome Back!</h1>
          <p className="auth-subtitle">
            Sign in to continue your test preparation journey
          </p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label className="form-label">
              <FontAwesomeIcon
                icon={faEnvelope}
                style={{ marginRight: "6px" }}
              />
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`form-control ${errors.email ? "error" : ""}`}
              placeholder="Enter your email address"
              autoComplete="email"
            />
            {errors.email && <span className="form-error">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">
              <FontAwesomeIcon icon={faLock} style={{ marginRight: "6px" }} />
              Password
            </label>
            <div style={{ position: "relative" }}>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={`form-control ${errors.password ? "error" : ""}`}
                placeholder="Enter your password"
                autoComplete="current-password"
                style={{ paddingRight: "40px" }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: "absolute",
                  right: "10px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "var(--text-secondary)",
                  fontSize: "16px",
                  padding: "5px",
                }}
              >
                <i
                  className={`fas ${showPassword ? "fa-eye-slash" : "fa-eye"}`}
                ></i>
              </button>
            </div>
            {errors.password && (
              <span className="form-error">{errors.password}</span>
            )}
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "20px",
            }}
          >
            <label className="checkbox">
              <input
                type="checkbox"
                name="rememberMe"
                checked={formData.rememberMe}
                onChange={handleChange}
              />
              <span>Remember me</span>
            </label>
            <Link
              to="/forgot-password"
              className="forgot-password-link"
              style={{ margin: 0 }}
            >
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={loading}
            style={{ padding: "14px", fontSize: "15px", marginBottom: "20px" }}
          >
            {loading ? (
              <>
                <FontAwesomeIcon
                  icon={faSpinner}
                  spin
                  style={{ marginRight: "8px" }}
                />
                Signing in...
              </>
            ) : (
              <>
                <FontAwesomeIcon
                  icon={faRocket}
                  style={{ marginRight: "8px" }}
                />
                Sign In
              </>
            )}
          </button>
        </form>

        <div className="auth-footer">
          Don't have an account? <Link to="/register">Create Account</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
