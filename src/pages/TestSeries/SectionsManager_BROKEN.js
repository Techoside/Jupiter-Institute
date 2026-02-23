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
    positive_marks: "",
    negative_marks: "",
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
      !formData.positive_marks ||
      !formData.negative_marks ||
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
        positive_marks: parseFloat(formData.positive_marks),
        negative_marks: parseFloat(formData.negative_marks),
        total_questions: parseInt(formData.total_questions),
      };

      let response;
      if (editingSection) {
        // Update existing section
        response = await updateSectionAPI(editingSection.id, {
          name: formData.name,
          duration_minutes: parseInt(formData.duration_minutes),
          positive_marks: parseFloat(formData.positive_marks),
          negative_marks: parseFloat(formData.negative_marks),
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
          positive_marks: "",
          negative_marks: "",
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
      positive_marks: section.positive_marks || section.positiveMarks || "",
      negative_marks: section.negative_marks || section.negativeMarks || "",
      total_questions: section.total_questions || section.questions || "",
    });
  };

  const handleCancelEdit = () => {
    setEditingSection(null);
    setFormData({
      name: "",
      duration_minutes: "",
      positive_marks: "",
      negative_marks: "",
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
    const subject = sectionName.toLowerCase().includes('math') ? 'maths' : 
                    sectionName.toLowerCase().includes('phys') ? 'physics' : 
                    'chemistry';
    
    const templates = {
      physics: [
        {
          questionEng: "A particle moves with constant acceleration. If its initial velocity is \\(u\\) and final velocity is \\(v\\) after time \\(t\\), what is its acceleration?",
          optionAEng: "\\(\\frac{v - u}{t}\\)",
          optionBEng: "\\(\\frac{u - v}{t}\\)",
          optionCEng: "\\(v + u\\)",
          optionDEng: "\\(\\frac{v + u}{2}\\)",
          correctAnswer: "A",
          topic: "Kinematics",
          explanationEng: "Using the first equation of motion: \\(v = u + at\\), we get \\(a = \\frac{v - u}{t}\\)"
        },
        {
          questionEng: "What is the SI unit of electric current?",
          optionAEng: "Volt",
          optionBEng: "Ampere",
          optionCEng: "Ohm",
          optionDEng: "Watt",
          correctAnswer: "B",
          topic: "Current Electricity",
          explanationEng: "The SI unit of electric current is Ampere (A), named after André-Marie Ampère."
        },
        {
          questionEng: "A body of mass \\(m\\) is moving with velocity \\(v\\). What is its kinetic energy?",
          optionAEng: "\\(\\frac{1}{2}mv\\)",
          optionBEng: "\\(mv^2\\)",
          optionCEng: "\\(\\frac{1}{2}mv^2\\)",
          optionDEng: "\\(2mv^2\\)",
          correctAnswer: "C",
          topic: "Work Energy Power",
          explanationEng: "Kinetic energy is given by \\(KE = \\frac{1}{2}mv^2\\)"
        },
        {
          questionEng: "What is the dimensional formula of force?",
          optionAEng: "\\([MLT^{-1}]\\)",
          optionBEng: "\\([MLT^{-2}]\\)",
          optionCEng: "\\([ML^2T^{-2}]\\)",
          optionDEng: "\\([ML^2T^{-1}]\\)",
          correctAnswer: "B",
          topic: "Units and Dimensions",
          explanationEng: "Force = mass × acceleration, so \\([F] = [M][LT^{-2}] = [MLT^{-2}]\\)"
        },
        {
          questionEng: "According to Ohm's law, the relationship between voltage \\(V\\), current \\(I\\), and resistance \\(R\\) is:",
          optionAEng: "\\(V = IR\\)",
          optionBEng: "\\(V = \\frac{I}{R}\\)",
          optionCEng: "\\(I = VR\\)",
          optionDEng: "\\(R = VI\\)",
          correctAnswer: "A",
          topic: "Current Electricity",
          explanationEng: "Ohm's law states that \\(V = IR\\), where V is voltage, I is current, and R is resistance."
        }
      ],
      maths: [
        {
          questionEng: "What is the derivative of \\(\\sin(x)\\)?",
          optionAEng: "\\(\\cos(x)\\)",
          optionBEng: "\\(-\\cos(x)\\)",
          optionCEng: "\\(\\sin(x)\\)",
          optionDEng: "\\(-\\sin(x)\\)",
          correctAnswer: "A",
          topic: "Differentiation",
          explanationEng: "The derivative of \\(\\sin(x)\\) with respect to \\(x\\) is \\(\\cos(x)\\)"
        },
        {
          questionEng: "What is the value of \\(\\int x^2 dx\\)?",
          optionAEng: "\\(2x + C\\)",
          optionBEng: "\\(\\frac{x^3}{3} + C\\)",
          optionCEng: "\\(x^3 + C\\)",
          optionDEng: "\\(\\frac{x^2}{2} + C\\)",
          correctAnswer: "B",
          topic: "Integration",
          explanationEng: "Using the power rule: \\(\\int x^n dx = \\frac{x^{n+1}}{n+1} + C\\), we get \\(\\frac{x^3}{3} + C\\)"
        },
        {
          questionEng: "What is the sum of first \\(n\\) natural numbers?",
          optionAEng: "\\(\\frac{n(n+1)}{2}\\)",
          optionBEng: "\\(n(n+1)\\)",
          optionCEng: "\\(\\frac{n(n-1)}{2}\\)",
          optionDEng: "\\(n^2\\)",
          correctAnswer: "A",
          topic: "Sequences and Series",
          explanationEng: "The sum of first n natural numbers is \\(1 + 2 + 3 + ... + n = \\frac{n(n+1)}{2}\\)"
        },
        {
          questionEng: "If \\(\\log_a x = 2\\), what is \\(x\\)?",
          optionAEng: "\\(2a\\)",
          optionBEng: "\\(a^2\\)",
          optionCEng: "\\(a/2\\)",
          optionDEng: "\\(\\sqrt{a}\\)",
          correctAnswer: "B",
          topic: "Logarithms",
          explanationEng: "If \\(\\log_a x = 2\\), then \\(x = a^2\\)"
        },
        {
          questionEng: "What is the quadratic formula for \\(ax^2 + bx + c = 0\\)?",
          optionAEng: "\\(x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}\\)",
          optionBEng: "\\(x = \\frac{b \\pm \\sqrt{b^2 - 4ac}}{2a}\\)",
          optionCEng: "\\(x = \\frac{-b \\pm \\sqrt{b^2 + 4ac}}{2a}\\)",
          optionDEng: "\\(x = \\frac{-b}{2a}\\)",
          correctAnswer: "A",
          topic: "Quadratic Equations",
          explanationEng: "The quadratic formula is \\(x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}\\)"
        }
      ],
      chemistry: [
        {
          questionEng: "What is the chemical formula of water?",
          optionAEng: "\\(\\ce{H2O}\\)",
          optionBEng: "\\(\\ce{H2O2}\\)",
          optionCEng: "\\(\\ce{HO}\\)",
          optionDEng: "\\(\\ce{H3O}\\)",
          correctAnswer: "A",
          topic: "Basic Chemistry",
          explanationEng: "Water molecule consists of 2 hydrogen atoms and 1 oxygen atom: \\(\\ce{H2O}\\)"
        },
        {
          questionEng: "What is the pH of a neutral solution at 25°C?",
          optionAEng: "0",
          optionBEng: "7",
          optionCEng: "14",
          optionDEng: "1",
          correctAnswer: "B",
          topic: "Acids and Bases",
          explanationEng: "At 25°C, a neutral solution has a pH of 7, where \\([\\ce{H+}] = [\\ce{OH-}] = 10^{-7}\\) M"
        },
        {
          questionEng: "What is Avogadro's number?",
          optionAEng: "\\(6.022 \\times 10^{23}\\)",
          optionBEng: "\\(6.022 \\times 10^{22}\\)",
          optionCEng: "\\(3.011 \\times 10^{23}\\)",
          optionDEng: "\\(1.602 \\times 10^{-19}\\)",
          correctAnswer: "A",
          topic: "Mole Concept",
          explanationEng: "Avogadro's number is \\(6.022 \\times 10^{23}\\) particles per mole"
        },
        {
          questionEng: "Which of the following is a strong acid?",
          optionAEng: "\\(\\ce{CH3COOH}\\)",
          optionBEng: "\\(\\ce{HCl}\\)",
          optionCEng: "\\(\\ce{H2CO3}\\)",
          optionDEng: "\\(\\ce{NH3}\\)",
          correctAnswer: "B",
          topic: "Acids and Bases",
          explanationEng: "\\(\\ce{HCl}\\) (Hydrochloric acid) is a strong acid that dissociates completely in water"
        },
        {
          questionEng: "What is the molecular formula of glucose?",
          optionAEng: "\\(\\ce{C6H12O6}\\)",
          optionBEng: "\\(\\ce{C12H22O11}\\)",
          optionCEng: "\\(\\ce{C5H10O5}\\)",
          optionDEng: "\\(\\ce{C6H6O6}\\)",
          correctAnswer: "A",
          topic: "Organic Chemistry",
          explanationEng: "Glucose has the molecular formula \\(\\ce{C6H12O6}\\)"
        }
      ]
    };

    const subjectTemplates = templates[subject] || templates.maths;
    
    for (let i = 0; i < count; i++) {
      const template = subjectTemplates[i % subjectTemplates.length];
      const questionNumber = i + 1;
      
      questions.push({
        questionEng: `Q${questionNumber}: ${template.questionEng}`,
        optionAEng: template.optionAEng,
        optionBEng: template.optionBEng,
        optionCEng: template.optionCEng,
        optionDEng: template.optionDEng,
        questionHindi: `प्रश्न ${questionNumber}: ${template.questionEng}`,
        optionAHindi: template.optionAEng,
        optionBHindi: template.optionBEng,
        optionCHindi: template.optionCEng,
        optionDHindi: template.optionDEng,
        correctAnswer: template.correctAnswer,
        topic_name: template.topic,
        explanationEng: template.explanationEng,
        explanationHindi: template.explanationEng
      });
    }
    
    return questions;
  };

  // Handle adding 25 demo questions to a section
  const handleAdd25Questions = async (sectionId, sectionName) => {
    const result = await Swal.fire({
      title: 'Add 25 Demo Questions?',
      text: `This will add 25 demo questions to "${sectionName}" section. This may take a moment.`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#007bff',
      cancelButtonColor: '#6c757d',
      confirmButtonText: 'Yes, add them!',
      cancelButtonText: 'Cancel'
    });

    if (!result.isConfirmed) return;

    try {
      Swal.fire({
        title: 'Adding Questions...',
        html: 'Please wait while we add 25 questions...',
        allowOutsideClick: false,
        allowEscapeKey: false,
        allowEnterKey: false,
        showConfirmButton: false,
        didOpen: () => {
          Swal.showLoading();
        }
      });

      const questions = generateDemoQuestions(sectionName, 25);
      let questionsAdded = 0;
      let questionsFailed = 0;

      for (const question of questions) {
        const formData = new FormData();
        formData.append('section_id', sectionId);
        formData.append('question_en', question.questionEng);
        formData.append('option_a_en', question.optionAEng);
        formData.append('option_b_en', question.optionBEng);
        formData.append('option_c_en', question.optionCEng);
        formData.append('option_d_en', question.optionDEng);
        formData.append('question_hi', question.questionHindi);
        formData.append('option_a_hi', question.optionAHindi);
        formData.append('option_b_hi', question.optionBHindi);
        formData.append('option_c_hi', question.optionCHindi);
        formData.append('option_d_hi', question.optionDHindi);
        formData.append('correct_option', question.correctAnswer);
        formData.append('topic_name', question.topic_name);
        formData.append('explanation_en', question.explanationEng);
        formData.append('explanation_hi', question.explanationHindi);

        try {
          const response = await submitQuestionAPI(formData);
          if (response && response.success) {
            questionsAdded++;
          } else {
            questionsFailed++;
          }
          
          // Update progress every 5 questions
          if ((questionsAdded + questionsFailed) % 5 === 0) {
            Swal.update({
              html: `Adding questions... (${questionsAdded + questionsFailed}/25)`
            });
          }
        } catch (error) {
          console.error('Error adding question:', error);
          questionsFailed++;
        }
      }

      // Refresh sections to update question count
      const sectionsResponse = await fetchSectionsAPI(id);
      if (sectionsResponse && sectionsResponse.success) {
        const token = localStorage.getItem("authToken");
        const sectionsData = sectionsResponse.data || [];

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
              return {
                ...section,
                questions_added: 0,
              };
            }
          })
        );

        setSections(sectionsWithQuestionCount);
      }

      await Swal.fire({
        title: 'Success!',
        html: `Questions added successfully!<br><br>
               <strong>Added:</strong> ${questionsAdded}/25<br>
               ${questionsFailed > 0 ? `<strong>Failed:</strong> ${questionsFailed}` : ''}`,
        icon: questionsAdded > 0 ? 'success' : 'error',
        confirmButtonColor: '#28a745'
      });

    } catch (error) {
      console.error('Error adding questions:', error);
      await Swal.fire({
        title: 'Error!',
        text: error.message || 'Failed to add questions. Please try again.',
        icon: 'error',
        confirmButtonColor: '#dc3545'
      });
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

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="positive_marks">Positive Marks *</label>
                <input
                  type="number"
                  id="positive_marks"
                  name="positive_marks"
                  value={formData.positive_marks}
                  onChange={handleInputChange}
                  placeholder="4"
                  step="0.5"
                  min="0"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="negative_marks">Negative Marks *</label>
                <input
                  type="number"
                  id="negative_marks"
                  name="negative_marks"
                  value={formData.negative_marks}
                  onChange={handleInputChange}
                  placeholder="1"
                  step="0.5"
                  min="0"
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
                    <div className="detail-row">
                      <span className="label">Marking:</span>
                      <span className="value">
                        +{section.positive_marks || section.positiveMarks} / -
                        {section.negative_marks || section.negativeMarks}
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
