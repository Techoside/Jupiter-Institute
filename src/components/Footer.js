import React from "react";
import { Link } from "react-router-dom";
import "../styles/components.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>About Jupiter Institute</h4>
            <p>
              Your trusted platform for online test preparation. Practice with
              thousands of questions and ace your exams.
            </p>
            <div className="footer-social">
              <a href="#" className="social-icon">
                📘
              </a>
              <a href="#" className="social-icon">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="social-icon">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="social-icon">
                <i className="fab fa-youtube"></i>
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li>
                <Link to="/dashboard">Home</Link>
              </li>
              <li>
                <Link to="/test-series">Test Series</Link>
              </li>
              <li>
                <Link to="/subscriptions">Pricing</Link>
              </li>
              <li>
                <Link to="/my-tests">My Tests</Link>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Support</h4>
            <ul className="footer-links">
              <li>
                <Link to="/help">Help Center</Link>
              </li>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
              <li>
                <Link to="/faq">FAQ</Link>
              </li>
              <li>
                <Link to="/report-issue">Report Issue</Link>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Legal</h4>
            <ul className="footer-links">
              <li>
                <Link to="/terms">Terms & Conditions</Link>
              </li>
              <li>
                <Link to="/privacy">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/refund-policy">Refund Policy</Link>
              </li>
              <li>
                <Link to="/cookie-policy">Cookie Policy</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 Jupiter Institute. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
