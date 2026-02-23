import React, { useState } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import { getUserData } from "../../utils/api";
import { showConfirmation } from "../../utils/sweetAlert";
import "./AdminLayout.css";

function AdminLayout({ onLogout }) {
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [expandedItems, setExpandedItems] = useState(['results']);
  const userData = getUserData();

  const menuItems = [
    { path: "/admin/dashboard", label: "Dashboard", icon: "bi bi-speedometer2" },
    { path: "/admin/test-series", label: "Test Series", icon: "bi bi-journal-text" },
    { path: "/admin/courses", label: "Courses", icon: "bi bi-book" },
    { path: "/admin/users", label: "Users", icon: "bi bi-people" },
    { path: "/admin/subscriptions", label: "Subscriptions", icon: "bi bi-credit-card" },
    { 
      id: "results",
      label: "Results", 
      icon: "bi bi-graph-up",
      subItems: [
        { path: "/admin/results/leaderboard", label: "Test Series Leaderboard", icon: "bi bi-trophy" },
        // { path: "/admin/results/students", label: "Student Results", icon: "bi bi-person-check" },
      ]
    },
    { path: "/admin/settings", label: "Settings", icon: "bi bi-gear" },
  ];

  const toggleExpand = (itemId) => {
    setExpandedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handleLogout = async () => {
    const result = await showConfirmation("Are you sure you want to logout?", "Logout?", "Yes, logout", "Cancel");
    if (result.isConfirmed) {
      onLogout();
    }
  };

  return (
    <div className="admin-layout">
      <aside className={`sidebar ${isSidebarOpen ? "open" : "closed"}`}>
        <div className="sidebar-header">
          <img src="/logo.png" alt="Jupiter Institute" className="sidebar-logo" />
          <h2>Jupiter Institute</h2>
          {userData && (
            <div className="user-info">
              <small>Welcome, {userData.name}</small>
            </div>
          )}
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <div key={item.path || item.id}>
              {item.subItems ? (
                <>
                  <div
                    className={`nav-item expandable ${
                      expandedItems.includes(item.id) ? "expanded" : ""
                    }`}
                    onClick={() => toggleExpand(item.id)}
                  >
                    <span className="nav-icon"><i className={item.icon}></i></span>
                    <span className="nav-label">{item.label}</span>
                    <span className="expand-icon">
                      <i className={`bi bi-chevron-${expandedItems.includes(item.id) ? 'down' : 'right'}`}></i>
                    </span>
                  </div>
                  {expandedItems.includes(item.id) && (
                    <div className="sub-items">
                      {item.subItems.map((subItem) => (
                        <Link
                          key={subItem.path}
                          to={subItem.path}
                          className={`nav-item sub-item ${
                            location.pathname === subItem.path ? "active" : ""
                          }`}
                        >
                          <span className="nav-icon"><i className={subItem.icon}></i></span>
                          <span className="nav-label">{subItem.label}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  to={item.path}
                  className={`nav-item ${
                    location.pathname === item.path ? "active" : ""
                  }`}
                >
                  <span className="nav-icon"><i className={item.icon}></i></span>
                  <span className="nav-label">{item.label}</span>
                </Link>
              )}
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button onClick={handleLogout} className="logout-btn">
            <span className="nav-icon"><i className="bi bi-box-arrow-right"></i></span>
            <span className="nav-label">Logout</span>
          </button>
        </div>
      </aside>

      <div className="main-content">
        <header className="top-header">
          <button
            className="toggle-sidebar-btn"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            ☰
          </button>
          <h1>Test Series Management</h1>
        </header>

        <main className="content-area">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
