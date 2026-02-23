import React, { useState, useEffect } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import subscriptionService from "../services/subscriptionService";
import LoadingSpinner from "../components/LoadingSpinner";
import PaymentModal from "../components/PaymentModal";
import Toast from "../components/Toast";
import "../styles/landing.css";

const CoursePlans = () => {
  const navigate = useNavigate();
  const { courseId } = useParams();
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [courseName, setCourseName] = useState(
    location.state?.courseName || ""
  );
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "", type: "" });

  useEffect(() => {
    fetchCoursePlans();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseId]);

  const fetchCoursePlans = async () => {
    setLoading(true);
    try {
      const result = await subscriptionService.getPlansByCourse(courseId);
      if (result.success) {
        setPlans(result.data);
        // Get course name from first plan if not in state
        if (!courseName && result.data.length > 0) {
          setCourseName(result.data[0].course?.course_name || "");
        }
      }
    } catch (error) {
      console.error("Failed to fetch course plans:", error);
    } finally {
      setLoading(false);
    }
  };

  const handlePurchase = (plan) => {
    if (!isAuthenticated) {
      // Show login prompt or redirect to login with return path
      navigate("/login", {
        state: {
          from: `/course/${courseId}/plans`,
          redirectAfterLogin: true,
          selectedPlan: plan,
        },
      });
    } else {
      // Open payment modal
      setSelectedPlan(plan);
      setShowPaymentModal(true);
    }
  };

  const handlePaymentSuccess = (data) => {
    setToast({
      show: true,
      message: "Payment successful! Your subscription is now active.",
      type: "success",
    });

    // Redirect to dashboard after 2 seconds
    setTimeout(() => {
      navigate("/dashboard");
    }, 2000);
  };

  const closeToast = () => {
    setToast({ show: false, message: "", type: "" });
  };

  return (
    <div className="landing-page">
      {/* Navbar */}
      <nav className="landing-navbar">
        <div className="landing-navbar-content">
          <div className="landing-brand" onClick={() => navigate("/")}>
            <i className="fas fa-book"></i> Jupiter Institute
          </div>
          <div className="landing-nav-buttons">
            <button className="btn btn-ghost" onClick={() => navigate(-1)}>
              <i className="fas fa-arrow-left"></i> Back
            </button>
            {!isAuthenticated && (
              <>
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
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Plans Section */}
      <section
        className="courses-section"
        style={{ paddingTop: "100px", minHeight: "100vh" }}
      >
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{courseName} Plans</h2>
            <p className="section-subtitle">
              Choose the perfect plan for your {courseName} preparation
            </p>
          </div>

          {loading ? (
            <LoadingSpinner />
          ) : plans.length > 0 ? (
            <div className="courses-grid">
              {plans.map((plan, index) => {
                const originalPrice = parseFloat(plan.plan_amount);
                const discount = plan.plan_discount
                  ? parseFloat(plan.plan_discount)
                  : 0;
                const finalPrice =
                  discount > 0 ? originalPrice - discount : originalPrice;

                return (
                  <div className="course-card" key={plan.id}>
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
                    <h3 className="course-title">{plan.plan_name}</h3>
                    <p className="course-description">
                      {plan.plan_description ||
                        `Complete test series for ${courseName}`}
                    </p>
                    <ul className="course-features">
                      <li>
                        <i className="fas fa-check"></i> {plan.plan_duration}{" "}
                        months access
                      </li>
                      <li>
                        <i className="fas fa-check"></i> Unlimited test attempts
                      </li>
                      <li>
                        <i className="fas fa-check"></i> Detailed performance
                        analysis
                      </li>
                      <li>
                        <i className="fas fa-check"></i> Video solutions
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
                        onClick={() => handlePurchase(plan)}
                      >
                        {isAuthenticated
                          ? "Purchase Plan"
                          : "Login to Purchase"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div style={{ textAlign: "center", padding: "60px 20px" }}>
              <i
                className="fas fa-inbox"
                style={{
                  fontSize: "60px",
                  color: "#d1d5db",
                  marginBottom: "20px",
                }}
              ></i>
              <h3 style={{ color: "#6b7280", marginBottom: "10px" }}>
                No plans available
              </h3>
              <p style={{ color: "#9ca3af", marginBottom: "20px" }}>
                No plans found for this course at the moment.
              </p>
              <button className="btn btn-primary" onClick={() => navigate("/")}>
                Back to Home
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer" style={{ marginTop: "auto" }}>
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <i className="fas fa-book"></i> Jupiter Institute
            </div>
            <div className="footer-links">
              <a href="/terms">Terms</a>
              <a href="/privacy">Privacy</a>
              <a href="/contact">Contact</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 Jupiter Institute. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        plan={selectedPlan}
        onSuccess={handlePaymentSuccess}
      />

      {/* Toast Notification */}
      {toast.show && (
        <Toast message={toast.message} type={toast.type} onClose={closeToast} />
      )}
    </div>
  );
};

export default CoursePlans;
