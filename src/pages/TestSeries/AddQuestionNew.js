import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import MathToolbar from "../../components/MathToolbar";
import ChemistryToolbar from "../../components/ChemistryToolbar";
import EquationRenderer from "../../components/EquationRenderer";
import { showError, showSuccess, showWarning } from "../../utils/sweetAlert";
import "./AddQuestion.css";
import "../../styles/MathJax.css";
import "../../styles/ChemistryToolbar.css";
import "katex/dist/katex.min.css";

function AddQuestionNew() {
  const navigate = useNavigate();
  const { seriesId, sectionId } = useParams();
  const textareaRefs = useRef({});
  const lastFocusedTextarea = useRef(null);

  const [currentLanguage, setCurrentLanguage] = useState("english");
  const [previewMode, setPreviewMode] = useState(false);
  const [activeToolbar, setActiveToolbar] = useState("math");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [sectionName, setSectionName] = useState("");
  const [questions, setQuestions] = useState([]);

  const [formData, setFormData] = useState({
    questionType: "SINGLE_CORRECT",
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
    correctAnswers: [], // For MULTI_CORRECT
    numericalValue: "",
    numericalRanges: [],
    marks: "4",
    negativeMarks: "1",
    topic_name: "",
    questionImage: null,
    imagePreview: null,
  });

  const [errors, setErrors] = useState({});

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

          // Auto-detect chemistry section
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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: null });
    }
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

  // Wrap selected text with math delimiters
  const wrapWithMath = (type) => {
    let targetElement = document.activeElement;
    if (!targetElement || targetElement.tagName !== "TEXTAREA") {
      targetElement = lastFocusedTextarea.current;
    }

    if (targetElement && targetElement.tagName === "TEXTAREA") {
      const start = targetElement.selectionStart;
      const end = targetElement.selectionEnd;
      const fieldName = targetElement.name;
      const currentValue = formData[fieldName] || "";
      const selectedText = currentValue.substring(start, end);

      if (!selectedText) {
        showWarning(
          "Please select some text first to wrap with math delimiters."
        );
        return;
      }

      let wrappedText;
      if (type === "inline") {
        wrappedText = `\\(${selectedText}\\)`;
      } else if (type === "display") {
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

      // Set cursor position after the wrapped text
      setTimeout(() => {
        targetElement.focus();
        const cursorPos = start + wrappedText.length;
        targetElement.setSelectionRange(cursorPos, cursorPos);
      }, 10);
    } else {
      showWarning("Please click in a text field first.");
    }
  };

  // Insert equation symbol at cursor position
  const insertEquation = (latex) => {
    // Try to get the currently focused element first, otherwise use the last focused textarea
    let targetElement = document.activeElement;
    if (!targetElement || targetElement.tagName !== "TEXTAREA") {
      targetElement = lastFocusedTextarea.current;
    }

    if (targetElement && targetElement.tagName === "TEXTAREA") {
      const start = targetElement.selectionStart;
      const end = targetElement.selectionEnd;
      const fieldName = targetElement.name;
      const currentValue = formData[fieldName] || "";

      // Insert latex without wrapping - user can wrap later with wrapper buttons
      const newValue =
        currentValue.substring(0, start) + latex + currentValue.substring(end);

      setFormData({
        ...formData,
        [fieldName]: newValue,
      });

      // Set cursor position after inserted equation
      setTimeout(() => {
        targetElement.focus();
        const cursorPos = start + latex.length;
        targetElement.setSelectionRange(cursorPos, cursorPos);
      }, 10);
    } else {
      showWarning("Please click in a text field first, then select a symbol.");
    }
  };

  const fillDemoQuestion = () => {
    const questionType = formData.questionType;

    if (questionType === "SINGLE_CORRECT") {
      setFormData({
        ...formData,
        questionEng:
          "Evaluate the integral: \\(\\int_{0}^{\\pi} x \\sin(x) \\, dx\\)",
        optionAEng: "\\(\\pi\\)",
        optionBEng: "\\(2\\pi\\)",
        optionCEng: "\\(\\pi - 2\\)",
        optionDEng: "\\(\\pi + 1\\)",
        explanationEng:
          "Using integration by parts where \\(u = x\\) and \\(dv = \\sin(x)dx\\), we get: \\(\\int x\\sin(x)dx = -x\\cos(x) + \\int \\cos(x)dx = -x\\cos(x) + \\sin(x) + C\\). Evaluating from 0 to \\(\\pi\\) gives \\(\\pi\\).",
        questionHindi:
          "समाकलन का मान ज्ञात करें: \\(\\int_{0}^{\\pi} x \\sin(x) \\, dx\\)",
        optionAHindi: "\\(\\pi\\)",
        optionBHindi: "\\(2\\pi\\)",
        optionCHindi: "\\(\\pi - 2\\)",
        optionDHindi: "\\(\\pi + 1\\)",
        explanationHindi: "समाकलन भागों द्वारा हल करें।",
        correctAnswer: "A",
        correctAnswers: [],
        numericalValue: "",
        numericalRanges: [],
        topic_name: "Integration",
        questionImage: null,
        imagePreview: null,
      });
      setActiveToolbar("math");
    } else if (questionType === "MULTI_CORRECT") {
      setFormData({
        ...formData,
        questionEng:
          "Which of the following compounds exhibit geometrical isomerism?",
        optionAEng: "\\(\\ce{CH3-CH=CH-CH3}\\) (But-2-ene)",
        optionBEng: "\\(\\ce{CH2=CH-CH3}\\) (Propene)",
        optionCEng: "\\(\\ce{ClCH=CHCl}\\) (1,2-Dichloroethene)",
        optionDEng: "\\(\\ce{CH3-CH=CH2}\\) (Propene)",
        explanationEng:
          "Geometrical isomerism occurs in alkenes with different groups on each carbon of the double bond. But-2-ene \\(\\ce{CH3-CH=CH-CH3}\\) and 1,2-Dichloroethene \\(\\ce{ClCH=CHCl}\\) can exist as cis-trans isomers because each carbon of the double bond has two different groups attached.",
        questionHindi:
          "निम्नलिखित में से कौन से यौगिक ज्यामितीय समावयवता प्रदर्शित करते हैं?",
        optionAHindi: "\\(\\ce{CH3-CH=CH-CH3}\\) (ब्यूट-2-ईन)",
        optionBHindi: "\\(\\ce{CH2=CH-CH3}\\) (प्रोपीन)",
        optionCHindi: "\\(\\ce{ClCH=CHCl}\\) (1,2-डाइक्लोरोएथीन)",
        optionDHindi: "\\(\\ce{CH3-CH=CH2}\\) (प्रोपीन)",
        explanationHindi:
          "ज्यामितीय समावयवता तब होती है जब द्विबंध के प्रत्येक कार्बन पर विभिन्न समूह होते हैं।",
        correctAnswer: "",
        correctAnswers: ["A", "C"],
        numericalValue: "",
        numericalRanges: [],
        topic_name: "Isomerism",
        questionImage: null,
        imagePreview: null,
      });
      setActiveToolbar("chemistry");
    } else if (questionType === "NUMERICAL") {
      setFormData({
        ...formData,
        questionEng:
          "Calculate the wavelength (in nm) of light emitted when an electron transitions from n=4 to n=2 in a hydrogen atom. (Use Rydberg constant \\(R_H = 1.097 \\times 10^7 \\, m^{-1}\\))",
        optionAEng: "",
        optionBEng: "",
        optionCEng: "",
        optionDEng: "",
        explanationEng:
          "Using the Rydberg formula: $$\\frac{1}{\\lambda} = R_H \\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)$$ Where \\(n_1 = 2\\) and \\(n_2 = 4\\): $$\\frac{1}{\\lambda} = 1.097 \\times 10^7 \\left(\\frac{1}{4} - \\frac{1}{16}\\right) = 1.097 \\times 10^7 \\times \\frac{3}{16}$$ $$\\lambda = 486.27 \\, nm$$",
        questionHindi:
          "हाइड्रोजन परमाणु में n=4 से n=2 में इलेक्ट्रॉन संक्रमण पर उत्सर्जित प्रकाश की तरंगदैर्ध्य (nm में) की गणना करें। (रिडबर्ग स्थिरांक \\(R_H = 1.097 \\times 10^7 \\, m^{-1}\\) का उपयोग करें)",
        optionAHindi: "",
        optionBHindi: "",
        optionCHindi: "",
        optionDHindi: "",
        explanationHindi:
          "रिडबर्ग सूत्र का उपयोग करते हुए: $$\\frac{1}{\\lambda} = R_H \\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)$$ उत्तर: 486.27 nm",
        correctAnswer: "",
        correctAnswers: [],
        numericalValue: "486.27",
        numericalRanges: [],
        topic_name: "Atomic Structure",
        questionImage: null,
        imagePreview: null,
      });
      setActiveToolbar("math");
    } else if (questionType === "MATCH") {
      setFormData({
        ...formData,
        questionEng:
          "Match the following functional groups with their general formulas:",
        optionAEng: "Alcohol - \\(\\ce{R-OH}\\)",
        optionBEng: "Aldehyde - \\(\\ce{R-CHO}\\)",
        optionCEng: "Ketone - \\(\\ce{R-CO-R'}\\)",
        optionDEng: "Carboxylic Acid - \\(\\ce{R-COOH}\\)",
        explanationEng:
          "Functional groups are specific groups of atoms within molecules that determine the characteristic chemical reactions of those molecules. Each has a unique structure and formula.",
        questionHindi:
          "निम्नलिखित क्रियात्मक समूहों को उनके सामान्य सूत्रों से मिलाएं:",
        optionAHindi: "एल्कोहल - \\(\\ce{R-OH}\\)",
        optionBHindi: "एल्डिहाइड - \\(\\ce{R-CHO}\\)",
        optionCHindi: "कीटोन - \\(\\ce{R-CO-R'}\\)",
        optionDHindi: "कार्बोक्सिलिक अम्ल - \\(\\ce{R-COOH}\\)",
        explanationHindi:
          "क्रियात्मक समूह अणुओं के भीतर परमाणुओं के विशिष्ट समूह होते हैं।",
        correctAnswer: "",
        correctAnswers: [],
        numericalValue: "",
        numericalRanges: [],
        topic_name: "Organic Chemistry",
        questionImage: null,
        imagePreview: null,
      });
      setActiveToolbar("chemistry");
    }

    showSuccess(`Demo ${questionType.replace("_", " ")} question loaded!`);
  };

  const fillMathDemo = () => {
    setFormData({
      ...formData,
      questionType: "SINGLE_CORRECT",
      questionEng:
        "Evaluate the integral: \\(\\int_{0}^{\\pi} x \\sin(x) \\, dx\\)",
      optionAEng: "\\(\\pi\\)",
      optionBEng: "\\(2\\pi\\)",
      optionCEng: "\\(\\pi - 2\\)",
      optionDEng: "\\(\\pi + 1\\)",
      explanationEng:
        "Using integration by parts where \\(u = x\\) and \\(dv = \\sin(x)dx\\), we get: \\(\\int x\\sin(x)dx = -x\\cos(x) + \\int \\cos(x)dx = -x\\cos(x) + \\sin(x) + C\\). Evaluating from 0 to \\(\\pi\\) gives \\(\\pi\\).",
      questionHindi:
        "समाकलन का मान ज्ञात करें: \\(\\int_{0}^{\\pi} x \\sin(x) \\, dx\\)",
      optionAHindi: "\\(\\pi\\)",
      optionBHindi: "\\(2\\pi\\)",
      optionCHindi: "\\(\\pi - 2\\)",
      optionDHindi: "\\(\\pi + 1\\)",
      explanationHindi: "समाकलन भागों द्वारा हल करें।",
      correctAnswer: "A",
      correctAnswers: [],
      numericalValue: "",
      numericalRanges: [],
      topic_name: "Integration",
      questionImage: null,
      imagePreview: null,
    });
    setActiveToolbar("math");
  };

  const fillChemistryDemo = () => {
    setFormData({
      ...formData,
      questionType: "SINGLE_CORRECT",
      questionEng:
        "When \\(\\ce{HCl}\\) is dissolved in water at concentration \\(10^{-3}\\) M, what is the pH?",
      optionAEng: "pH = 2",
      optionBEng: "pH = 3",
      optionCEng: "pH = 4",
      optionDEng: "pH = 7",
      explanationEng:
        "\\(\\ce{HCl}\\) is a strong acid that dissociates completely: \\(\\ce{HCl -> H+ + Cl-}\\). For \\(10^{-3}\\) M solution, \\([\\ce{H+}] = 10^{-3}\\) M. Therefore, \\(\\text{pH} = -\\log(10^{-3}) = 3\\).",
      questionHindi:
        "जब \\(\\ce{HCl}\\) को पानी में \\(10^{-3}\\) M सांद्रता पर घोला जाता है, तो pH क्या है?",
      optionAHindi: "pH = 2",
      optionBHindi: "pH = 3",
      optionCHindi: "pH = 4",
      optionDHindi: "pH = 7",
      explanationHindi: "\\(\\ce{HCl}\\) एक प्रबल अम्ल है।",
      correctAnswer: "B",
      correctAnswers: [],
      numericalValue: "",
      numericalRanges: [],
      topic_name: "Acids and Bases",
      questionImage: null,
      imagePreview: null,
    });
    setActiveToolbar("chemistry");
  };

  const fillComplexMathDemo = () => {
    setFormData({
      ...formData,
      questionType: "SINGLE_CORRECT",
      questionEng:
        "Evaluate the integral \\(\\int_0^{\\pi} x^{2} \\sin(x) \\, dx\\) using integration by parts.",
      optionAEng: "\\(\\pi^{2} - 4\\)",
      optionBEng: "\\(\\pi^{2}\\)",
      optionCEng: "\\(2\\pi\\)",
      optionDEng: "\\(\\pi^{2} + 4\\)",
      explanationEng:
        "Using integration by parts twice with $$u = x^{2}, dv = \\sin(x)dx$$ First application: $$\\int x^{2}\\sin(x)dx = -x^{2}\\cos(x) + 2\\int x\\cos(x)dx$$ Second application: $$\\int x\\cos(x)dx = x\\sin(x) + \\cos(x)$$ Combining and evaluating from \\(0\\) to \\(\\pi\\): $$\\int_0^{\\pi} x^{2}\\sin(x)dx = [-x^{2}\\cos(x) + 2x\\sin(x) + 2\\cos(x)]_0^{\\pi} = \\pi^{2} - 4$$",
      questionHindi:
        "समाकलन \\(\\int_0^{\\pi} x^{2} \\sin(x) \\, dx\\) का मान भागों द्वारा समाकलन का उपयोग करके ज्ञात करें।",
      optionAHindi: "\\(\\pi^{2} - 4\\)",
      optionBHindi: "\\(\\pi^{2}\\)",
      optionCHindi: "\\(2\\pi\\)",
      optionDHindi: "\\(\\pi^{2} + 4\\)",
      explanationHindi:
        "भागों द्वारा समाकलन का उपयोग करते हुए $$u = x^{2}, dv = \\sin(x)dx$$ के साथ दो बार: उत्तर \\(\\pi^{2} - 4\\) है।",
      correctAnswer: "A",
      correctAnswers: [],
      numericalValue: "",
      numericalRanges: [],
      topic_name: "Integration by Parts",
      questionImage: null,
      imagePreview: null,
    });
    setActiveToolbar("math");
  };

  const validateForm = () => {
    const newErrors = {};

    // English question validation
    if (!formData.questionEng.trim()) {
      newErrors.questionEng = "English question text is required";
    }

    // Marks validation
    if (!formData.marks || parseFloat(formData.marks) <= 0) {
      newErrors.marks = "Positive marks is required";
    }

    // Question type specific validation
    if (formData.questionType === "SINGLE_CORRECT" || formData.questionType === "MULTI_CORRECT") {
      // Validate options for MCQ types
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

      // Hindi options validation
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

      // Correct answer validation
      if (formData.questionType === "SINGLE_CORRECT" && !formData.correctAnswer) {
        newErrors.correctAnswer = "Please select a correct answer";
      }
      if (formData.questionType === "MULTI_CORRECT" && formData.correctAnswers.length === 0) {
        newErrors.correctAnswers = "Please select at least one correct answer";
      }
    } else if (formData.questionType === "NUMERICAL") {
      // Validate numerical value
      if (!formData.numericalValue || formData.numericalValue.trim() === "") {
        newErrors.numericalValue = "Numerical value is required";
      }
    }

    // Hindi question validation
    if (!formData.questionHindi.trim()) {
      newErrors.questionHindi = "Hindi question text is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (action = "save") => {
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Create FormData for file upload
      const formDataToSend = new FormData();

      // Add required fields according to Laravel API specification
      formDataToSend.append("section_id", sectionId);

      // Optional topic name
      if (formData.topic_name.trim()) {
        formDataToSend.append("topic_name", formData.topic_name);
      }

      // Question type
      formDataToSend.append("question_type", formData.questionType);

      // English question
      formDataToSend.append("question_en", formData.questionEng);

      // Hindi question
      if (formData.questionHindi.trim()) {
        formDataToSend.append("question_hi", formData.questionHindi);
      }

      // Marks
      formDataToSend.append("marks", formData.marks);
      if (formData.negativeMarks) {
        formDataToSend.append("negative_marks", formData.negativeMarks);
      }

      // Handle different question types
      if (formData.questionType === "SINGLE_CORRECT") {
        // Correct answer (A, B, C, or D)
        formDataToSend.append("correct_answer", formData.correctAnswer);

        // Options array structure
        const options = [
          {
            key: "A",
            option_en: formData.optionAEng,
            option_hi: formData.optionAHindi || null,
          },
          {
            key: "B",
            option_en: formData.optionBEng,
            option_hi: formData.optionBHindi || null,
          },
          {
            key: "C",
            option_en: formData.optionCEng,
            option_hi: formData.optionCHindi || null,
          },
          {
            key: "D",
            option_en: formData.optionDEng,
            option_hi: formData.optionDHindi || null,
          },
        ];

        // Append options as JSON array
        options.forEach((option, index) => {
          formDataToSend.append(`options[${index}][key]`, option.key);
          formDataToSend.append(`options[${index}][option_en]`, option.option_en);
          if (option.option_hi) {
            formDataToSend.append(`options[${index}][option_hi]`, option.option_hi);
          }
        });
      } else if (formData.questionType === "MULTI_CORRECT") {
        // Correct answers (comma-separated like "A,C,D")
        formDataToSend.append("correct_answer", formData.correctAnswers.join(","));

        // Options array
        const options = [
          {
            key: "A",
            option_en: formData.optionAEng,
            option_hi: formData.optionAHindi || null,
          },
          {
            key: "B",
            option_en: formData.optionBEng,
            option_hi: formData.optionBHindi || null,
          },
          {
            key: "C",
            option_en: formData.optionCEng,
            option_hi: formData.optionCHindi || null,
          },
          {
            key: "D",
            option_en: formData.optionDEng,
            option_hi: formData.optionDHindi || null,
          },
        ];

        options.forEach((option, index) => {
          formDataToSend.append(`options[${index}][key]`, option.key);
          formDataToSend.append(`options[${index}][option_en]`, option.option_en);
          if (option.option_hi) {
            formDataToSend.append(`options[${index}][option_hi]`, option.option_hi);
          }
        });
      } else if (formData.questionType === "NUMERICAL") {
        // Numerical value
        formDataToSend.append("numerical_value", formData.numericalValue);
        
        // Numerical ranges (if any)
        if (formData.numericalRanges.length > 0) {
          formData.numericalRanges.forEach((range, index) => {
            formDataToSend.append(`numerical_ranges[${index}]`, range);
          });
        }
      } else if (formData.questionType === "MATCH") {
        // For MATCH type questions - implement based on your requirements
        // This is a placeholder for match-type questions
        const options = [
          {
            key: "A",
            option_en: formData.optionAEng,
            option_hi: formData.optionAHindi || null,
          },
          {
            key: "B",
            option_en: formData.optionBEng,
            option_hi: formData.optionBHindi || null,
          },
          {
            key: "C",
            option_en: formData.optionCEng,
            option_hi: formData.optionCHindi || null,
          },
          {
            key: "D",
            option_en: formData.optionDEng,
            option_hi: formData.optionDHindi || null,
          },
        ];

        options.forEach((option, index) => {
          formDataToSend.append(`options[${index}][key]`, option.key);
          formDataToSend.append(`options[${index}][option_en]`, option.option_en);
          if (option.option_hi) {
            formDataToSend.append(`options[${index}][option_hi]`, option.option_hi);
          }
        });
      }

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
            questionType: formData.questionType, // Keep the same question type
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
            correctAnswers: [],
            numericalValue: "",
            numericalRanges: [],
            marks: formData.marks, // Keep the same marks
            negativeMarks: formData.negativeMarks, // Keep the same negative marks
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

  const renderFieldWithPreview = (fieldName, label, rows = 3) => {
    const value = formData[fieldName] || "";
    const error = errors[fieldName];

    return (
      <div className="form-group">
        <label>{label}</label>
        {!previewMode ? (
          <>
            <textarea
              ref={(el) => (textareaRefs.current[fieldName] = el)}
              name={fieldName}
              value={value}
              onChange={handleChange}
              onFocus={(e) => (lastFocusedTextarea.current = e.target)}
              rows={rows}
              className={error ? "error" : ""}
              placeholder={`Enter ${label.toLowerCase()}... Use \\( \\) for equations`}
            />
            {error && <span className="error-message">{error}</span>}
          </>
        ) : (
          <div className="preview-box">
            <EquationPreview text={value} />
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="add-question-container">
      <div className="page-header">
        <div>
          <h1>Add New Question</h1>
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
          <button onClick={() => navigate(-1)} className="btn-secondary">
            ← Back
          </button>
        </div>
      </div>

      {/* Toolbar Selector */}
      <div className="toolbar-selector">
        <button
          className={`toolbar-tab ${activeToolbar === "math" ? "active" : ""}`}
          onClick={() => setActiveToolbar("math")}
        >
          � Math Symbols
        </button>
        <button
          className={`toolbar-tab ${
            activeToolbar === "chemistry" ? "active" : ""
          }`}
          onClick={() => setActiveToolbar("chemistry")}
        >
          🧪 Chemistry Symbols
        </button>
      </div>

      {/* Math & Chemistry Toolbars */}
      {activeToolbar === "math" ? (
        <MathToolbar onInsert={insertEquation} />
      ) : (
        <ChemistryToolbar onInsert={insertEquation} />
      )}

      {/* Demo Buttons */}
      <div className="demo-buttons">
        <button onClick={fillDemoQuestion} className="btn-demo btn-demo-primary">
          ✨ Fill Demo Question
        </button>
        <button onClick={fillMathDemo} className="btn-demo">
          📐 Fill Math Demo
        </button>
        <button onClick={fillChemistryDemo} className="btn-demo">
          🧪 Fill Chemistry Demo
        </button>
      </div>

      {/* Language & Preview Toggle */}
      <div className="controls">
        <div className="language-selector">
          <button
            className={currentLanguage === "english" ? "active" : ""}
            onClick={() => setCurrentLanguage("english")}
          >
            English
          </button>
          <button
            className={currentLanguage === "hindi" ? "active" : ""}
            onClick={() => setCurrentLanguage("hindi")}
          >
            हिंदी
          </button>
        </div>
        <button
          type="button"
          className="wrap-btn"
          onClick={() => wrapWithMath("inline")}
          title="Wrap selected text with inline math \\( \\)"
        >
          📝 Inline Math \\( \\)
        </button>
        <button
          type="button"
          className="wrap-btn"
          onClick={() => wrapWithMath("display")}
          title="Wrap selected text with display math $$ $$"
        >
          📊 Display Math $$ $$
        </button>
        <button
          className={`preview-toggle ${previewMode ? "active" : ""}`}
          onClick={() => setPreviewMode(!previewMode)}
        >
          {previewMode ? "📝 Edit Mode" : "👁 Preview Mode"}
        </button>
      </div>

      {/* Form Fields */}
      <div className="question-form">
        {/* Question Type Selection */}
        <div className="form-group">
          <label>Question Type *</label>
          <select
            name="questionType"
            value={formData.questionType}
            onChange={handleChange}
            className={errors.questionType ? "error" : ""}
          >
            <option value="SINGLE_CORRECT">Single Correct Answer (MCQ)</option>
            <option value="MULTI_CORRECT">Multiple Correct Answers</option>
            <option value="NUMERICAL">Numerical Type</option>
            {/* <option value="MATCH">Match the Following</option> */}
          </select>
          {errors.questionType && <span className="error-message">{errors.questionType}</span>}
        </div>

        {/* Marks Fields */}
        <div className="form-row">
          <div className="form-group">
            <label>Positive Marks *</label>
            <input
              type="number"
              name="marks"
              value={formData.marks}
              onChange={handleChange}
              min="0"
              step="0.25"
              placeholder="e.g., 4"
              className={errors.marks ? "error" : ""}
            />
            {errors.marks && <span className="error-message">{errors.marks}</span>}
          </div>
          <div className="form-group">
            <label>Negative Marks</label>
            <input
              type="number"
              name="negativeMarks"
              value={formData.negativeMarks}
              onChange={handleChange}
              min="0"
              step="0.25"
              placeholder="e.g., 1"
            />
          </div>
        </div>

        {currentLanguage === "english" ? (
          <>
            {renderFieldWithPreview("questionEng", "Question (English)", 4)}
            
            {/* Conditional Rendering Based on Question Type */}
            {(formData.questionType === "SINGLE_CORRECT" || 
              formData.questionType === "MULTI_CORRECT" || 
              formData.questionType === "MATCH") && (
              <>
                {renderFieldWithPreview("optionAEng", "Option A", 2)}
                {renderFieldWithPreview("optionBEng", "Option B", 2)}
                {renderFieldWithPreview("optionCEng", "Option C", 2)}
                {renderFieldWithPreview("optionDEng", "Option D", 2)}
              </>
            )}

            {formData.questionType === "NUMERICAL" && (
              <div className="form-group">
                <label>Numerical Answer Value *</label>
                <input
                  type="number"
                  name="numericalValue"
                  value={formData.numericalValue}
                  onChange={handleChange}
                  step="any"
                  placeholder="e.g., 3.14"
                  className={errors.numericalValue ? "error" : ""}
                />
                {errors.numericalValue && <span className="error-message">{errors.numericalValue}</span>}
                <small style={{color: "#666", fontSize: "12px"}}>Enter the correct numerical answer</small>
              </div>
            )}

            {renderFieldWithPreview(
              "explanationEng",
              "Explanation (English)",
              5
            )}
          </>
        ) : (
          <>
            {renderFieldWithPreview("questionHindi", "प्रश्न (हिंदी)", 4)}
            
            {/* Conditional Rendering Based on Question Type */}
            {(formData.questionType === "SINGLE_CORRECT" || 
              formData.questionType === "MULTI_CORRECT" || 
              formData.questionType === "MATCH") && (
              <>
                {renderFieldWithPreview("optionAHindi", "विकल्प A", 2)}
                {renderFieldWithPreview("optionBHindi", "विकल्प B", 2)}
                {renderFieldWithPreview("optionCHindi", "विकल्प C", 2)}
                {renderFieldWithPreview("optionDHindi", "विकल्प D", 2)}
              </>
            )}

            {formData.questionType === "NUMERICAL" && (
              <div className="form-group">
                <label>संख्यात्मक उत्तर मान *</label>
                <input
                  type="number"
                  name="numericalValue"
                  value={formData.numericalValue}
                  onChange={handleChange}
                  step="any"
                  placeholder="उदा., 3.14"
                  className={errors.numericalValue ? "error" : ""}
                />
                {errors.numericalValue && <span className="error-message">{errors.numericalValue}</span>}
                <small style={{color: "#666", fontSize: "12px"}}>सही संख्यात्मक उत्तर दर्ज करें</small>
              </div>
            )}

            {renderFieldWithPreview("explanationHindi", "व्याख्या (हिंदी)", 5)}
          </>
        )}

        {/* Common Fields */}
        {formData.questionType === "SINGLE_CORRECT" && (
          <div className="form-group">
            <label>Correct Answer *</label>
            <select
              name="correctAnswer"
              value={formData.correctAnswer}
              onChange={handleChange}
              className={errors.correctAnswer ? "error" : ""}
            >
              <option value="A">A</option>
              <option value="B">B</option>
              <option value="C">C</option>
              <option value="D">D</option>
            </select>
            {errors.correctAnswer && <span className="error-message">{errors.correctAnswer}</span>}
          </div>
        )}

        {formData.questionType === "MULTI_CORRECT" && (
          <div className="form-group">
            <label>Correct Answers * (Select all that apply)</label>
            <div className="checkbox-group">
              <p className="hint-text">Select all correct options:</p>
              {["A", "B", "C", "D"].map((option) => (
                <label key={option} className="checkbox-label">
                  <input
                    type="checkbox"
                    className="checkbox-input"
                    checked={formData.correctAnswers.includes(option)}
                    onChange={(e) => {
                      const newCorrectAnswers = e.target.checked
                        ? [...formData.correctAnswers, option]
                        : formData.correctAnswers.filter((a) => a !== option);
                      setFormData({ ...formData, correctAnswers: newCorrectAnswers });
                    }}
                  />
                  <span className="checkbox-text">Option {option}</span>
                </label>
              ))}
              {formData.correctAnswers.length > 0 && (
                <div className="selected-answers">
                  Selected: {formData.correctAnswers.join(", ")}
                </div>
              )}
            </div>
            {errors.correctAnswers && <span className="error-message">{errors.correctAnswers}</span>}
          </div>
        )}

        <div className="form-group">
          <label>Topic Name</label>
          <input
            type="text"
            name="topic_name"
            value={formData.topic_name}
            onChange={handleChange}
            placeholder="e.g., Calculus, Organic Chemistry"
          />
        </div>

        {/* Image Upload */}
        <div className="form-group">
          <label>Question Image (Optional)</label>
          {formData.imagePreview ? (
            <div className="image-preview">
              <img src={formData.imagePreview} alt="Preview" />
              <button onClick={removeImage} className="btn-remove">
                ✕ Remove
              </button>
            </div>
          ) : (
            <input type="file" accept="image/*" onChange={handleImageUpload} />
          )}
        </div>

        {/* Submit Buttons */}
        <div className="form-actions">
          <button
            onClick={() => handleSubmit("save")}
            disabled={isSubmitting}
            className="btn-primary"
          >
            {isSubmitting ? "Saving..." : "💾 Save Question"}
          </button>
          <button
            onClick={() => handleSubmit("saveAndNext")}
            disabled={isSubmitting}
            className="btn-success"
          >
            💾 Save & Add Next
          </button>
        </div>
      </div>
    </div>
  );
}

// Helper component to render text with equations
const EquationPreview = ({ text }) => {
  if (!text) return <p className="empty-preview">No content</p>;

  // Split text by inline math \(...\) and display math $$...$$
  const parts = [];
  let lastIndex = 0;

  // Improved regex patterns to handle nested braces and complex equations
  const inlineRegex = /\\\((.+?)\\\)/gs;
  const displayRegex = /\$\$(.+?)\$\$/gs;

  // Find all matches
  const allMatches = [];
  let match;

  // Reset regex lastIndex
  inlineRegex.lastIndex = 0;
  displayRegex.lastIndex = 0;

  while ((match = inlineRegex.exec(text)) !== null) {
    allMatches.push({
      index: match.index,
      length: match[0].length,
      latex: match[1].trim(),
      type: "inline",
    });
  }

  // Reset for display regex
  displayRegex.lastIndex = 0;

  while ((match = displayRegex.exec(text)) !== null) {
    allMatches.push({
      index: match.index,
      length: match[0].length,
      latex: match[1].trim(),
      type: "display",
    });
  }

  // Sort by index to maintain order
  allMatches.sort((a, b) => a.index - b.index);

  // Build parts array
  allMatches.forEach((m, i) => {
    // Add text before match
    if (m.index > lastIndex) {
      parts.push({ type: "text", content: text.substring(lastIndex, m.index) });
    }
    // Add equation
    parts.push({ type: m.type, content: m.latex });
    lastIndex = m.index + m.length;
  });

  // Add remaining text
  if (lastIndex < text.length) {
    parts.push({ type: "text", content: text.substring(lastIndex) });
  }

  if (parts.length === 0) {
    parts.push({ type: "text", content: text });
  }

  return (
    <div className="equation-preview">
      {parts.map((part, index) => {
        if (part.type === "text") {
          return <span key={index}>{part.content}</span>;
        } else if (part.type === "inline") {
          return (
            <EquationRenderer
              key={index}
              latex={part.content}
              displayMode={false}
            />
          );
        } else if (part.type === "display") {
          return (
            <EquationRenderer
              key={index}
              latex={part.content}
              displayMode={true}
            />
          );
        }
        return null;
      })}
    </div>
  );
};

export default AddQuestionNew;
