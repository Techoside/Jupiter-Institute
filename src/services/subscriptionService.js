import api from "./api";

// Subscription Service
const subscriptionService = {
  // Get all courses
  getAllCourses: async () => {
    try {
      const response = await api.get("/courses");
      return { success: true, data: response.data.data || [] };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Failed to fetch courses.",
      };
    }
  },

  // Get all course plans
  getAllCoursePlans: async () => {
    try {
      const response = await api.get("/course-plan");
      return { success: true, data: response.data.data || [] };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message || "Failed to fetch course plans.",
      };
    }
  },

  // Get plans for a specific course
  getPlansByCourse: async (courseId) => {
    try {
      const response = await api.get(`/courses/${courseId}/plans`);
      return { success: true, data: response.data.data || [] };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message ||
          "Failed to fetch plans for this course.",
      };
    }
  },

  // Get subscription plans
  getPlans: async () => {
    try {
      const response = await api.get("/subscriptions/plans");
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message ||
          "Failed to fetch subscription plans.",
      };
    }
  },

  // Get user's current subscription
  getMySubscription: async () => {
    try {
      const response = await api.get("/subscriptions/my-subscription");
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message ||
          "Failed to fetch subscription details.",
      };
    }
  },

  // Purchase subscription
  purchaseSubscription: async (planId, paymentDetails) => {
    try {
      const response = await api.post("/subscriptions/purchase", {
        planId,
        paymentDetails,
      });
      return {
        success: true,
        data: response.data,
        message: "Subscription activated successfully!",
      };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message || "Failed to process subscription.",
      };
    }
  },

  // Cancel subscription
  cancelSubscription: async () => {
    try {
      const response = await api.post("/subscriptions/cancel");
      return {
        success: true,
        message:
          response.data.message || "Subscription cancelled successfully.",
      };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message || "Failed to cancel subscription.",
      };
    }
  },

  // Razorpay - Create order
  createRazorpayOrder: async (planId, amount, validityDays) => {
    try {
      const response = await api.post("/razorpay/create-order", {
        course_plan_id: planId,
        amount: amount,
        validity_days: validityDays || 30,
      });
      return response.data; // Returns { success, order }
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message || "Failed to create payment order.",
      };
    }
  },

  // Razorpay - Verify payment
  verifyRazorpayPayment: async (paymentData) => {
    try {
      const response = await api.post("/razorpay/verify-payment", {
        razorpay_order_id: paymentData.razorpay_order_id,
        razorpay_payment_id: paymentData.razorpay_payment_id,
        razorpay_signature: paymentData.razorpay_signature,
      });
      return response.data; // Returns { success, message, subscription }
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message || "Payment verification failed.",
      };
    }
  },
};

export default subscriptionService;
