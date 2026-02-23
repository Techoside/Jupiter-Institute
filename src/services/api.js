import axios from "axios";
import { API_BASE_URL } from "../utils/constants";
import {
  getAuthToken,
  removeAuthToken,
  removeUserData,
} from "../utils/helpers";

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
    "X-Requested-With": "XMLHttpRequest",
  },
  withCredentials: true, // Send cookies for CSRF protection
  timeout: 30000, // 30 second timeout
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = getAuthToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Unauthorized - clear auth and redirect to login
      removeAuthToken();
      removeUserData();
      // Use navigate instead of direct window.location for SPA
      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    } else if (error.response?.status === 403) {
      // Forbidden - user doesn't have permission
      console.warn("Access denied");
      // You can dispatch an event to show a toast notification
      window.dispatchEvent(
        new CustomEvent("api-error", {
          detail: {
            message:
              "Access denied. You do not have permission to access this resource.",
          },
        })
      );
    } else if (error.response?.status === 429) {
      // Too many requests - rate limiting
      console.warn("Too many requests. Please try again later.");
      window.dispatchEvent(
        new CustomEvent("api-error", {
          detail: {
            message: "Too many requests. Please slow down and try again later.",
          },
        })
      );
    } else if (error.response?.status >= 500) {
      // Server errors
      window.dispatchEvent(
        new CustomEvent("api-error", {
          detail: { message: "Server error. Please try again later." },
        })
      );
    }
    return Promise.reject(error);
  }
);

export default api;
