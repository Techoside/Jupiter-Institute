import React, { useState, useMemo, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import authService from "../../services/authService";
import api from "../../services/api";
import Toast from "../../components/Toast";
import { sanitizeInput } from "../../utils/helpers";
import { otpRateLimiter, validateInput } from "../../utils/security";
import {
  validateEmail,
  validatePassword,
  validatePhone,
  validateName,
  validateRequired,
  getPasswordStrength,
} from "../../utils/validators";
import { State, City } from "country-state-city";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBook,
  faUser,
  faEnvelope,
  faMobileAlt,
  faBullseye,
  faCity,
  faMapMarkedAlt,
  faLock,
  faKey,
  faRocket,
  faSpinner,
  faExclamationTriangle,
  faCheckCircle,
  faLightbulb,
  faPaperPlane,
  faCheck,
  faClock,
  faRedo,
} from "@fortawesome/free-solid-svg-icons";
import "../../styles/auth.css";

const Register = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { register } = useAuth();

  // Get return URL and plan info from navigation state
  const returnPath = location.state?.from;
  const planId = location.state?.planId;

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    city: "",
    state: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "", type: "" });
  const [passwordStrength, setPasswordStrength] = useState({
    strength: 0,
    label: "",
    color: "",
  });

  // OTP verification states
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [isEmailVerified, setIsEmailVerified] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState("");
  const [otpLoading, setOtpLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);

  // Course options
  const [courses, setCourses] = useState([]);
  const [coursesLoading, setCoursesLoading] = useState(false);

  // Get India's country code (IN)
  const indiaCountryCode = "IN";

  // Get all states of India using country-state-city library
  const indianStates = useMemo(() => {
    return State.getStatesOfCountry(indiaCountryCode);
  }, []);

  // Get cities based on selected state
  const availableCities = useMemo(() => {
    if (!formData.state) return [];

    // Find the state object that matches the selected state name
    const selectedState = indianStates.find(
      (state) => state.name === formData.state
    );

    if (!selectedState) return [];

    // Get cities for the selected state
    return City.getCitiesOfState(indiaCountryCode, selectedState.isoCode);
  }, [formData.state, indianStates]);

  // Fetch courses from API
  useEffect(() => {
    const fetchCourses = async () => {
      setCoursesLoading(true);
      try {
        const response = await api.get("/courses");
        if (response.data.success && response.data.data) {
          setCourses(response.data.data);
        }
      } catch (error) {
        console.error("Failed to fetch courses:", error);
        // Fallback to default courses if API fails
        setCourses([
          { id: 1, course_name: "9th" },
          { id: 2, course_name: "10th" },
          { id: 3, course_name: "11th" },
          { id: 4, course_name: "12th" },
          { id: 5, course_name: "JEE" },
          { id: 6, course_name: "NEET" },
          { id: 7, course_name: "NIMCET" },
          { id: 8, course_name: "GATE" },
        ]);
      } finally {
        setCoursesLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === "checkbox" ? checked : value;

    // Reset city when state changes
    if (name === "state") {
      setFormData((prev) => ({
        ...prev,
        [name]: newValue,
        city: "", // Reset city when state changes
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: newValue,
      }));
    }

    // Update password strength
    if (name === "password") {
      setPasswordStrength(getPasswordStrength(value));
    }

    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Send OTP to email
  const handleSendOTP = async () => {
    const emailError = validateRequired(formData.email, "Email");
    if (emailError) {
      setErrors((prev) => ({ ...prev, email: emailError }));
      return;
    } else if (!validateEmail(formData.email)) {
      setErrors((prev) => ({
        ...prev,
        email: "Please enter a valid email address",
      }));
      return;
    }

    // Additional security validation
    const inputValidation = validateInput(formData.email, "email");
    if (!inputValidation.valid) {
      setErrors((prev) => ({ ...prev, email: inputValidation.error }));
      return;
    }

    // Check rate limiting
    if (!otpRateLimiter.canAttempt(formData.email)) {
      setOtpError("Too many OTP requests. Please try again later.");
      return;
    }

    setOtpLoading(true);
    setOtpError("");

    try {
      const result = await authService.sendOtp(formData.email);

      if (result.success) {
        setIsOtpSent(true);
        setToast({
          show: true,
          message: result.message || "OTP sent successfully!",
          type: "success",
        });

        // Start 60-second countdown for resend
        setResendTimer(60);
        const interval = setInterval(() => {
          setResendTimer((prev) => {
            if (prev <= 1) {
              clearInterval(interval);
              return 0;
            }
            return prev - 1;
          });
        }, 1000);
      } else {
        setOtpError(result.message);
      }
    } catch (error) {
      setOtpError("Failed to send OTP. Please try again.");
    } finally {
      setOtpLoading(false);
    }
  };

  // Verify OTP
  const handleVerifyOTP = async () => {
    if (!otp || otp.length !== 6) {
      setOtpError("Please enter a valid 6-digit OTP");
      return;
    }

    setOtpLoading(true);
    setOtpError("");

    try {
      const result = await authService.verifyOtp(formData.email, otp);

      if (result.success) {
        setIsEmailVerified(true);
        setToast({
          show: true,
          message: result.message || "Email verified successfully!",
          type: "success",
        });
      } else {
        setOtpError(result.message);
      }
    } catch (error) {
      setOtpError("Invalid OTP. Please try again.");
    } finally {
      setOtpLoading(false);
    }
  };

  // Step validation
  const validateStep1 = () => {
    const newErrors = {};

    const nameError = validateName(formData.name);
    if (nameError) newErrors.name = nameError;

    const emailError = validateRequired(formData.email, "Email");
    if (emailError) {
      newErrors.email = emailError;
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!isEmailVerified) {
      newErrors.email = "Please verify your email address";
    }

    const phoneError = validateRequired(formData.phone, "Phone");
    if (phoneError) {
      newErrors.phone = phoneError;
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = "Please enter a valid 10-digit phone number";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep1()) {
      setCurrentStep(2);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleBack = () => {
    setCurrentStep(1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const validate = () => {
    const newErrors = {};

    const nameError = validateName(formData.name);
    if (nameError) newErrors.name = nameError;

    const emailError = validateRequired(formData.email, "Email");
    if (emailError) {
      newErrors.email = emailError;
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!isEmailVerified) {
      newErrors.email = "Please verify your email address";
    }

    const phoneError = validateRequired(formData.phone, "Phone");
    if (phoneError) {
      newErrors.phone = phoneError;
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = "Please enter a valid 10-digit phone number";
    }

    const courseError = validateRequired(formData.course, "Course");
    if (courseError) newErrors.course = courseError;

    const cityError = validateRequired(formData.city, "City");
    if (cityError) newErrors.city = cityError;

    const stateError = validateRequired(formData.state, "State");
    if (stateError) newErrors.state = stateError;

    const passwordError = validatePassword(formData.password);
    if (passwordError) newErrors.password = passwordError;

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = "You must agree to terms and conditions";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);

    // Send data without HTML sanitization (backend handles validation)
    // Sanitization is only for display, not for authentication data
    const result = await register({
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(), // Normalize email
      phone: formData.phone.trim().replace(/\D/g, ""), // Remove non-digits
      course: formData.course,
      city: formData.city,
      state: formData.state,
      password: formData.password, // Send as-is
      confirmPassword: formData.confirmPassword, // Send as-is
    });

    setLoading(false);

    if (result.success) {
      setToast({
        show: true,
        message: result.message || "Registration successful!",
        type: "success",
      });
      setTimeout(() => {
        // Validate and sanitize redirect path
        const safePath =
          returnPath &&
          returnPath.startsWith("/") &&
          !returnPath.startsWith("//")
            ? returnPath
            : null;

        // If user came from CoursePlans, redirect to subscriptions with course info
        if (safePath && safePath.includes("/course/") && result.autoLogin) {
          const pathParts = safePath.split("/");
          const courseId = pathParts[2]; // Extract courseId from path
          // Validate courseId is numeric
          if (courseId && /^\d+$/.test(courseId)) {
            navigate("/subscriptions", {
              state: {
                courseId,
                planId,
                fromRegistration: true,
              },
            });
            return;
          }
        }

        if (result.autoLogin) {
          // If auto-login is enabled, redirect to dashboard
          navigate("/dashboard");
        } else {
          // Otherwise, redirect to login page
          navigate("/login");
        }
      }, 1500);
    } else {
      setToast({
        show: true,
        message: result.message || "Registration failed. Please try again.",
        type: "error",
      });
    }
  };

  return (
    <div className="auth-container">
      {toast.show && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast({ show: false, message: "", type: "" })}
        />
      )}
      <div className="auth-card">
        <div className="auth-header">
          <h1 className="auth-title">Create Your Account</h1>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {/* Progress Indicator */}
          <div className="registration-progress">
            <div className="progress-steps">
              <div className={`progress-step ${currentStep >= 1 ? "active" : ""}`}>
                <div className="step-circle">
                  {currentStep > 1 ? (
                    <FontAwesomeIcon icon={faCheckCircle} />
                  ) : (
                    "1"
                  )}
                </div>
                <span className="step-label">Personal Info</span>
              </div>
              <div className="progress-line"></div>
              <div className={`progress-step ${currentStep >= 2 ? "active" : ""}`}>
                <div className="step-circle">2</div>
                <span className="step-label">Academic & Password</span>
              </div>
            </div>
          </div>

          {/* Step 1: Personal Information */}
          {currentStep === 1 && (
            <div className="form-step" key="step1">
              <div className="step-header">
                <h3>Personal Information</h3>
                <p>Let's start with your basic details</p>
              </div>

              <div className="form-group">
                <label className="form-label">
                  <FontAwesomeIcon icon={faUser} style={{ marginRight: "6px" }} />
                  Student Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`form-control ${errors.name ? "error" : ""}`}
                  placeholder="Enter your full name"
                  autoComplete="name"
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">
                  <FontAwesomeIcon
                    icon={faEnvelope}
                    style={{ marginRight: "6px" }}
                  />
                  Email Address
                  {isEmailVerified && (
                    <span
                      style={{
                        color: "#22c55e",
                        marginLeft: "8px",
                        fontWeight: "bold",
                      }}
                    >
                      <FontAwesomeIcon icon={faCheckCircle} /> Verified
                    </span>
                  )}
                </label>
                <div className="email-verification-group">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`form-control ${errors.email ? "error" : ""}`}
                    placeholder="Enter your email address"
                    disabled={isEmailVerified}
                    autoComplete="email"
                  />
                  {!isEmailVerified && !isOtpSent && (
                    <button
                      type="button"
                      onClick={handleSendOTP}
                      className="btn btn-secondary"
                      disabled={otpLoading || !formData.email}
                      style={{ marginTop: "8px", width: "100%" }}
                    >
                      {otpLoading ? (
                        <>
                          <FontAwesomeIcon
                            icon={faSpinner}
                            spin
                            style={{ marginRight: "6px" }}
                          />
                          Sending...
                        </>
                      ) : (
                        <>
                          <FontAwesomeIcon
                            icon={faPaperPlane}
                            style={{ marginRight: "6px" }}
                          />
                          Send OTP
                        </>
                      )}
                    </button>
                  )}
                </div>
                {errors.email && <span className="form-error">{errors.email}</span>}

                {isOtpSent && !isEmailVerified && (
                  <div className="otp-verification" style={{ marginTop: "10px" }}>
                    <input
                      type="text"
                      value={otp}
                      onChange={(e) => {
                        setOtp(e.target.value.replace(/\D/g, "").slice(0, 6));
                        setOtpError("");
                      }}
                      className={`form-control ${otpError ? "error" : ""}`}
                      placeholder="Enter 6-digit OTP"
                      maxLength="6"
                    />
                    {otpError && <span className="form-error">{otpError}</span>}
                    <div style={{ display: "flex", gap: "8px", marginTop: "8px" }}>
                      <button
                        type="button"
                        onClick={handleVerifyOTP}
                        className="btn btn-primary"
                        disabled={otpLoading || otp.length !== 6}
                        style={{ flex: 1, padding: "10px" }}
                      >
                        {otpLoading ? (
                          <>
                            <FontAwesomeIcon
                              icon={faSpinner}
                              spin
                              style={{ marginRight: "6px" }}
                            />
                            Verifying...
                          </>
                        ) : (
                          <>
                            <FontAwesomeIcon
                              icon={faCheck}
                              style={{ marginRight: "6px" }}
                            />
                            Verify OTP
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          setOtpLoading(true);
                          setOtpError("");
                          const result = await authService.resendOtp(
                            formData.email
                          );
                          setOtpLoading(false);
                          if (result.success) {
                            setToast({
                              show: true,
                              message: result.message || "OTP resent successfully!",
                              type: "success",
                            });
                            // Restart timer
                            setResendTimer(60);
                            const interval = setInterval(() => {
                              setResendTimer((prev) => {
                                if (prev <= 1) {
                                  clearInterval(interval);
                                  return 0;
                                }
                                return prev - 1;
                              });
                            }, 1000);
                          } else {
                            setOtpError(result.message);
                          }
                        }}
                        className="btn btn-secondary"
                        disabled={otpLoading || resendTimer > 0}
                        style={{ flex: 1, padding: "10px" }}
                      >
                        {resendTimer > 0 ? (
                          <>
                            <FontAwesomeIcon
                              icon={faClock}
                              style={{ marginRight: "6px" }}
                            />
                            {`${resendTimer}s`}
                          </>
                        ) : (
                          <>
                            <FontAwesomeIcon
                              icon={faRedo}
                              style={{ marginRight: "6px" }}
                            />
                            Resend
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">
                  <FontAwesomeIcon
                    icon={faMobileAlt}
                    style={{ marginRight: "6px" }}
                  />
                  Mobile Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`form-control ${errors.phone ? "error" : ""}`}
                  placeholder="Enter 10-digit mobile number"
                  maxLength="10"
                  autoComplete="tel"
                />
                {errors.phone && <span className="form-error">{errors.phone}</span>}
              </div>

              <button
                type="button"
                onClick={handleNext}
                className="btn btn-primary w-100"
                style={{ padding: "12px", fontSize: "15px", marginTop: "12px" }}
              >
                Continue to Next Step
                <FontAwesomeIcon
                  icon={faRocket}
                  style={{ marginLeft: "8px" }}
                />
              </button>
            </div>
          )}

          {/* Step 2: Academic & Password */}
          {currentStep === 2 && (
            <div className="form-step" key="step2">
              <div className="step-header">
                <h3>Academic & Account Details</h3>
                <p>Complete your registration</p>
              </div>

              <div className="form-group">
                <label className="form-label">
                  <FontAwesomeIcon
                    icon={faBullseye}
                    style={{ marginRight: "6px" }}
                  />
                  Course
                </label>
                <select
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  className={`form-control ${errors.course ? "error" : ""}`}
                  disabled={coursesLoading}
                >
                  <option value="">
                    {coursesLoading ? "Loading courses..." : "Select your course"}
                  </option>
                  {courses.map((course) => (
                    <option key={course.id} value={course.course_name}>
                      {course.course_name}
                    </option>
                  ))}
                </select>
                {errors.course && (
                  <span className="form-error">{errors.course}</span>
                )}
              </div>

              {/* State and City in a responsive grid */}
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">
                    <FontAwesomeIcon
                      icon={faMapMarkedAlt}
                      style={{ marginRight: "6px" }}
                    />
                    State
                  </label>
                  <select
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    className={`form-control ${errors.state ? "error" : ""}`}
                  >
                    <option value="">Select your state</option>
                    {indianStates.map((state) => (
                      <option key={state.isoCode} value={state.name}>
                        {state.name}
                      </option>
                    ))}
                  </select>
                  {errors.state && (
                    <span className="form-error">{errors.state}</span>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">
                    <FontAwesomeIcon icon={faCity} style={{ marginRight: "6px" }} />
                    City
                  </label>
                  <select
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className={`form-control ${errors.city ? "error" : ""}`}
                    disabled={!formData.state}
                  >
                    <option value="">
                      {formData.state ? "Select your city" : "Select state first"}
                    </option>
                    {availableCities.map((city) => (
                      <option key={city.name} value={city.name}>
                        {city.name}
                      </option>
                    ))}
                  </select>
                  {errors.city && <span className="form-error">{errors.city}</span>}
                </div>
              </div>

              {/* Password fields in responsive grid */}
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">
                    <FontAwesomeIcon icon={faLock} style={{ marginRight: "6px" }} />
                    Password
                  </label>
                  <div style={{ position: "relative" }}>
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      className={`form-control ${errors.password ? "error" : ""}`}
                      placeholder="Create a strong password"
                      autoComplete="new-password"
                      style={{ paddingRight: "40px" }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      style={{
                        position: "absolute",
                        right: "10px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        color: "var(--text-secondary)",
                        fontSize: "16px",
                        padding: "5px",
                      }}
                    >
                      <i
                        className={`fas ${showPassword ? "fa-eye-slash" : "fa-eye"}`}
                      ></i>
                    </button>
                  </div>
                  {formData.password && (
                    <>
                      <div className="password-strength">
                        <div
                          className="password-strength-bar"
                          style={{
                            width: `${passwordStrength.strength}%`,
                            backgroundColor: passwordStrength.color,
                          }}
                        ></div>
                      </div>
                      <div
                        className="password-strength-label"
                        style={{ color: passwordStrength.color }}
                      >
                        {passwordStrength.label}
                      </div>
                    </>
                  )}
                  {errors.password && (
                    <span className="form-error">{errors.password}</span>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">
                    <FontAwesomeIcon icon={faKey} style={{ marginRight: "6px" }} />
                    Confirm Password
                  </label>
                  <div style={{ position: "relative" }}>
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className={`form-control ${
                        errors.confirmPassword ? "error" : ""
                      }`}
                      placeholder="Re-enter your password"
                      autoComplete="new-password"
                      style={{ paddingRight: "40px" }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      style={{
                        position: "absolute",
                        right: "10px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        color: "var(--text-secondary)",
                        fontSize: "16px",
                        padding: "5px",
                      }}
                    >
                      <i
                        className={`fas ${
                          showConfirmPassword ? "fa-eye-slash" : "fa-eye"
                        }`}
                      ></i>
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <span className="form-error">{errors.confirmPassword}</span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label className="checkbox">
                  <input
                    type="checkbox"
                    name="agreeToTerms"
                    checked={formData.agreeToTerms}
                    onChange={handleChange}
                  />
                  <span>I agree to the Terms & Conditions</span>
                </label>
                {errors.agreeToTerms && (
                  <span className="form-error">{errors.agreeToTerms}</span>
                )}
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  onClick={handleBack}
                  className="btn btn-secondary"
                  style={{ flex: 1, padding: "12px", fontSize: "15px" }}
                >
                  <FontAwesomeIcon icon={faRedo} style={{ marginRight: "8px" }} />
                  Back
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading}
                  style={{ flex: 2, padding: "12px", fontSize: "15px" }}
                >
                  {loading ? (
                    <>
                      <FontAwesomeIcon
                        icon={faSpinner}
                        spin
                        style={{ marginRight: "8px" }}
                      />
                      Creating Account...
                    </>
                  ) : (
                    <>
                      <FontAwesomeIcon
                        icon={faRocket}
                        style={{ marginRight: "8px" }}
                      />
                      Create Account
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </form>

        <div className="auth-footer">
          Already have an account? <Link to="/login">Sign In</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
