import React, { useEffect, useState } from "react";
import "../styles/legal.css";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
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
    // Here you would normally send the data to your backend
    /* console.log("Contact form submitted:", formData); */
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 3000);
  };

  return (
    <div className="legal-page">
      <div className="container">
        <div className="legal-content">
          <h1>Contact Us</h1>
          <p className="last-updated">
            We're here to help! Reach out to us anytime.
          </p>

          <section className="legal-section">
            <h2>Get in Touch</h2>
            <p>
              Have questions, suggestions, or facing any issues? Fill out the
              form below and we'll get back to you as soon as possible.
            </p>
          </section>

          {/* Contact Form */}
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
                  Name *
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
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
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
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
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
                className="btn btn-primary"
                style={{ width: "100%", padding: "14px" }}
              >
                Send Message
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
                  ✓ Message sent successfully! We'll get back to you soon.
                </div>
              )}
            </form>
          </div>

          <section className="legal-section" style={{ marginTop: "40px" }}>
            <h2>Other Ways to Reach Us</h2>
            <div style={{ lineHeight: "2" }}>
              <p>
                <strong>Email:</strong>{" "}
                <a
                  href="mailto:support@jupiterinstitution.com"
                  style={{ color: "var(--primary)" }}
                >
                  pjpchandakjugal1997@gmail.com
                </a>
              </p>
              <p>
                <strong>Phone:</strong> 8290485087
              </p>
              <p>
                <strong>Address:</strong> Back side of M.M. ground near sukha
                park, Jupiter Institute, Bikaner, Rajasthan
              </p>
              <p>
                <strong>Business Hours:</strong> Monday - Saturday, 9:00 AM -
                6:00 PM IST
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
