import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import Swal from "sweetalert2";
import {
  fetchSectionsAPI,
  createSectionAPI,
  updateSectionAPI,
  deleteSectionAPI,
  getTestSeriesByIdAPI,
} from "../../utils/api";
import "./SectionsManager.css";

function SectionsManager() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [testSeries, setTestSeries] = useState(null);
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingSection, setEditingSection] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    duration_minutes: "",
    total_questions: "",
  });

  // Fetch test series and sections
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");
        const token = localStorage.getItem("authToken");

        // Fetch test series details
        const testSeriesResponse = await getTestSeriesByIdAPI(id);
        if (testSeriesResponse && testSeriesResponse.success) {
          setTestSeries(testSeriesResponse.data);
        }

        // Fetch sections
        const sectionsResponse = await fetchSectionsAPI(id);
        if (sectionsResponse && sectionsResponse.success) {
          const sectionsData = sectionsResponse.data || [];

          // Fetch question count for each section
          const sectionsWithQuestionCount = await Promise.all(
            sectionsData.map(async (section) => {
              try {
                const questionsResponse = await fetch(
                  `https://api.jupiterinstitution.com/api/questions/section/${section.id}`,
                  {
                    method: "GET",
                    headers: {
                      Authorization: `Bearer ${token}`,
                      "Content-Type": "application/json",
                    },
                  }
                );

                const questionsData = await questionsResponse.json();
                const questionCount =
                  questionsData.success && questionsData.data
                    ? questionsData.data.length
                    : 0;

                return {
                  ...section,
                  questions_added: questionCount,
                };
              } catch (error) {
                console.error(
                  `Error fetching questions for section ${section.id}:`,
                  error
                );
                return {
                  ...section,
                  questions_added: 0,
                };
              }
            })
          );

          setSections(sectionsWithQuestionCount);
        } else {
          setError(sectionsResponse?.message || "Failed to fetch sections");
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        setError("Network error. Please check your connection and try again.");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchData();
    }
  }, [id]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.duration_minutes ||
      !formData.total_questions
    ) {
      await Swal.fire({
        title: "Validation Error",
        text: "Please fill in all required fields",
        icon: "warning",
        confirmButtonColor: "#007bff",
      });
      return;
    }

    try {
      const sectionData = {
        test_series_id: parseInt(id),
        name: formData.name,
        duration_minutes: parseInt(formData.duration_minutes),
        total_questions: parseInt(formData.total_questions),
      };

      let response;
      if (editingSection) {
        // Update existing section
        response = await updateSectionAPI(editingSection.id, {
          name: formData.name,
          duration_minutes: parseInt(formData.duration_minutes),
          total_questions: parseInt(formData.total_questions),
        });

        if (response && response.success) {
          setSections(
            sections.map((section) =>
              section.id === editingSection.id ? response.data : section
            )
          );
          setEditingSection(null);
        }
      } else {
        // Create new section
        response = await createSectionAPI(sectionData);

        if (response && response.success) {
          setSections([...sections, response.data]);
        }
      }

      if (response && response.success) {
        // Reset form
        setFormData({
          name: "",
          duration_minutes: "",
          total_questions: "",
        });

        await Swal.fire({
          title: "Success!",
          text: `Section ${
            editingSection ? "updated" : "created"
          } successfully!`,
          icon: "success",
          confirmButtonColor: "#28a745",
          timer: 3000,
          timerProgressBar: true,
        });
      } else {
        throw new Error(
          response?.message ||
            `Failed to ${editingSection ? "update" : "create"} section`
        );
      }
    } catch (error) {
      console.error("Error saving section:", error);
      await Swal.fire({
        title: "Error!",
        text:
          error.message ||
          `Failed to ${
            editingSection ? "update" : "create"
          } section. Please try again.`,
        icon: "error",
        confirmButtonColor: "#dc3545",
      });
    }
  };

  const handleEdit = (section) => {
    setEditingSection(section);
    setFormData({
      name: section.name,
      duration_minutes: section.duration_minutes || section.duration || "",
      total_questions: section.total_questions || section.questions || "",
    });
  };

  const handleCancelEdit = () => {
    setEditingSection(null);
    setFormData({
      name: "",
      duration_minutes: "",
      total_questions: "",
    });
  };

  const handleDelete = async (sectionId, sectionName) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: `You are about to delete "${sectionName}" section. This action cannot be undone!`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      try {
        Swal.fire({
          title: "Deleting...",
          text: "Please wait while we delete the section.",
          icon: "info",
          allowOutsideClick: false,
          allowEscapeKey: false,
          allowEnterKey: false,
          showConfirmButton: false,
          didOpen: () => {
            Swal.showLoading();
          },
        });

        const response = await deleteSectionAPI(sectionId);

        if (response && response.success) {
          setSections(sections.filter((s) => s.id !== sectionId));

          await Swal.fire({
            title: "Deleted!",
            text: "Section has been deleted successfully.",
            icon: "success",
            confirmButtonColor: "#28a745",
            timer: 3000,
            timerProgressBar: true,
          });
        } else {
          throw new Error(response?.message || "Failed to delete section");
        }
      } catch (error) {
        console.error("Error deleting section:", error);
        await Swal.fire({
          title: "Error!",
          text:
            error.message || "Failed to delete the section. Please try again.",
          icon: "error",
          confirmButtonColor: "#dc3545",
        });
      }
    }
  };

  if (loading) {
    return (
      <div className="sections-manager">
        <div style={{ textAlign: "center", padding: "2rem" }}>
          <p>Loading sections...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="sections-manager">
      <div className="page-header">
        <div>
          <h2>Manage Sections</h2>
          <p>
            Test Series:{" "}
            <strong>
              {testSeries?.title || testSeries?.name || "Unknown"}
            </strong>
          </p>
        </div>
        <div className="header-actions">
          <button
            className="btn-secondary"
            onClick={() => navigate("/admin/test-series")}
          >
            Back to Test Series
          </button>
        </div>
      </div>

      {error && (
        <div className="error-message">
          {error}
          <button onClick={() => window.location.reload()}>Retry</button>
        </div>
      )}

      <div className="sections-container">
        {/* Section Form */}
        <div className="section-form">
          <h3>{editingSection ? "Edit Section" : "Add New Section"}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Section Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="e.g., Physics, Chemistry, Mathematics"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="duration_minutes">Duration (minutes) *</label>
                <input
                  type="number"
                  id="duration_minutes"
                  name="duration_minutes"
                  value={formData.duration_minutes}
                  onChange={handleInputChange}
                  placeholder="60"
                  min="1"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="total_questions">Total Questions *</label>
                <input
                  type="number"
                  id="total_questions"
                  name="total_questions"
                  value={formData.total_questions}
                  onChange={handleInputChange}
                  placeholder="30"
                  min="1"
                  required
                />
              </div>
            </div>



            <div className="form-actions">
              <button type="submit" className="btn-primary">
                {editingSection ? "Update Section" : "Add Section"}
              </button>
              {editingSection && (
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={handleCancelEdit}
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Sections List */}
        <div className="sections-list">
          <h3>Existing Sections ({sections.length})</h3>

          {sections.length === 0 ? (
            <div className="empty-state">
              <p>No sections created yet. Add your first section above.</p>
            </div>
          ) : (
            <div className="sections-grid">
              {sections.map((section) => (
                <div key={section.id} className="section-card">
                  <div className="section-header">
                    <h4>{section.name}</h4>
                    <div className="section-actions">
                      <button
                        onClick={() => handleEdit(section)}
                        className="btn-edit"
                      >
                        Edit
                      </button>
                      <Link
                        to={`/admin/test-series/${id}/section/${section.id}/add-question`}
                        className="btn-link"
                      >
                        Add Questions
                      </Link>
                      <Link
                        to={`/admin/test-series/${id}/section/${section.id}/questions`}
                        className="btn-view"
                      >
                        Show Questions
                      </Link>
                      <button
                        onClick={() => handleDelete(section.id, section.name)}
                        className="btn-delete"
                      >
                        Delete
                      </button>
                    </div>
                  </div>

                  <div className="section-details">
                    <div className="detail-row">
                      <span className="label">Duration:</span>
                      <span className="value">
                        {section.duration_minutes || section.duration} minutes
                      </span>
                    </div>
                    <div className="detail-row">
                      <span className="label">Questions:</span>
                      <span className="value">
                        {section.total_questions || section.questions} questions
                      </span>
                    </div>
                  </div>

                  <div className="section-progress">
                    <span>
                      Questions Added: {section.questions_added || 0}/
                      {section.total_questions || section.questions}
                    </span>
                    <div className="progress-bar">
                      <div
                        className="progress-fill"
                        style={{
                          width: `${
                            ((section.questions_added || 0) /
                              (section.total_questions || section.questions)) *
                            100
                          }%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SectionsManager;
