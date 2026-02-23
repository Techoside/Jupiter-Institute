import React, { useEffect, useState } from "react";
import "../styles/legal.css";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const faqs = [
    {
      category: "General",
      questions: [
        {
          q: "What is Jupiter Institute Test Series Platform?",
          a: "Jupiter Institute Test Series Platform is an online platform designed specifically for JEE aspirants to practice with high-quality test series in both Hindi and English languages.",
        },
        {
          q: "Who can use this platform?",
          a: "Any student preparing for JEE Main and JEE Advanced exams can use this platform. The platform is designed for students typically aged 15 or above.",
        },
        {
          q: "Is the platform available in Hindi?",
          a: "Yes! All tests are available in both Hindi and English. You can switch between languages during the test.",
        },
      ],
    },
    {
      category: "Account & Registration",
      questions: [
        {
          q: "How do I create an account?",
          a: "Click on 'Register' button, provide your name, email, and phone number. You'll receive a verification code to complete the registration process.",
        },
        {
          q: "Can I change my registered email or phone number?",
          a: "Yes, you can update your contact information from the Settings page after logging in.",
        },
        {
          q: "What should I do if I forget my password?",
          a: "Click on 'Forgot Password' on the login page and follow the instructions sent to your registered email.",
        },
      ],
    },
    {
      category: "Tests & Exams",
      questions: [
        {
          q: "What types of tests are available?",
          a: "We offer Full Length Tests, Subject-wise Tests, Chapter-wise Tests, and Previous Year Papers for both JEE Main and JEE Advanced.",
        },
        {
          q: "Can I attempt a test multiple times?",
          a: "Tests cannot be reattempted unless specifically allowed by the institute. This policy helps maintain the integrity of performance analytics.",
        },
        {
          q: "What happens if my internet disconnects during a test?",
          a: "Your progress is saved automatically. However, the timer continues running. We recommend ensuring a stable internet connection before starting any test.",
        },
        {
          q: "How is my test scored?",
          a: "Tests follow the standard JEE marking scheme with positive marks for correct answers and negative marks for incorrect answers. Unattempted questions receive no marks.",
        },
        {
          q: "When will I see my results?",
          a: "Results are generated immediately after you submit the test. You can view detailed analytics including correct answers and explanations.",
        },
      ],
    },
    {
      category: "Subscriptions & Payments",
      questions: [
        {
          q: "What subscription plans are available?",
          a: "We offer Monthly, Quarterly, Half-Yearly, and Yearly subscription plans. Visit the Subscriptions page for detailed pricing.",
        },
        {
          q: "Are there any free tests available?",
          a: "Yes, we provide free demo tests so you can experience the platform before purchasing a subscription.",
        },
        {
          q: "What payment methods do you accept?",
          a: "We accept all major payment methods through Razorpay including Credit/Debit Cards, UPI, Net Banking, and Digital Wallets.",
        },
        {
          q: "Is my payment information secure?",
          a: "Yes, all payments are processed securely through Razorpay. We do not store any banking or card details on our servers.",
        },
        {
          q: "Can I get a refund?",
          a: "Refunds are issued only when a purchased test is inaccessible due to technical issues from our end. Please refer to our Refund Policy for complete details.",
        },
      ],
    },
    {
      category: "Technical Issues",
      questions: [
        {
          q: "Which browsers are supported?",
          a: "We support all modern browsers including Chrome, Firefox, Safari, and Edge. We recommend using the latest version for the best experience.",
        },
        {
          q: "The math equations are not displaying correctly. What should I do?",
          a: "Ensure JavaScript is enabled in your browser. Clear your browser cache and try again. If the issue persists, contact support.",
        },
        {
          q: "Can I use the platform on mobile devices?",
          a: "Yes, the platform is responsive and works on mobile devices. However, for the best test-taking experience, we recommend using a laptop or desktop.",
        },
        {
          q: "I'm facing technical issues. How can I get help?",
          a: "Contact our support team at support@jupiterinstitution.com with details about your issue. Include screenshots if possible.",
        },
      ],
    },
  ];

  const toggleFAQ = (categoryIndex, questionIndex) => {
    const index = `${categoryIndex}-${questionIndex}`;
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="legal-page">
      <div className="container">
        <div className="legal-content">
          <h1>Frequently Asked Questions</h1>
          <p className="last-updated">Find quick answers to common questions</p>

          {faqs.map((category, catIndex) => (
            <div key={catIndex} style={{ marginBottom: "30px" }}>
              <h2
                style={{
                  fontSize: "22px",
                  marginBottom: "16px",
                  color: "var(--primary)",
                }}
              >
                {category.category}
              </h2>

              {category.questions.map((faq, qIndex) => {
                const isOpen = openIndex === `${catIndex}-${qIndex}`;
                return (
                  <div
                    key={qIndex}
                    style={{
                      marginBottom: "12px",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                      overflow: "hidden",
                    }}
                  >
                    <button
                      onClick={() => toggleFAQ(catIndex, qIndex)}
                      style={{
                        width: "100%",
                        padding: "16px 20px",
                        background: isOpen
                          ? "var(--background)"
                          : "var(--surface)",
                        border: "none",
                        textAlign: "left",
                        cursor: "pointer",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        fontSize: "15px",
                        fontWeight: "600",
                        color: "var(--text-primary)",
                      }}
                    >
                      <span>{faq.q}</span>
                      <span
                        style={{
                          fontSize: "20px",
                          transition: "transform 0.2s",
                          transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        }}
                      >
                        ▼
                      </span>
                    </button>
                    {isOpen && (
                      <div
                        style={{
                          padding: "16px 20px",
                          background: "var(--background)",
                          borderTop: "1px solid var(--border)",
                        }}
                      >
                        <p
                          style={{
                            fontSize: "14px",
                            lineHeight: "1.8",
                            color: "var(--text-primary)",
                          }}
                        >
                          {faq.a}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}

          <section className="legal-section">
            <h2>Still have questions?</h2>
            <p>
              If you couldn't find the answer you're looking for, please visit
              our{" "}
              <a href="/help" style={{ color: "var(--primary)" }}>
                Help Center
              </a>{" "}
              or{" "}
              <a href="/contact" style={{ color: "var(--primary)" }}>
                Contact Us
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
