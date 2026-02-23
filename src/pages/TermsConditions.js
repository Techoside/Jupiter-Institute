import React, { useEffect } from "react";
import "../styles/legal.css";

const TermsConditions = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="legal-page">
      <div className="container">
        <div className="legal-content">
          <h1>Terms & Conditions</h1>
          <p className="last-updated">Last Updated: December 16, 2025</p>

          <section className="legal-section">
            <h2>Agreement to Terms</h2>
            <p>
              By using the Jupiter Institute Test Series Platform, the user
              agrees to these Terms & Conditions.
            </p>
          </section>

          <section className="legal-section">
            <h2>Platform Purpose</h2>
            <p>
              The platform is designed for purchasing and attempting JEE test
              series in Hindi and English.
            </p>
          </section>

          <section className="legal-section">
            <h2>User Registration & Account Security</h2>
            <ul>
              <li>
                Users must register with a valid email or phone number and are
                responsible for keeping login credentials secure.
              </li>
              <li>
                User accounts may be suspended for fraudulent activity or
                violation of rules.
              </li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>Test Access & Purchases</h2>
            <ul>
              <li>
                Premium tests require successful online payment before access is
                granted.
              </li>
              <li>
                Tests are time-bound and cannot be reattempted unless allowed by
                the institute.
              </li>
              <li>
                Results and analytics are generated automatically and cannot be
                challenged.
              </li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>Content Usage & Copyright</h2>
            <p>
              Users may not copy, distribute, or misuse any test content
              available on the platform.
            </p>
          </section>

          <section className="legal-section">
            <h2>Payments & Refunds</h2>
            <ul>
              <li>
                All payments are securely processed through Razorpay; the
                platform does not store banking details.
              </li>
              <li>
                Refunds are issued only when a purchased test is inaccessible
                due to technical reasons.
              </li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>Administrative Rights</h2>
            <p>
              Admins reserve full rights to manage tests, questions, results,
              and student accounts.
            </p>
          </section>

          <section className="legal-section">
            <h2>User Responsibilities</h2>
            <ul>
              <li>
                Users are responsible for maintaining a stable device and
                internet connection during tests.
              </li>
              <li>
                The platform is not liable for personal device failures,
                internet issues, or unsubmitted tests.
              </li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>Updates to Terms</h2>
            <p>
              The institute may update these Terms anytime, and continued use
              implies acceptance.
            </p>
          </section>

          <section className="legal-section">
            <h2>Contact Information</h2>
            <p>
              For any questions regarding these Terms & Conditions, please
              contact us at support@jupiterinstitution.com
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsConditions;
