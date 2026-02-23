import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTest } from "../context/TestContext";
import Timer from "../components/Timer";
import QuestionPalette from "../components/QuestionPalette";
import Modal from "../components/Modal";
import MathRenderer from "../components/MathRenderer";
import testService from "../services/testService";
import { LANGUAGES } from "../utils/constants";
import "../styles/test.css";
import "katex/dist/katex.min.css";

const TestInterface = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    testData,
    currentQuestion,
    questions,
    responses,
    answers,
    language,
    timeRemaining,
    currentSection,
    attemptId,
    isSubmitting,
    initializeTest,
    saveResponse,
    goToQuestion,
    nextQuestion,
    previousQuestion,
    toggleLanguage,
    getQuestionStatus,
    getSummary,
    setTimeRemaining,
    setCurrentSection,
    setIsSubmitting,
  } = useTest();

  const [loading, setLoading] = useState(true);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showSectionCompleteModal, setShowSectionCompleteModal] =
    useState(false);
  const [showSubmitSectionModal, setShowSubmitSectionModal] = useState(false);
  const [nextSectionInfo, setNextSectionInfo] = useState(null);

  useEffect(() => {
    // Add class to body to prevent scrolling
    document.body.classList.add("test-active");

    // Initialize test data
    initializeTestData();

    // Cleanup on unmount
    return () => {
      document.body.classList.remove("test-active");
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const initializeTestData = async () => {
    try {
      // Get attempt_id from localStorage
      const storedAttemptId = localStorage.getItem(`test_${id}_attemptId`);
      const storedAttemptNo = localStorage.getItem(`test_${id}_attemptNo`);

      if (!storedAttemptId) {
        alert(
          "No active attempt found. Please start the test from test details page."
        );
        navigate(`/test-details/${id}`);
        return;
      }

      // Fetch sections with questions from API
      const result = await testService.getSectionsWithQuestions(id);

      if (!result.success) {
        console.error("Failed to fetch sections:", result.message);
        alert(result.message || "Failed to load test data.");
        setLoading(false);
        return;
      }

      // Transform API data for sections
      const sections = result.data.map((section) => ({
        id: section.id,
        name: section.name,
        duration: section.duration_minutes,
        questionsCount: section.total_questions,
        positiveMarks: section.positive_marks,
        negativeMarks: section.negative_marks,
      }));

      const testData = {
        id: id,
        name: "Test Series", // Can be fetched from previous API call if needed
        sections: sections,
      };

      // Transform questions from all sections
      let questionNumber = 1;
      const allQuestions = [];

      result.data.forEach((section) => {
        section.questions?.forEach((q) => {
          // Construct full image URL if image exists
          let imageUrl = null;
          if (q.image) {
            // If image is already a full URL, use it as is
            if (
              q.image.startsWith("http://") ||
              q.image.startsWith("https://")
            ) {
              imageUrl = q.image;
            } else {
              // Otherwise, construct full URL using API base URL
              const baseUrl =
                process.env.REACT_APP_API_URL ||
                "https://api.jupiterinstitution.com";
              imageUrl = `${baseUrl}${q.image.startsWith("/") ? "" : "/"}${
                q.image
              }`;
            }
          }

          // Build dynamic options array from API response
          const options = [];
          
          if (q.options && Array.isArray(q.options)) {
            q.options.forEach(option => {
              options.push({
                id: option.option_key?.toLowerCase() || option.option_key,
                text: { 
                  english: option.option_en || '', 
                  hindi: option.option_hi || option.option_en || ''
                },
              });
            });
          }

          // Determine question type
          const questionType = q.question_type || 'SINGLE_CORRECT';

          allQuestions.push({
            id: q.id,
            sectionId: section.id,
            questionNumber: questionNumber++,
            topicName: q.topic_name,
            questionType: questionType,
            questionText: {
              english: q.question_en,
              hindi: q.question_hi,
            },
            hasImage: !!q.image,
            imageUrl: imageUrl,
            options: options,
            correctAnswer: q.correct_answer,
            numericalValue: q.numerical_value,
            numericalRanges: q.numerical_ranges,
            marks: parseFloat(q.marks) || 4,
            negativeMarks: parseFloat(q.negative_marks) || 1,
            explanation: {
              english: q.explanation_en,
              hindi: q.explanation_hi,
            },
          });
        });
      });

      initializeTest(
        testData,
        parseInt(storedAttemptId),
        parseInt(storedAttemptNo),
        allQuestions
      );
      setLoading(false);
    } catch (error) {
      console.error("Error initializing test:", error);
      alert("Failed to initialize test. Please try again.");
      setLoading(false);
    }
  };

  const handleOptionSelect = (optionId) => {
    const currentQ = questions[currentQuestion];
    
    if (currentQ.questionType === 'MULTI_CORRECT') {
      // Handle multi-select
      const currentResponse = responses[currentQ.id];
      const selectedOptions = currentResponse?.selectedOptions || [];
      
      let newSelectedOptions;
      if (selectedOptions.includes(optionId)) {
        // Remove option if already selected
        newSelectedOptions = selectedOptions.filter(id => id !== optionId);
      } else {
        // Add option
        newSelectedOptions = [...selectedOptions, optionId];
      }
      
      saveResponse(currentQ.id, {
        selectedOptions: newSelectedOptions,
        isMarkedForReview: currentResponse?.isMarkedForReview || false,
      });
    } else {
      // Handle single select
      saveResponse(currentQ.id, {
        selectedOption: optionId,
        isMarkedForReview: responses[currentQ.id]?.isMarkedForReview || false,
      });
    }
  };

  const handleNumericalInput = (value) => {
    const currentQ = questions[currentQuestion];
    saveResponse(currentQ.id, {
      numericalAnswer: value,
      isMarkedForReview: responses[currentQ.id]?.isMarkedForReview || false,
    });
  };

  const handleSaveAndNext = () => {
    nextQuestion();
  };

  const handleMarkForReview = () => {
    const currentQ = questions[currentQuestion];
    saveResponse(currentQ.id, {
      ...responses[currentQ.id],
      isMarkedForReview: !responses[currentQ.id]?.isMarkedForReview,
    });
  };

  const handleClearResponse = () => {
    const currentQ = questions[currentQuestion];
    
    if (currentQ.questionType === 'MULTI_CORRECT') {
      saveResponse(currentQ.id, {
        selectedOptions: [],
        isMarkedForReview: responses[currentQ.id]?.isMarkedForReview || false,
      });
    } else if (currentQ.questionType === 'NUMERICAL') {
      saveResponse(currentQ.id, {
        numericalAnswer: '',
        isMarkedForReview: responses[currentQ.id]?.isMarkedForReview || false,
      });
    } else {
      saveResponse(currentQ.id, {
        selectedOption: null,
        isMarkedForReview: responses[currentQ.id]?.isMarkedForReview || false,
      });
    }
  };

  const handleSectionTimeUp = () => {
    // Auto-submit section when time expires
    const nextSectionIndex = currentSection + 1;

    if (nextSectionIndex < testData.sections.length) {
      // Move to next section
      setNextSectionInfo(testData.sections[nextSectionIndex]);
      setShowSectionCompleteModal(true);
    } else {
      // Last section complete - submit test
      handleSubmitTest();
    }
  };

  const handleMoveToNextSection = () => {
    setShowSectionCompleteModal(false);
    const nextSectionIndex = currentSection + 1;
    setCurrentSection(nextSectionIndex);

    // Find first question of next section
    const nextSectionFirstQuestion = questions.findIndex(
      (q) => q.sectionId === testData.sections[nextSectionIndex].id
    );
    goToQuestion(nextSectionFirstQuestion);

    // Set timer for next section
    setTimeRemaining(testData.sections[nextSectionIndex].duration * 60);
  };

  const handleSubmitTest = () => {
    setShowSubmitModal(true);
  };

  const confirmSubmitTest = async () => {
    if (isSubmitting) return;

    setIsSubmitting(true);
    try {
      // Submit all answers together
      const result = await testService.submitTestAttempt(attemptId, answers);

      if (result.success) {
        // Clear localStorage
        localStorage.removeItem(`test_${id}_attemptId`);
        localStorage.removeItem(`test_${id}_attemptNo`);

        // Navigate to results page with attempt_id
        navigate(`/test/${id}/result/${attemptId}`);
      } else {
        alert(result.message || "Failed to submit test. Please try again.");
        setIsSubmitting(false);
      }
    } catch (error) {
      console.error("Error submitting test:", error);
      alert("An error occurred while submitting the test. Please try again.");
      setIsSubmitting(false);
    }
  };

  const handleSubmitSection = () => {
    // Move to next section without submitting
    setShowSubmitSectionModal(true);
  };

  const confirmSubmitSection = () => {
    setShowSubmitSectionModal(false);
    
    const nextSectionIndex = currentSection + 1;

    if (nextSectionIndex < testData.sections.length) {
      // Move to next section
      setNextSectionInfo(testData.sections[nextSectionIndex]);
      setShowSectionCompleteModal(true);
    } else {
      // Last section - show test submit modal
      handleSubmitTest();
    }
  };

  if (loading || !testData) {
    return <div>Loading...</div>;
  }

  const currentQ = questions[currentQuestion];
  const currentSectionData = testData.sections[currentSection];

  // Filter questions for current section only
  const currentSectionQuestions = questions.filter(
    (q) => q.sectionId === currentSectionData.id
  );

  // Get current question index within the section
  const currentQuestionInSection = currentSectionQuestions.findIndex(
    (q) => q.id === currentQ?.id
  );

  const summary = getSummary();
  const currentResponse = responses[currentQ?.id];
  const selectedOption = currentResponse?.selectedOption;
  const selectedOptions = currentResponse?.selectedOptions || [];
  const numericalAnswer = currentResponse?.numericalAnswer || '';
  const isMarkedForReview = currentResponse?.isMarkedForReview;
  
  // Check if response exists based on question type
  const hasResponse = currentQ?.questionType === 'MULTI_CORRECT' 
    ? selectedOptions.length > 0
    : currentQ?.questionType === 'NUMERICAL'
    ? numericalAnswer !== ''
    : !!selectedOption;

  return (
    <div className="test-interface">
      {/* Header */}
      <div className="test-header">
        <div className="container test-header-content">
          <div className="test-header-left">
            <div className="test-name">{testData.name}</div>
            <div className="section-name">
              Section: {currentSectionData.name}
            </div>
          </div>
          <div className="test-header-right">
            <button className="language-toggle" onClick={toggleLanguage}>
              <i className="fas fa-globe"></i>{" "}
              {language === LANGUAGES.ENGLISH ? "English" : "हिंदी"}
            </button>
            <Timer
              seconds={timeRemaining}
              onTimeUp={handleSectionTimeUp}
              warning={300}
              danger={60}
            />
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="container test-body">
        {/* Question Container */}
        <div className="question-container">
          <div className="question-header">
            <span className="question-number">
              Question {currentQuestionInSection + 1} of{" "}
              {currentSectionQuestions.length}
            </span>
            <span className="question-type-badge">
              {currentQ?.questionType?.replace('_', ' ')}
            </span>
            <span className="question-marks">
              (+{currentQ?.marks || currentSectionData.positiveMarks} / -
              {currentQ?.negativeMarks || currentSectionData.negativeMarks})
            </span>
          </div>

          <div className="question-text">
            <MathRenderer text={currentQ?.questionText?.[language] || ''} />
          </div>

          {currentQ?.hasImage && currentQ?.imageUrl && (
            <img
              src={currentQ.imageUrl}
              alt="Question"
              className="question-image"
            />
          )}

          {/* Render based on question type */}
          {(currentQ?.questionType === 'SINGLE_CORRECT' || currentQ?.questionType === 'MULTI_CORRECT') && (
            <div className="options-container">
              {currentQ?.questionType === 'MULTI_CORRECT' && (
                <div className="multi-select-hint">
                  <i className="fas fa-info-circle"></i> Select all correct options
                </div>
              )}
              {currentQ?.options.map((option) => {
                const isSelected = currentQ?.questionType === 'MULTI_CORRECT'
                  ? selectedOptions.includes(option.id)
                  : selectedOption === option.id;
                
                return (
                  <div
                    key={option.id}
                    className={`option ${
                      isSelected ? "selected" : ""
                    }`}
                    onClick={() => handleOptionSelect(option.id)}
                  >
                    <div className={`option-${currentQ?.questionType === 'MULTI_CORRECT' ? 'checkbox' : 'radio'}`}>
                      {currentQ?.questionType === 'MULTI_CORRECT' && isSelected && (
                        <i className="fas fa-check"></i>
                      )}
                    </div>
                    <span className="option-label">{option.id.toUpperCase()}.</span>
                    <span className="option-text">
                      <MathRenderer text={option.text?.[language] || ''} />
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          {currentQ?.questionType === 'NUMERICAL' && (
            <div className="numerical-input-container">
              <label className="numerical-label">
                <i className="fas fa-calculator"></i> Enter your numerical answer:
              </label>
              <input
                type="number"
                step="any"
                className="numerical-input"
                value={numericalAnswer}
                onChange={(e) => handleNumericalInput(e.target.value)}
                placeholder="Enter answer (e.g., 486.27)"
              />
              <div className="numerical-hint">
                <i className="fas fa-info-circle"></i> Enter numerical value only (decimals allowed)
              </div>
            </div>
          )}

          <div className="question-actions">
            <button
              className="btn btn-secondary"
              onClick={handleClearResponse}
              disabled={!hasResponse}
            >
              Clear Response
            </button>
            <button
              className={`btn ${
                isMarkedForReview ? "btn-warning" : "btn-secondary"
              }`}
              onClick={handleMarkForReview}
            >
              {isMarkedForReview ? "⭐ Marked" : "Mark for Review"}
            </button>
            <button
              className="btn btn-secondary"
              onClick={previousQuestion}
              disabled={currentQuestion === 0}
            >
              ← Previous
            </button>
            <button className="btn btn-primary" onClick={handleSaveAndNext}>
              Save & Next →
            </button>
          </div>
        </div>

        {/* Sidebar */}
        <div className="test-sidebar">
          <div className="sidebar-sticky">
            {/* Question Palette */}
            <QuestionPalette
              questions={currentSectionQuestions}
              responses={responses}
              currentQuestion={currentQuestionInSection}
              onQuestionClick={(index) => {
                // Convert section-relative index to global index
                const globalIndex = questions.findIndex(
                  (q) => q.id === currentSectionQuestions[index].id
                );
                goToQuestion(globalIndex);
              }}
              getQuestionStatus={getQuestionStatus}
            />

            {/* Summary */}
            <div className="summary-card">
              <h4>Summary</h4>
              <div className="summary-items">
                <div className="summary-item">
                  <span className="summary-label">Answered:</span>
                  <span
                    className="summary-value"
                    style={{ color: "var(--success)" }}
                  >
                    {summary.answered}
                  </span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Not Answered:</span>
                  <span
                    className="summary-value"
                    style={{ color: "var(--error)" }}
                  >
                    {summary.notAnswered}
                  </span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Marked:</span>
                  <span
                    className="summary-value"
                    style={{ color: "var(--warning)" }}
                  >
                    {summary.marked}
                  </span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Not Visited:</span>
                  <span
                    className="summary-value"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {summary.notVisited}
                  </span>
                </div>
              </div>
              <button
                className="btn btn-primary w-100 mt-2"
                onClick={handleSubmitSection}
              >
                Next Section
              </button>
              <button
                className="btn btn-danger w-100 mt-2"
                onClick={handleSubmitTest}
              >
                Submit Test
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Section Complete Modal */}
      <Modal
        isOpen={showSectionCompleteModal}
        onClose={() => {}}
        title="Section Complete!"
      >
        <div className="section-complete-content">
          <div className="section-complete-icon">
            <i
              className="fas fa-check-circle"
              style={{ fontSize: "48px", color: "#10B981" }}
            ></i>
          </div>
          <h3>Great Job!</h3>
          <p>You have completed the {currentSectionData.name} section.</p>

          {nextSectionInfo && (
            <div className="next-section-info">
              <h4>Next Section: {nextSectionInfo.name}</h4>
              <p>Duration: {nextSectionInfo.duration} minutes</p>
              <p>Questions: {nextSectionInfo.questionsCount}</p>
              <p>
                Marks: +{nextSectionInfo.positiveMarks} | -
                {nextSectionInfo.negativeMarks}
              </p>
            </div>
          )}

          <button
            className="btn btn-primary w-100"
            onClick={handleMoveToNextSection}
          >
            Start Next Section
          </button>
        </div>
      </Modal>

      {/* Submit Section Modal */}
      <Modal
        isOpen={showSubmitSectionModal}
        onClose={() => setShowSubmitSectionModal(false)}
        title="Go to Next Section?"
        footer={
          <>
            <button
              className="btn btn-secondary"
              onClick={() => setShowSubmitSectionModal(false)}
            >
              Cancel
            </button>
            <button className="btn btn-primary" onClick={confirmSubmitSection}>
              Yes, Continue
            </button>
          </>
        }
      >
        <div>
          <p style={{ marginBottom: "16px" }}>
            Are you sure you want to move to the next section? You can come back to review this section before final submission.
          </p>
          <div className="summary-card">
            <h4>Current Section Summary</h4>
            <div className="summary-items">
              <div className="summary-item">
                <span>Answered:</span>
                <span style={{ color: "var(--success)" }}>
                  {summary.answered}
                </span>
              </div>
              <div className="summary-item">
                <span>Not Answered:</span>
                <span style={{ color: "var(--error)" }}>
                  {summary.notAnswered}
                </span>
              </div>
              <div className="summary-item">
                <span>Marked for Review:</span>
                <span style={{ color: "var(--warning)" }}>
                  {summary.marked}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Modal>

      {/* Submit Test Modal */}
      <Modal
        isOpen={showSubmitModal}
        onClose={() => !isSubmitting && setShowSubmitModal(false)}
        title="Submit Test?"
        footer={
          <>
            <button
              className="btn btn-secondary"
              onClick={() => setShowSubmitModal(false)}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              className="btn btn-danger"
              onClick={confirmSubmitTest}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Yes, Submit"}
            </button>
          </>
        }
      >
        <div>
          <p style={{ marginBottom: "16px" }}>
            Are you sure you want to submit the test? You won't be able to
            change your answers after submission.
          </p>
          <div className="summary-card">
            <h4>Your Summary</h4>
            <div className="summary-items">
              <div className="summary-item">
                <span>Answered:</span>
                <span style={{ color: "var(--success)" }}>
                  {summary.answered}
                </span>
              </div>
              <div className="summary-item">
                <span>Not Answered:</span>
                <span style={{ color: "var(--error)" }}>
                  {summary.notAnswered}
                </span>
              </div>
              <div className="summary-item">
                <span>Marked for Review:</span>
                <span style={{ color: "var(--warning)" }}>
                  {summary.marked}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default TestInterface;
