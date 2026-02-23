// API utility functions for Jupiter Institute

const API_BASE_URL = "https://api.jupiterinstitution.com/api";

// Get auth token from localStorage
export const getAuthToken = () => {
  return localStorage.getItem("authToken");
};

// Get user data from localStorage
export const getUserData = () => {
  const userData = localStorage.getItem("userData");
  return userData ? JSON.parse(userData) : null;
};

// Check if user is authenticated
export const isAuthenticated = () => {
  const token = getAuthToken();
  const userData = getUserData();
  return !!(token && userData);
};

// Clear authentication data
export const clearAuth = () => {
  localStorage.removeItem("authToken");
  localStorage.removeItem("userData");
};

// API request wrapper with authentication
export const apiRequest = async (endpoint, options = {}) => {
  const token = getAuthToken();

  const config = {
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    const data = await response.json();

    // If token is expired or invalid, clear auth and redirect to login
    if (!data.success && (response.status === 401 || response.status === 403)) {
      clearAuth();
      window.location.href = "/login";
      return null;
    }

    return data;
  } catch (error) {
    console.error("API request failed:", error);
    throw error;
  }
};

// Login API call
export const loginAPI = async (email, password) => {
  return await apiRequest("/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
};

// Logout API call (if needed)
export const logoutAPI = async () => {
  return await apiRequest("/logout", {
    method: "POST",
  });
};

// Create Test Series API call
export const createTestSeriesAPI = async (testSeriesData) => {
  return await apiRequest("/test-series", {
    method: "POST",
    body: JSON.stringify(testSeriesData),
  });
};

// Fetch Test Series API call
export const fetchTestSeriesAPI = async () => {
  return await apiRequest("/test-series", {
    method: "GET",
  });
};

// Get Test Series by ID API call
export const getTestSeriesByIdAPI = async (id) => {
  return await apiRequest(`/test-series/${id}`, {
    method: "GET",
  });
};

// Update Test Series API call
export const updateTestSeriesAPI = async (id, testSeriesData) => {
  return await apiRequest(`/test-series/${id}`, {
    method: "PUT",
    body: JSON.stringify(testSeriesData),
  });
};

// Delete Test Series API call
export const deleteTestSeriesAPI = async (id) => {
  return await apiRequest(`/test-series/${id}`, {
    method: "DELETE",
  });
};

// Fetch Leaderboard by Test Series ID API call
export const fetchLeaderboardAPI = async (testSeriesId) => {
  return await apiRequest(`/test-series-admin/${testSeriesId}/leaderboard`, {
    method: "GET",
  });
};

// Fetch Test Attempts History by Test Series ID and User ID API call
export const fetchTestAttemptsHistoryAPI = async (testSeriesId, userId) => {
  return await apiRequest(`/admin/test-attempts-history/${testSeriesId}/${userId}`, {
    method: "GET",
  });
};

// Fetch Review Answers by Attempt ID and User ID API call
export const fetchReviewAnswersAPI = async (attemptId, userId) => {
  return await apiRequest(`/admin/test-attempts/${attemptId}/answers/${userId}`, {
    method: "GET",
  });
};

// ===================== SECTION API CALLS =====================

// Fetch Sections by Test Series ID API call
export const fetchSectionsAPI = async (testSeriesId) => {
  return await apiRequest(`/sections/${testSeriesId}`, {
    method: "GET",
  });
};

// Create Section API call
export const createSectionAPI = async (sectionData) => {
  return await apiRequest("/sections", {
    method: "POST",
    body: JSON.stringify(sectionData),
  });
};

// Update Section API call
export const updateSectionAPI = async (id, sectionData) => {
  return await apiRequest(`/sections/${id}`, {
    method: "PUT",
    body: JSON.stringify(sectionData),
  });
};

// Delete Section API call
export const deleteSectionAPI = async (id) => {
  return await apiRequest(`/sections/${id}`, {
    method: "DELETE",
  });
};

// ===================== QUESTION API CALLS =====================

// Submit Question API call
export const submitQuestionAPI = async (questionData) => {
  return await apiRequest("s/questions", {
    method: "POST",
    headers: {}, // Let browser set Content-Type for FormData
    body: questionData, // FormData object
  });
};

// ===================== COURSE API CALLS =====================

// Fetch All Courses API call
export const fetchCoursesAPI = async () => {
  return await apiRequest("/courses", {
    method: "GET",
  });
};

// Get Course by ID API call
export const getCourseByIdAPI = async (id) => {
  return await apiRequest(`/courses/${id}`, {
    method: "GET",
  });
};

// Create Course API call
export const createCourseAPI = async (courseData) => {
  return await apiRequest("/courses", {
    method: "POST",
    body: JSON.stringify(courseData),
  });
};

// Update Course API call
export const updateCourseAPI = async (id, courseData) => {
  return await apiRequest(`/courses/${id}`, {
    method: "PUT",
    body: JSON.stringify(courseData),
  });
};

// Delete Course API call
export const deleteCourseAPI = async (id) => {
  return await apiRequest(`/courses/${id}`, {
    method: "DELETE",
  });
};

// ===================== COURSE PLANS API CALLS =====================

// Fetch Plans by Course ID API call (no bearer token)
export const fetchPlansByCourseAPI = async (courseId) => {
  const config = {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      // No authorization header for GET requests as per requirements
    },
  };

  try {
    const response = await fetch(
      `${API_BASE_URL}/courses/${courseId}/plans`,
      config
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("API request failed:", error);
    throw error;
  }
};

// Get Plan by ID API call (no bearer token)
export const getPlanByIdAPI = async (planId) => {
  const config = {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      // No authorization header for GET requests as per requirements
    },
  };

  try {
    const response = await fetch(`${API_BASE_URL}/plans/${planId}`, config);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("API request failed:", error);
    throw error;
  }
};

// Create Plan API call (with bearer token)
export const createPlanAPI = async (courseId, planData) => {
  return await apiRequest(`/courses/${courseId}/plans`, {
    method: "POST",
    body: JSON.stringify(planData),
  });
};

// Update Plan API call (with bearer token)
export const updatePlanAPI = async (planId, planData) => {
  return await apiRequest(`/plans/${planId}`, {
    method: "PUT",
    body: JSON.stringify(planData),
  });
};

// Delete Plan API call (with bearer token)
export const deletePlanAPI = async (planId) => {
  return await apiRequest(`/plans/${planId}`, {
    method: "DELETE",
  });
};

// Change Admin Password API call (with bearer token)
export const changeAdminPasswordAPI = async (passwordData) => {
  const userData = getUserData();

  if (!userData || (!userData.id && !userData.user_id)) {
    throw new Error("User information not found. Please login again.");
  }

  const userId = userData.id || userData.user_id;

  return await apiRequest("/change-admin-password", {
    method: "POST",
    body: JSON.stringify({
      user_id: userId,
      old_password: passwordData.oldPassword,
      new_password: passwordData.newPassword,
      confirm_password: passwordData.confirmPassword,
    }),
  });
};

// Fetch Dashboard Statistics API call
export const fetchDashboardStatsAPI = async () => {
  return await apiRequest("/dashboard-stats", {
    method: "GET",
  });
};
