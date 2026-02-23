import React, { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import Swal from 'sweetalert2';
import { fetchSectionsAPI, createSectionAPI, deleteSectionAPI } from "../../utils/api";
import "./AddSection.css";

function AddSection() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    sectionName: "",
    duration: "",
    numberOfQuestions: "",
  });

  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Fetch sections on component mount
  useEffect(() => {
    const fetchSections = async () => {
      try {
        setLoading(true);
        setError("");
        const response = await fetchSectionsAPI(id);
        if (response && response.success) {
          setSections(response.data || []);
        } else {
          setError(response?.message || "Failed to fetch sections");
        }
      } catch (error) {
        console.error("Error fetching sections:", error);
        setError("Network error. Please check your connection and try again.");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchSections();
    }
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.sectionName ||
      !formData.duration ||
      !formData.numberOfQuestions
    ) {
      await Swal.fire({
        title: 'Validation Error',
        text: 'Please fill in all required fields',
        icon: 'warning',
        confirmButtonColor: '#007bff'
      });
      return;
    }

    try {
      setSubmitting(true);

      const sectionData = {
        test_series_id: parseInt(id),
        name: formData.sectionName,
        duration_minutes: parseInt(formData.duration),
        total_questions: parseInt(formData.numberOfQuestions),
      };

      const response = await createSectionAPI(sectionData);

      if (response && response.success) {
        // Add the new section to local state
        setSections([...sections, response.data]);

        // Reset form
        setFormData({
          sectionName: "",
          duration: "",
          numberOfQuestions: "",
        });

        await Swal.fire({
          title: 'Success!',
          text: 'Section added successfully!',
          icon: 'success',
          confirmButtonColor: '#28a745',
          timer: 3000,
          timerProgressBar: true
        });
      } else {
        throw new Error(response?.message || 'Failed to create section');
      }
    } catch (error) {
      console.error('Error creating section:', error);
      await Swal.fire({
        title: 'Error!',
        text: error.message || 'Failed to create section. Please try again.',
        icon: 'error',
        confirmButtonColor: '#dc3545'
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteSection = async (sectionId, sectionName) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: `You are about to delete "${sectionName}" section. This action cannot be undone!`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc3545',
      cancelButtonColor: '#6c757d',
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel'
    });

    if (result.isConfirmed) {
      try {
        // Show loading state
        Swal.fire({
          title: 'Deleting...',
          text: 'Please wait while we delete the section.',
          icon: 'info',
          allowOutsideClick: false,
          allowEscapeKey: false,
          allowEnterKey: false,
          showConfirmButton: false,
          didOpen: () => {
            Swal.showLoading();
          }
        });

        const response = await deleteSectionAPI(sectionId);

        if (response && response.success) {
          // Remove from local state
          setSections(sections.filter((s) => s.id !== sectionId));

          // Show success message
          await Swal.fire({
            title: 'Deleted!',
            text: 'Section has been deleted successfully.',
            icon: 'success',
            confirmButtonColor: '#28a745',
            timer: 3000,
            timerProgressBar: true
          });
        } else {
          throw new Error(response?.message || 'Failed to delete section');
        }
      } catch (error) {
        console.error('Error deleting section:', error);
        await Swal.fire({
          title: 'Error!',
          text: error.message || 'Failed to delete the section. Please try again.',
          icon: 'error',
          confirmButtonColor: '#dc3545'
        });
      }
    }
  };

  return (
    <div className="add-section">
      <div className="page-header">
        <div>
          <h2>Manage Sections</h2>
          <p>Add and configure sections for your test series</p>
        </div>
        <button
          className="btn-secondary"
          onClick={() => navigate("/admin/test-series")}
        >
          Back to Test Series
        </button>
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
          <button 
            onClick={() => window.location.reload()} 
            style={{ 
              marginLeft: '1rem', 
              padding: '0.25rem 0.5rem', 
              backgroundColor: '#dc3545', 
              color: 'white', 
              border: 'none', 
              borderRadius: '4px', 
              cursor: 'pointer' 
            }}
          >
            Retry
          </button>
        </div>
      )}

      <div className="section-container">
        <div className="existing-sections">
          <h3>Existing Sections</h3>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <p>Loading sections...</p>
            </div>
          ) : sections.length === 0 ? (
            <div className="empty-message">
              <p>No sections added yet. Create your first section below.</p>
            </div>
          ) : (
            <div className="sections-list">
              {sections.map((section) => (
                <div key={section.id} className="section-card">
                  <div className="section-header">
                    <h4>{section.name}</h4>
                    <div className="section-actions">
                      <Link
                        to={`/admin/test-series/${id}/section/${section.id}/add-question`}
                        className="btn-link"
                      >
                        Add Questions
                      </Link>
                      <button
                        onClick={() => handleDeleteSection(section.id, section.name)}
                        className="btn-delete"
                      >
                        Delete
                      </button>
                    </div>
                  </div>

                  <div className="section-details">
                    <div className="detail-item">
                      <span className="label">Duration:</span>
                      <span className="value">{section.duration_minutes || section.duration} minutes</span>
                    </div>
                    <div className="detail-item">
                      <span className="label">Questions:</span>
                      <span className="value">
                        {section.questions_added || section.questionsAdded || 0} / {section.total_questions || section.questions}
                        {(section.questions_added || section.questionsAdded || 0) < (section.total_questions || section.questions) && (
                          <span className="warning"> (Incomplete)</span>
                        )}
                      </span>
                    </div>
                  </div>

                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${
                          ((section.questions_added || section.questionsAdded || 0) / (section.total_questions || section.questions)) * 100
                        }%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="add-section-form">
          <h3>Add New Section</h3>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="sectionName">Section Name *</label>
              <input
                type="text"
                id="sectionName"
                name="sectionName"
                value={formData.sectionName}
                onChange={handleChange}
                placeholder="e.g., Physics, Chemistry, Mathematics"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="duration">Duration (minutes) *</label>
                <input
                  type="number"
                  id="duration"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  placeholder="60"
                  min="1"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="numberOfQuestions">Number of Questions *</label>
                <input
                  type="number"
                  id="numberOfQuestions"
                  name="numberOfQuestions"
                  value={formData.numberOfQuestions}
                  onChange={handleChange}
                  placeholder="30"
                  min="1"
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn-primary btn-full" disabled={submitting}>
              {submitting ? 'Adding Section...' : 'Add Section'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddSection;
