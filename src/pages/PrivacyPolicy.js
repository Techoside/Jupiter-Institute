import React, { useEffect } from "react";
import "../styles/legal.css";

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="legal-page">
      <div className="container">
        <div className="legal-content">
          <h1>Privacy Policy</h1>
          <p className="last-updated">Last Updated: December 16, 2025</p>

          <section className="legal-section">
            <h2>Data Collection</h2>
            <p>
              The platform collects basic personal details such as name, email,
              phone number, and login verification data.
            </p>
            <p>
              Performance data including test attempts, scores, and analytics is
              stored securely.
            </p>
          </section>

          <section className="legal-section">
            <h2>Payment Information</h2>
            <p>
              All payments are processed by Razorpay, and the platform does not
              store any sensitive payment information.
            </p>
          </section>

          <section className="legal-section">
            <h2>Data Usage</h2>
            <p>User data is used for:</p>
            <ul>
              <li>Account creation and management</li>
              <li>Providing test access</li>
              <li>Performance analytics and reporting</li>
              <li>Necessary communication with users</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>Data Sharing</h2>
            <p>Data is shared only with essential service providers such as:</p>
            <ul>
              <li>Payment gateway (Razorpay)</li>
              <li>Hosting services</li>
              <li>Database services</li>
              <li>Monitoring services</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>Security Measures</h2>
            <p>The platform uses secure infrastructure including:</p>
            <ul>
              <li>SSL encryption</li>
              <li>Encrypted communication</li>
              <li>Verified cloud services</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>User Rights</h2>
            <p>
              Users may request correction, export, or deletion of their
              personal data via support email at support@jupiterinstitution.com
            </p>
          </section>

          <section className="legal-section">
            <h2>Cookies</h2>
            <p>
              Cookies are used to maintain login sessions and improve platform
              performance.
            </p>
          </section>

          <section className="legal-section">
            <h2>Data Retention</h2>
            <p>
              User data is retained as long as required for academic and
              operational purposes.
            </p>
          </section>

          <section className="legal-section">
            <h2>Age Requirement</h2>
            <p>
              The platform is intended for students preparing for competitive
              exams, typically aged 15 or above.
            </p>
          </section>

          <section className="legal-section">
            <h2>Policy Updates</h2>
            <p>
              Privacy policies may be updated, and users will be notified in
              case of major changes.
            </p>
          </section>

          <section className="legal-section">
            <h2>Contact Information</h2>
            <p>
              For any questions regarding this Privacy Policy, please contact us
              at support@jupiterinstitution.com
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
