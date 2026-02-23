import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import subscriptionService from "../services/subscriptionService";
import loadRazorpay from "../utils/loadRazorpay";
import Modal from "./Modal";
import LoadingSpinner from "./LoadingSpinner";
import "../styles/components.css";

const PaymentModal = ({ isOpen, onClose, plan, onSuccess }) => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!plan) return null;

  const originalPrice = parseFloat(plan.plan_amount);
  const discount = plan.plan_discount ? parseFloat(plan.plan_discount) : 0;
  const finalPrice = originalPrice - discount;

  const handlePayment = async () => {
    setLoading(true);
    setError("");

    try {
      /* =========================
         1. LOAD RAZORPAY SCRIPT
      ========================= */
      const loaded = await loadRazorpay();
      if (!loaded) {
        setError("Razorpay SDK failed to load. Please try again.");
        setLoading(false);
        return;
      }

      /* =========================
         2. CREATE ORDER
      ========================= */
      const orderResponse = await subscriptionService.createRazorpayOrder(
        plan.id,
        finalPrice,
        plan.plan_duration * 30 // Convert months to days
      );

      if (!orderResponse.success) {
        setError(orderResponse.message || "Order creation failed");
        setLoading(false);
        return;
      }

      const { order } = orderResponse;

      /* =========================
         3. OPEN RAZORPAY POPUP
      ========================= */
      const options = {
        key: order.key || orderResponse.key, // Razorpay key from backend (NEVER hardcode)
        amount: order.amount,
        currency: "INR",
        name: "Jupiter Institution",
        description: plan.plan_name,
        order_id: order.id,
        handler: async function (response) {
          /* =========================
             4. VERIFY PAYMENT
          ========================= */
          setLoading(true);
          const verifyRes = await subscriptionService.verifyRazorpayPayment({
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          });

          setLoading(false);

          if (verifyRes.success) {
            // Payment verified & subscription activated
            if (onSuccess) {
              onSuccess(verifyRes.subscription);
            }
            onClose();
          } else {
            setError(
              verifyRes.message ||
                "Payment verification failed. Please contact support."
            );
          }
        },
        prefill: {
          name: user?.name || "",
          email: user?.email || "",
          contact: user?.phone || "",
        },
        theme: {
          color: "#6366f1",
        },
        modal: {
          ondismiss: function () {
            setLoading(false);
            // User closed popup - no action needed
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
      setLoading(false);
    } catch (error) {
      console.error("Payment error:", error);
      setError("An error occurred. Please try again.");
      setLoading(false);
    }
  };

  const modalContent = (
    <div style={{ padding: "20px 0" }}>
      {/* Plan Details */}
      <div
        style={{
          backgroundColor: "#f8fafc",
          padding: "20px",
          borderRadius: "8px",
          marginBottom: "20px",
        }}
      >
        <h4
          style={{
            fontSize: "18px",
            fontWeight: "600",
            marginBottom: "12px",
            color: "#1a202c",
          }}
        >
          {plan.plan_name}
        </h4>
        <p
          style={{
            fontSize: "14px",
            color: "#64748b",
            marginBottom: "16px",
          }}
        >
          {plan.plan_description ||
            `${plan.plan_duration} months access to all test series`}
        </p>

        {/* Course name if available */}
        {plan.course && (
          <div
            style={{
              fontSize: "13px",
              color: "#6366f1",
              fontWeight: "500",
              marginBottom: "8px",
            }}
          >
            <i className="fas fa-book" style={{ marginRight: "6px" }}></i>
            {plan.course.course_name}
          </div>
        )}

        {/* Features */}
        <div style={{ marginTop: "16px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: "13px",
              color: "#475569",
              marginBottom: "8px",
            }}
          >
            <i
              className="fas fa-check-circle"
              style={{ color: "#10b981", marginRight: "8px" }}
            ></i>
            {plan.plan_duration} months validity
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: "13px",
              color: "#475569",
              marginBottom: "8px",
            }}
          >
            <i
              className="fas fa-check-circle"
              style={{ color: "#10b981", marginRight: "8px" }}
            ></i>
            Unlimited test attempts
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: "13px",
              color: "#475569",
            }}
          >
            <i
              className="fas fa-check-circle"
              style={{ color: "#10b981", marginRight: "8px" }}
            ></i>
            Detailed performance analysis
          </div>
        </div>
      </div>

      {/* Price Breakdown */}
      <div
        style={{
          borderTop: "1px solid #e2e8f0",
          paddingTop: "20px",
          marginBottom: "20px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "12px",
            fontSize: "14px",
          }}
        >
          <span style={{ color: "#64748b" }}>Original Price</span>
          <span style={{ color: "#1a202c", fontWeight: "500" }}>
            ₹{originalPrice.toLocaleString()}
          </span>
        </div>

        {discount > 0 && (
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "12px",
              fontSize: "14px",
            }}
          >
            <span style={{ color: "#64748b" }}>Discount</span>
            <span style={{ color: "#10b981", fontWeight: "500" }}>
              - ₹{discount.toLocaleString()}
            </span>
          </div>
        )}

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            paddingTop: "12px",
            borderTop: "2px solid #e2e8f0",
            fontSize: "18px",
            fontWeight: "700",
          }}
        >
          <span style={{ color: "#1a202c" }}>Total Amount</span>
          <span style={{ color: "#6366f1" }}>
            ₹{finalPrice.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div
          style={{
            backgroundColor: "#fee2e2",
            color: "#dc2626",
            padding: "12px 16px",
            borderRadius: "8px",
            marginBottom: "16px",
            fontSize: "14px",
          }}
        >
          <i
            className="fas fa-exclamation-circle"
            style={{ marginRight: "8px" }}
          ></i>
          {error}
        </div>
      )}

      {/* User Info */}
      {user && (
        <div
          style={{
            backgroundColor: "#f0f9ff",
            padding: "12px 16px",
            borderRadius: "8px",
            marginBottom: "20px",
            fontSize: "13px",
            color: "#0369a1",
          }}
        >
          <div style={{ marginBottom: "4px" }}>
            <strong>Payment for:</strong> {user.email}
          </div>
          {user.name && (
            <div>
              <strong>Name:</strong> {user.name}
            </div>
          )}
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div style={{ textAlign: "center", padding: "20px 0" }}>
          <LoadingSpinner />
          <p style={{ marginTop: "12px", color: "#64748b", fontSize: "14px" }}>
            Processing payment...
          </p>
        </div>
      )}
    </div>
  );

  const modalFooter = !loading && (
    <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end" }}>
      <button
        onClick={onClose}
        className="btn btn-ghost"
        style={{ padding: "10px 24px" }}
      >
        Cancel
      </button>
      <button
        onClick={handlePayment}
        disabled={loading}
        className="btn btn-primary"
        style={{ padding: "10px 24px" }}
      >
        <i className="fas fa-lock" style={{ marginRight: "8px" }}></i>
        Pay ₹{finalPrice.toLocaleString()}
      </button>
    </div>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Complete Payment"
      footer={modalFooter}
    >
      {modalContent}
    </Modal>
  );
};

export default PaymentModal;
