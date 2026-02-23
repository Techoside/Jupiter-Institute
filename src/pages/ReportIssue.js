import React, { useEffect, useState } from "react";
import "../styles/legal.css";

const ReportIssue = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    issueType: "technical",
    priority: "medium",
    description: "",
    testId: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    /* console.log("Issue reported:", formData); */
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        email: "",
        issueType: "technical",
        priority: "medium",
        description: "",
        testId: "",
      });
    }, 3000);
  };

  return (
    <div className="legal-page">
      <div className="container">
        <div className="legal-content">
          <h1>Report an Issue</h1>
          <p className="last-updated">
            Help us improve by reporting any problems you encounter
          </p>

          <section className="legal-section">
            <h2>Report a Problem</h2>
            <p>
              Encountered a bug or technical issue? Please provide as much
              detail as possible to help us resolve it quickly.
            </p>
          </section>

          <div style={{ marginTop: "30px" }}>
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: "20px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: "600",
                    fontSize: "14px",
                  }}
                >
                  Your Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    fontSize: "14px",
                    border: "2px solid var(--border)",
                    borderRadius: "8px",
                    outline: "none",
                  }}
                />
              </div>

              <div style={{ marginBottom: "20px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: "600",
                    fontSize: "14px",
                  }}
                >
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    fontSize: "14px",
                    border: "2px solid var(--border)",
                    borderRadius: "8px",
                    outline: "none",
                  }}
                />
              </div>

              <div style={{ marginBottom: "20px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: "600",
                    fontSize: "14px",
                  }}
                >
                  Issue Type *
                </label>
                <select
                  name="issueType"
                  value={formData.issueType}
                  onChange={handleChange}
                  required
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    fontSize: "14px",
                    border: "2px solid var(--border)",
                    borderRadius: "8px",
                    outline: "none",
                  }}
                >
                  <option value="technical">Technical Issue</option>
                  <option value="test">Test Related</option>
                  <option value="payment">Payment Issue</option>
                  <option value="content">Content Error</option>
                  <option value="account">Account Issue</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div style={{ marginBottom: "20px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: "600",
                    fontSize: "14px",
                  }}
                >
                  Priority *
                </label>
                <select
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  required
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    fontSize: "14px",
                    border: "2px solid var(--border)",
                    borderRadius: "8px",
                    outline: "none",
                  }}
                >
                  <option value="low">Low - Minor inconvenience</option>
                  <option value="medium">Medium - Affects functionality</option>
                  <option value="high">High - Critical issue</option>
                </select>
              </div>

              <div style={{ marginBottom: "20px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: "600",
                    fontSize: "14px",
                  }}
                >
                  Test ID (if applicable)
                </label>
                <input
                  type="text"
                  name="testId"
                  value={formData.testId}
                  onChange={handleChange}
                  placeholder="e.g., TEST-123"
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    fontSize: "14px",
                    border: "2px solid var(--border)",
                    borderRadius: "8px",
                    outline: "none",
                  }}
                />
              </div>

              <div style={{ marginBottom: "20px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: "600",
                    fontSize: "14px",
                  }}
                >
                  Describe the Issue *
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows="8"
                  placeholder="Please provide as much detail as possible: What were you trying to do? What happened? What did you expect to happen?"
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    fontSize: "14px",
                    border: "2px solid var(--border)",
                    borderRadius: "8px",
                    outline: "none",
                    resize: "vertical",
                  }}
                />
              </div>

              <button
                type="submit"
                className="btn btn-danger"
                style={{ width: "100%", padding: "14px" }}
              >
                Submit Issue Report
              </button>

              {submitted && (
                <div
                  style={{
                    marginTop: "20px",
                    padding: "12px",
                    background: "#22c55e",
                    color: "white",
                    borderRadius: "8px",
                    textAlign: "center",
                  }}
                >
                  ✓ Issue reported successfully! Our team will investigate and
                  respond soon.
                </div>
              )}
            </form>
          </div>

          <section className="legal-section" style={{ marginTop: "40px" }}>
            <h2>Tips for Reporting Issues</h2>
            <ul>
              <li>Be as specific as possible about what happened</li>
              <li>Include any error messages you saw</li>
              <li>Mention the browser and device you're using</li>
              <li>Include the Test ID if the issue occurred during a test</li>
              <li>Attach screenshots if possible (email to support)</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>Emergency Contact</h2>
            <p>
              For urgent issues that prevent you from taking a test, email us
              immediately at{" "}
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

export default ReportIssue;
