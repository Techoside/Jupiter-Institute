import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useMathJax } from "../../hooks/useMathJax";
import { MathJaxContainer } from "../../components/MathJax";
import MathToolbar from "../../components/MathToolbar";
import ChemistryToolbar from "../../components/ChemistryToolbar";
import { showError, showSuccess, showWarning, showInfo } from "../../utils/sweetAlert";
import "./AddQuestion.css";
import "../../styles/MathJax.css";
import "../../styles/ChemistryToolbar.css";

function AddQuestion() {
  const navigate = useNavigate();
  const { seriesId, sectionId } = useParams();

  const [currentLanguage, setCurrentLanguage] = useState("english");
  const [previewMode, setPreviewMode] = useState(false);
  const [activeTextarea, setActiveTextarea] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [sectionName, setSectionName] = useState("");
  const [activeToolbar, setActiveToolbar] = useState("math"); // 'math' or 'chemistry'
  const { mathJaxLoaded, mathJaxError, typesetMath } = useMathJax();

  const [formData, setFormData] = useState({
    // English fields
    questionEng: "",
    optionAEng: "",
    optionBEng: "",
    optionCEng: "",
    optionDEng: "",
    explanationEng: "",

    // Hindi fields
    questionHindi: "",
    optionAHindi: "",
    optionBHindi: "",
    optionCHindi: "",
    optionDHindi: "",
    explanationHindi: "",

    // Common fields
    correctAnswer: "A",
    topic_name: "",
    questionImage: null,
    imagePreview: null,
  });

  const [errors, setErrors] = useState({});

  const fillDemoData = () => {
    setFormData({
      // English fields
      questionEng:
        "Find the definite integral \\(\\int_0^{\\pi} x \\sin(x) \\, dx\\) using integration by parts.",
      optionAEng: "\\(\\pi - 2\\)",
      optionBEng: "\\(\\pi\\)",
      optionCEng: "\\(\\pi + 2\\)",
      optionDEng: "\\(2\\pi - 1\\)",
      explanationEng:
        "Using integration by parts with \\(u = x\\) and \\(dv = \\sin(x)dx\\), we get \\(du = dx\\) and \\(v = -\\cos(x)\\). Applying the formula: \\[\\int_0^{\\pi} x \\sin(x) \\, dx = [-x\\cos(x)]_0^{\\pi} + \\int_0^{\\pi} \\cos(x) \\, dx\\] \\[= [-\\pi \\cos(\\pi) - 0] + [\\sin(x)]_0^{\\pi} = \\pi + 0 = \\pi\\]",

      // Hindi fields
      questionHindi:
        "भागों द्वारा समाकलन का उपयोग करके निश्चित समाकलन \\(\\int_0^{\\pi} x \\sin(x) \\, dx\\) ज्ञात करें।",
      optionAHindi: "\\(\\pi - 2\\)",
      optionBHindi: "\\(\\pi\\)",
      optionCHindi: "\\(\\pi + 2\\)",
      optionDHindi: "\\(2\\pi - 1\\)",
      explanationHindi:
        "भागों द्वारा समाकलन का उपयोग करते हुए \\(u = x\\) और \\(dv = \\sin(x)dx\\) के साथ, हमें \\(du = dx\\) और \\(v = -\\cos(x)\\) मिलता है।",

      // Common fields
      correctAnswer: "B",
      topic_name: "Integration by Parts",
      questionImage: null,
      imagePreview: null,
    });
    setErrors({});
    showInfo(
      "Demo data filled! You can now preview or submit this complex mathematics question."
    );
  };

  const fillChemistryDemo = () => {
    setFormData({
      // English fields
      questionEng:
        "What is the pH of a solution when \\(\\ce{HCl}\\) at concentration \\(1 \\times 10^{-3}\\) M is completely dissociated?",
      optionAEng: "pH = 2",
      optionBEng: "pH = 3",
      optionCEng: "pH = 4",
      optionDEng: "pH = 5",
      explanationEng:
        "Since \\(\\ce{HCl}\\) is a strong acid, it dissociates completely: \\[\\ce{HCl -> H+ + Cl-}\\] The concentration of \\(\\ce{H+}\\) ions is \\(1 \\times 10^{-3}\\) M. Using the pH formula: \\[\\text{pH} = -\\log[\\ce{H+}] = -\\log(10^{-3}) = 3\\] Therefore, the pH of the solution is 3.",

      // Hindi fields
      questionHindi:
        "जब \\(\\ce{HCl}\\) की सांद्रता \\(1 \\times 10^{-3}\\) M पर पूर्ण रूप से विघटित होती है, तो विलयन का pH क्या है?",
      optionAHindi: "pH = 2",
      optionBHindi: "pH = 3",
      optionCHindi: "pH = 4",
      optionDHindi: "pH = 5",
      explanationHindi:
        "चूंकि \\(\\ce{HCl}\\) एक प्रबल अम्ल है, यह पूर्ण रूप से विघटित होता है: \\[\\ce{HCl -> H+ + Cl-}\\] \\(\\ce{H+}\\) आयनों की सांद्रता \\(1 \\times 10^{-3}\\) M है। pH सूत्र का उपयोग करते हुए: \\[\\text{pH} = -\\log[\\ce{H+}] = -\\log(10^{-3}) = 3\\] इसलिए, विलयन का pH 3 है।",

      // Common fields
      correctAnswer: "B",
      topic_name: "Acids and pH",
      questionImage: null,
      imagePreview: null,
    });
    setErrors({});
    setActiveToolbar("chemistry"); // Switch to chemistry toolbar
    showInfo(
      "Chemistry demo data filled! You can now preview or submit this chemistry question."
    );
  };

  const [questions, setQuestions] = useState([]);

  // Fetch section details and questions
  useEffect(() => {
    const fetchSectionData = async () => {
      try {
        setIsLoading(true);
        const token = localStorage.getItem("authToken");

        if (!token) {
          throw new Error("No authentication token found");
        }

        // Fetch section details
        const sectionResponse = await fetch(
          `https://api.jupiterinstitution.com/api/sections/${sectionId}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        const sectionData = await sectionResponse.json();
        if (sectionResponse.ok && sectionData.success) {
          setSectionName(sectionData.data?.name || "");

          // Auto-select chemistry toolbar if section name contains "chemistry" (case-insensitive)
          const name = (sectionData.data?.name || "").toLowerCase();
          if (name.includes("chemistry") || name.includes("रसायन")) {
            setActiveToolbar("chemistry");
          }
        }

        // Fetch questions
        const questionsResponse = await fetch(
          `https://api.jupiterinstitution.com/api/questions/section/${sectionId}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        const questionsData = await questionsResponse.json();

        if (questionsResponse.ok && questionsData.success) {
          setQuestions(questionsData.data || []);
        } else {
          throw new Error(
            questionsData?.message ||
              `HTTP ${questionsResponse.status}: Failed to fetch questions`
          );
        }
      } catch (error) {
        console.error("Error fetching section data:", error);
        showError(`Error fetching section data: ${error.message}`);
      } finally {
        setIsLoading(false);
      }
    };

    if (sectionId) {
      fetchSectionData();
    }
  }, [sectionId]);

  // Retypeset math when preview mode changes or form data changes
  useEffect(() => {
    if (previewMode && mathJaxLoaded && window.MathJax) {
      // Small delay to ensure DOM is ready
      const timer = setTimeout(() => {
        const previewSection = document.querySelector(".preview-section");
        if (previewSection) {
          console.log("Attempting to typeset MathJax in preview...");
          // Clear any previous typesetting
          if (window.MathJax.typesetClear) {
            window.MathJax.typesetClear([previewSection]);
          }
          // Typeset the content
          if (typesetMath) {
            typesetMath(previewSection)
              .then(() => {
                console.log("MathJax typesetting completed successfully");
              })
              .catch((error) => {
                console.error("Failed to typeset preview:", error);
              });
          } else if (window.MathJax.typesetPromise) {
            window.MathJax.typesetPromise([previewSection])
              .then(() => {
                console.log("MathJax typesetting completed successfully");
              })
              .catch((error) => {
                console.error("Failed to typeset preview:", error);
              });
          }
        }
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [
    previewMode,
    mathJaxLoaded,
    typesetMath,
    currentLanguage,
    formData.questionEng,
    formData.questionHindi,
    formData.optionAEng,
    formData.optionBEng,
    formData.optionCEng,
    formData.optionDEng,
    formData.optionAHindi,
    formData.optionBHindi,
    formData.optionCHindi,
    formData.optionDHindi,
    formData.explanationEng,
    formData.explanationHindi,
  ]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    // Clear error for this field
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: null,
      });
    }
  };

  const handleTextareaFocus = (e) => {
    setActiveTextarea(e.target);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({
          ...formData,
          questionImage: file,
          imagePreview: reader.result,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setFormData({
      ...formData,
      questionImage: null,
      imagePreview: null,
    });
  };

  const validateForm = () => {
    const newErrors = {};

    // English validation
    if (!formData.questionEng.trim()) {
      newErrors.questionEng = "English question text is required";
    }
    if (!formData.optionAEng.trim()) {
      newErrors.optionAEng = "English Option A is required";
    }
    if (!formData.optionBEng.trim()) {
      newErrors.optionBEng = "English Option B is required";
    }
    if (!formData.optionCEng.trim()) {
      newErrors.optionCEng = "English Option C is required";
    }
    if (!formData.optionDEng.trim()) {
      newErrors.optionDEng = "English Option D is required";
    }

    // Hindi validation
    if (!formData.questionHindi.trim()) {
      newErrors.questionHindi = "Hindi question text is required";
    }
    if (!formData.optionAHindi.trim()) {
      newErrors.optionAHindi = "Hindi Option A is required";
    }
    if (!formData.optionBHindi.trim()) {
      newErrors.optionBHindi = "Hindi Option B is required";
    }
    if (!formData.optionCHindi.trim()) {
      newErrors.optionCHindi = "Hindi Option C is required";
    }
    if (!formData.optionDHindi.trim()) {
      newErrors.optionDHindi = "Hindi Option D is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e, action = "save") => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Create FormData for file upload
      const formDataToSend = new FormData();

      // Add required fields according to API specification
      formDataToSend.append("section_id", sectionId); // Using sectionId from URL params

      // Optional topic name
      if (formData.topic_name.trim()) {
        formDataToSend.append("topic_name", formData.topic_name);
      }

      // English question and options
      formDataToSend.append("question_en", formData.questionEng);
      formDataToSend.append("option_a_en", formData.optionAEng);
      formDataToSend.append("option_b_en", formData.optionBEng);
      formDataToSend.append("option_c_en", formData.optionCEng);
      formDataToSend.append("option_d_en", formData.optionDEng);

      // Hindi question and options
      formDataToSend.append("question_hi", formData.questionHindi);
      formDataToSend.append("option_a_hi", formData.optionAHindi);
      formDataToSend.append("option_b_hi", formData.optionBHindi);
      formDataToSend.append("option_c_hi", formData.optionCHindi);
      formDataToSend.append("option_d_hi", formData.optionDHindi);

      // Correct answer
      formDataToSend.append("correct_option", formData.correctAnswer);

      // Optional explanations
      if (formData.explanationEng.trim()) {
        formDataToSend.append("explanation_en", formData.explanationEng);
      }
      if (formData.explanationHindi.trim()) {
        formDataToSend.append("explanation_hi", formData.explanationHindi);
      }

      // Optional image
      if (formData.questionImage) {
        formDataToSend.append("image", formData.questionImage);
      }

      // Submit to API with proper FormData handling
      const token = localStorage.getItem("authToken");
      const response = await fetch(
        "https://api.jupiterinstitution.com/api/questions",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            // Don't set Content-Type for FormData, let browser set it with boundary
          },
          body: formDataToSend,
        }
      );

      const data = await response.json();

      if (response.ok && data.success) {
        // Refetch questions to update the count
        const updatedResponse = await fetch(
          `https://api.jupiterinstitution.com/api/questions/section/${sectionId}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        const updatedData = await updatedResponse.json();
        if (updatedResponse.ok && updatedData.success) {
          setQuestions(updatedData.data || []);
        }

        if (action === "saveAndNext") {
          // Reset form for next question
          setFormData({
            questionEng: "",
            optionAEng: "",
            optionBEng: "",
            optionCEng: "",
            optionDEng: "",
            explanationEng: "",
            questionHindi: "",
            optionAHindi: "",
            optionBHindi: "",
            optionCHindi: "",
            optionDHindi: "",
            explanationHindi: "",
            correctAnswer: "A",
            topic_name: "",
            questionImage: null,
            imagePreview: null,
          });
          setErrors({});
          showSuccess(
            `Question saved successfully! Total questions in section: ${
              (updatedData.data || []).length
            }. You can now add the next question.`
          );
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          showSuccess(
            `Question saved successfully! Total questions in section: ${
              (updatedData.data || []).length
            }`
          );
        }
      } else {
        throw new Error(
          data?.message || `HTTP ${response.status}: Failed to save question`
        );
      }
    } catch (error) {
      showError(`Error saving question: ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const insertMathSymbol = (symbol) => {
    const activeField = activeTextarea || document.activeElement;
    if (activeField && activeField.tagName === "TEXTAREA") {
      const start = activeField.selectionStart;
      const end = activeField.selectionEnd;
      const fieldName = activeField.name;
      const currentValue = formData[fieldName] || "";

      const newValue =
        currentValue.substring(0, start) + symbol + currentValue.substring(end);

      setFormData({
        ...formData,
        [fieldName]: newValue,
      });

      // Set cursor position after inserted symbol
      setTimeout(() => {
        activeField.focus();
        const cursorPos = start + symbol.length;
        activeField.setSelectionRange(cursorPos, cursorPos);
      }, 10);
    } else {
      showWarning(
        "Please click on a question or option text field first, then click the math symbol."
      );
    }
  };

  const wrapWithMath = (type) => {
    const activeField = activeTextarea || document.activeElement;
    if (activeField && activeField.tagName === "TEXTAREA") {
      const start = activeField.selectionStart;
      const end = activeField.selectionEnd;
      const fieldName = activeField.name;
      const currentValue = formData[fieldName] || "";
      const selectedText = currentValue.substring(start, end);

      let wrappedText;
      if (type === "inline") {
        wrappedText = `\\(${selectedText}\\)`;
      } else {
        wrappedText = `$$${selectedText}$$`;
      }

      const newValue =
        currentValue.substring(0, start) +
        wrappedText +
        currentValue.substring(end);

      setFormData({
        ...formData,
        [fieldName]: newValue,
      });

      // Set cursor position after wrapped text
      setTimeout(() => {
        activeField.focus();
        const cursorPos = start + wrappedText.length;
        activeField.setSelectionRange(cursorPos, cursorPos);
      }, 10);
    } else {
      showWarning("Please select text in a text field first.");
    }
  };

  return (
    <div className="add-question">
      <div className="page-header">
        <div>
          <h2>Add Question</h2>
          <p>Create bilingual questions with mathematical equations</p>
          {sectionName && (
            <p
              style={{ color: "#667eea", fontWeight: "500", marginTop: "5px" }}
            >
              Section: {sectionName}
            </p>
          )}
          {isLoading && <small>Loading existing questions...</small>}
          {!isLoading && questions.length > 0 && (
            <small>
              {questions.length} question(s) already added to this section
            </small>
          )}
        </div>
        <div className="header-actions">
          <button type="button" className="btn-demo" onClick={fillDemoData}>
            🧮 Fill Math Demo
          </button>
          <button
            type="button"
            className="btn-demo btn-chemistry"
            onClick={fillChemistryDemo}
          >
            🧪 Fill Chemistry Demo
          </button>
          <button
            className="btn-secondary"
            onClick={() =>
              navigate(`/admin/test-series/${seriesId}/add-section`)
            }
          >
            ← Back to Sections
          </button>
        </div>
      </div>

      <div className="question-form-container">
        <div className="language-toggle">
          <button
            className={`lang-btn ${
              currentLanguage === "english" ? "active" : ""
            }`}
            onClick={() => setCurrentLanguage("english")}
          >
            English
          </button>
          <button
            className={`lang-btn ${
              currentLanguage === "hindi" ? "active" : ""
            }`}
            onClick={() => setCurrentLanguage("hindi")}
          >
            हिंदी (Hindi)
          </button>
          <button
            className={`preview-btn ${previewMode ? "active" : ""}`}
            onClick={() => setPreviewMode(!previewMode)}
          >
            {previewMode ? "📝 Edit Mode" : "👁️ Preview Mode"}
          </button>
          {mathJaxLoaded && (
            <span className="mathjax-status">✓ MathJax Ready</span>
          )}
        </div>

        <div className="math-toolbar-wrapper">
          <div className="toolbar-header">
            <h4>📐 Math Editor Toolbar</h4>
            <div className="toolbar-actions">
              <button
                type="button"
                className="wrap-btn"
                onClick={() => wrapWithMath("inline")}
                title="Wrap selected text with inline math \\\\( \\\\)"
              >
                Inline Math
              </button>
              <button
                type="button"
                className="wrap-btn"
                onClick={() => wrapWithMath("display")}
                title="Wrap selected text with display math $$ $$"
              >
                Display Math
              </button>
            </div>
          </div>
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            {!mathJaxLoaded && !mathJaxError && (
              <div className="mathjax-loading">
                <span>⏳ Loading MathJax...</span>
              </div>
            )}
            {mathJaxError && (
              <div className="mathjax-error">
                <span>❌ MathJax Error: {mathJaxError}</span>
              </div>
            )}
            {mathJaxLoaded && (
              <div className="mathjax-status">
                <span
                  style={{
                    color: "#28a745",
                    fontSize: "14px",
                    fontWeight: "500",
                  }}
                >
                  ✅ MathJax Ready
                </span>
              </div>
            )}
          </div>
          <p className="toolbar-help">
            <strong>
              <i className="bi bi-lightbulb"></i> Workflow:
            </strong>{" "}
            1. Click a text field → 2. Insert symbols → 3. Select all the
            math/chemistry text → 4. Click "Inline Math" or "Display Math"
            button above to wrap it with \( \) or $$ $$.
          </p>

          <div className="toolbar-selector">
            <button
              type="button"
              className={`toolbar-tab ${
                activeToolbar === "math" ? "active" : ""
              }`}
              onClick={() => setActiveToolbar("math")}
            >
              📐 Math Symbols
            </button>
            <button
              type="button"
              className={`toolbar-tab ${
                activeToolbar === "chemistry" ? "active" : ""
              }`}
              onClick={() => setActiveToolbar("chemistry")}
            >
              🧪 Chemistry Symbols
            </button>
          </div>

          {activeToolbar === "math" ? (
            <MathToolbar onInsert={insertMathSymbol} />
          ) : (
            <ChemistryToolbar onInsert={insertMathSymbol} />
          )}
        </div>

        <form onSubmit={(e) => handleSubmit(e, "save")}>
          {!previewMode ? (
            <>
              {/* English Fields */}
              {currentLanguage === "english" && (
                <div className="form-section">
                  <h3>English Version</h3>

                  <div className="form-group">
                    <label>Question Text *</label>
                    <textarea
                      name="questionEng"
                      value={formData.questionEng}
                      onChange={handleChange}
                      onFocus={handleTextareaFocus}
                      placeholder="Enter question. Use \\\\( \\\\) for inline math: \\\\(x^2 + 5x + 6\\\\) or $$ $$ for display math"
                      rows="4"
                      required
                      className={errors.questionEng ? "error" : ""}
                    />
                    {errors.questionEng && (
                      <span className="error-message">
                        {errors.questionEng}
                      </span>
                    )}
                    <small className="help-text">
                      Example: Find the value of \\\\(x\\\\) if \\\\(x^2 - 5x +
                      6 = 0\\\\)
                    </small>
                  </div>

                  <div className="options-grid">
                    <div className="form-group">
                      <label>Option A *</label>
                      <textarea
                        name="optionAEng"
                        value={formData.optionAEng}
                        onChange={handleChange}
                        onFocus={handleTextareaFocus}
                        placeholder="Option A (supports math: \\\\(x = 2\\\\))"
                        rows="2"
                        required
                        className={errors.optionAEng ? "error" : ""}
                      />
                      {errors.optionAEng && (
                        <span className="error-message">
                          {errors.optionAEng}
                        </span>
                      )}
                    </div>

                    <div className="form-group">
                      <label>Option B *</label>
                      <textarea
                        name="optionBEng"
                        value={formData.optionBEng}
                        onChange={handleChange}
                        onFocus={handleTextareaFocus}
                        placeholder="Option B"
                        rows="2"
                        required
                        className={errors.optionBEng ? "error" : ""}
                      />
                      {errors.optionBEng && (
                        <span className="error-message">
                          {errors.optionBEng}
                        </span>
                      )}
                    </div>

                    <div className="form-group">
                      <label>Option C *</label>
                      <textarea
                        name="optionCEng"
                        value={formData.optionCEng}
                        onChange={handleChange}
                        onFocus={handleTextareaFocus}
                        placeholder="Option C"
                        rows="2"
                        required
                        className={errors.optionCEng ? "error" : ""}
                      />
                      {errors.optionCEng && (
                        <span className="error-message">
                          {errors.optionCEng}
                        </span>
                      )}
                    </div>

                    <div className="form-group">
                      <label>Option D *</label>
                      <textarea
                        name="optionDEng"
                        value={formData.optionDEng}
                        onChange={handleChange}
                        onFocus={handleTextareaFocus}
                        placeholder="Option D"
                        rows="2"
                        required
                        className={errors.optionDEng ? "error" : ""}
                      />
                      {errors.optionDEng && (
                        <span className="error-message">
                          {errors.optionDEng}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Explanation (Optional)</label>
                    <textarea
                      name="explanationEng"
                      value={formData.explanationEng}
                      onChange={handleChange}
                      onFocus={handleTextareaFocus}
                      placeholder="Explain the solution with math: \\\\(x = \\\\frac{-b \\\\pm \\\\sqrt{b^2 - 4ac}}{2a}\\\\)"
                      rows="3"
                    />
                    <small className="help-text">
                      Provide a detailed explanation of the solution
                    </small>
                  </div>
                </div>
              )}

              {/* Hindi Fields */}
              {currentLanguage === "hindi" && (
                <div className="form-section">
                  <h3>Hindi Version</h3>

                  <div className="form-group">
                    <label>Question Text (Hindi)</label>
                    <textarea
                      name="questionHindi"
                      value={formData.questionHindi}
                      onChange={handleChange}
                      onFocus={handleTextareaFocus}
                      placeholder="हिंदी में प्रश्न दर्ज करें। गणित के लिए \\\\( \\\\) का उपयोग करें"
                      rows="4"
                    />
                    <small className="help-text">
                      Hindi translation of the question
                    </small>
                  </div>

                  <div className="options-grid">
                    <div className="form-group">
                      <label>विकल्प A</label>
                      <textarea
                        name="optionAHindi"
                        value={formData.optionAHindi}
                        onChange={handleChange}
                        onFocus={handleTextareaFocus}
                        placeholder="विकल्प A"
                        rows="2"
                      />
                    </div>

                    <div className="form-group">
                      <label>विकल्प B</label>
                      <textarea
                        name="optionBHindi"
                        value={formData.optionBHindi}
                        onChange={handleChange}
                        onFocus={handleTextareaFocus}
                        placeholder="विकल्प B"
                        rows="2"
                      />
                    </div>

                    <div className="form-group">
                      <label>विकल्प C</label>
                      <textarea
                        name="optionCHindi"
                        value={formData.optionCHindi}
                        onChange={handleChange}
                        onFocus={handleTextareaFocus}
                        placeholder="विकल्प C"
                        rows="2"
                      />
                    </div>

                    <div className="form-group">
                      <label>विकल्प D</label>
                      <textarea
                        name="optionDHindi"
                        value={formData.optionDHindi}
                        onChange={handleChange}
                        onFocus={handleTextareaFocus}
                        placeholder="विकल्प D"
                        rows="2"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>व्याख्या (वैकल्पिक)</label>
                    <textarea
                      name="explanationHindi"
                      value={formData.explanationHindi}
                      onChange={handleChange}
                      onFocus={handleTextareaFocus}
                      placeholder="समाधान की व्याख्या करें"
                      rows="3"
                    />
                    <small className="help-text">
                      Detailed explanation in Hindi
                    </small>
                  </div>
                </div>
              )}

              {/* Common Fields */}
              <div className="form-section">
                <h3>Question Settings</h3>

                <div className="form-group">
                  <label>Topic Name</label>
                  <input
                    type="text"
                    name="topic_name"
                    value={formData.topic_name}
                    onChange={handleChange}
                    placeholder="Enter topic name (e.g., Algebra, Geometry, etc.)"
                  />
                  <small className="help-text">
                    Optional: Specify the topic or subject area for this
                    question
                  </small>
                </div>

                <div className="form-group">
                  <label>Correct Answer *</label>
                  <select
                    name="correctAnswer"
                    value={formData.correctAnswer}
                    onChange={handleChange}
                    required
                  >
                    <option value="A">Option A</option>
                    <option value="B">Option B</option>
                    <option value="C">Option C</option>
                    <option value="D">Option D</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Question Image (Optional)</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                  />
                  {formData.imagePreview && (
                    <div className="image-preview">
                      <img src={formData.imagePreview} alt="Question" />
                      <button type="button" onClick={removeImage}>
                        Remove Image
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="preview-section">
              <h3>
                Question Preview ({" "}
                {currentLanguage === "english" ? "English" : "Hindi"})
              </h3>

              <MathJaxContainer className="question-preview">
                <div className="preview-question">
                  <h4>Question:</h4>
                  <div className="math-content">
                    {currentLanguage === "english"
                      ? formData.questionEng
                      : formData.questionHindi || "No question added"}
                  </div>
                </div>

                {formData.imagePreview && (
                  <div className="preview-image">
                    <img src={formData.imagePreview} alt="Question" />
                  </div>
                )}

                <div className="preview-options">
                  <h4>Options:</h4>
                  <div className="option-item">
                    <span className="option-label">A.</span>
                    <div className="math-content">
                      {currentLanguage === "english"
                        ? formData.optionAEng
                        : formData.optionAHindi || "No Hindi option"}
                    </div>
                  </div>
                  <div className="option-item">
                    <span className="option-label">B.</span>
                    <div className="math-content">
                      {currentLanguage === "english"
                        ? formData.optionBEng
                        : formData.optionBHindi || "No Hindi option"}
                    </div>
                  </div>
                  <div className="option-item">
                    <span className="option-label">C.</span>
                    <div className="math-content">
                      {currentLanguage === "english"
                        ? formData.optionCEng
                        : formData.optionCHindi || "No Hindi option"}
                    </div>
                  </div>
                  <div className="option-item">
                    <span className="option-label">D.</span>
                    <div className="math-content">
                      {currentLanguage === "english"
                        ? formData.optionDEng
                        : formData.optionDHindi || "No Hindi option"}
                    </div>
                  </div>
                </div>

                <div className="preview-answer">
                  <strong>Correct Answer:</strong> Option{" "}
                  {formData.correctAnswer}
                </div>

                {((currentLanguage === "english" && formData.explanationEng) ||
                  (currentLanguage === "hindi" &&
                    formData.explanationHindi)) && (
                  <div className="preview-explanation">
                    <h4>Explanation:</h4>
                    <div className="math-content">
                      {currentLanguage === "english"
                        ? formData.explanationEng
                        : formData.explanationHindi}
                    </div>
                  </div>
                )}
              </MathJaxContainer>
            </div>
          )}

          <div className="form-actions">
            <button
              type="button"
              className="btn-cancel"
              onClick={() =>
                navigate(`/admin/test-series/${seriesId}/add-section`)
              }
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={(e) => handleSubmit(e, "saveAndNext")}
              className="btn-secondary"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Saving..." : "Save & Add Next"}
            </button>
            <button
              type="submit"
              className="btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Saving..." : "Save Question"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddQuestion;
