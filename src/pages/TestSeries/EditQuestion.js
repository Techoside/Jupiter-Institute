import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useMathJax } from "../../hooks/useMathJax";
import { MathJaxContainer } from "../../components/MathJax";
import MathToolbar from "../../components/MathToolbar";
import ChemistryToolbar from "../../components/ChemistryToolbar";
import { showError, showSuccess, showWarning } from "../../utils/sweetAlert";
import "./AddQuestion.css";
import "../../styles/MathJax.css";
import "../../styles/ChemistryToolbar.css";

function EditQuestion() {
  const navigate = useNavigate();
  const { seriesId, sectionId: urlSectionId, questionId } = useParams();

  const [currentLanguage, setCurrentLanguage] = useState("english");
  const [previewMode, setPreviewMode] = useState(false);
  const [activeTextarea, setActiveTextarea] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [sectionName, setSectionName] = useState("");
  const [activeToolbar, setActiveToolbar] = useState("math");
  const { mathJaxLoaded, mathJaxError, typesetMath } = useMathJax();
  const [questionType, setQuestionType] = useState("SINGLE_CORRECT");
  const [selectedAnswers, setSelectedAnswers] = useState([]);
  const [sectionId, setSectionId] = useState(urlSectionId || null);
  
  // Debug logging
  useEffect(() => {
    console.log('EditQuestion mounted with params:', { seriesId, urlSectionId, questionId });
    console.log('Current sectionId state:', sectionId);
  }, [seriesId, urlSectionId, questionId, sectionId]);

  const [formData, setFormData] = useState({
    questionEng: "",
    questionHindi: "",
    topic_name: "",
    marks: "",
    negative_marks: "",
    correctAnswer: "A",
    numerical_value: "",
    numerical_ranges: [],
    options: [],
    explanationEng: "",
    explanationHindi: "",
    questionImage: null,
    imagePreview: null,
  });

  const [errors, setErrors] = useState({});

  // Fetch section details
  useEffect(() => {
    const fetchSection = async () => {
      if (!sectionId) {
        console.log('No sectionId available yet, skipping section fetch');
        return;
      }
      
      try {
        console.log('Fetching section with ID:', sectionId);
        const token = localStorage.getItem("authToken");
        const response = await fetch(
          `https://api.jupiterinstitution.com/api/sections/${sectionId}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );
        
        const data = await response.json();
        console.log('Section Response:', data);
        if (response.ok && data.success && data.data) {
          setSectionName(data.data.name);
        }
      } catch (error) {
        console.error("Error fetching section:", error);
      }
    };

    fetchSection();
  }, [sectionId]);

  // Fetch question details
  useEffect(() => {
    const fetchQuestion = async () => {
      try {
        setIsLoading(true);
        const token = localStorage.getItem("authToken");

        const response = await fetch(
          `https://api.jupiterinstitution.com/api/questions/${questionId}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        const data = await response.json();
        console.log('Question data:', data);

        if (response.ok && data.success && data.data) {
          const question = data.data;
          
          // Set sectionId from question data if not available from URL
          if (!urlSectionId && question.section_id) {
            console.log('Setting sectionId from question data:', question.section_id);
            setSectionId(question.section_id);
          } else if (urlSectionId) {
            console.log('Using sectionId from URL:', urlSectionId);
            setSectionId(urlSectionId);
          }
          
          setQuestionType(question.question_type || "SINGLE_CORRECT");

          // Map options from API response
          const mappedOptions = (question.options || []).map((opt) => ({
            id: opt.id,
            key: opt.option_key,
            option_en: opt.option_en || "",
            option_hi: opt.option_hi || "",
            match_key: opt.match_key || null,
          }));

          // Parse correct answer for multi-correct questions
          const correctAns = question.correct_answer || "A";
          if (question.question_type === "MULTI_CORRECT") {
            // Convert "ABC" or "A,B,C" to array ["A", "B", "C"]
            const answersArray = correctAns.includes(",") 
              ? correctAns.split(",").map(a => a.trim())
              : correctAns.split("").filter(a => a.trim());
            setSelectedAnswers(answersArray);
          }

          setFormData({
            questionEng: question.question_en || "",
            questionHindi: question.question_hi || "",
            topic_name: question.topic_name || "",
            marks: question.marks || "",
            negative_marks: question.negative_marks || "",
            correctAnswer: correctAns,
            numerical_value: question.numerical_value || "",
            numerical_ranges: question.numerical_ranges || [],
            options: mappedOptions.length > 0 ? mappedOptions : [
              { key: "A", option_en: "", option_hi: "", match_key: null },
              { key: "B", option_en: "", option_hi: "", match_key: null },
              { key: "C", option_en: "", option_hi: "", match_key: null },
              { key: "D", option_en: "", option_hi: "", match_key: null },
            ],
            explanationEng: question.explanation_en || "",
            explanationHindi: question.explanation_hi || "",
            questionImage: null,
            imagePreview: question.image
              ? `https://api.jupiterinstitution.com/storage/${question.image}`
              : null,
          });
        } else {
          showError(data.message || "Failed to fetch question");
          if (sectionId) {
            navigate(`/admin/test-series/${seriesId}/section/${sectionId}/questions`);
          } else {
            navigate(`/admin/test-series`);
          }
        }
      } catch (error) {
        console.error("Error fetching question:", error);
        showError("Error loading question: " + error.message);
        if (sectionId) {
          navigate(`/admin/test-series/${seriesId}/section/${sectionId}/questions`);
        } else {
          navigate(`/admin/test-series`);
        }
      } finally {
        setIsLoading(false);
      }
    };

    if (questionId) {
      fetchQuestion();
    }
  }, [questionId, seriesId, urlSectionId, navigate]);

  // Typeset MathJax on preview mode change
  useEffect(() => {
    if (previewMode && mathJaxLoaded) {
      const timer = setTimeout(() => {
        const previewSection = document.querySelector(".preview-section");
        if (previewSection && window.MathJax) {
          if (window.MathJax.typesetClear) {
            window.MathJax.typesetClear([previewSection]);
          }
          if (typesetMath) {
            typesetMath(previewSection)
              .then(() => console.log("MathJax typesetting completed"))
              .catch((error) => console.error("Failed to typeset:", error));
          } else if (window.MathJax.typesetPromise) {
            window.MathJax.typesetPromise([previewSection])
              .then(() => console.log("MathJax typesetting completed"))
              .catch((error) => console.error("Failed to typeset:", error));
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
    formData.options,
    formData.explanationEng,
    formData.explanationHindi,
    sectionId,
  ]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: null,
      });
    }
  };

  const handleCheckboxChange = (optionKey) => {
    setSelectedAnswers((prev) => {
      if (prev.includes(optionKey)) {
        // Remove if already selected
        return prev.filter((key) => key !== optionKey);
      } else {
        // Add if not selected
        return [...prev, optionKey].sort();
      }
    });
  };

  const handleOptionChange = (index, field, value) => {
    const newOptions = [...formData.options];
    newOptions[index][field] = value;
    setFormData({ ...formData, options: newOptions });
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

    if (!formData.questionEng.trim()) {
      newErrors.questionEng = "English question text is required";
    }
    if (!formData.questionHindi.trim()) {
      newErrors.questionHindi = "Hindi question text is required";
    }

    if (!formData.marks || formData.marks <= 0) {
      newErrors.marks = "Marks are required and must be greater than 0";
    }

    // Validate based on question type
    if (questionType === "NUMERICAL") {
      if (!formData.numerical_value) {
        newErrors.numerical_value = "Numerical value is required";
      }
    } else if (questionType === "MULTI_CORRECT") {
      // Multi correct doesn't need specific validation here
    } else {
      // For SINGLE_CORRECT and MATCH
      formData.options.forEach((option, index) => {
        if (!option.option_en.trim()) {
          newErrors[`option_${index}_en`] = `Option ${option.key} (English) is required`;
        }
        if (!option.option_hi.trim()) {
          newErrors[`option_${index}_hi`] = `Option ${option.key} (Hindi) is required`;
        }
      });

      if (formData.options.length < 2) {
        newErrors.options = "At least 2 options are required";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!sectionId) {
      showError("Section ID is missing. Cannot update question.");
      return;
    }

    if (!validateForm()) {
      showError("Please fill all required fields");
      return;
    }

    setIsSubmitting(true);

    try {
      console.log('Submitting with sectionId:', sectionId);
      const token = localStorage.getItem("authToken");
      const formDataToSend = new FormData();

      // Required fields
      formDataToSend.append("section_id", sectionId);
      formDataToSend.append("question_type", questionType);
      formDataToSend.append("question_en", formData.questionEng);
      formDataToSend.append("question_hi", formData.questionHindi);
      formDataToSend.append("marks", formData.marks);

      // Optional fields
      if (formData.topic_name.trim()) {
        formDataToSend.append("topic_name", formData.topic_name);
      }
      if (formData.negative_marks) {
        formDataToSend.append("negative_marks", formData.negative_marks);
      }
      if (formData.explanationEng.trim()) {
        formDataToSend.append("explanation_en", formData.explanationEng);
      }
      if (formData.explanationHindi.trim()) {
        formDataToSend.append("explanation_hi", formData.explanationHindi);
      }

      // Question type specific fields
      if (questionType === "NUMERICAL") {
        formDataToSend.append("numerical_value", formData.numerical_value);
        if (formData.numerical_ranges && formData.numerical_ranges.length > 0) {
          formDataToSend.append(
            "numerical_ranges",
            JSON.stringify(formData.numerical_ranges)
          );
        }
      } else {
        // For MCQ, MULTI_CORRECT, and MATCH types
        const correctAns = questionType === "MULTI_CORRECT" 
          ? selectedAnswers.join(",") // Convert ["A", "B", "C"] to "A,B,C"
          : formData.correctAnswer;
        formDataToSend.append("correct_answer", correctAns);
        
        // Add options as FormData array fields (exact same format as AddQuestion)
        formData.options.forEach((option, index) => {
          // Include ID for update operation
          if (option.id) {
            formDataToSend.append(`options[${index}][id]`, option.id);
          }
          formDataToSend.append(`options[${index}][key]`, option.key);
          formDataToSend.append(`options[${index}][option_en]`, option.option_en);
          if (option.option_hi) {
            formDataToSend.append(`options[${index}][option_hi]`, option.option_hi);
          }
          // Only send match_key if it exists and is not null (for MATCH type questions)
          if (option.match_key && questionType === "MATCH") {
            formDataToSend.append(`options[${index}][match_key]`, option.match_key);
          }
        });
      }

      // Image upload
      if (formData.questionImage) {
        formDataToSend.append("image", formData.questionImage);
      }

      // Console log all form data being sent to API
      console.log('=== FormData being sent to API ===');
      for (let [key, value] of formDataToSend.entries()) {
        if (value instanceof File) {
          console.log(`${key}:`, `File(${value.name}, ${value.size} bytes)`);
        } else {
          console.log(`${key}:`, value);
        }
      }
      console.log('=== End FormData ===');

      const response = await fetch(
        `https://api.jupiterinstitution.com/api/questions/update/${questionId}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "X-HTTP-Method-Override": "POST",
          },
          body: formDataToSend,
        }
      );

      const data = await response.json();

      if (response.ok && data.success) {
        showSuccess("Question updated successfully!");
        navigate(
          `/admin/test-series/${seriesId}/section/${sectionId}/questions`
        );
      } else {
        throw new Error(data.message || data.error || "Failed to update question");
      }
    } catch (error) {
      console.error("Error updating question:", error);
      showError("Error updating question: " + error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const insertText = (text) => {
    if (!activeTextarea) {
      showWarning("Please click in a text field first");
      return;
    }

    const start = activeTextarea.selectionStart;
    const end = activeTextarea.selectionEnd;
    const fieldName = activeTextarea.name;
    const currentValue = formData[fieldName];
    const newValue =
      currentValue.substring(0, start) + text + currentValue.substring(end);

    setFormData({
      ...formData,
      [fieldName]: newValue,
    });

    setTimeout(() => {
      activeTextarea.focus();
      const newCursorPos = start + text.length;
      activeTextarea.setSelectionRange(newCursorPos, newCursorPos);
    }, 0);
  };

  if (isLoading) {
    return (
      <div className="add-question-container">
        <div className="loading">
          <p>Loading question...</p>
        </div>
      </div>
    );
  }

  return (
    <MathJaxContainer>
      <div className="add-question-container">
        <div className="page-header">
          <div>
            <h2>Edit Question</h2>
            <p>
              Section: <strong>{sectionName || "Loading..."}</strong>
            </p>
          </div>
          <div className="header-actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                if (sectionId) {
                  navigate(`/admin/test-series/${seriesId}/section/${sectionId}/questions`);
                } else {
                  navigate(`/admin/test-series`);
                }
              }}
            >
              ← Back to Questions
            </button>
          </div>
        </div>

        {mathJaxError && (
          <div className="error-message">
            MathJax failed to load. Mathematical equations may not render
            properly.
          </div>
        )}

        <form onSubmit={handleSubmit} className="question-form">
          {/* Language Toggle */}
          <div className="form-row">
            <div className="language-toggle">
              <button
                type="button"
                className={currentLanguage === "english" ? "active" : ""}
                onClick={() => setCurrentLanguage("english")}
              >
                English
              </button>
              <button
                type="button"
                className={currentLanguage === "hindi" ? "active" : ""}
                onClick={() => setCurrentLanguage("hindi")}
              >
                हिंदी
              </button>
            </div>
            <div className="preview-toggle">
              <button
                type="button"
                className={`preview-btn ${previewMode ? "active" : ""}`}
                onClick={() => setPreviewMode(!previewMode)}
              >
                {previewMode ? "Hide Preview" : "Show Preview"}
              </button>
            </div>
          </div>

          {/* Question Type */}
          <div className="form-group">
            <label>Question Type</label>
            <div className="form-control" style={{ backgroundColor: '#f5f5f5', cursor: 'not-allowed' }}>
              {questionType === "SINGLE_CORRECT" && "Single Correct (MCQ)"}
              {questionType === "MULTI_CORRECT" && "Multi Correct"}
              {questionType === "NUMERICAL" && "Numerical"}
              {questionType === "MATCH" && "Match the Following"}
            </div>
          </div>

          {/* Topic Name */}
          <div className="form-group">
            <label>Topic Name (Optional)</label>
            <input
              type="text"
              name="topic_name"
              value={formData.topic_name}
              onChange={handleChange}
              placeholder="e.g., Integration, Organic Chemistry"
              className="form-control"
            />
          </div>

          {/* Marks */}
          <div className="form-row">
            <div className="form-group">
              <label>
                Marks <span className="required">*</span>
              </label>
              <input
                type="number"
                name="marks"
                value={formData.marks}
                onChange={handleChange}
                placeholder="e.g., 4"
                className="form-control"
                min="0"
                step="0.01"
              />
              {errors.marks && <span className="error">{errors.marks}</span>}
            </div>
            <div className="form-group">
              <label>Negative Marks (Optional)</label>
              <input
                type="number"
                name="negative_marks"
                value={formData.negative_marks}
                onChange={handleChange}
                placeholder="e.g., 1"
                className="form-control"
                min="0"
                step="0.01"
              />
            </div>
          </div>

          {/* Toolbar Tabs */}
          <div className="toolbar-tabs">
            <button
              type="button"
              className={`toolbar-tab ${
                activeToolbar === "math" ? "active" : ""
              }`}
              onClick={() => setActiveToolbar("math")}
            >
              Math Symbols
            </button>
            <button
              type="button"
              className={`toolbar-tab ${
                activeToolbar === "chemistry" ? "active" : ""
              }`}
              onClick={() => setActiveToolbar("chemistry")}
            >
              Chemistry
            </button>
          </div>

          {/* Math Toolbar */}
          {activeToolbar === "math" && <MathToolbar onInsert={insertText} />}

          {/* Chemistry Toolbar */}
          {activeToolbar === "chemistry" && (
            <ChemistryToolbar onInsert={insertText} />
          )}

          {/* English Fields */}
          {currentLanguage === "english" && (
            <>
              <div className="form-group">
                <label>
                  Question (English) <span className="required">*</span>
                </label>
                <textarea
                  name="questionEng"
                  value={formData.questionEng}
                  onChange={handleChange}
                  onFocus={handleTextareaFocus}
                  placeholder="Enter question in English. Use LaTeX for math: \(...\) for inline, $$...$$ for display"
                  rows="5"
                  className={`form-control ${
                    errors.questionEng ? "error" : ""
                  }`}
                />
                {errors.questionEng && (
                  <span className="error">{errors.questionEng}</span>
                )}
              </div>

              {/* Options for MCQ/MULTI_CORRECT/MATCH */}
              {questionType !== "NUMERICAL" && (
                <>
                  <div className="form-group">
                    <label>Number of Options</label>
                    <div className="options-count">
                      <strong>{formData.options.length}</strong> option(s)
                    </div>
                  </div>
                  {formData.options.map((option, index) => (
                    <div key={index} className="option-group">
                      <div className="form-group">
                        <div className="option-header">
                          <label>
                            Option {option.key} (English){" "}
                            <span className="required">*</span>
                          </label>
                        </div>
                        <textarea
                          value={option.option_en}
                          onChange={(e) =>
                            handleOptionChange(index, "option_en", e.target.value)
                          }
                          onFocus={(e) => setActiveTextarea(e.target)}
                          placeholder={`Option ${option.key}`}
                          rows="3"
                          className={`form-control ${
                            errors[`option_${index}_en`] ? "error" : ""
                          }`}
                        />
                        {errors[`option_${index}_en`] && (
                          <span className="error">
                            {errors[`option_${index}_en`]}
                          </span>
                        )}
                      </div>

                      {questionType === "MATCH" && (
                        <div className="form-group">
                          <label>Match Key</label>
                          <input
                            type="text"
                            value={option.match_key || ""}
                            onChange={(e) =>
                              handleOptionChange(
                                index,
                                "match_key",
                                e.target.value
                              )
                            }
                            placeholder="e.g., P, Q, R, S"
                            className="form-control"
                            maxLength="1"
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </>
              )}

              {/* Numerical Value */}
              {questionType === "NUMERICAL" && (
                <div className="form-group">
                  <label>
                    Numerical Value <span className="required">*</span>
                  </label>
                  <input
                    type="number"
                    name="numerical_value"
                    value={formData.numerical_value}
                    onChange={handleChange}
                    placeholder="e.g., 3.14"
                    className={`form-control ${
                      errors.numerical_value ? "error" : ""
                    }`}
                    step="any"
                  />
                  {errors.numerical_value && (
                    <span className="error">{errors.numerical_value}</span>
                  )}
                </div>
              )}

              <div className="form-group">
                <label>Explanation (English) (Optional)</label>
                <textarea
                  name="explanationEng"
                  value={formData.explanationEng}
                  onChange={handleChange}
                  onFocus={handleTextareaFocus}
                  placeholder="Enter explanation in English"
                  rows="5"
                  className="form-control"
                />
              </div>
            </>
          )}

          {/* Hindi Fields */}
          {currentLanguage === "hindi" && (
            <>
              <div className="form-group">
                <label>
                  Question (Hindi) <span className="required">*</span>
                </label>
                <textarea
                  name="questionHindi"
                  value={formData.questionHindi}
                  onChange={handleChange}
                  onFocus={handleTextareaFocus}
                  placeholder="प्रश्न हिंदी में दर्ज करें। गणित के लिए LaTeX का उपयोग करें"
                  rows="5"
                  className={`form-control ${
                    errors.questionHindi ? "error" : ""
                  }`}
                />
                {errors.questionHindi && (
                  <span className="error">{errors.questionHindi}</span>
                )}
              </div>

              {/* Options for MCQ/MULTI_CORRECT/MATCH */}
              {questionType !== "NUMERICAL" && (
                <>
                  <div className="form-group">
                    <label>विकल्पों की संख्या (Number of Options)</label>
                    <div className="options-count">
                      <strong>{formData.options.length}</strong> विकल्प
                    </div>
                  </div>
                  {formData.options.map((option, index) => (
                    <div key={index} className="form-group">
                      <label>
                        Option {option.key} (Hindi){" "}
                        <span className="required">*</span>
                      </label>
                      <textarea
                        value={option.option_hi}
                        onChange={(e) =>
                          handleOptionChange(index, "option_hi", e.target.value)
                        }
                        onFocus={(e) => setActiveTextarea(e.target)}
                        placeholder={`विकल्प ${option.key}`}
                        rows="3"
                        className={`form-control ${
                          errors[`option_${index}_hi`] ? "error" : ""
                        }`}
                      />
                      {errors[`option_${index}_hi`] && (
                        <span className="error">
                          {errors[`option_${index}_hi`]}
                        </span>
                      )}
                    </div>
                  ))}
                </>
              )}

              <div className="form-group">
                <label>Explanation (Hindi) (Optional)</label>
                <textarea
                  name="explanationHindi"
                  value={formData.explanationHindi}
                  onChange={handleChange}
                  onFocus={handleTextareaFocus}
                  placeholder="स्पष्टीकरण हिंदी में दर्ज करें"
                  rows="5"
                  className="form-control"
                />
              </div>
            </>
          )}

          {/* Correct Answer - Only for non-numerical questions */}
          {questionType !== "NUMERICAL" && (
            <div className="form-group">
              <label>
                Correct Answer <span className="required">*</span>
              </label>
              {questionType === "MULTI_CORRECT" ? (
                <div className="checkbox-group">
                  <p className="hint-text">Select all correct options:</p>
                  {formData.options.map((option) => (
                    <label key={option.key} className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={selectedAnswers.includes(option.key)}
                        onChange={() => handleCheckboxChange(option.key)}
                        className="checkbox-input"
                      />
                      <span className="checkbox-text">Option {option.key}</span>
                    </label>
                  ))}
                  {selectedAnswers.length > 0 && (
                    <div className="selected-answers">
                      Selected: {selectedAnswers.join(", ")}
                    </div>
                  )}
                </div>
              ) : (
                <select
                  name="correctAnswer"
                  value={formData.correctAnswer}
                  onChange={handleChange}
                  className="form-control"
                >
                  {formData.options.map((option) => (
                    <option key={option.key} value={option.key}>
                      {option.key}
                    </option>
                  ))}
                </select>
              )}
            </div>
          )}

          {/* Image Upload */}
          <div className="form-group">
            <label>Question Image (Optional)</label>
            <input
              type="file"
              accept="image/jpeg,image/jpg,image/png,image/webp"
              onChange={handleImageUpload}
              className="form-control"
            />
            {formData.imagePreview && (
              <div className="image-preview-container">
                <img
                  src={formData.imagePreview}
                  alt="Question preview"
                  className="image-preview"
                />
                <button
                  type="button"
                  onClick={removeImage}
                  className="btn-remove-image"
                >
                  Remove Image
                </button>
              </div>
            )}
          </div>

          {/* Form Actions */}
          <div className="form-actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                if (sectionId) {
                  navigate(`/admin/test-series/${seriesId}/section/${sectionId}/questions`);
                } else {
                  navigate(`/admin/test-series`);
                }
              }}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Updating..." : "Update Question"}
            </button>
          </div>
        </form>

        {/* Preview Section */}
        {previewMode && (
          <div className="preview-section">
            <h3>Preview</h3>
            <div className="preview-content">
              <div className="preview-question">
                <strong>Question:</strong>
                <div className="math-content">
                  {currentLanguage === "english"
                    ? formData.questionEng || "No question text"
                    : formData.questionHindi || "कोई प्रश्न नहीं"}
                </div>
              </div>

              {questionType !== "NUMERICAL" &&
                formData.options.length > 0 && (
                  <div className="preview-options">
                    {formData.options.map((option) => (
                      <div key={option.key} className="preview-option">
                        <span className="option-label">{option.key}.</span>
                        <div className="math-content">
                          {currentLanguage === "english"
                            ? option.option_en || "Option text"
                            : option.option_hi || "विकल्प"}
                        </div>
                        {questionType === "MATCH" && option.match_key && (
                          <span className="match-key">
                            {" "}
                            → {option.match_key}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}

              {questionType === "NUMERICAL" && formData.numerical_value && (
                <div className="preview-answer">
                  <strong>Numerical Answer:</strong> {formData.numerical_value}
                </div>
              )}

              {questionType !== "NUMERICAL" && (
                <div className="preview-answer">
                  <strong>Correct Answer:</strong> {formData.correctAnswer}
                </div>
              )}

              {((currentLanguage === "english" && formData.explanationEng) ||
                (currentLanguage === "hindi" &&
                  formData.explanationHindi)) && (
                <div className="preview-explanation">
                  <strong>Explanation:</strong>
                  <div className="math-content">
                    {currentLanguage === "english"
                      ? formData.explanationEng
                      : formData.explanationHindi}
                  </div>
                </div>
              )}

              {formData.imagePreview && (
                <div className="preview-image">
                  <strong>Image:</strong>
                  <img
                    src={formData.imagePreview}
                    alt="Question"
                    style={{ maxWidth: "400px", marginTop: "10px" }}
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </MathJaxContainer>
  );
}

export default EditQuestion;
