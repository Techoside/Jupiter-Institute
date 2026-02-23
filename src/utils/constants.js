// Constants
export const API_BASE_URL =
  process.env.REACT_APP_API_URL || "https://api.jupiterinstitution.com/api";

export const DIFFICULTY_LEVELS = {
  EASY: "easy",
  MEDIUM: "medium",
  HARD: "hard",
};

export const TEST_TYPES = {
  FREE: "free",
  PREMIUM: "premium",
};

export const QUESTION_STATUS = {
  NOT_VISITED: "not-visited",
  NOT_ANSWERED: "not-answered",
  ANSWERED: "answered",
  MARKED: "marked",
  ANSWERED_MARKED: "answered-marked",
};

export const LANGUAGES = {
  ENGLISH: "english",
  HINDI: "hindi",
};

export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",
  FORGOT_PASSWORD: "/forgot-password",
  DASHBOARD: "/dashboard",
  TEST_SERIES: "/test-series",
  TEST_DETAILS: "/test/:id",
  TEST_START: "/test/:id/start",
  TEST_RESULT: "/test/:id/result/:attemptId",
  MY_TESTS: "/my-tests",
  SUBSCRIPTIONS: "/subscriptions",
  PROFILE: "/profile",
  SETTINGS: "/settings",
  LEADERBOARD: "/leaderboard/:testId",
};

export const SUBSCRIPTION_PLANS = [
  {
    id: 1,
    name: "Monthly",
    duration: "1 Month",
    price: 499,
    originalPrice: 699,
    features: [
      "Access to all premium tests",
      "Detailed performance analysis",
      "Download results as PDF",
      "Email support",
      "Valid for 30 days",
    ],
  },
  {
    id: 2,
    name: "Quarterly",
    duration: "3 Months",
    price: 1299,
    originalPrice: 1999,
    features: [
      "Access to all premium tests",
      "Detailed performance analysis",
      "Download results as PDF",
      "Priority email support",
      "Valid for 90 days",
      "Save 35%",
    ],
    popular: true,
  },
  {
    id: 3,
    name: "Yearly",
    duration: "12 Months",
    price: 3999,
    originalPrice: 7999,
    features: [
      "Access to all premium tests",
      "Detailed performance analysis",
      "Download results as PDF",
      "Priority support",
      "Valid for 365 days",
      "Save 50%",
      "Best Value",
    ],
  },
];
