import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Swal from 'sweetalert2';
import { fetchTestSeriesAPI, deleteTestSeriesAPI, createTestSeriesAPI, createSectionAPI, submitQuestionAPI, fetchCoursesAPI } from "../../utils/api";
import "./TestSeriesList.css";

function TestSeriesList() {
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [testSeries, setTestSeries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Helper function to safely render values that might be objects
  const safeRender = (value, fallback = "N/A") => {
    if (value === null || value === undefined) return fallback;
    if (typeof value === "object") {
      if (Array.isArray(value)) return value.length;
      return fallback; // Don't render objects directly
    }
    return value;
  };

  // Date formatting utility
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return "N/A";
      
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (error) {
      return "N/A";
    }
  };

  // Fetch test series from API
  useEffect(() => {
    const fetchTestSeries = async () => {
      try {
        setLoading(true);
        setError("");
        const response = await fetchTestSeriesAPI();
        if (response && response.success) {
          console.log("Test series data:", response.data); // Debug log to see data structure
          setTestSeries(response.data || []);
        } else {
          setError(response?.message || "Failed to fetch test series");
        }
      } catch (error) {
        console.error("Error fetching test series:", error);
        setError("Network error. Please check your connection and try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchTestSeries();
  }, []);

  const filteredTests = testSeries.filter((test) => {
    const matchesFilter =
      filter === "all" ||
      test.type === filter ||
      test.visibility === filter ||
      (filter === "published" && (test.status === "published" || test.visibility === "published")) ||
      (filter === "draft" && (test.status === "draft" || test.visibility === "draft"));

    const matchesSearch =
      (test.title || test.name || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (test.description || "").toLowerCase().includes(searchTerm.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const handleDelete = async (id, title) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: `You are about to delete "${title || 'this test series'}". This action cannot be undone!`,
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
          text: 'Please wait while we delete the test series.',
          icon: 'info',
          allowOutsideClick: false,
          allowEscapeKey: false,
          allowEnterKey: false,
          showConfirmButton: false,
          didOpen: () => {
            Swal.showLoading();
          }
        });

        const response = await deleteTestSeriesAPI(id);
        
        if (response && response.success) {
          // Remove from local state to update UI immediately
          setTestSeries(testSeries.filter(test => test.id !== id));
          
          // Show success message
          await Swal.fire({
            title: 'Deleted!',
            text: 'Test series has been deleted successfully.',
            icon: 'success',
            confirmButtonColor: '#28a745',
            timer: 3000,
            timerProgressBar: true
          });
        } else {
          throw new Error(response?.message || 'Failed to delete test series');
        }
        
      } catch (error) {
        console.error('Error deleting test series:', error);
        await Swal.fire({
          title: 'Error!',
          text: error.message || 'Failed to delete the test series. Please try again.',
          icon: 'error',
          confirmButtonColor: '#dc3545'
        });
      }
    }
  };

  const handleDelete = async (id, title) => {
    const questions = [];
    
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

  // Create demo test series
  const handleCreateDemoTestSeries = async () => {
    const result = await Swal.fire({
      title: 'Create Demo Test Series?',
      text: 'This will create a complete test series with 3 sections (Physics, Maths, Chemistry) containing 25 questions each. This may take a few moments.',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#007bff',
      cancelButtonColor: '#6c757d',
      confirmButtonText: 'Yes, create it!',
      cancelButtonText: 'Cancel'
    });

    if (!result.isConfirmed) return;

    try {
      // Show progress
      Swal.fire({
        title: 'Creating Demo Test Series...',
        html: 'Step 1 of 4: Creating test series...',
        allowOutsideClick: false,
        allowEscapeKey: false,
        allowEnterKey: false,
        showConfirmButton: false,
        didOpen: () => {
          Swal.showLoading();
        }
      });

      // Fetch courses first
      const coursesResponse = await fetchCoursesAPI();
      if (!coursesResponse || !coursesResponse.success || !coursesResponse.data || coursesResponse.data.length === 0) {
        throw new Error('No courses available. Please create a course first.');
      }

      const firstCourse = coursesResponse.data[0];

      // Step 1: Create Test Series
      const testSeriesData = {
        title: `Demo Test Series - ${new Date().toLocaleString()}`,
        description: 'This is a demo test series for testing purposes with Physics, Maths, and Chemistry sections.',
        course: firstCourse._id || firstCourse.id,
        type: 'free',
        visibility: 'draft'
      };

      const testSeriesResponse = await createTestSeriesAPI(testSeriesData);
      if (!testSeriesResponse || !testSeriesResponse.success) {
        throw new Error(testSeriesResponse?.message || 'Failed to create test series');
      }

      const testSeriesId = testSeriesResponse.data.id || testSeriesResponse.data._id;

      // Step 2: Create Sections
      Swal.update({
        html: 'Step 2 of 4: Creating sections...'
      });

      const sections = [
        { name: 'Physics', duration: 5, positiveMarks: 4, negativeMarks: 1, questions: 25 },
        { name: 'Mathematics', duration: 5, positiveMarks: 4, negativeMarks: 1, questions: 25 },
        { name: 'Chemistry', duration: 5, positiveMarks: 4, negativeMarks: 1, questions: 25 }
      ];

      const createdSections = [];
      for (const section of sections) {
        const sectionData = {
          test_series_id: testSeriesId,
          name: section.name,
          duration_minutes: section.duration,
          positive_marks: section.positiveMarks,
          negative_marks: section.negativeMarks,
          total_questions: section.questions
        };

        const sectionResponse = await createSectionAPI(sectionData);
        if (sectionResponse && sectionResponse.success) {
          createdSections.push({
            id: sectionResponse.data.id || sectionResponse.data._id,
            name: section.name,
            count: section.questions
          });
        }
      }

      // Step 3: Create Questions for each section
      Swal.update({
        html: 'Step 3 of 4: Adding questions...'
      });

      let totalQuestionsAdded = 0;
      for (const section of createdSections) {
        const subjectKey = section.name.toLowerCase().includes('math') ? 'maths' : 
                          section.name.toLowerCase().includes('phys') ? 'physics' : 
                          'chemistry';
        
        const questions = generateDemoQuestions(subjectKey, section.count);
        
        for (const question of questions) {
          const formData = new FormData();
          formData.append('section_id', section.id);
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
            await submitQuestionAPI(formData);
            totalQuestionsAdded++;
            
            // Update progress
            if (totalQuestionsAdded % 10 === 0) {
              Swal.update({
                html: `Step 3 of 4: Adding questions... (${totalQuestionsAdded}/75)`
              });
            }
          } catch (error) {
            console.error('Error adding question:', error);
          }
        }
      }

      // Step 4: Complete
      Swal.update({
        html: 'Step 4 of 4: Finalizing...'
      });

      // Refresh test series list
      const response = await fetchTestSeriesAPI();
      if (response && response.success) {
        setTestSeries(response.data || []);
      }

      await Swal.fire({
        title: 'Success!',
        html: `Demo test series created successfully!<br><br>
               <strong>Sections:</strong> 3<br>
               <strong>Questions Added:</strong> ${totalQuestionsAdded}/75<br><br>
               You can now manage this test series from the list.`,
        icon: 'success',
        confirmButtonColor: '#28a745',
        timer: 5000,
        timerProgressBar: true
      });

    } catch (error) {
      console.error('Error creating demo test series:', error);
      await Swal.fire({
        title: 'Error!',
        text: error.message || 'Failed to create demo test series. Please try again.',
        icon: 'error',
        confirmButtonColor: '#dc3545'
      });
    }
  };

  return (
    <div className="test-series-list">
      <div className="page-header">
        <div>
          <h2>Test Series Management</h2>
          <p>Create and manage your test series</p>
        </div>
        <Link to="/admin/test-series/create" className="btn-primary">
          + Create New Test Series
        </Link>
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

      {loading ? (
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <p>Loading test series...</p>
        </div>
      ) : (
        <>
          <div className="filters-section">
            <div className="search-box">
              <input
                type="text"
                placeholder="Search test series..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="filter-buttons">
              <button
                className={`filter-btn ${filter === "all" ? "active" : ""}`}
                onClick={() => setFilter("all")}
              >
                All
              </button>
              <button
                className={`filter-btn ${filter === "published" ? "active" : ""}`}
                onClick={() => setFilter("published")}
              >
                Published
              </button>
              <button
                className={`filter-btn ${filter === "draft" ? "active" : ""}`}
                onClick={() => setFilter("draft")}
              >
                Draft
              </button>
              <button
                className={`filter-btn ${filter === "free" ? "active" : ""}`}
                onClick={() => setFilter("free")}
              >
                Free
              </button>
              <button
                className={`filter-btn ${filter === "premium" ? "active" : ""}`}
                onClick={() => setFilter("premium")}
              >
                Premium
              </button>
            </div>
          </div>

          <div className="test-series-grid">
        {filteredTests.map((test) => (
          <div key={test.id} className="test-card">
            <div className="test-card-header">
              <h3>{safeRender(test.title || test.name, "Untitled Test Series")}</h3>
              <div className="badges">
                <span className={`badge badge-${test.type}`}>
                  {test.type === "premium" ? "💎 Premium" : "🆓 Free"}
                </span>
                <span className={`badge badge-${test.visibility || test.status}`}>
                  {(test.visibility === "published" || test.status === "published") ? 
                    <><i className="bi bi-check-circle"></i> Published</> : 
                    <><i className="bi bi-journal-text"></i> Draft</>}
                </span>
              </div>
            </div>

            <p className="test-description">{safeRender(test.description, "No description available")}</p>

            <div className="test-stats">
              <div className="stat">
                <span className="stat-label">Sections</span>
                <span className="stat-value">{safeRender(test.sections, 0)}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Questions</span>
                <span className="stat-value">{safeRender(test.questions, 0)}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Created</span>
                <span className="stat-value">{formatDate(test.created_at || test.createdAt)}</span>
              </div>
            </div>

            <div className="test-actions">
              <Link
                to={`/admin/test-series/${test.id}/edit`}
                className="btn-secondary"
              >
                Edit
              </Link>
              <Link
                to={`/admin/test-series/${test.id}/sections`}
                className="btn-secondary"
              >
                Manage Sections
              </Link>
              <button
                onClick={() => handleDelete(test.id, test.title || test.name)}
                className="btn-danger"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

          {filteredTests.length === 0 && !loading && (
            <div className="empty-state">
              <p>No test series found</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default TestSeriesList;
