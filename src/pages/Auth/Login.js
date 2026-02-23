import React, { useState } from "react";
import { showSuccess, showError } from "../../utils/sweetAlert";
import { loginAPI } from "../../utils/api";
import "./Login.css";

function Login({ onLogin }) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.email || !formData.password) {
      showError("Please enter both email and password");
      return;
    }

    setIsLoading(true);

    try {
      const data = await loginAPI(formData.email, formData.password);

      if (data && data.success) {
        // Store token and user data in localStorage
        localStorage.setItem("authToken", data.token);
        localStorage.setItem("userData", JSON.stringify(data.user));
        
        // Show success message
        showSuccess(`Welcome back, ${data.user.name}!`, "Success!");

        // Call the onLogin callback
        onLogin(data);
      } else {
        // Show error message for failed login
        showError(data?.message || "Invalid email or password", "Login Failed");
      }
    } catch (error) {
      console.error("Login error:", error);
      showError("Unable to connect to the server. Please try again later.", "Network Error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    showSuccess("Password reset link sent to your email!");
    setShowForgotPassword(false);
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-header">
          <img src="/logo.png" alt="Jupiter Institute" className="login-logo" />
          <h1>Jupiter Institute</h1>
          <p>Sign in to manage test series</p>
        </div>

        {!showForgotPassword ? (
          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="admin@jupiterinstitution.com"
                required
                disabled={isLoading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
                disabled={isLoading}
              />
            </div>

            <button type="submit" className="btn-login" disabled={isLoading}>
              {isLoading ? "Signing In..." : "Sign In"}
            </button>

            <div className="forgot-password-link">
              <button
                type="button"
                onClick={() => setShowForgotPassword(true)}
                className="link-button"
              >
                Forgot Password?
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleForgotPassword} className="login-form">
            <div className="form-group">
              <label htmlFor="reset-email">Email Address</label>
              <input
                type="email"
                id="reset-email"
                name="email"
                placeholder="Enter your email"
                required
              />
            </div>

            <button type="submit" className="btn-login">
              Send Reset Link
            </button>

            <div className="forgot-password-link">
              <button
                type="button"
                onClick={() => setShowForgotPassword(false)}
                className="link-button"
              >
                Back to Login
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default Login;
