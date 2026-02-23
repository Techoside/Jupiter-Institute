import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Swal from 'sweetalert2';
import { getTestSeriesByIdAPI, updateTestSeriesAPI, fetchCoursesAPI } from "../../utils/api";
import "../TestSeries/CreateTestSeries.css";

function EditTestSeries() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    course: "",
    type: "free",
    visibility: "draft",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [notFound, setNotFound] = useState(false);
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

  useEffect(() => {
    const fetchTestSeries = async () => {
      if (!id) {
        setError("Invalid test series ID");
        return;
      }

      try {
        setIsLoading(true);
        setError("");
        const response = await getTestSeriesByIdAPI(id);
        
        if (response && response.success && response.data) {
          const testSeries = response.data;
          setFormData({
            title: testSeries.title || testSeries.name || "",
            description: testSeries.description || "",
            course: testSeries.course || testSeries.courseId || "",
            type: testSeries.type || "free",
            visibility: testSeries.visibility || testSeries.status || "draft",
          });
        } else {
          if (response?.status === 404) {
            setNotFound(true);
          } else {
            setError(response?.message || "Failed to fetch test series data");
          }
        }
      } catch (error) {
        console.error("Error fetching test series:", error);
        setError("Network error. Please check your connection and try again.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchTestSeries();
  }, [id]);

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

    setIsSubmitting(true);

    try {
      const dataToSend = {
        title: formData.title.trim(),
        description: formData.description.trim() || null,
        course: formData.course,
        type: formData.type,
        visibility: action || formData.visibility
      };

      const response = await updateTestSeriesAPI(id, dataToSend);
      
      if (response && response.success) {
        await Swal.fire({
          title: 'Success!',
          text: `Test series ${action === "published" ? "published" : "updated"} successfully!`,
          icon: 'success',
          confirmButtonColor: '#28a745',
          timer: 3000,
          timerProgressBar: true,
          showConfirmButton: false
        });
        navigate("/admin/test-series");
      } else {
        setError(response?.message || "Failed to update test series. Please try again.");
      }
    } catch (error) {
      console.error("Error updating test series:", error);
      setError("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (notFound) {
    return (
      <div className="create-test-series">
        <div className="page-header">
          <h2>Test Series Not Found</h2>
          <p>The requested test series could not be found.</p>
        </div>
        <div className="form-container">
          <div className="error-message" style={{ 
            color: '#dc3545', 
            marginBottom: '1rem', 
            padding: '0.75rem', 
            backgroundColor: '#f8d7da', 
            border: '1px solid #f5c6cb', 
            borderRadius: '4px',
            textAlign: 'center'
          }}>
            Test series not found. It may have been deleted or you may not have permission to access it.
            <div style={{ marginTop: '1rem' }}>
              <button 
                onClick={() => navigate("/admin/test-series")}
                style={{ 
                  padding: '0.5rem 1rem', 
                  backgroundColor: '#007bff', 
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '4px', 
                  cursor: 'pointer' 
                }}
              >
                Back to Test Series List
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="create-test-series">
      <div className="page-header">
        <h2>Edit Test Series</h2>
        <p>Update the details of your test series</p>
      </div>

      {error && (
        <div className="error-message" style={{ 
          color: '#dc3545', 
          marginBottom: '1rem', 
          padding: '0.75rem', 
          backgroundColor: '#f8d7da', 
          border: '1px solid #f5c6cb', 
          borderRadius: '4px' 
        }}>
          {error}
        </div>
      )}

      {isLoading ? (
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <p>Loading test series...</p>
        </div>
      ) : (
      <div className="form-container">
        <form onSubmit={(e) => handleSubmit(e, formData.visibility)}>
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
                disabled={isSubmitting}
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
                disabled={isSubmitting}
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
                disabled={isSubmitting || coursesLoading}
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
                disabled={isSubmitting}
              >
                <option value="free">Free</option>
                <option value="premium">Premium (Subscription Required)</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="visibility">Visibility Status *</label>
              <select
                id="visibility"
                name="visibility"
                value={formData.visibility}
                onChange={handleChange}
                required
                disabled={isSubmitting}
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn-cancel"
              onClick={() => navigate("/admin/test-series")}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn-secondary"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Updating..." : "Update as Draft"}
            </button>
            <button
              type="button"
              onClick={(e) => handleSubmit(e, "published")}
              className="btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Publishing..." : "Update & Publish"}
            </button>
          </div>
        </form>
      </div>
      )}
    </div>
  );
}

export default EditTestSeries;
