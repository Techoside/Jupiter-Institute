import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Swal from 'sweetalert2';
import { createTestSeriesAPI, fetchCoursesAPI } from "../../utils/api";
import "./CreateTestSeries.css";

function CreateTestSeries() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    course: "",
    type: "free",
    visibility: "draft",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [courses, setCourses] = useState([]);
  const [coursesLoading, setCoursesLoading] = useState(true);
  const [coursesError, setCoursesError] = useState("");

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setCoursesLoading(true);
        setCoursesError("");
        const response = await fetchCoursesAPI();
        
        if (response && response.success && response.data) {
          setCourses(response.data);
          // Set first course as default if available
          if (response.data.length > 0 && !formData.course) {
            setFormData(prev => ({ ...prev, course: response.data[0]._id }));
          }
        } else {
          setCoursesError("Failed to fetch courses");
        }
      } catch (error) {
        console.error("Error fetching courses:", error);
        setCoursesError("Failed to load courses");
      } finally {
        setCoursesLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e, action) => {
    e.preventDefault();
    setError("");

    if (!formData.title.trim()) {
      setError("Please enter a test series title");
      return;
    }

    if (!formData.course) {
      setError("Please select a course");
      return;
    }

    setIsLoading(true);

    try {
      const dataToSend = {
        title: formData.title.trim(),
        description: formData.description.trim() || null,
        course: formData.course,
        type: formData.type,
        visibility: action
      };

      const response = await createTestSeriesAPI(dataToSend);
      
      if (response && response.success) {
        await Swal.fire({
          title: 'Success!',
          text: `Test series ${action === "published" ? "published" : "saved as draft"} successfully!`,
          icon: 'success',
          confirmButtonColor: '#28a745',
          timer: 3000,
          timerProgressBar: true,
          showConfirmButton: false
        });
        navigate("/admin/test-series");
      } else {
        setError(response?.message || "Failed to create test series. Please try again.");
      }
    } catch (error) {
      console.error("Error creating test series:", error);
      setError("Network error. Please check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="create-test-series">
      <div className="page-header">
        <h2>Create New Test Series</h2>
        <p>Fill in the details to create a new test series</p>
      </div>

      <div className="form-container">
        <form onSubmit={(e) => handleSubmit(e, "draft")}>
          <div className="form-section">
            <h3>Basic Information</h3>

            <div className="form-group">
              <label htmlFor="title">Test Series Title *</label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., JEE Mains Mock Test 2024"
                required
                disabled={isLoading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Provide a detailed description of the test series (optional)"
                rows="4"
                disabled={isLoading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="course">Course *</label>
              <select
                id="course"
                name="course"
                value={formData.course}
                onChange={handleChange}
                required
                disabled={isLoading || coursesLoading}
              >
                <option value="">Select a course</option>
                {courses.map((course) => (
                  <option key={course._id} value={course.course_name}>
                    {course.course_name}
                  </option>
                ))}
              </select>
              {coursesLoading && (
                <small className="help-text">Loading courses...</small>
              )}
              {coursesError && (
                <small className="help-text" style={{ color: '#dc3545' }}>
                  {coursesError}
                </small>
              )}
            </div>
          </div>

          <div className="form-section">
            <h3>Access & Visibility</h3>

            <div className="form-group">
              <label htmlFor="type">Test Type *</label>
              <select
                id="type"
                name="type"
                value={formData.type}
                onChange={handleChange}
                required
                disabled={isLoading}
              >
                <option value="free">Free</option>
                <option value="premium">Premium (Subscription Required)</option>
              </select>
              <small className="help-text">
                Premium tests are only accessible to users with active
                subscriptions
              </small>
            </div>
          </div>

          <div className="form-section info-box">
            <h4><i className="bi bi-journal-text"></i> Next Steps</h4>
            <p>After creating the test series, you will be able to:</p>
            <ul>
              <li>Add sections with custom timing and marking schemes</li>
              <li>Create bilingual questions with MathJax support</li>
              <li>Upload images for questions</li>
              <li>Publish the test when ready</li>
            </ul>
          </div>

          {error && (
            <div className="error-message" style={{ color: '#dc3545', marginBottom: '1rem', padding: '0.75rem', backgroundColor: '#f8d7da', border: '1px solid #f5c6cb', borderRadius: '4px' }}>
              {error}
            </div>
          )}

          <div className="form-actions">
            <button
              type="button"
              className="btn-cancel"
              onClick={() => navigate("/admin/test-series")}
              disabled={isLoading}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn-secondary"
              disabled={isLoading}
            >
              {isLoading ? "Saving..." : "Save as Draft"}
            </button>
            <button
              type="button"
              onClick={(e) => handleSubmit(e, "published")}
              className="btn-primary"
              disabled={isLoading}
            >
              {isLoading ? "Publishing..." : "Create & Publish"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateTestSeries;
