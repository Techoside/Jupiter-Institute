import api from "./api";

// Test Service
const testService = {
  // Get user dashboard data
  getDashboard: async () => {
    try {
      const response = await api.get("/user-dashboard");
      return {
        success: true,
        stats: response.data.stats,
        recentTests: response.data.recent_tests || [],
      };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message || "Failed to fetch dashboard data.",
      };
    }
  },

  // Get test series by user's course
  getTestSeriesByCourse: async (course) => {
    try {
      const response = await api.get(`/testseries-course/${course}`);
      // API returns { success: true, data: { data: [...], pagination info }, subscribed, subscription_valid_till }
      /* console.log("Test series by course response:", response.data); */
      return {
        success: true,
        data: response.data.data.data || [], // Extract the test series array
        pagination: {
          current_page: response.data.data.current_page,
          last_page: response.data.data.last_page,
          total: response.data.data.total,
          per_page: response.data.data.per_page,
        },
        subscribed: response.data.subscribed || false,
        subscriptionValidTill: response.data.subscription_valid_till || null,
      };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message ||
          "Failed to fetch test series for your course.",
      };
    }
  },

  // Get all test series (for "All Test Series" category)
  getAllTestSeries: async () => {
    try {
      const response = await api.get("/all-test-series");
      // API returns { success: true, data: [...] }
      return response.data;
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message || "Failed to fetch all test series.",
      };
    }
  },

  // Get all test series (with filters)
  getAllTests: async (filters = {}) => {
    try {
      const params = new URLSearchParams(filters).toString();
      const response = await api.get(`/test-series?${params}`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Failed to fetch tests.",
      };
    }
  },

  // Get test details with sections and questions
  getTestDetails: async (testId) => {
    try {
      const response = await api.get(`/testseries-details/${testId}`);
      // API returns { success: true, data: {...} }
      return response.data;
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message || "Failed to fetch test details.",
      };
    }
  },

  // Start test attempt (returns attempt_id and attempt_no)
  startTestAttempt: async (testSeriesId) => {
    try {
      const response = await api.post(`/test-series/${testSeriesId}/start`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Failed to start test.",
      };
    }
  },

  // Get sections with questions
  getSectionsWithQuestions: async (testSeriesId) => {
    try {
      const response = await api.get(`/fetch-sections/${testSeriesId}`);
      // API returns { success: true, data: [...] }
      return response.data;
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message ||
          "Failed to fetch sections with questions.",
      };
    }
  },

  // Get test questions (legacy endpoint)
  getTestQuestions: async (testId, attemptId) => {
    try {
      const response = await api.get(`/test-series/${testId}/questions`, {
        params: { attemptId },
      });
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Failed to fetch questions.",
      };
    }
  },

  // Submit answer
  submitAnswer: async (testId, attemptId, questionId, answer) => {
    try {
      const response = await api.post(`/test-series/${testId}/submit-answer`, {
        attemptId,
        questionId,
        selectedOption: answer.selectedOption,
        isMarkedForReview: answer.isMarkedForReview,
        timeSpent: answer.timeSpent,
      });
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Failed to submit answer.",
      };
    }
  },

  // Submit section
  submitSection: async (attemptId, sectionId, answers) => {
    try {
      const response = await api.post(
        `/test-attempts/${attemptId}/submit-section`,
        {
          section_id: sectionId,
          answers: answers,
        },
      );
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Failed to submit section.",
      };
    }
  },

  // Submit test (all sections together)
  submitTestAttempt: async (attemptId, answers) => {
    try {
      const response = await api.post(`/test-attempts/${attemptId}/submit`, {
        answers: answers,
      });
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Failed to submit test.",
      };
    }
  },

  // Get attempt history for a test series
  getAttemptHistory: async (testSeriesId) => {
    try {
      const response = await api.get(`/test-attempts-history/${testSeriesId}`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message || "Failed to fetch attempt history.",
      };
    }
  },

  // Review answers for a specific attempt
  reviewAnswers: async (attemptId) => {
    try {
      const response = await api.get(
        `https://api.jupiterinstitution.com/api/test-attempts/${attemptId}/answers`,
      );
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Failed to fetch answers.",
      };
    }
  },

  // Get result summary
  getTestSummary: async (attemptId) => {
    try {
      const response = await api.get(`/test-attempts/${attemptId}/summary`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message || "Failed to fetch result summary.",
      };
    }
  },

  // Get result (legacy)
  getResult: async (testId, attemptId) => {
    try {
      const response = await api.get(`/results/${attemptId}`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Failed to fetch result.",
      };
    }
  },

  // Get leaderboard
  getLeaderboard: async (testId) => {
    try {
      const response = await api.get(`/results/${testId}/leaderboard`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message || "Failed to fetch leaderboard.",
      };
    }
  },

  // Get test series leaderboard
  getTestSeriesLeaderboard: async (testSeriesId) => {
    try {
      const response = await api.get(
        `/test-series/${testSeriesId}/leaderboard`,
      );
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message || "Failed to fetch leaderboard.",
      };
    }
  },

  // Get user's test attempts
  getMyTests: async () => {
    try {
      const response = await api.get("/user/my-tests");
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Failed to fetch your tests.",
      };
    }
  },

  // Get overall summary of test attempts
  getOverallSummary: async () => {
    try {
      const response = await api.get("/attempts/overall-summary");
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message || "Failed to fetch overall summary.",
      };
    }
  },

  // Get analysis summary of test attempts
  getTestAttemptsSummary: async () => {
    try {
      const response = await api.get("/test-series/attempts/summary");
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message ||
          "Failed to fetch test attempts summary.",
      };
    }
  },
};

export default testService;
