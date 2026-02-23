import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import subscriptionService from "../services/subscriptionService";
import "../styles/landing.css";

const LandingPage = () => {
  const navigate = useNavigate();
  const [coursePlans, setCoursePlans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCoursePlans();
  }, []);

  const fetchCoursePlans = async () => {
    setLoading(true);
    try {
      const result = await subscriptionService.getAllCoursePlans();
      if (result.success) {
        // Group plans by course and get minimum price plan for each course
        const courseMap = {};
        result.data.forEach((plan) => {
          const courseId = plan.course_id;
          const courseName = plan.course.course_name;

          // Calculate actual price after discount (discount is in rupees, not percentage)
          const actualPrice = plan.plan_discount
            ? parseFloat(plan.plan_amount) - parseFloat(plan.plan_discount)
            : parseFloat(plan.plan_amount);

          if (!courseMap[courseId]) {
            courseMap[courseId] = {
              courseId,
              courseName,
              minPlan: { ...plan, actualPrice },
              allPlans: [plan],
            };
          } else {
            courseMap[courseId].allPlans.push(plan);
            // Update if this plan has lower price
            if (actualPrice < courseMap[courseId].minPlan.actualPrice) {
              courseMap[courseId].minPlan = { ...plan, actualPrice };
            }
          }
        });

        setCoursePlans(Object.values(courseMap));
      }
    } catch (error) {
      console.error("Failed to fetch course plans:", error);
    } finally {
      setLoading(false);
    }
  };

  const features = [
    {
      icon: "fas fa-edit",
      title: "Practice Tests",
      description:
        "Access a wide variety of practice tests designed to help you prepare effectively for your exams.",
    },
    {
      icon: "fas fa-clock",
      title: "Timed Assessments",
      description:
        "Experience real exam conditions with our timed test series and improve your time management.",
    },
    {
      icon: "fas fa-chart-line",
      title: "Detailed Analytics",
      description:
        "Track your progress with comprehensive analytics and performance insights.",
    },
    {
      icon: "fas fa-bullseye",
      title: "Targeted Learning",
      description:
        "Focus on your weak areas with personalized recommendations and topic-wise tests.",
    },
    {
      icon: "fas fa-trophy",
      title: "Competitive Edge",
      description:
        "Compare your performance with peers and see where you stand among test-takers.",
    },
    {
      icon: "fas fa-mobile-alt",
      title: "Mobile Friendly",
      description:
        "Practice anytime, anywhere with our responsive platform that works on all devices.",
    },
  ];

  return (
    <div className="landing-page">
      {/* Landing Navbar */}
      <nav className="landing-navbar">
        <div className="landing-navbar-content">
          <div className="landing-brand">
            <i className="fas fa-book"></i> Jupiter Institute
          </div>
          <div className="landing-nav-buttons">
            <button
              className="btn btn-ghost"
              onClick={() => navigate("/login")}
            >
              Login
            </button>
            <button
              className="btn btn-primary"
              onClick={() => navigate("/register")}
            >
              Sign Up
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background-shapes">
          <div className="hero-shape shape-1"></div>
          <div className="hero-shape shape-2"></div>
          <div className="hero-shape shape-3"></div>
        </div>
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badge">
              <i className="fas fa-star"></i>
              <span>Trusted by 10,000+ Students</span>
            </div>
            <h1 className="hero-title">
              Master Your Exams with
              <span className="hero-highlight"> Smart Practice</span>
            </h1>
            <p className="hero-description">
              Transform your preparation with AI-powered test series. Track
              progress in real-time, identify weak areas, and boost your scores
              with personalized practice recommendations.
            </p>
            <div className="hero-buttons">
              <button
                className="btn btn-primary btn-large btn-animated"
                onClick={() => navigate("/register")}
              >
                <i className="fas fa-rocket"></i>
                Start Free Trial
              </button>
              <button
                className="btn btn-outline btn-large"
                onClick={() => navigate("/login")}
              >
                <i className="fas fa-sign-in-alt"></i>
                Sign In
              </button>
            </div>
            <div className="hero-features">
              <div className="hero-feature-item">
                <i className="fas fa-check-circle"></i>
                <span>No credit card required</span>
              </div>
              <div className="hero-feature-item">
                <i className="fas fa-check-circle"></i>
                <span>Full access for 14 days</span>
              </div>
              <div className="hero-feature-item">
                <i className="fas fa-check-circle"></i>
                <span>Cancel anytime</span>
              </div>
            </div>
            <div className="hero-trust">
              <div className="trust-item">
                <i className="fas fa-users"></i>
                <div>
                  <strong>10,000+</strong>
                  <span>Active Users</span>
                </div>
              </div>
              <div className="trust-item">
                <i className="fas fa-star"></i>
                <div>
                  <strong>4.9/5</strong>
                  <span>Average Rating</span>
                </div>
              </div>
              <div className="trust-item">
                <i className="fas fa-award"></i>
                <div>
                  <strong>95%</strong>
                  <span>Success Rate</span>
                </div>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-illustration">
              <div className="illustration-card card-1">
                <div className="card-icon">
                  <i className="fas fa-book-open"></i>
                </div>
                <div className="card-content">
                  <div className="card-text">500+ Tests</div>
                  <div className="card-subtext">Available</div>
                </div>
              </div>
              <div className="illustration-card card-2">
                <div className="card-icon">
                  <i className="fas fa-clock"></i>
                </div>
                <div className="card-content">
                  <div className="card-text">Timed Tests</div>
                  <div className="card-subtext">Real Exam</div>
                </div>
              </div>
              <div className="illustration-card card-3">
                <div className="card-icon">
                  <i className="fas fa-chart-line"></i>
                </div>
                <div className="card-content">
                  <div className="card-text">Track Progress</div>
                  <div className="card-subtext">Analytics</div>
                </div>
              </div>
              <div className="illustration-card card-4">
                <div className="card-icon">
                  <i className="fas fa-trophy"></i>
                </div>
                <div className="card-content">
                  <div className="card-text">Top Rank</div>
                  <div className="card-subtext">Leaderboard</div>
                </div>
              </div>
              <div className="illustration-card card-5">
                <div className="card-icon">
                  <i className="fas fa-mobile-alt"></i>
                </div>
                <div className="card-content">
                  <div className="card-text">Mobile App</div>
                  <div className="card-subtext">On the Go</div>
                </div>
              </div>
              <div className="hero-circle-decoration circle-1"></div>
              <div className="hero-circle-decoration circle-2"></div>
              <div className="hero-circle-decoration circle-3"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Why Choose Our Platform?</h2>
            <p className="section-subtitle">
              Everything you need to excel in your exams
            </p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div className="feature-card" key={index}>
                <div className="feature-icon">
                  <i className={feature.icon}></i>
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">10,000+</div>
              <div className="stat-label">Active Students</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">Practice Tests</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50,000+</div>
              <div className="stat-label">Questions</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">95%</div>
              <div className="stat-label">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">How It Works</h2>
            <p className="section-subtitle">
              Get started in three simple steps
            </p>
          </div>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">1</div>
              <h3 className="step-title">Sign Up</h3>
              <p className="step-description">
                Create your free account in seconds and get instant access to
                our platform.
              </p>
            </div>
            <div className="step-card">
              <div className="step-number">2</div>
              <h3 className="step-title">Choose Tests</h3>
              <p className="step-description">
                Browse our extensive library and select tests that match your
                preparation needs.
              </p>
            </div>
            <div className="step-card">
              <div className="step-number">3</div>
              <h3 className="step-title">Practice & Excel</h3>
              <p className="step-description">
                Take tests, review your performance, and track your improvement
                over time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="courses-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Course Plans</h2>
            <p className="section-subtitle">
              Choose the perfect course for your exam preparation
            </p>
          </div>
          {loading ? (
            <div style={{ textAlign: "center", padding: "40px" }}>
              <i
                className="fas fa-spinner fa-spin"
                style={{ fontSize: "40px", color: "#667eea" }}
              ></i>
              <p style={{ marginTop: "16px", color: "#6b7280" }}>
                Loading courses...
              </p>
            </div>
          ) : (
            <div className="courses-grid">
              {coursePlans.map((courseData, index) => {
                const plan = courseData.minPlan;
                const originalPrice = parseFloat(plan.plan_amount);
                const discount = plan.plan_discount
                  ? parseFloat(plan.plan_discount)
                  : 0;
                const finalPrice =
                  discount > 0 ? originalPrice - discount : originalPrice;

                return (
                  <div className="course-card" key={courseData.courseId}>
                    {index === 0 && (
                      <div className="course-badge popular">Most Popular</div>
                    )}
                    {discount > 0 && (
                      <div className="course-badge featured">
                        Save ₹{discount}
                      </div>
                    )}
                    <div className="course-icon">
                      <i className="fas fa-graduation-cap"></i>
                    </div>
                    <h3 className="course-title">{courseData.courseName}</h3>
                    <p className="course-description">
                      {plan.plan_description ||
                        `Complete test series for ${courseData.courseName} preparation`}
                    </p>
                    <ul className="course-features">
                      <li>
                        <i className="fas fa-check"></i> {plan.plan_name}
                      </li>
                      <li>
                        <i className="fas fa-check"></i> {plan.plan_duration}{" "}
                        months access
                      </li>
                      <li>
                        <i className="fas fa-check"></i>{" "}
                        {courseData.allPlans.length} plan
                        {courseData.allPlans.length > 1 ? "s" : ""} available
                      </li>
                      <li>
                        <i className="fas fa-check"></i> Performance Analytics
                      </li>
                    </ul>
                    <div className="course-pricing">
                      <div className="course-price">
                        {discount > 0 && (
                          <span
                            className="price-original"
                            style={{
                              textDecoration: "line-through",
                              color: "#9ca3af",
                              fontSize: "14px",
                              marginRight: "8px",
                            }}
                          >
                            ₹{originalPrice.toLocaleString()}
                          </span>
                        )}
                        <span className="price-amount">
                          ₹{finalPrice.toLocaleString()}
                        </span>
                        <span className="price-period">
                          /{plan.plan_duration} months
                        </span>
                      </div>
                      <button
                        className="btn btn-course"
                        onClick={() =>
                          navigate(`/course/${courseData.courseId}/plans`, {
                            state: {
                              courseName: courseData.courseName,
                            },
                          })
                        }
                      >
                        View All Plans
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Start Your Journey?</h2>
            <p className="cta-description">
              Join thousands of students who are already improving their scores
              with our platform.
            </p>
            <div className="cta-buttons">
              <button
                className="btn btn-primary btn-large"
                onClick={() => navigate("/register")}
              >
                Create Free Account
              </button>
              <button
                className="btn btn-secondary-outline btn-large"
                onClick={() => navigate("/login")}
              >
                Sign In
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Landing Footer */}
      <footer className="landing-footer">
        <div className="container">
          <div className="landing-footer-content">
            <div className="landing-footer-brand">
              <h3>Jupiter Institute</h3>
              <p>Your path to exam success</p>
            </div>
            <div className="landing-footer-links">
              <div className="footer-column">
                <h4>Product</h4>
                <a href="/test-series">Test Series</a>
                <a href="/subscriptions">Pricing</a>
              </div>
              <div className="footer-column">
                <h4>Support</h4>
                <a href="/help">Help Center</a>
                <a href="/contact">Contact Us</a>
                <a href="/faq">FAQ</a>
              </div>
              <div className="footer-column">
                <h4>Legal</h4>
                <a href="/terms">Terms</a>
                <a href="/privacy">Privacy</a>
                <a href="/refund-policy">Refunds</a>
              </div>
            </div>
          </div>
          <div className="landing-footer-bottom">
            <p>&copy; 2025 Jupiter Institute. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
