import React, { createContext, useState, useContext, useEffect } from "react";
import { QUESTION_STATUS, LANGUAGES } from "../utils/constants";

const TestContext = createContext();

export const useTest = () => {
  const context = useContext(TestContext);
  if (!context) {
    throw new Error("useTest must be used within a TestProvider");
  }
  return context;
};

export const TestProvider = ({ children }) => {
  const [testData, setTestData] = useState(null);
  const [attemptId, setAttemptId] = useState(null);
  const [attemptNo, setAttemptNo] = useState(null);
  const [currentSection, setCurrentSection] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [questions, setQuestions] = useState([]);
  const [responses, setResponses] = useState({});
  const [answers, setAnswers] = useState([]); // Array format for API submission
  const [language, setLanguage] = useState(LANGUAGES.ENGLISH);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Initialize test
  const initializeTest = (test, attempt_id, attempt_no, questionsData) => {
    setTestData(test);
    setAttemptId(attempt_id);
    setAttemptNo(attempt_no);
    setQuestions(questionsData);
    setCurrentSection(0);
    setCurrentQuestion(0);
    setIsSubmitting(false);

    // Store attempt_id in localStorage as backup
    if (attempt_id) {
      localStorage.setItem(`test_${test.id}_attemptId`, attempt_id.toString());
    }

    // Initialize responses object
    const initialResponses = {};
    questionsData.forEach((q) => {
      initialResponses[q.id] = {
        selectedOption: null,
        selectedOptions: [],
        numericalAnswer: '',
        isMarkedForReview: false,
        isVisited: false,
        timeSpent: 0,
      };
    });
    setResponses(initialResponses);
    setAnswers([]);

    // Set initial timer for first section
    if (test.sections && test.sections.length > 0) {
      setTimeRemaining(test.sections[0].duration * 60);
    }
  };

  // Save response
  const saveResponse = (questionId, response) => {
    const question = questions.find((q) => q.id === questionId);

    setResponses((prev) => ({
      ...prev,
      [questionId]: {
        ...prev[questionId],
        ...response,
        isVisited: true,
      },
    }));

    // Update answers array for API submission based on question type
    if (question) {
      setAnswers((prev) => {
        const existingIndex = prev.findIndex(
          (a) => a.question_id === questionId
        );
        
        let answerObj = null;
        
        // Handle different question types
        if (question.questionType === 'MULTI_CORRECT') {
          if (response.selectedOptions && response.selectedOptions.length > 0) {
            answerObj = {
              section_id: question.sectionId,
              question_id: questionId,
              selected_options: response.selectedOptions.map(opt => opt.toUpperCase()).sort(),
            };
          }
        } else if (question.questionType === 'NUMERICAL') {
          if (response.numericalAnswer !== '' && response.numericalAnswer !== null && response.numericalAnswer !== undefined) {
            answerObj = {
              section_id: question.sectionId,
              question_id: questionId,
              numerical_value: parseFloat(response.numericalAnswer),
            };
          }
        } else {
          // Single correct or default
          if (response.selectedOption) {
            answerObj = {
              section_id: question.sectionId,
              question_id: questionId,
              selected_option: response.selectedOption.toUpperCase(),
            };
          }
        }

        if (answerObj) {
          if (existingIndex >= 0) {
            // Update existing answer
            const newAnswers = [...prev];
            newAnswers[existingIndex] = answerObj;
            return newAnswers;
          } else {
            // Add new answer
            return [...prev, answerObj];
          }
        } else {
          // Remove answer if response is cleared
          return prev.filter((a) => a.question_id !== questionId);
        }
      });
    }
  };

  // Navigate to question
  const goToQuestion = (index) => {
    setCurrentQuestion(index);
    // Mark as visited
    const question = questions[index];
    if (question) {
      setResponses((prev) => ({
        ...prev,
        [question.id]: {
          ...prev[question.id],
          isVisited: true,
        },
      }));
    }
  };

  // Next question
  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      goToQuestion(currentQuestion + 1);
    }
  };

  // Previous question
  const previousQuestion = () => {
    if (currentQuestion > 0) {
      goToQuestion(currentQuestion - 1);
    }
  };

  // Toggle language
  const toggleLanguage = () => {
    setLanguage((prev) =>
      prev === LANGUAGES.ENGLISH ? LANGUAGES.HINDI : LANGUAGES.ENGLISH
    );
  };

  // Get question status
  const getQuestionStatus = (questionId) => {
    const response = responses[questionId];
    const question = questions.find(q => q.id === questionId);
    
    if (!response || !response.isVisited) return QUESTION_STATUS.NOT_VISITED;
    
    // Check if answered based on question type
    let isAnswered = false;
    if (question?.questionType === 'MULTI_CORRECT') {
      isAnswered = response.selectedOptions && response.selectedOptions.length > 0;
    } else if (question?.questionType === 'NUMERICAL') {
      isAnswered = response.numericalAnswer !== '' && response.numericalAnswer !== null && response.numericalAnswer !== undefined;
    } else {
      isAnswered = !!response.selectedOption;
    }
    
    if (isAnswered && response.isMarkedForReview) {
      return QUESTION_STATUS.ANSWERED_MARKED;
    }
    if (isAnswered) return QUESTION_STATUS.ANSWERED;
    if (response.isMarkedForReview) return QUESTION_STATUS.MARKED;
    return QUESTION_STATUS.NOT_ANSWERED;
  };

  // Get summary
  const getSummary = () => {
    let answered = 0;
    let notAnswered = 0;
    let marked = 0;
    let notVisited = 0;

    Object.keys(responses).forEach((qId) => {
      const status = getQuestionStatus(parseInt(qId));
      if (
        status === QUESTION_STATUS.ANSWERED ||
        status === QUESTION_STATUS.ANSWERED_MARKED
      ) {
        answered++;
      } else if (
        status === QUESTION_STATUS.NOT_ANSWERED ||
        status === QUESTION_STATUS.MARKED
      ) {
        notAnswered++;
      }
      if (
        status === QUESTION_STATUS.MARKED ||
        status === QUESTION_STATUS.ANSWERED_MARKED
      ) {
        marked++;
      }
      if (status === QUESTION_STATUS.NOT_VISITED) {
        notVisited++;
      }
    });

    return {
      answered,
      notAnswered,
      marked,
      notVisited,
      total: questions.length,
    };
  };

  // Clear test
  const clearTest = () => {
    if (testData?.id) {
      localStorage.removeItem(`test_${testData.id}_attemptId`);
    }
    setTestData(null);
    setAttemptId(null);
    setAttemptNo(null);
    setCurrentSection(0);
    setCurrentQuestion(0);
    setQuestions([]);
    setResponses({});
    setAnswers([]);
    setTimeRemaining(0);
    setIsSubmitting(false);
  };

  const value = {
    testData,
    attemptId,
    attemptNo,
    currentSection,
    currentQuestion,
    questions,
    responses,
    answers,
    language,
    timeRemaining,
    isSubmitting,
    initializeTest,
    saveResponse,
    goToQuestion,
    nextQuestion,
    previousQuestion,
    toggleLanguage,
    getQuestionStatus,
    getSummary,
    clearTest,
    setTimeRemaining,
    setCurrentSection,
    setIsSubmitting,
  };

  return <TestContext.Provider value={value}>{children}</TestContext.Provider>;
};

export default TestContext;
