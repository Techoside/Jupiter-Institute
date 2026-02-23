import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import subscriptionService from "../services/subscriptionService";
import LoadingSpinner from "../components/LoadingSpinner";
import PaymentModal from "../components/PaymentModal";
import Toast from "../components/Toast";

const Subscriptions = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [selectedPlan, setSelectedPlan] = useState(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "", type: "" });

  const fromRegistration = location.state?.fromRegistration;

  useEffect(() => {
    fetchCoursesWithPlans();
  }, []);

  const fetchCoursesWithPlans = async () => {
    setLoading(true);
    try {
      // Fetch all courses
      const coursesResult = await subscriptionService.getAllCourses();

      // Fetch all course plans
      const plansResult = await subscriptionService.getAllCoursePlans();

      if (coursesResult.success && plansResult.success) {
        const coursesData = coursesResult.data;
        const plansData = plansResult.data;

        // Group plans by course_id
        const plansMap = {};
        plansData.forEach((plan) => {
          const cId = plan.course_id;
          if (!plansMap[cId]) {
            plansMap[cId] = [];
          }
          plansMap[cId].push(plan);
        });

        // Get lowest price plan for each course and calculate savings
        const coursesWithLowestPlan = coursesData
          .map((course) => {
            const coursePlans = plansMap[course.id] || [];
            if (coursePlans.length === 0) return null;

            const lowestPlan = coursePlans.reduce((lowest, current) => {
              const lowestPrice =
                parseFloat(lowest.plan_amount) -
                (parseFloat(lowest.plan_discount) || 0);
              const currentPrice =
                parseFloat(current.plan_amount) -
                (parseFloat(current.plan_discount) || 0);
              return currentPrice < lowestPrice ? current : lowest;
            });

            return {
              ...course,
              lowestPlan,
              totalPlans: coursePlans.length,
            };
          })
          .filter(Boolean);

        setCourses(coursesWithLowestPlan);
      }
    } catch (error) {
      console.error("Failed to fetch courses and plans:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleViewAllPlans = (courseId, courseName) => {
    navigate(`/course/${courseId}/plans`, {
      state: { courseName },
    });
  };

  const handleSelectPlan = (plan) => {
    setSelectedPlan(plan);
    setShowPaymentModal(true);
  };

  const handlePaymentSuccess = (data) => {
    setShowPaymentModal(false);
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
    <div
      style={{
        padding: "40px 20px",
        minHeight: "calc(100vh - 120px)",
        backgroundColor: "#f9fafb",
      }}
    >
      <div style={{ textAlign: "center", marginBottom: "50px" }}>
        <h1
          style={{
            fontSize: "36px",
            fontWeight: "700",
            marginBottom: "12px",
            color: "#1a202c",
          }}
        >
          Choose Your Course
        </h1>
        <p style={{ color: "#64748b", fontSize: "16px" }}>
          Select the best plan for your exam preparation
        </p>
        {fromRegistration && (
          <div
            style={{
              backgroundColor: "#dbeafe",
              color: "#1e40af",
              padding: "12px 20px",
              borderRadius: "8px",
              marginTop: "16px",
              fontSize: "14px",
              maxWidth: "600px",
              margin: "16px auto 0",
            }}
          >
            <i
              className="fas fa-check-circle"
              style={{ marginRight: "8px" }}
            ></i>
            Registration successful! Choose a plan to continue.
          </div>
        )}
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : courses.length > 0 ? (
        <>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "20px",
              maxWidth: "1400px",
              margin: "0 auto",
              marginBottom: "60px",
            }}
          >
            {courses.map((course, index) => {
              const plan = course.lowestPlan;
              const originalPrice = parseFloat(plan.plan_amount);
              const discount = plan.plan_discount
                ? parseFloat(plan.plan_discount)
                : 0;
              const finalPrice = originalPrice - discount;
              const savings = discount;
              const isHighlighted = index === 1; // Highlight middle card

              return (
                <div
                  key={course.id}
                  style={{
                    position: "relative",
                    backgroundColor: "white",
                    borderRadius: "12px",
                    padding: "20px 16px",
                    boxShadow: isHighlighted
                      ? "0 10px 40px rgba(99, 102, 241, 0.2)"
                      : "0 2px 8px rgba(0, 0, 0, 0.1)",
                    border: isHighlighted
                      ? "2px solid #6366f1"
                      : "1px solid #e2e8f0",
                    transition: "all 0.3s ease",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-4px)";
                    e.currentTarget.style.boxShadow =
                      "0 12px 48px rgba(0, 0, 0, 0.15)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = isHighlighted
                      ? "0 10px 40px rgba(99, 102, 241, 0.2)"
                      : "0 2px 8px rgba(0, 0, 0, 0.1)";
                  }}
                >
                  {/* Save Badge */}
                  {savings > 0 && (
                    <div
                      style={{
                        position: "absolute",
                        top: "20px",
                        right: "20px",
                        backgroundColor: "#6366f1",
                        color: "white",
                        padding: "6px 14px",
                        borderRadius: "20px",
                        fontSize: "12px",
                        fontWeight: "600",
                        boxShadow: "0 2px 8px rgba(99, 102, 241, 0.3)",
                      }}
                    >
                      SAVE ₹{Math.round(savings)}
                    </div>
                  )}

                  {/* Course Icon */}
                  <div
                    style={{
                      width: "56px",
                      height: "56px",
                      backgroundColor: "#6366f1",
                      borderRadius: "12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "16px",
                    }}
                  >
                    <i
                      className="fas fa-graduation-cap"
                      style={{ fontSize: "24px", color: "white" }}
                    ></i>
                  </div>

                  {/* Course Name */}
                  <h2
                    style={{
                      fontSize: "22px",
                      fontWeight: "700",
                      marginBottom: "6px",
                      color: "#1a202c",
                    }}
                  >
                    {course.course_name}
                  </h2>

                  {/* Course Description */}
                  <p
                    style={{
                      fontSize: "13px",
                      color: "#64748b",
                      marginBottom: "16px",
                      minHeight: "36px",
                    }}
                  >
                    {course.course_description || plan.plan_name}
                  </p>

                  {/* Features List */}
                  <ul
                    style={{
                      listStyle: "none",
                      padding: 0,
                      marginBottom: "16px",
                    }}
                  >
                    <li
                      style={{
                        display: "flex",
                        alignItems: "center",
                        marginBottom: "8px",
                        fontSize: "13px",
                        color: "#334155",
                      }}
                    >
                      <i
                        className="fas fa-check"
                        style={{
                          color: "#10b981",
                          marginRight: "10px",
                          fontSize: "12px",
                        }}
                      ></i>
                      {plan.plan_name}
                    </li>
                    <li
                      style={{
                        display: "flex",
                        alignItems: "center",
                        marginBottom: "12px",
                        fontSize: "14px",
                        color: "#334155",
                      }}
                    >
                      <i
                        className="fas fa-check"
                        style={{
                          color: "#10b981",
                          marginRight: "12px",
                          fontSize: "14px",
                        }}
                      ></i>
                      {plan.plan_duration} months access
                    </li>
                    <li
                      style={{
                        display: "flex",
                        alignItems: "center",
                        marginBottom: "12px",
                        fontSize: "14px",
                        color: "#334155",
                      }}
                    >
                      <i
                        className="fas fa-check"
                        style={{
                          color: "#10b981",
                          marginRight: "12px",
                          fontSize: "14px",
                        }}
                      ></i>
                      {course.totalPlans}{" "}
                      {course.totalPlans === 1 ? "plan" : "plans"} available
                    </li>
                    <li
                      style={{
                        display: "flex",
                        alignItems: "center",
                        marginBottom: "12px",
                        fontSize: "14px",
                        color: "#334155",
                      }}
                    >
                      <i
                        className="fas fa-check"
                        style={{
                          color: "#10b981",
                          marginRight: "12px",
                          fontSize: "14px",
                        }}
                      ></i>
                      Performance Analytics
                    </li>
                  </ul>

                  {/* Pricing */}
                  <div style={{ marginBottom: "16px" }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "baseline",
                        gap: "6px",
                      }}
                    >
                      {discount > 0 && (
                        <span
                          style={{
                            fontSize: "12px",
                            color: "#94a3b8",
                            textDecoration: "line-through",
                          }}
                        >
                          ₹{originalPrice.toLocaleString()}
                        </span>
                      )}
                      <span
                        style={{
                          fontSize: "32px",
                          fontWeight: "700",
                          color: "#1a202c",
                        }}
                      >
                        ₹{Math.round(finalPrice).toLocaleString()}
                      </span>
                      <span style={{ fontSize: "12px", color: "#64748b" }}>
                        /{plan.plan_duration} months
                      </span>
                    </div>
                  </div>

                  {/* View All Plans Button */}
                  <button
                    onClick={() =>
                      handleViewAllPlans(course.id, course.course_name)
                    }
                    style={{
                      width: "100%",
                      padding: "12px 20px",
                      backgroundColor: "#6366f1",
                      color: "white",
                      border: "none",
                      borderRadius: "8px",
                      fontSize: "14px",
                      fontWeight: "600",
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = "#4f46e5";
                      e.currentTarget.style.transform = "translateY(-2px)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "#6366f1";
                      e.currentTarget.style.transform = "translateY(0)";
                    }}
                  >
                    View All Plans
                  </button>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <div style={{ textAlign: "center", padding: "60px 20px" }}>
          <i
            className="fas fa-inbox"
            style={{ fontSize: "64px", color: "#cbd5e1", marginBottom: "20px" }}
          ></i>
          <p style={{ color: "#64748b", fontSize: "18px" }}>
            No courses available at the moment.
          </p>
        </div>
      )}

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

export default Subscriptions;
