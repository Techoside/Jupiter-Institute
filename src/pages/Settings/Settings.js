import React, { useState } from "react";
import Swal from "sweetalert2";
import { changeAdminPasswordAPI } from "../../utils/api";
import "./Settings.css";

function Settings() {
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [passwordLoading, setPasswordLoading] = useState(false);
  const [showPassword, setShowPassword] = useState({
    currentPassword: false,
    newPassword: false,
    confirmPassword: false,
  });

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData({
      ...passwordData,
      [name]: value,
    });
  };

  const togglePasswordVisibility = (field) => {
    setShowPassword({
      ...showPassword,
      [field]: !showPassword[field],
    });
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (
      !passwordData.currentPassword ||
      !passwordData.newPassword ||
      !passwordData.confirmPassword
    ) {
      await Swal.fire({
        title: "Validation Error",
        text: "Please fill in all password fields",
        icon: "warning",
        confirmButtonColor: "#667eea",
      });
      return;
    }

    if (passwordData.newPassword.length < 6) {
      await Swal.fire({
        title: "Validation Error",
        text: "New password must be at least 6 characters long",
        icon: "warning",
        confirmButtonColor: "#667eea",
      });
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      await Swal.fire({
        title: "Validation Error",
        text: "New password and confirm password do not match",
        icon: "warning",
        confirmButtonColor: "#667eea",
      });
      return;
    }

    try {
      setPasswordLoading(true);

      const response = await changeAdminPasswordAPI({
        oldPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword,
        confirmPassword: passwordData.confirmPassword,
      });

      if (response && response.success) {
        await Swal.fire({
          title: "Success!",
          text: response.message || "Your password has been changed successfully",
          icon: "success",
          confirmButtonColor: "#28a745",
        });

        // Clear password fields
        setPasswordData({
          currentPassword: "",
          newPassword: "",
          confirmPassword: "",
        });
      } else {
        throw new Error(response?.message || "Failed to change password");
      }
    } catch (error) {
      console.error("Error changing password:", error);
      await Swal.fire({
        title: "Error!",
        text: error.message || "Failed to change password. Please try again.",
        icon: "error",
        confirmButtonColor: "#dc3545",
      });
    } finally {
      setPasswordLoading(false);
    }
  };

  return (
    <div className="settings-page">
      <div className="page-header">
        <div>
          <h2>Settings</h2>
          <p>Manage your admin account security</p>
        </div>
      </div>

      <div className="settings-container">
        {/* Password Change Section */}
        <div className="password-section">
          <h3>
            <i className="bi bi-shield-lock"></i> Change Password
          </h3>
          <p className="section-description">
            Update your admin account password
          </p>

          <form onSubmit={handlePasswordSubmit} className="password-form">
            <div className="form-group">
              <label htmlFor="currentPassword">
                Current Password <span className="required">*</span>
              </label>
              <div className="password-input-container">
                <input
                  type={showPassword.currentPassword ? "text" : "password"}
                  id="currentPassword"
                  name="currentPassword"
                  value={passwordData.currentPassword}
                  onChange={handlePasswordChange}
                  placeholder="Enter your current password"
                  required
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => togglePasswordVisibility('currentPassword')}
                  aria-label="Toggle password visibility"
                >
                  <i className={`bi ${showPassword.currentPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                </button>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="newPassword">
                New Password <span className="required">*</span>
              </label>
              <div className="password-input-container">
                <input
                  type={showPassword.newPassword ? "text" : "password"}
                  id="newPassword"
                  name="newPassword"
                  value={passwordData.newPassword}
                  onChange={handlePasswordChange}
                  placeholder="Enter new password (min. 6 characters)"
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => togglePasswordVisibility('newPassword')}
                  aria-label="Toggle password visibility"
                >
                  <i className={`bi ${showPassword.newPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                </button>
              </div>
              <small>Password must be at least 6 characters long</small>
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">
                Confirm New Password <span className="required">*</span>
              </label>
              <div className="password-input-container">
                <input
                  type={showPassword.confirmPassword ? "text" : "password"}
                  id="confirmPassword"
                  name="confirmPassword"
                  value={passwordData.confirmPassword}
                  onChange={handlePasswordChange}
                  placeholder="Re-enter new password"
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => togglePasswordVisibility('confirmPassword')}
                  aria-label="Toggle password visibility"
                >
                  <i className={`bi ${showPassword.confirmPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                </button>
              </div>
            </div>

            <div className="password-actions">
              <button
                type="submit"
                className="btn-primary"
                disabled={passwordLoading}
              >
                {passwordLoading ? (
                  <>
                    <span className="spinner"></span> Changing Password...
                  </>
                ) : (
                  <>
                    <i className="bi bi-check-circle"></i> Change Password
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Settings;
