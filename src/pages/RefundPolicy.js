import React, { useEffect } from "react";
import "../styles/legal.css";

const RefundPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="legal-page">
      <div className="container">
        <div className="legal-content">
          <h1>Refund Policy</h1>
          <p className="last-updated">Last Updated: December 16, 2025</p>

          <section className="legal-section">
            <h2>Overview</h2>
            <p>
              Jupiter Institute is committed to providing quality educational
              services. This Refund Policy outlines the circumstances under
              which refunds may be issued for subscriptions and test purchases.
            </p>
          </section>

          <section className="legal-section">
            <h2>Refund Eligibility</h2>
            <p>Refunds are issued ONLY in the following circumstances:</p>
            <ul>
              <li>
                Technical issues on our platform prevent you from accessing a
                purchased test or subscription
              </li>
              <li>
                Duplicate payment made due to technical errors during
                transaction
              </li>
              <li>
                The purchased test or content is not available or has been
                removed by the institute
              </li>
              <li>
                Payment was debited but the subscription/test was not activated
                on your account
              </li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>Non-Refundable Scenarios</h2>
            <p>Refunds will NOT be issued in the following cases:</p>
            <ul>
              <li>
                User has already attempted or accessed the purchased
                test/content
              </li>
              <li>Change of mind after purchase or subscription activation</li>
              <li>
                User's personal circumstances (schedule changes, course changes,
                etc.)
              </li>
              <li>
                Poor performance in tests or dissatisfaction with test results
              </li>
              <li>
                Technical issues on the user's end (device problems, internet
                connectivity issues)
              </li>
              <li>
                Failure to use the subscription within the validity period
              </li>
              <li>
                Account suspension due to violation of terms and conditions
              </li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>Refund Request Process</h2>
            <p>To request a refund, follow these steps:</p>
            <ul>
              <li>
                Email us at support@jupiterinstitution.com within 7 days of
                purchase
              </li>
              <li>
                Include your registered email, transaction ID, and reason for
                refund
              </li>
              <li>
                Provide screenshots or evidence of the issue (if applicable)
              </li>
              <li>
                Our team will review your request and respond within 5-7
                business days
              </li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>Refund Processing</h2>
            <ul>
              <li>
                Approved refunds will be processed within 7-10 business days
              </li>
              <li>
                Refunds will be credited to the original payment method used
                during purchase
              </li>
              <li>
                Bank processing time may vary (5-7 additional business days)
              </li>
              <li>
                Transaction charges (if any) levied by payment gateway are
                non-refundable
              </li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>Subscription Refunds</h2>
            <ul>
              <li>
                Refunds for subscriptions are prorated based on unused duration
              </li>
              <li>
                If you've accessed premium tests, the cost will be deducted from
                the refund amount
              </li>
              <li>Auto-renewal cancellations do not qualify for refunds</li>
              <li>
                Partial refunds may be issued at the institute's discretion
              </li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>Technical Issues</h2>
            <p>
              If you face technical issues during a test that prevent
              completion:
            </p>
            <ul>
              <li>
                Report the issue immediately via email or Report Issue form
              </li>
              <li>
                Provide details including test ID, time of issue, and error
                screenshots
              </li>
              <li>
                Our team will investigate and may offer a re-attempt or refund
              </li>
              <li>Issues must be reported within 24 hours of occurrence</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>Promotional Offers & Discounts</h2>
            <ul>
              <li>
                Subscriptions or tests purchased at discounted rates are subject
                to the same refund policy
              </li>
              <li>
                Refund amount will be based on the actual amount paid, not the
                original price
              </li>
              <li>Free trials and demo tests are not eligible for refunds</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>Cancellation Policy</h2>
            <ul>
              <li>
                You can cancel your subscription anytime from account settings
              </li>
              <li>
                Cancellation stops future renewals but doesn't refund current
                period
              </li>
              <li>
                Access continues until the end of the paid subscription period
              </li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>Dispute Resolution</h2>
            <p>
              If you're not satisfied with a refund decision, you can escalate
              the matter by emailing grievances@jupiterinstitution.com with
              complete details. We will review and respond within 10 business
              days.
            </p>
          </section>

          <section className="legal-section">
            <h2>Policy Updates</h2>
            <p>
              Jupiter Institute reserves the right to modify this refund policy
              at any time. Changes will be notified to users via email or
              platform notifications.
            </p>
          </section>

          <section className="legal-section">
            <h2>Contact Information</h2>
            <p>
              For refund-related queries, contact us at:
              <br />
              Email:{" "}
              <a
                href="mailto:support@jupiterinstitution.com"
                style={{ color: "var(--primary)" }}
              >
                support@jupiterinstitution.com
              </a>
              <br />
              Subject: Refund Request - [Your Transaction ID]
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default RefundPolicy;
