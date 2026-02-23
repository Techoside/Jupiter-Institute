import React, { useEffect, useState } from "react";
import "../styles/legal.css";

const HelpCenter = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const categories = [
    { id: "all", name: "All Topics", icon: "📚" },
    { id: "account", name: "Account & Login", icon: "👤" },
    { id: "tests", name: "Tests & Exams", icon: "📝" },
    { id: "payment", name: "Payment & Subscriptions", icon: "💳" },
    { id: "technical", name: "Technical Issues", icon: "🔧" },
  ];

  const helpTopics = [
    {
      category: "account",
      question: "How do I create an account?",
      answer:
        "Click on 'Register' button, fill in your details including name, email, and phone number. You'll receive a verification code to complete registration.",
    },
    {
      category: "account",
      question: "I forgot my password. What should I do?",
      answer:
        "Click on 'Forgot Password' on the login page, enter your registered email, and follow the instructions sent to your email to reset your password.",
    },
    {
      category: "tests",
      question: "How do I start a test?",
      answer:
        "Go to Test Series, select the test you want to attempt, click on 'Start Test' button. Make sure you have a stable internet connection before starting.",
    },
    {
      category: "tests",
      question: "Can I pause a test and resume later?",
      answer:
        "No, once you start a test, you must complete it in one sitting. The timer will continue running and cannot be paused.",
    },
    {
      category: "tests",
      question: "How do I view my test results?",
      answer:
        "After submitting a test, you'll be redirected to the results page. You can also view all your past results in the 'My Tests' section.",
    },
    {
      category: "payment",
      question: "What payment methods are accepted?",
      answer:
        "We accept all major payment methods through Razorpay including Credit/Debit Cards, UPI, Net Banking, and Wallets.",
    },
    {
      category: "payment",
      question: "How do I purchase a subscription?",
      answer:
        "Go to 'Subscriptions' page, select your preferred plan, and proceed with payment. Access will be granted immediately after successful payment.",
    },
    {
      category: "payment",
      question: "Can I get a refund?",
      answer:
        "Refunds are issued only when a purchased test is inaccessible due to technical reasons on our end. Please refer to our Refund Policy for details.",
    },
    {
      category: "technical",
      question: "The test is not loading. What should I do?",
      answer:
        "Check your internet connection, clear browser cache, try a different browser, or contact support at support@jupiterinstitution.com",
    },
    {
      category: "technical",
      question: "I'm having trouble with math equations display",
      answer:
        "Ensure JavaScript is enabled in your browser. Try refreshing the page. If the issue persists, contact technical support.",
    },
  ];

  const filteredTopics = helpTopics.filter((topic) => {
    const matchesCategory =
      selectedCategory === "all" || topic.category === selectedCategory;
    const matchesSearch =
      searchQuery === "" ||
      topic.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="legal-page">
      <div className="container">
        <div className="legal-content">
          <h1>Help Center</h1>
          <p className="last-updated">
            Find answers to frequently asked questions
          </p>

          {/* Search Bar */}
          <div style={{ marginBottom: "30px" }}>
            <input
              type="text"
              placeholder="Search for help..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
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

          {/* Categories */}
          <div
            style={{
              display: "flex",
              gap: "12px",
              marginBottom: "30px",
              flexWrap: "wrap",
            }}
          >
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                style={{
                  padding: "10px 20px",
                  fontSize: "13px",
                  border: "2px solid var(--border)",
                  borderRadius: "8px",
                  background:
                    selectedCategory === cat.id
                      ? "var(--primary)"
                      : "transparent",
                  color:
                    selectedCategory === cat.id
                      ? "white"
                      : "var(--text-primary)",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                {cat.icon} {cat.name}
              </button>
            ))}
          </div>

          {/* Help Topics */}
          {filteredTopics.map((topic, index) => (
            <section key={index} className="legal-section">
              <h2>{topic.question}</h2>
              <p>{topic.answer}</p>
            </section>
          ))}

          {filteredTopics.length === 0 && (
            <div style={{ textAlign: "center", padding: "40px 0" }}>
              <p style={{ color: "var(--text-secondary)" }}>
                No results found. Try a different search term or category.
              </p>
            </div>
          )}

          <section className="legal-section">
            <h2>Still need help?</h2>
            <p>
              If you couldn't find the answer you're looking for, please contact
              our support team at{" "}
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

export default HelpCenter;
