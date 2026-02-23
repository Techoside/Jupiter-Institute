import React, { useState } from "react";
import { Link } from "react-router-dom";
import { validateEmail, validateRequired } from "../../utils/validators";
import authService from "../../services/authService";
import Swal from "sweetalert2";
import "../../styles/auth.css";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setEmail(e.target.value);
    setError("");
    setMessage("");
  };

  const validate = () => {
    const emailError = validateRequired(email, "Email");
    if (emailError) {
      setError(emailError);
      return false;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);
    setError("");
    setMessage("");

    const result = await authService.forgotPassword(email);

    setLoading(false);

    if (result.success) {
      Swal.fire({
        icon: "success",
        title: "Success!",
        text: result.message,
        confirmButtonText: "OK",
      });
      setSuccess(true);
      setMessage(result.message);
      setEmail("");
    } else {
      Swal.fire({
        icon: "error",
        title: "Error!",
        text: result.message,
        confirmButtonText: "OK",
      });
      setError(result.message);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1 className="auth-title">Forgot Password?</h1>
          <p className="auth-subtitle">
            Enter your email address and we'll send you instructions to reset
            your password
          </p>
        </div>

        {success ? (
          <div className="auth-success-message">
            <p>{message}</p>
            <p style={{ marginTop: "12px", fontSize: "12px" }}>
              <Link to="/login">Back to Login</Link>
            </p>
          </div>
        ) : (
          <>
            {error && <div className="alert alert-error">{error}</div>}

            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={handleChange}
                  className={`form-control ${error ? "error" : ""}`}
                  placeholder="Enter your registered email"
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary w-100"
                disabled={loading}
              >
                {loading ? "Sending..." : "Send Reset Link"}
              </button>
            </form>

            <div className="auth-footer">
              Remember your password? <Link to="/login">Login</Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
