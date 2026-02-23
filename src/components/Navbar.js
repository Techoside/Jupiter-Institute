import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/components.css";
import navLogo from "../images/nav_logo.png";

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const [showDropdown, setShowDropdown] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const getInitials = (name) => {
    if (!name) return "U";
    const parts = name.trim().split(" ");
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-brand">
          <img
            src={navLogo}
            alt="Jupiter Institute"
            style={{ height: "40px" }}
          />
        </Link>

        {isAuthenticated && (
          <>
            <ul className={`navbar-menu ${showMobileMenu ? "active" : ""}`}>
              <li>
                <NavLink
                  to="/dashboard"
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/test-series"
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  Test Series
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/my-tests"
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  My Tests
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/subscriptions"
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  Courses
                </NavLink>
              </li>
            </ul>

            <div className="navbar-actions">
              <div className="navbar-profile">
                <div
                  className="profile-avatar"
                  onClick={() => setShowDropdown(!showDropdown)}
                >
                  {getInitials(user?.name)}
                </div>

                {showDropdown && (
                  <div className="profile-dropdown">
                    <Link
                      to="/profile"
                      className="profile-dropdown-item"
                      onClick={() => setShowDropdown(false)}
                    >
                      <i className="fas fa-user"></i> Profile
                    </Link>
                    <Link
                      to="/settings"
                      className="profile-dropdown-item"
                      onClick={() => setShowDropdown(false)}
                    >
                      <i className="fas fa-cog"></i> Change Password
                    </Link>
                    <div className="profile-dropdown-divider"></div>
                    <div
                      className="profile-dropdown-item"
                      onClick={handleLogout}
                    >
                      <i className="fas fa-sign-out-alt"></i> Logout
                    </div>
                  </div>
                )}
              </div>

              <div
                className="mobile-menu-toggle"
                onClick={() => setShowMobileMenu(!showMobileMenu)}
              >
                <i className="fas fa-bars"></i>
              </div>
            </div>
          </>
        )}

        {!isAuthenticated && (
          <div className="navbar-actions">
            <Link to="/login" className="btn btn-secondary btn-sm">
              Login
            </Link>
            <Link to="/register" className="btn btn-primary btn-sm">
              Register
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
