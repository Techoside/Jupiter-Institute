import React, { useState, useEffect } from "react";
import {
  fetchCoursesAPI,
  createCourseAPI,
  updateCourseAPI,
  deleteCourseAPI,
  fetchPlansByCourseAPI,
  createPlanAPI,
  updatePlanAPI,
  deletePlanAPI,
} from "../../utils/api";
import {
  showSuccess,
  showError,
  showDeleteConfirmation,
} from "../../utils/sweetAlert";
import "./Courses.css";
import "./PlanModal.css";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [formData, setFormData] = useState({
    course_name: "",
  });
  const [errors, setErrors] = useState({});

  // Plans management state
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [plans, setPlans] = useState([]);
  const [plansLoading, setPlansLoading] = useState(false);
  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null);
  const [planFormData, setPlanFormData] = useState({
    plan_name: "",
    plan_description: "",
    plan_amount: "",
    plan_discount: "",
    plan_duration: "",
  });
  const [planErrors, setPlanErrors] = useState({});

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      setLoading(true);
      const response = await fetchCoursesAPI();
      console.log("Fetched courses:", response);
      if (response && response.success) {
        setCourses(response.data || []);
      }
    } catch (error) {
      console.error("Error loading courses:", error);
    } finally {
      setLoading(false);
    }
  };

  const openModal = (course = null) => {
    if (course) {
      setEditingCourse(course);
      setFormData({
        course_name: course.course_name || "",
      });
    } else {
      setEditingCourse(null);
      setFormData({
        course_name: "",
      });
    }
    setErrors({});
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingCourse(null);
    setFormData({
      course_name: "",
    });
    setErrors({});
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.course_name.trim()) {
      newErrors.course_name = "Course name is required";
    } else if (formData.course_name.length > 255) {
      newErrors.course_name = "Course name must be less than 255 characters";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      const courseData = {
        course_name: formData.course_name.trim(),
      };

      let response;
      if (editingCourse) {
        response = await updateCourseAPI(editingCourse.id, courseData);
      } else {
        response = await createCourseAPI(courseData);
      }

      if (response && response.success) {
        showSuccess(
          editingCourse
            ? "Course updated successfully!"
            : "Course created successfully!"
        );
        closeModal();
        loadCourses();
      } else {
        showError(
          response?.message || "An error occurred while saving the course."
        );
      }
    } catch (error) {
      console.error("Error saving course:", error);
      showError("An error occurred while saving the course.");
    }
  };

  const handleDelete = async (courseId) => {
    const result = await showDeleteConfirmation("course");
    if (result.isConfirmed) {
      try {
        const response = await deleteCourseAPI(courseId);
        if (response && response.success) {
          showSuccess("Course deleted successfully!");
          loadCourses();
        } else {
          showError(
            response?.message || "An error occurred while deleting the course."
          );
        }
      } catch (error) {
        console.error("Error deleting course:", error);
        showError("An error occurred while deleting the course.");
      }
    }
  };

  // ===================== PLANS MANAGEMENT FUNCTIONS =====================

  const loadPlans = async (courseId) => {
    try {
      setPlansLoading(true);
      const response = await fetchPlansByCourseAPI(courseId);
      console.log("Fetched plans:", response);
      if (response && response.success) {
        setPlans(response.data || []);
      }
    } catch (error) {
      console.error("Error loading plans:", error);
      showError("Error loading plans.");
    } finally {
      setPlansLoading(false);
    }
  };

  const viewCoursePlans = (course) => {
    setSelectedCourse(course);
    loadPlans(course.id);
  };

  const closePlansView = () => {
    setSelectedCourse(null);
    setPlans([]);
  };

  const openPlanModal = (plan = null) => {
    if (plan) {
      setEditingPlan(plan);
      setPlanFormData({
        plan_name: plan.plan_name || "",
        plan_description: plan.plan_description || "",
        plan_amount: plan.plan_amount || "",
        plan_discount: plan.plan_discount || "",
        plan_duration: plan.plan_duration || "",
      });
    } else {
      setEditingPlan(null);
      setPlanFormData({
        plan_name: "",
        plan_description: "",
        plan_amount: "",
        plan_discount: "",
        plan_duration: "",
      });
    }
    setPlanErrors({});
    setIsPlanModalOpen(true);
  };

  const closePlanModal = () => {
    setIsPlanModalOpen(false);
    setEditingPlan(null);
    setPlanFormData({
      plan_name: "",
      plan_description: "",
      plan_amount: "",
      plan_discount: "",
      plan_duration: "",
    });
    setPlanErrors({});
  };

  const handlePlanInputChange = (e) => {
    const { name, value } = e.target;
    setPlanFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error for this field
    if (planErrors[name]) {
      setPlanErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validatePlanForm = () => {
    const newErrors = {};

    if (!planFormData.plan_name.trim()) {
      newErrors.plan_name = "Plan name is required";
    } else if (planFormData.plan_name.length > 255) {
      newErrors.plan_name = "Plan name must be less than 255 characters";
    }

    if (!planFormData.plan_description.trim()) {
      newErrors.plan_description = "Plan description is required";
    }

    if (!planFormData.plan_amount.toString().trim()) {
      newErrors.plan_amount = "Plan amount is required";
    } else if (
      isNaN(planFormData.plan_amount) ||
      parseFloat(planFormData.plan_amount) < 0
    ) {
      newErrors.plan_amount =
        "Plan amount must be a valid number greater than or equal to 0";
    }

    if (
      planFormData.plan_discount &&
      (isNaN(planFormData.plan_discount) ||
        parseFloat(planFormData.plan_discount) < 0)
    ) {
      newErrors.plan_discount =
        "Plan discount must be a valid number greater than or equal to 0";
    }

    if (!planFormData.plan_duration.toString().trim()) {
      newErrors.plan_duration = "Plan duration is required";
    } else if (
      isNaN(planFormData.plan_duration) ||
      parseInt(planFormData.plan_duration) <= 0 ||
      !Number.isInteger(parseFloat(planFormData.plan_duration))
    ) {
      newErrors.plan_duration =
        "Plan duration must be a valid positive integer (number of months)";
    }

    return newErrors;
  };

  const handlePlanSubmit = async (e) => {
    e.preventDefault();

    const newErrors = validatePlanForm();
    if (Object.keys(newErrors).length > 0) {
      setPlanErrors(newErrors);
      return;
    }

    try {
      const planData = {
        plan_name: planFormData.plan_name.trim(),
        plan_description: planFormData.plan_description.trim(),
        plan_amount: parseFloat(planFormData.plan_amount),
        plan_discount: planFormData.plan_discount
          ? parseFloat(planFormData.plan_discount)
          : null,
        plan_duration: parseInt(planFormData.plan_duration),
      };

      let response;
      if (editingPlan) {
        response = await updatePlanAPI(editingPlan.id, planData);
      } else {
        response = await createPlanAPI(selectedCourse.id, planData);
      }

      if (response && response.success) {
        showSuccess(
          editingPlan
            ? "Plan updated successfully!"
            : "Plan created successfully!"
        );
        closePlanModal();
        loadPlans(selectedCourse.id);
      } else {
        showError(
          response?.message || "An error occurred while saving the plan."
        );
      }
    } catch (error) {
      console.error("Error saving plan:", error);
      showError("An error occurred while saving the plan.");
    }
  };

  const handlePlanDelete = async (planId) => {
    const result = await showDeleteConfirmation("plan");
    if (result.isConfirmed) {
      try {
        const response = await deletePlanAPI(planId);
        if (response && response.success) {
          showSuccess("Plan deleted successfully!");
          loadPlans(selectedCourse.id);
        } else {
          showError(
            response?.message || "An error occurred while deleting the plan."
          );
        }
      } catch (error) {
        console.error("Error deleting plan:", error);
        showError("An error occurred while deleting the plan.");
      }
    }
  };

  if (loading) {
    return (
      <div className="courses-page">
        <div className="loading">Loading courses...</div>
      </div>
    );
  }

  // If viewing plans for a specific course
  if (selectedCourse) {
    return (
      <div className="courses-page">
        <div className="courses-header">
          <div className="breadcrumb">
            <button className="btn btn-link" onClick={closePlansView}>
              <i className="bi bi-arrow-left"></i>
              Back to Courses
            </button>
            <span> / {selectedCourse.course_name} / Plans</span>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => setIsPlanModalOpen(!isPlanModalOpen)}
          >
            <i
              className={`bi ${
                isPlanModalOpen ? "bi-x-circle" : "bi-plus-circle"
              }`}
            ></i>
            {isPlanModalOpen ? "Cancel" : "Add New Plan"}
          </button>
        </div>

        {/* Inline Plan Form */}
        {isPlanModalOpen && (
          <div className="inline-plan-form">
            <form onSubmit={handlePlanSubmit} className="plan-form-inline">
              <div className="form-header-inline">
                <h3>{editingPlan ? "Edit Plan" : "Create New Plan"}</h3>
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="plan_name">Plan Name</label>
                  <input
                    type="text"
                    id="plan_name"
                    name="plan_name"
                    value={planFormData.plan_name}
                    onChange={handlePlanInputChange}
                    className={planErrors.plan_name ? "error" : ""}
                    maxLength="255"
                    placeholder="Enter plan name"
                  />
                  {planErrors.plan_name && (
                    <span className="error-message">
                      {planErrors.plan_name}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="plan_description">Description</label>
                  <textarea
                    id="plan_description"
                    name="plan_description"
                    value={planFormData.plan_description}
                    onChange={handlePlanInputChange}
                    className={planErrors.plan_description ? "error" : ""}
                    rows="3"
                    placeholder="Plan description"
                  />
                  {planErrors.plan_description && (
                    <span className="error-message">
                      {planErrors.plan_description}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="plan_amount">Amount (₹)</label>
                  <input
                    type="number"
                    id="plan_amount"
                    name="plan_amount"
                    value={planFormData.plan_amount}
                    onChange={handlePlanInputChange}
                    className={planErrors.plan_amount ? "error" : ""}
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                  />
                  {planErrors.plan_amount && (
                    <span className="error-message">
                      {planErrors.plan_amount}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="plan_discount">
                    Discount (₹) <span className="optional">Optional</span>
                  </label>
                  <input
                    type="number"
                    id="plan_discount"
                    name="plan_discount"
                    value={planFormData.plan_discount}
                    onChange={handlePlanInputChange}
                    className={planErrors.plan_discount ? "error" : ""}
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                  />
                  {planErrors.plan_discount && (
                    <span className="error-message">
                      {planErrors.plan_discount}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="plan_duration">Duration (Months)</label>
                  <input
                    type="number"
                    id="plan_duration"
                    name="plan_duration"
                    value={planFormData.plan_duration}
                    onChange={handlePlanInputChange}
                    className={planErrors.plan_duration ? "error" : ""}
                    min="1"
                    step="1"
                    placeholder="Number of months"
                  />
                  {planErrors.plan_duration && (
                    <span className="error-message">
                      {planErrors.plan_duration}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setIsPlanModalOpen(false);
                    setEditingPlan(null);
                    setPlanFormData({
                      plan_name: "",
                      plan_description: "",
                      plan_amount: "",
                      plan_discount: "",
                      plan_duration: "",
                    });
                  }}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingPlan ? "Update Plan" : "Create Plan"}
                </button>
              </div>
            </form>
          </div>
        )}

        {plansLoading ? (
          <div className="loading">Loading plans...</div>
        ) : (
          <div className="plans-grid">
            {plans.length === 0 ? (
              <div className="no-plans">
                <p>No plans found for this course. Create your first plan!</p>
              </div>
            ) : (
              plans.map((plan) => (
                <div key={plan.id} className="plan-card">
                  <div className="plan-header">
                    <h3>{plan.plan_name}</h3>
                    <div className="plan-actions">
                      <button
                        className="btn btn-sm btn-outline"
                        onClick={() => {
                          setEditingPlan(plan);
                          setPlanFormData({
                            plan_name: plan.plan_name,
                            plan_description: plan.plan_description,
                            plan_amount: plan.plan_amount,
                            plan_discount: plan.plan_discount || "",
                            plan_duration: plan.plan_duration || "",
                          });
                          setIsPlanModalOpen(true);
                        }}
                        title="Edit Plan"
                      >
                        <i className="bi bi-pencil"></i>
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handlePlanDelete(plan.id)}
                        title="Delete Plan"
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </div>
                  </div>
                  <div className="plan-body">
                    <p className="plan-description">{plan.plan_description}</p>
                    <div className="plan-pricing">
                      <div className="plan-amount">
                        <strong>Amount: ₹{plan.plan_amount}</strong>
                      </div>
                      {plan.plan_discount && (
                        <div className="plan-discount">
                          Discount: ₹{plan.plan_discount}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="courses-page">
      <div className="courses-header">
        <h1>Courses Management</h1>
        <button className="btn btn-primary" onClick={() => openModal()}>
          <i className="bi bi-plus-circle"></i>
          Add New Course
        </button>
      </div>

      <div className="courses-grid">
        {courses.length === 0 ? (
          <div className="no-courses">
            <p>No courses found. Create your first course!</p>
          </div>
        ) : (
          courses.map((course) => (
            <div key={course.id} className="course-card">
              <div className="course-header">
                <h3>{course.course_name}</h3>
              </div>

              <div className="course-body">
                <div className="course-info">
                  <div className="info-item">
                    <i className="bi bi-calendar"></i>
                    <span>
                      Created:{" "}
                      {new Date(course.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="info-item">
                    <i className="bi bi-clock"></i>
                    <span>
                      Updated:{" "}
                      {new Date(course.updated_at).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="info-item">
                    <i className="bi bi-tag"></i>
                    <span>ID: {course.id}</span>
                  </div>
                </div>
              </div>

              <div className="course-footer">
                <div className="course-actions-full">
                  <button
                    className="btn btn-plans"
                    onClick={() => viewCoursePlans(course)}
                  >
                    <i className="bi bi-list-ul"></i>
                    <span>View Plans</span>
                  </button>
                  <button
                    className="btn btn-edit"
                    onClick={() => openModal(course)}
                  >
                    <i className="bi bi-pencil"></i>
                    <span>Edit</span>
                  </button>
                  <button
                    className="btn btn-delete"
                    onClick={() => handleDelete(course.id)}
                  >
                    <i className="bi bi-trash"></i>
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingCourse ? "Edit Course" : "Add New Course"}</h2>
              <button className="close-btn" onClick={closeModal}>
                <i className="bi bi-x"></i>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="course-form">
              <div className="form-group">
                <label htmlFor="course_name">Course Name *</label>
                <input
                  type="text"
                  id="course_name"
                  name="course_name"
                  value={formData.course_name}
                  onChange={handleInputChange}
                  className={errors.course_name ? "error" : ""}
                  maxLength="255"
                />
                {errors.course_name && (
                  <span className="error-message">{errors.course_name}</span>
                )}
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={closeModal}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingCourse ? "Update Course" : "Create Course"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Courses;
