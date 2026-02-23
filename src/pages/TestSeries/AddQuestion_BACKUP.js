import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useMathJax } from "../../hooks/useMathJax";
import { MathJaxContainer } from "../../components/MathJax";
import MathToolbar from "../../components/MathToolbar";
import { showError, showSuccess, showWarning } from "../../utils/sweetAlert";
import "./AddQuestion.css";
import "../../styles/MathJax.css";

function AddQuestion() {
  const navigate = useNavigate();
  const { seriesId, sectionId } = useParams();

  const [currentLanguage, setCurrentLanguage] = useState("english");
  const [previewMode, setPreviewMode] = useState(false);
  const [activeTextarea, setActiveTextarea] = useState(null);
  const { mathJaxLoaded, typesetMath, mathJaxError } = useMathJax();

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
    questionImage: null,
    imagePreview: null,
  });

  const [errors, setErrors] = useState({});

  const [questions, setQuestions] = useState([
    {
      id: 1,
      questionEng: "If \\(x^2 + 5x + 6 = 0\\), find the value of x",
      correctAnswer: "A",
      hasImage: false,
    },
    {
      id: 2,
      questionEng: "The integral \\(\\int x^2 dx\\) equals:",
      correctAnswer: "B",
      hasImage: false,
    },
  ]);

  // Note: MathJax typesetting is now handled automatically by MathJaxContainer component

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

    if (!formData.questionEng.trim()) {
      newErrors.questionEng = "Question text is required";
    }
    if (!formData.optionAEng.trim()) {
      newErrors.optionAEng = "Option A is required";
    }
    if (!formData.optionBEng.trim()) {
      newErrors.optionBEng = "Option B is required";
    }
    if (!formData.optionCEng.trim()) {
      newErrors.optionCEng = "Option C is required";
    }
    if (!formData.optionDEng.trim()) {
      newErrors.optionDEng = "Option D is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e, action) => {
    e.preventDefault();

    if (!validateForm()) {
      showError("Please fill in all required fields (marked with *)");
      return;
    }

    const newQuestion = {
      id: questions.length + 1,
      questionEng: formData.questionEng,
      questionHindi: formData.questionHindi,
      optionAEng: formData.optionAEng,
      optionBEng: formData.optionBEng,
      optionCEng: formData.optionCEng,
      optionDEng: formData.optionDEng,
      optionAHindi: formData.optionAHindi,
      optionBHindi: formData.optionBHindi,
      optionCHindi: formData.optionCHindi,
      optionDHindi: formData.optionDHindi,
      explanationEng: formData.explanationEng,
      explanationHindi: formData.explanationHindi,
      correctAnswer: formData.correctAnswer,
      hasImage: !!formData.questionImage,
      imagePreview: formData.imagePreview,
    };

    setQuestions([...questions, newQuestion]);

    if (action === "save") {
      showSuccess(
        `Question saved successfully! Total questions: ${questions.length + 1}`
      );
      navigate(`/admin/test-series/${seriesId}/add-section`);
    } else if (action === "saveAndNext") {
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
        questionImage: null,
        imagePreview: null,
      });
      setErrors({});
      setPreviewMode(false);
      showSuccess(
        `Question ${
          questions.length + 1
        } saved! You can now add the next question.`
      );
      window.scrollTo({ top: 0, behavior: "smooth" });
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

      setTimeout(() => {
        activeField.focus();
        const cursorPos = start + wrappedText.length;
        activeField.setSelectionRange(cursorPos, cursorPos);
      }, 10);
    }
  };

  // Note: Math symbols are now provided by the MathToolbar component

  return (
    <div className="add-question">
      <div className="page-header">
        <div>
          <h2>Add Question</h2>
          <p>Create bilingual questions with mathematical equations</p>
        </div>
        <button
          className="btn-secondary"
          onClick={() =>
            navigate(`/admin/test-series/${seriesId}/add-section`)
          }
        >
          ← Back to Sections
        </button>
      </div>

      <div className="question-form-container">
        <div className="language-toggle">
    { label: "β (beta)", symbol: "\\beta", category: "greek" },
    { label: "γ (gamma)", symbol: "\\gamma", category: "greek" },
    { label: "δ (delta)", symbol: "\\delta", category: "greek" },
    { label: "ε (epsilon)", symbol: "\\epsilon", category: "greek" },
    { label: "ζ (zeta)", symbol: "\\zeta", category: "greek" },
    { label: "η (eta)", symbol: "\\eta", category: "greek" },
    { label: "θ (theta)", symbol: "\\theta", category: "greek" },
    { label: "ι (iota)", symbol: "\\iota", category: "greek" },
    { label: "κ (kappa)", symbol: "\\kappa", category: "greek" },
    { label: "λ (lambda)", symbol: "\\lambda", category: "greek" },
    { label: "μ (mu)", symbol: "\\mu", category: "greek" },
    { label: "ν (nu)", symbol: "\\nu", category: "greek" },
    { label: "ξ (xi)", symbol: "\\xi", category: "greek" },
    { label: "π (pi)", symbol: "\\pi", category: "greek" },
    { label: "ρ (rho)", symbol: "\\rho", category: "greek" },
    { label: "σ (sigma)", symbol: "\\sigma", category: "greek" },
    { label: "τ (tau)", symbol: "\\tau", category: "greek" },
    { label: "υ (upsilon)", symbol: "\\upsilon", category: "greek" },
    { label: "φ (phi)", symbol: "\\phi", category: "greek" },
    { label: "χ (chi)", symbol: "\\chi", category: "greek" },
    { label: "ψ (psi)", symbol: "\\psi", category: "greek" },
    { label: "ω (omega)", symbol: "\\omega", category: "greek" },
    // Greek Letters (Uppercase)
    { label: "Γ (Gamma)", symbol: "\\Gamma", category: "greek" },
    { label: "Δ (Delta)", symbol: "\\Delta", category: "greek" },
    { label: "Θ (Theta)", symbol: "\\Theta", category: "greek" },
    { label: "Λ (Lambda)", symbol: "\\Lambda", category: "greek" },
    { label: "Ξ (Xi)", symbol: "\\Xi", category: "greek" },
    { label: "Π (Pi)", symbol: "\\Pi", category: "greek" },
    { label: "Σ (Sigma)", symbol: "\\Sigma", category: "greek" },
    { label: "Φ (Phi)", symbol: "\\Phi", category: "greek" },
    { label: "Ψ (Psi)", symbol: "\\Psi", category: "greek" },
    { label: "Ω (Omega)", symbol: "\\Omega", category: "greek" },

    // Mathematical Symbols
    { label: "≤ (Less or Equal)", symbol: "\\leq", category: "symbols" },
    { label: "≥ (Greater or Equal)", symbol: "\\geq", category: "symbols" },
    { label: "≠ (Not Equal)", symbol: "\\neq", category: "symbols" },
    { label: "≈ (Approximately)", symbol: "\\approx", category: "symbols" },
    { label: "≡ (Equivalent)", symbol: "\\equiv", category: "symbols" },
    { label: "± (Plus-Minus)", symbol: "\\pm", category: "symbols" },
    { label: "∓ (Minus-Plus)", symbol: "\\mp", category: "symbols" },
    { label: "× (Times)", symbol: "\\times", category: "symbols" },
    { label: "÷ (Divide)", symbol: "\\div", category: "symbols" },
    { label: "· (Dot)", symbol: "\\cdot", category: "symbols" },
    { label: "∞ (Infinity)", symbol: "\\infty", category: "symbols" },
    { label: "∝ (Proportional)", symbol: "\\propto", category: "symbols" },
    { label: "∴ (Therefore)", symbol: "\\therefore", category: "symbols" },
    { label: "∵ (Because)", symbol: "\\because", category: "symbols" },
    { label: "∀ (For All)", symbol: "\\forall", category: "symbols" },
    { label: "∃ (Exists)", symbol: "\\exists", category: "symbols" },
    { label: "∄ (Not Exists)", symbol: "\\nexists", category: "symbols" },
    { label: "∅ (Empty Set)", symbol: "\\emptyset", category: "symbols" },
    { label: "° (Degree)", symbol: "^\\circ", category: "symbols" },
    { label: "′ (Prime)", symbol: "'", category: "symbols" },
    { label: "″ (Double Prime)", symbol: "''", category: "symbols" },
    { label: "‰ (Per Mille)", symbol: "\\permil", category: "symbols" },
    { label: "℘ (Weierstrass p)", symbol: "\\wp", category: "symbols" },
    { label: "ℜ (Real Part)", symbol: "\\Re", category: "symbols" },
    { label: "ℑ (Imaginary Part)", symbol: "\\Im", category: "symbols" },
    { label: "ℵ (Aleph)", symbol: "\\aleph", category: "symbols" },

    // Advanced (Matrices, Vectors, etc.)
    {
      label: "Matrix 2×2",
      symbol: "\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}",
      category: "advanced",
    },
    {
      label: "Matrix 3×3",
      symbol:
        "\\begin{pmatrix} a & b & c \\\\ d & e & f \\\\ g & h & i \\end{pmatrix}",
      category: "advanced",
    },
    {
      label: "Determinant",
      symbol: "\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix}",
      category: "advanced",
    },
    { label: "Vector", symbol: "\\vec{v}", category: "advanced" },
    { label: "Unit Vector", symbol: "\\hat{v}", category: "advanced" },
    { label: "Bold Vector", symbol: "\\mathbf{v}", category: "advanced" },
    {
      label: "Cases",
      symbol:
        "\\begin{cases} x, & \\text{if } x>0 \\\\ 0, & \\text{otherwise} \\end{cases}",
      category: "advanced",
    },
    {
      label: "Aligned Equations",
      symbol: "\\begin{aligned} x &= 1 \\\\ y &= 2 \\end{aligned}",
      category: "advanced",
    },
    {
      label: "Arrow Vector",
      symbol: "\\overrightarrow{AB}",
      category: "advanced",
    },
    { label: "Norm", symbol: "\\|x\\|", category: "advanced" },
    {
      label: "Inner Product",
      symbol: "\\langle x, y \\rangle",
      category: "advanced",
    },
    {
      label: "Bra-Ket",
      symbol: "\\langle \\psi | \\phi \\rangle",
      category: "advanced",
    },

    // Trigonometry
    { label: "sin", symbol: "\\sin", category: "trigonometry" },
    { label: "cos", symbol: "\\cos", category: "trigonometry" },
    { label: "tan", symbol: "\\tan", category: "trigonometry" },
    { label: "cot", symbol: "\\cot", category: "trigonometry" },
    { label: "sec", symbol: "\\sec", category: "trigonometry" },
    { label: "csc", symbol: "\\csc", category: "trigonometry" },
    { label: "arcsin", symbol: "\\arcsin", category: "trigonometry" },
    { label: "arccos", symbol: "\\arccos", category: "trigonometry" },
    { label: "arctan", symbol: "\\arctan", category: "trigonometry" },
    { label: "sinh", symbol: "\\sinh", category: "trigonometry" },
    { label: "cosh", symbol: "\\cosh", category: "trigonometry" },
    { label: "tanh", symbol: "\\tanh", category: "trigonometry" },

    // Set Theory
    { label: "∈ (Element of)", symbol: "\\in", category: "sets" },
    { label: "∉ (Not Element)", symbol: "\\notin", category: "sets" },
    { label: "⊂ (Subset)", symbol: "\\subset", category: "sets" },
    { label: "⊃ (Superset)", symbol: "\\supset", category: "sets" },
    { label: "⊆ (Subset or Equal)", symbol: "\\subseteq", category: "sets" },
    { label: "⊇ (Superset or Equal)", symbol: "\\supseteq", category: "sets" },
    { label: "⊄ (Not Subset)", symbol: "\\nsubseteq", category: "sets" },
    { label: "∪ (Union)", symbol: "\\cup", category: "sets" },
    { label: "∩ (Intersection)", symbol: "\\cap", category: "sets" },
    { label: "∖ (Set Minus)", symbol: "\\setminus", category: "sets" },
    { label: "⊕ (Direct Sum)", symbol: "\\oplus", category: "sets" },
    { label: "⊗ (Tensor Product)", symbol: "\\otimes", category: "sets" },
    { label: "× (Cartesian Product)", symbol: "\\times", category: "sets" },

    // Logic
    { label: "∧ (And)", symbol: "\\land", category: "logic" },
    { label: "∨ (Or)", symbol: "\\lor", category: "logic" },
    { label: "¬ (Not)", symbol: "\\neg", category: "logic" },
    { label: "⟹ (Implies)", symbol: "\\implies", category: "logic" },
    { label: "⟺ (If and Only If)", symbol: "\\iff", category: "logic" },
    { label: "→ (Right Arrow)", symbol: "\\rightarrow", category: "logic" },
    { label: "← (Left Arrow)", symbol: "\\leftarrow", category: "logic" },
    {
      label: "↔ (Left-Right Arrow)",
      symbol: "\\leftrightarrow",
      category: "logic",
    },
    {
      label: "⇒ (Double Right Arrow)",
      symbol: "\\Rightarrow",
      category: "logic",
    },
    {
      label: "⇐ (Double Left Arrow)",
      symbol: "\\Leftarrow",
      category: "logic",
    },
    {
      label: "⇔ (Double Left-Right)",
      symbol: "\\Leftrightarrow",
      category: "logic",
    },
  ];

  return (
    <div className="add-question">
      <div className="page-header">
        <div>
          <h2>Add Question</h2>
          <p>Create bilingual questions with mathematical equations</p>
        </div>
        <button
          className="btn-secondary"
          onClick={() => navigate(`/admin/test-series/${seriesId}/add-section`)}
        >
          Back to Sections
        </button>
      </div>

      <div className="questions-summary">
        <h3>Questions Added: {questions.length}</h3>
        <div className="questions-list-mini">
          {questions.map((q, index) => (
            <span key={q.id} className="question-chip">
              Q{index + 1}
            </span>
          ))}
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
            {previewMode ? <><i className="bi bi-pencil"></i> Edit</> : <><i className="bi bi-eye"></i> Preview</>}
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
                title="Wrap selected text with inline math \\( \\)"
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
          <p className="toolbar-help">
            <strong><i className="bi bi-lightbulb"></i> Tip:</strong> Click on a text field, then click symbols
            below to insert. Or select text and use "Inline/Display Math"
            buttons to wrap it.
          </p>

          <MathToolbar onInsert={insertMathSymbol} />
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
                      placeholder="Enter question. Use \\( \\) for inline math: \\(x^2 + 5x + 6\\) or $$ $$ for display math"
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
                      Example: Find the value of \\(x\\) if \\(x^2 - 5x + 6 =
                      0\\)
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
                        placeholder="Option A (supports math: \\(x = 2\\))"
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
                      placeholder="Provide detailed explanation for the answer"
                      rows="3"
                    />
                  </div>
                </div>
              )}

              {/* Hindi Fields */}
              {currentLanguage === "hindi" && (
                <div className="form-section">
                  <h3>हिंदी संस्करण (Hindi Version)</h3>

                  <div className="form-group">
                    <label>प्रश्न (Question)</label>
                    <textarea
                      name="questionHindi"
                      value={formData.questionHindi}
                      onChange={handleChange}
                      onFocus={handleTextareaFocus}
                      placeholder="प्रश्न दर्ज करें (गणित के लिए \\( \\) का उपयोग करें)"
                      rows="4"
                    />
                  </div>

                  <div className="options-grid">
                    <div className="form-group">
                      <label>विकल्प A (Option A)</label>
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
                      <label>विकल्प B (Option B)</label>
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
                      <label>विकल्प C (Option C)</label>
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
                      <label>विकल्प D (Option D)</label>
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
                    <label>व्याख्या (Explanation - Optional)</label>
                    <textarea
                      name="explanationHindi"
                      value={formData.explanationHindi}
                      onChange={handleChange}
                      onFocus={handleTextareaFocus}
                      placeholder="उत्तर के लिए विस्तृत व्याख्या प्रदान करें"
                      rows="3"
                    />
                  </div>
                </div>
              )}

              {/* Common Fields */}
              <div className="form-section">
                <h3>Additional Information</h3>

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
                    className="file-input"
                  />
                  {formData.imagePreview && (
                    <div className="image-preview">
                      <img src={formData.imagePreview} alt="Question" />
                      <button
                        type="button"
                        onClick={removeImage}
                        className="remove-image-btn"
                      >
                        Remove Image
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </>
          ) : (
            /* Preview Mode */
            <div className="preview-section">
              <div className="preview-header">
                <h3>
                  Question Preview (
                  {currentLanguage === "english" ? "English" : "Hindi"})
                </h3>
                <div
                  style={{ display: "flex", gap: "10px", alignItems: "center" }}
                >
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
                      <span style={{ color: "#28a745", fontSize: "14px", fontWeight: "500" }}>
                        ✅ MathJax Ready
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <MathJaxContainer className="question-preview">
                <div className="preview-question">
                  <h4>Question:</h4>
                  <div className="math-content">
                    {currentLanguage === "english"
                      ? formData.questionEng
                      : formData.questionHindi || "No Hindi question added"}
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
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={(e) => handleSubmit(e, "saveAndNext")}
              className="btn-secondary"
            >
              Save & Add Next
            </button>
            <button type="submit" className="btn-primary">
              Save Question
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddQuestion;
