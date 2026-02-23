import api from "./api";
import {
  setAuthToken,
  setUserData,
  removeAuthToken,
  removeUserData,
} from "../utils/helpers";

// Auth Service
const authService = {
  // Send OTP to email for verification
  sendOtp: async (email) => {
    try {
      const formData = new FormData();
      formData.append("email", email);

      const response = await api.post("/send-otp", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return {
        success: true,
        message:
          response.data.message || "OTP sent to your email successfully.",
      };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message ||
          "Failed to send OTP. Please try again.",
      };
    }
  },

  // Verify OTP
  verifyOtp: async (email, otp) => {
    try {
      const formData = new FormData();
      formData.append("email", email);
      formData.append("otp", otp);

      const response = await api.post("/verify-otp", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return {
        success: true,
        message: response.data.message || "Email verified successfully!",
      };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message || "Invalid OTP. Please try again.",
      };
    }
  },

  // Resend OTP
  resendOtp: async (email) => {
    try {
      const formData = new FormData();
      formData.append("email", email);

      const response = await api.post("/resend-otp", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return {
        success: true,
        message:
          response.data.message || "OTP resent to your email successfully.",
      };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message ||
          "Failed to resend OTP. Please try again.",
      };
    }
  },

  // Login
  login: async (credentials) => {
    try {
      const response = await api.post("/login", {
        email: credentials.email,
        password: credentials.password,
      });

      const { token, user } = response.data;

      setAuthToken(token);
      setUserData(user);

      return { success: true, user };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message || "Login failed. Please try again.",
      };
    }
  },

  // Register
  register: async (userData) => {
    try {
      const response = await api.post("/user-register", {
        name: userData.name,
        email: userData.email,
        password: userData.password,
        confirm_password: userData.confirmPassword,
        contact_number: userData.phone,
        city: userData.city,
        state: userData.state,
        course: userData.course,
      });

      // If registration returns token and user, store them (auto-login)
      if (response.data.token && response.data.user) {
        setAuthToken(response.data.token);
        setUserData(response.data.user);
        return {
          success: true,
          user: response.data.user,
          autoLogin: true,
          message:
            response.data.message || "Registration successful! Welcome aboard!",
        };
      }

      return {
        success: true,
        autoLogin: false,
        message:
          response.data.message ||
          "Registration successful! You can now login with your credentials.",
      };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message ||
          "Registration failed. Please try again.",
      };
    }
  },

  // Forgot Password
  forgotPassword: async (email) => {
    try {
      const response = await api.post(
        "https://api.jupiterinstitution.com/api/forgot-password",
        { email },
      );

      return {
        success: true,
        message:
          response.data.message || "Password reset link sent to your email.",
      };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message ||
          "Failed to send reset link. Please try again.",
      };
    }
  },

  // Get Profile
  getProfile: async () => {
    try {
      // TODO: Replace with actual API call when backend is ready
      // const response = await api.get("/auth/profile");

      // MOCK DATA - Get from localStorage
      await new Promise((resolve) => setTimeout(resolve, 300)); // Simulate API delay

      const userData = localStorage.getItem("userData");
      const user = userData
        ? JSON.parse(userData)
        : {
            id: "123",
            name: "Test User",
            email: "test@example.com",
            phone: "9876543210",
            city: "New Delhi",
            state: "Delhi",
          };

      setUserData(user);
      return { success: true, user };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Failed to fetch profile.",
      };
    }
  },

  // Update Profile
  updateProfile: async (userData) => {
    try {
      // TODO: Replace with actual API call when backend is ready
      // const response = await api.put("/auth/profile", userData);

      // MOCK DATA - Update in localStorage
      await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate API delay

      const existingData = localStorage.getItem("userData");
      const user = existingData ? JSON.parse(existingData) : {};
      const updatedUser = { ...user, ...userData };

      setUserData(updatedUser);
      return {
        success: true,
        user: updatedUser,
        message: "Profile updated successfully!",
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Failed to update profile.",
      };
    }
  },

  // Change Password
  changePassword: async (currentPassword, newPassword, confirmPassword) => {
    try {
      // Get user data to extract user_id
      const userData = localStorage.getItem("userData");
      const user = userData ? JSON.parse(userData) : null;

      if (!user || !user.id) {
        return {
          success: false,
          message: "User not found. Please login again.",
        };
      }

      const response = await api.post("/change-password", {
        user_id: user.id,
        old_password: currentPassword,
        new_password: newPassword,
        confirm_password: confirmPassword,
      });

      return {
        success: true,
        message: response.data.message || "Password changed successfully!",
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Failed to change password.",
      };
    }
  },

  // Logout
  logout: () => {
    removeAuthToken();
    removeUserData();
    // Clear all test-related data from localStorage for security
    const keysToRemove = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && (key.startsWith("test_") || key.includes("attempt"))) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach((key) => localStorage.removeItem(key));

    // Prevent back button access after logout
    window.history.pushState(null, "", window.location.href);
    window.onpopstate = function () {
      window.history.pushState(null, "", window.location.href);
    };

    window.location.href = "/login";
  },
};

export default authService;
