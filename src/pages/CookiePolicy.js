import React, { useEffect } from "react";
import "../styles/legal.css";

const CookiePolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="legal-page">
      <div className="container">
        <div className="legal-content">
          <h1>Cookie Policy</h1>
          <p className="last-updated">Last Updated: December 16, 2025</p>

          <section className="legal-section">
            <h2>What Are Cookies?</h2>
            <p>
              Cookies are small text files that are placed on your computer or
              mobile device when you visit a website. They are widely used to
              make websites work more efficiently and provide information to
              website owners.
            </p>
          </section>

          <section className="legal-section">
            <h2>How We Use Cookies</h2>
            <p>
              Jupiter Institute Test Series Platform uses cookies to enhance
              your experience, maintain your login session, and improve platform
              functionality. We use cookies for the following purposes:
            </p>
          </section>

          <section className="legal-section">
            <h2>Types of Cookies We Use</h2>

            <h3
              style={{
                fontSize: "16px",
                marginTop: "16px",
                marginBottom: "8px",
              }}
            >
              1. Essential Cookies (Required)
            </h3>
            <p>
              These cookies are necessary for the platform to function properly
              and cannot be disabled:
            </p>
            <ul>
              <li>
                <strong>Authentication cookies:</strong> Keep you logged in and
                secure your session
              </li>
              <li>
                <strong>Session cookies:</strong> Remember your preferences
                during your visit
              </li>
              <li>
                <strong>Security cookies:</strong> Protect against fraudulent
                activities and enhance security
              </li>
            </ul>

            <h3
              style={{
                fontSize: "16px",
                marginTop: "16px",
                marginBottom: "8px",
              }}
            >
              2. Functional Cookies
            </h3>
            <p>These cookies enhance functionality and personalization:</p>
            <ul>
              <li>Language preference (Hindi/English)</li>
              <li>Test interface settings and preferences</li>
              <li>Dark mode or theme preferences</li>
              <li>Remember your last visited pages</li>
            </ul>

            <h3
              style={{
                fontSize: "16px",
                marginTop: "16px",
                marginBottom: "8px",
              }}
            >
              3. Performance Cookies
            </h3>
            <p>
              These cookies help us understand how you use our platform so we
              can improve:
            </p>
            <ul>
              <li>Track page load times and performance</li>
              <li>Identify technical issues and errors</li>
              <li>Monitor platform usage patterns</li>
              <li>Analyze user interaction with features</li>
            </ul>

            <h3
              style={{
                fontSize: "16px",
                marginTop: "16px",
                marginBottom: "8px",
              }}
            >
              4. Analytics Cookies
            </h3>
            <p>
              These cookies help us understand user behavior and improve our
              services:
            </p>
            <ul>
              <li>Number of visitors and page views</li>
              <li>Which pages are most/least popular</li>
              <li>How users navigate through the platform</li>
              <li>Average time spent on tests and pages</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>Third-Party Cookies</h2>
            <p>We also use cookies from trusted third-party services:</p>
            <ul>
              <li>
                <strong>Razorpay:</strong> Payment processing and transaction
                security
              </li>
              <li>
                <strong>Authentication Services:</strong> Login verification and
                security
              </li>
              <li>
                <strong>Analytics Tools:</strong> Platform performance
                monitoring
              </li>
            </ul>
            <p>
              These third parties have their own cookie policies which you
              should review.
            </p>
          </section>

          <section className="legal-section">
            <h2>Cookie Duration</h2>
            <ul>
              <li>
                <strong>Session Cookies:</strong> Temporary cookies that expire
                when you close your browser
              </li>
              <li>
                <strong>Persistent Cookies:</strong> Remain on your device for a
                set period or until you delete them. These help remember your
                login and preferences for future visits.
              </li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>Managing Cookies</h2>
            <p>
              You have control over cookies and can manage them in several ways:
            </p>

            <h3
              style={{
                fontSize: "16px",
                marginTop: "16px",
                marginBottom: "8px",
              }}
            >
              Browser Settings
            </h3>
            <p>
              Most browsers allow you to control cookies through their settings:
            </p>
            <ul>
              <li>Block all cookies</li>
              <li>Block third-party cookies only</li>
              <li>Delete cookies when you close your browser</li>
              <li>View and delete individual cookies</li>
            </ul>

            <h3
              style={{
                fontSize: "16px",
                marginTop: "16px",
                marginBottom: "8px",
              }}
            >
              Platform Settings
            </h3>
            <p>
              You can manage functional cookies from your account settings page.
              However, disabling essential cookies may affect platform
              functionality.
            </p>
          </section>

          <section className="legal-section">
            <h2>Impact of Disabling Cookies</h2>
            <p>If you disable cookies, you may experience:</p>
            <ul>
              <li>Inability to log in or stay logged in</li>
              <li>Loss of saved preferences and settings</li>
              <li>Reduced platform functionality</li>
              <li>Need to re-enter information repeatedly</li>
              <li>Inability to complete test purchases or payments</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>Cookies and Personal Data</h2>
            <p>
              Cookies themselves don't contain personal information. However,
              they may be linked to your account to:
            </p>
            <ul>
              <li>Maintain your login session</li>
              <li>Track your test progress</li>
              <li>Save your preferences</li>
              <li>Analyze your usage patterns</li>
            </ul>
            <p>
              All data collected through cookies is handled according to our
              Privacy Policy.
            </p>
          </section>

          <section className="legal-section">
            <h2>Updates to Cookie Policy</h2>
            <p>
              We may update this Cookie Policy from time to time to reflect
              changes in technology, legislation, or our business practices. The
              "Last Updated" date at the top will be revised accordingly.
            </p>
          </section>

          <section className="legal-section">
            <h2>More Information</h2>
            <p>
              For more information about cookies and how to manage them, visit:
            </p>
            <ul>
              <li>
                <a
                  href="https://www.allaboutcookies.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--primary)" }}
                >
                  AllAboutCookies.org
                </a>
              </li>
              <li>Your browser's help documentation</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>Contact Us</h2>
            <p>
              If you have questions about our use of cookies, please contact us
              at:
              <br />
              Email:{" "}
              <a
                href="mailto:support@jupiterinstitution.com"
                style={{ color: "var(--primary)" }}
              >
                support@jupiterinstitution.com
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default CookiePolicy;
