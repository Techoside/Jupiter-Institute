import React, { useState, useEffect } from "react";
import { showInfo, showError, showLoading, closeLoading } from "../../utils/sweetAlert";
import { fetchTestSeriesAPI, fetchLeaderboardAPI, fetchTestAttemptsHistoryAPI, fetchReviewAnswersAPI } from "../../utils/api";
import MixedContentRenderer from "../../components/MixedContentRenderer";
import "./Results.css";

function Leaderboard() {
  const [testSeriesList, setTestSeriesList] = useState([]);
  const [filteredTestSeries, setFilteredTestSeries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedTestSeries, setSelectedTestSeries] = useState(null);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [leaderboardData, setLeaderboardData] = useState([]);
  const [showAttemptsHistory, setShowAttemptsHistory] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [attemptsHistory, setAttemptsHistory] = useState([]);
  const [showReviewAnswers, setShowReviewAnswers] = useState(false);
  const [reviewData, setReviewData] = useState(null);
  const [selectedAttempt, setSelectedAttempt] = useState(null);
  const itemsPerPage = 6;

  // Fetch test series on component mount
  useEffect(() => {
    fetchTestSeries();
  }, []);

  // Filter test series based on search query
  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredTestSeries(testSeriesList);
    } else {
      const filtered = testSeriesList.filter((series) =>
        series.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        series.description?.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredTestSeries(filtered);
    }
    setCurrentPage(1);
  }, [searchQuery, testSeriesList]);

  const fetchTestSeries = async () => {
    try {
      setLoading(true);
      const response = await fetchTestSeriesAPI();
      
      if (response.success && response.data) {
        setTestSeriesList(response.data);
        setFilteredTestSeries(response.data);
      } else {
        showError("Failed to fetch test series");
      }
    } catch (error) {
      console.error("Error fetching test series:", error);
      showError("Error loading test series");
    } finally {
      setLoading(false);
    }
  };

  const handleShowLeaderboard = async (testSeries) => {
    setSelectedTestSeries(testSeries);
    setShowLeaderboard(true);
    
    try {
      showLoading("Loading leaderboard...");
      const response = await fetchLeaderboardAPI(testSeries.id);
      closeLoading();
      
    //   console.log("Leaderboard API Response:", response);
    //   console.log("Response Data:", response?.leaderboard);
      
      if (response.success && response.leaderboard) {
        // The API returns { data: { leaderboard: [...] } }
        const leaderboardArray = response.leaderboard;
        // console.log("Setting Leaderboard Data:", leaderboardArray);
        setLeaderboardData(leaderboardArray);
      } else {
        setLeaderboardData([]);
        showInfo("No leaderboard data available for this test series yet");
      }
    } catch (error) {
      closeLoading();
      console.error("Error fetching leaderboard:", error);
      setLeaderboardData([]);
      showError("Failed to load leaderboard data");
    }
  };

  const handleBackToList = () => {
    setShowLeaderboard(false);
    setSelectedTestSeries(null);
  };

  const handleViewAttempts = async (student) => {
    setSelectedStudent(student);
    setShowAttemptsHistory(true);
    
    try {
      showLoading("Loading attempts history...");
      const response = await fetchTestAttemptsHistoryAPI(selectedTestSeries.id, student.user_id);
      closeLoading();
      
      if (response.success && response.history) {
        setAttemptsHistory(response.history);
      } else {
        setAttemptsHistory([]);
        showInfo("No attempt history available for this student");
      }
    } catch (error) {
      closeLoading();
      console.error("Error fetching attempts history:", error);
      setAttemptsHistory([]);
      showError("Failed to load attempts history");
    }
  };

  const handleBackToLeaderboard = () => {
    setShowAttemptsHistory(false);
    setSelectedStudent(null);
    setAttemptsHistory([]);
  };

  const handleReviewAnswers = async (attempt) => {
    setSelectedAttempt(attempt);
    
    try {
      showLoading("Loading answers...");
      const response = await fetchReviewAnswersAPI(attempt.attempt_id, selectedStudent.user_id);
      closeLoading();
      // console.log('Response answers:', response);
      if (response.success && response.data) {
        setReviewData(response.data);
        setShowReviewAnswers(true);
      } else {
        showError("Failed to load answers");
      }
    } catch (error) {
      closeLoading();
      console.error("Error fetching review answers:", error);
      showError("Failed to load answers");
    }
  };

  const handleBackToAttempts = () => {
    setShowReviewAnswers(false);
    setReviewData(null);
    setSelectedAttempt(null);
  };

  // Pagination calculations
  const totalPages = Math.ceil(filteredTestSeries.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentTestSeries = filteredTestSeries.slice(startIndex, endIndex);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Helper function to determine if answer is correct
  const isAnswerCorrect = (status) => {
    return status === 'correct';
  };

  // Helper function to format answer display
  const formatAnswer = (answer, questionType) => {
    if (!answer) return 'Not Attempted';
    
    if (questionType === 'NUMERICAL') {
      return answer.value || 'N/A';
    }
    
    if (Array.isArray(answer)) {
      return answer.join(', ');
    }
    
    return answer;
  };

  // Helper function to check if option is user's answer
  const isUserAnswerOption = (optionKey, userAnswer) => {
    if (!userAnswer) return false;
    if (Array.isArray(userAnswer)) {
      return userAnswer.includes(optionKey);
    }
    return userAnswer === optionKey;
  };

  // Helper function to check if option is correct answer
  const isCorrectAnswerOption = (optionKey, correctAnswer) => {
    if (!correctAnswer) return false;
    if (Array.isArray(correctAnswer)) {
      return correctAnswer.includes(optionKey);
    }
    if (typeof correctAnswer === 'object' && correctAnswer.value) {
      return false; // Numerical type
    }
    return correctAnswer === optionKey;
  };

  // If showing review answers for a specific attempt
  if (showReviewAnswers && reviewData && selectedAttempt) {
    return (
      <div className="results-page">
        <div className="page-header">
          <div>
            <button className="btn-back" onClick={handleBackToAttempts}>
              <i className="bi bi-arrow-left"></i> Back to Attempts
            </button>
            <h2>Review Answers - Attempt #{selectedAttempt.attempt_no}</h2>
            <p>{selectedStudent?.user_name} - {selectedTestSeries?.title}</p>
          </div>
        </div>

        <div className="results-stats">
          <div className="stat-box">
            <h3>{selectedAttempt.score || 0} / {selectedAttempt.max_marks || 0}</h3>
            <p>Score</p>
          </div>
          <div className="stat-box">
            <h3>{(selectedAttempt.percentage || 0).toFixed(1)}%</h3>
            <p>Percentage</p>
          </div>
          <div className="stat-box">
            <h3>{reviewData.length || 0}</h3>
            <p>Total Questions</p>
          </div>
          <div className="stat-box">
            <h3>{reviewData.filter(q => q.status === 'correct').length}</h3>
            <p>Correct Answers</p>
          </div>
          <div className="stat-box">
            <h3>{reviewData.filter(q => q.status === 'incorrect').length}</h3>
            <p>Incorrect Answers</p>
          </div>
        </div>

        <div className="review-container">
          {reviewData && reviewData.length > 0 ? (
            reviewData.map((question, qIdx) => {
              const isCorrect = question.status === 'correct';
              const wasAnswered = question.user_answer !== null && question.user_answer !== undefined;

              return (
                <div
                  key={question.question_id}
                  className={`review-question ${
                    isCorrect ? 'correct' : wasAnswered ? 'incorrect' : 'unanswered'
                  }`}
                >
                  <div className="question-header">
                    <span className="question-number">
                      Q{qIdx + 1}
                    </span>
                    <div className="question-meta">
                      <span className={`answer-status ${
                        isCorrect ? 'status-correct' : wasAnswered ? 'status-incorrect' : 'status-unanswered'
                      }`}>
                        {isCorrect ? '✓ Correct' : wasAnswered ? '✗ Incorrect' : '○ Not Attempted'}
                      </span>
                      <span className="question-type-badge">
                        {question.question_type}
                      </span>
                    </div>
                  </div>

                  <div className="question-marks-info">
                    <span className="marks-positive">+{question.marks?.positive || 0}</span>
                    <span className="marks-negative">-{question.marks?.negative || 0}</span>
                    <span className="marks-awarded">
                      Awarded: <strong>{question.marks?.awarded || 0}</strong>
                    </span>
                  </div>

                  <div className="question-text">
                    {question.question?.en ? (
                      <MixedContentRenderer content={question.question.en} />
                    ) : (
                      <span className="no-content">Question text not available</span>
                    )}
                  </div>

                  {/* For MCQ and MULTI_CORRECT type questions */}
                  {question.options && question.options.length > 0 && (
                    <div className="options-list">
                      {question.options.map((option, optIdx) => {
                        const optionKey = option.option_key;
                        const isUserAnswer = isUserAnswerOption(optionKey, question.user_answer);
                        const isCorrectAns = isCorrectAnswerOption(optionKey, question.correct_answer);

                        return (
                          <div
                            key={option.id}
                            className={`option-item ${
                              isCorrectAns ? 'correct-answer' : ''
                            } ${
                              isUserAnswer && !isCorrect ? 'user-wrong-answer' : ''
                            } ${
                              isUserAnswer && isCorrect ? 'user-correct-answer' : ''
                            }`}
                          >
                            <span className="option-letter">{optionKey}.</span>
                            <span className="option-text">
                              {option.option_en ? (
                                <MixedContentRenderer content={option.option_en} />
                              ) : (
                                <span>Option not available</span>
                              )}
                            </span>
                            {isUserAnswer && <span className="user-choice-badge">Your Answer</span>}
                            {isCorrectAns && <span className="correct-badge">Correct</span>}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* For NUMERICAL type questions */}
                  {question.question_type === 'NUMERICAL' && (
                    <div className="numerical-answers">
                      <div className="answer-row">
                        <span className="answer-label">Your Answer:</span>
                        <span className={`answer-value ${isCorrect ? 'correct-value' : 'incorrect-value'}`}>
                          {formatAnswer(question.user_answer, question.question_type)}
                        </span>
                      </div>
                      <div className="answer-row">
                        <span className="answer-label">Correct Answer:</span>
                        <span className="answer-value correct-value">
                          {question.correct_answer?.value || 'N/A'}
                        </span>
                      </div>
                    </div>
                  )}

                  {question.explanation && question.explanation.en && (
                    <div className="question-explanation">
                      <strong>Explanation:</strong>
                      <div className="explanation-text">
                        <MixedContentRenderer content={question.explanation.en} />
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="empty-state">
              <i className="bi bi-inbox" style={{ fontSize: "48px", color: "#ccc" }}></i>
              <p>No review data available</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  // If showing attempts history for a specific student
  if (showAttemptsHistory && selectedStudent) {
    const overallSummary = attemptsHistory.length > 0 ? {
      totalAttempts: attemptsHistory.length,
      bestScore: Math.max(...attemptsHistory.map(a => a.score || 0)),
      averageScore: (attemptsHistory.reduce((sum, a) => sum + (a.score || 0), 0) / attemptsHistory.length).toFixed(1),
      bestPercentage: Math.max(...attemptsHistory.map(a => a.percentage || 0)).toFixed(1),
      averagePercentage: (attemptsHistory.reduce((sum, a) => sum + (a.percentage || 0), 0) / attemptsHistory.length).toFixed(1),
    } : null;

    return (
      <div className="results-page">
        <div className="page-header">
          <div>
            <button className="btn-back" onClick={handleBackToLeaderboard}>
              <i className="bi bi-arrow-left"></i> Back to Leaderboard
            </button>
            <h2>Attempts History - {selectedStudent.user_name}</h2>
            <p>All attempts for {selectedTestSeries.title}</p>
          </div>
        </div>

        {overallSummary && (
          <div className="results-stats">
            <div className="stat-box">
              <h3>{overallSummary.totalAttempts}</h3>
              <p>Total Attempts</p>
            </div>
            <div className="stat-box">
              <h3>{overallSummary.bestScore}</h3>
              <p>Best Score</p>
            </div>
            <div className="stat-box">
              <h3>{overallSummary.averageScore}</h3>
              <p>Average Score</p>
            </div>
            <div className="stat-box">
              <h3>{overallSummary.bestPercentage}%</h3>
              <p>Best Percentage</p>
            </div>
            <div className="stat-box">
              <h3>{overallSummary.averagePercentage}%</h3>
              <p>Average Percentage</p>
            </div>
          </div>
        )}

        {attemptsHistory.length === 0 ? (
          <div className="empty-state">
            <i className="bi bi-inbox" style={{ fontSize: "48px", color: "#ccc" }}></i>
            <p>No attempt history available for this student</p>
          </div>
        ) : (
          <div className="leaderboard-container">
            <div className="leaderboard-table-wrapper">
              <table className="results-table leaderboard-table">
                <thead>
                  <tr>
                    <th>Attempt #</th>
                    <th>Score</th>
                    <th>Percentage</th>
                    <th>Grade</th>
                    <th>Time Taken</th>
                    <th>Started At</th>
                    <th>Submitted At</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {attemptsHistory.map((attempt) => {
                    // Calculate time taken
                    const startTime = new Date(attempt.started_at);
                    const endTime = new Date(attempt.submitted_at);
                    const timeDiff = Math.floor((endTime - startTime) / 1000); // in seconds
                    const minutes = Math.floor(timeDiff / 60);
                    const seconds = timeDiff % 60;
                    const timeTaken = `${minutes}m ${seconds}s`;
                    
                    return (
                      <tr key={attempt.attempt_id}>
                        <td>
                          <span className="rank-badge">
                            #{attempt.attempt_no}
                          </span>
                        </td>
                        <td>
                          <span className="score-display">
                            <strong>{attempt.score || 0}</strong> / {attempt.max_marks || 0}
                          </span>
                        </td>
                        <td>
                          <span
                            className={`percentage-badge ${
                              (attempt.percentage || 0) >= 90
                                ? "excellent"
                                : (attempt.percentage || 0) >= 75
                                ? "good"
                                : (attempt.percentage || 0) >= 60
                                ? "average"
                                : "poor"
                            }`}
                          >
                            {(attempt.percentage || 0).toFixed(1)}%
                          </span>
                        </td>
                        <td>
                          <span className={`grade-badge grade-${attempt.grade?.replace('+', 'plus')?.toLowerCase()}`}>
                            {attempt.grade || 'N/A'}
                          </span>
                        </td>
                        <td>
                          <span className="time-taken">
                            {timeTaken}
                          </span>
                        </td>
                        <td>
                          <span className="date-text">
                            {new Date(attempt.started_at).toLocaleString()}
                          </span>
                        </td>
                        <td>
                          <span className="date-text">
                            {new Date(attempt.submitted_at).toLocaleString()}
                          </span>
                        </td>
                        <td>
                          <button 
                            className="btn-view-details"
                            onClick={() => handleReviewAnswers(attempt)}
                            style={{ fontSize: '0.875rem', padding: '0.4rem 0.8rem' }}
                          >
                            <i className="bi bi-file-text"></i> Review Answers
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    );
  }

  // If showing leaderboard for a specific test series
  if (showLeaderboard && selectedTestSeries) {
    return (
      <div className="results-page">
        <div className="page-header">
          <div>
            <button className="btn-back" onClick={handleBackToList}>
              <i className="bi bi-arrow-left"></i> Back to Test Series
            </button>
            <h2>{selectedTestSeries.title} - Leaderboard</h2>
            <p>Top performers in this test series</p>
          </div>
        </div>

        <div className="results-stats">
          <div className="stat-box">
            <h3>{leaderboardData.length}</h3>
            <p>Total Students</p>
          </div>
          <div className="stat-box">
            <h3>{leaderboardData.length > 0 ? leaderboardData[0]?.percentage.toFixed(1) : '0'}%</h3>
            <p>Top Score</p>
          </div>
          <div className="stat-box">
            <h3>
              {leaderboardData.length > 0 ? (
                leaderboardData.reduce((sum, r) => sum + r.percentage, 0) /
                leaderboardData.length
              ).toFixed(1) : '0'}
              %
            </h3>
            <p>Average Score</p>
          </div>
          <div className="stat-box">
            <h3>
              {leaderboardData.length > 0 ? leaderboardData[leaderboardData.length - 1]?.percentage.toFixed(1) : '0'}%
            </h3>
            <p>Lowest Score</p>
          </div>
        </div>

        {leaderboardData.length === 0 ? (
          <div className="empty-state">
            <i className="bi bi-inbox" style={{ fontSize: "48px", color: "#ccc" }}></i>
            <p>No leaderboard data available for this test series yet</p>
          </div>
        ) : (
          <div className="leaderboard-container">
            <div className="leaderboard-table-wrapper">
              <table className="results-table leaderboard-table">
                <thead>
                  <tr>
                    <th>Rank</th>
                    <th>Student</th>
                    <th>Score</th>
                    <th>Percentage</th>
                    <th>Time Taken</th>
                    <th>Attempt Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {leaderboardData.map((student) => {
                    const badge = student.rank === 1 ? "🏆" : student.rank === 2 ? "🥈" : student.rank === 3 ? "🥉" : "";
                    
                    return (
                      <tr key={student.user_id} className={student.rank <= 3 ? 'top-performer' : ''}>
                        <td>
                          <div className="rank-display">
                            {badge && <span className="badge-icon">{badge}</span>}
                            <span className={`rank-badge ${student.rank <= 3 ? 'top-rank' : ''}`}>
                              #{student.rank}
                            </span>
                          </div>
                        </td>
                        <td>
                          <div className="user-info">
                            <strong>{student.user_name}</strong>
                            <small>User ID: {student.user_id}</small>
                          </div>
                        </td>
                        <td>
                          <span className="score-display">
                            <strong>{student.score}</strong> / {student.best_attempt?.summary?.max_marks || 0}
                          </span>
                        </td>
                        <td>
                          <span
                            className={`percentage-badge ${
                              student.percentage >= 90
                                ? "excellent"
                                : student.percentage >= 75
                                ? "good"
                                : student.percentage >= 60
                                ? "average"
                                : "poor"
                            }`}
                          >
                            {student.percentage.toFixed(1)}%
                          </span>
                        </td>
                        <td>
                          <span className="time-taken">{student.time_taken_human}</span>
                        </td>
                        <td>
                          <span className="date-text">
                            {new Date(student.submitted_at).toLocaleDateString()}
                          </span>
                        </td>
                        <td>
                          <button 
                            className="btn-view-details"
                            onClick={() => handleViewAttempts(student)}
                          >
                            <i className="bi bi-clock-history"></i> View Attempts
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Default view - showing all test series
  return (
    <div className="results-page">
      <div className="page-header">
        <div>
          <h2>Test Series Leaderboard</h2>
          <p>Select a test series to view its leaderboard</p>
        </div>
      </div>

      <div className="filters-card">
        <div className="search-bar">
          <i className="bi bi-search"></i>
          <input
            type="text"
            placeholder="Search test series by name or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          {searchQuery && (
            <button className="clear-search" onClick={() => setSearchQuery("")}>
              <i className="bi bi-x-circle"></i>
            </button>
          )}
        </div>
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading test series...</p>
        </div>
      ) : filteredTestSeries.length === 0 ? (
        <div className="empty-state">
          <i className="bi bi-inbox" style={{ fontSize: "48px", color: "#ccc" }}></i>
          <p>{searchQuery ? "No test series found matching your search" : "No test series available"}</p>
        </div>
      ) : (
        <>
          <div className="test-series-grid">
            {currentTestSeries.map((series) => {
              const totalQuestions = series.sections?.reduce((sum, section) => sum + (section.total_questions || 0), 0) || 0;
              const isPublished = series.visibility === 'published';
              
              return (
                <div key={series.id} className="test-series-card">
                  <div className="card-header">
                    <h3 style={{color:'white'}}>{series.title}</h3>
                    <span style={{backgroundColor:'white'}} className={`status-badge status-${isPublished ? 'active' : 'inactive'}`}>
                      {isPublished ? 'Published' : 'Draft'}
                    </span>
                  </div>
                  <div className="card-body">
                    <p className="description">{series.description || "No description available"}</p>
                    <div className="card-stats">
                      <div className="stat-item">
                        <i className="bi bi-bookmark"></i>
                        <span>{series.course}</span>
                      </div>
                      <div className="stat-item">
                        <i className="bi bi-list-check"></i>
                        <span>{totalQuestions} questions</span>
                      </div>
                      <div className="stat-item">
                        <i className="bi bi-tag"></i>
                        <span>{series.type === 'free' ? 'Free' : 'Premium'}</span>
                      </div>
                    </div>
                    {series.created_at && (
                      <div className="date-info">
                        <i className="bi bi-calendar"></i>
                        <span>Created: {new Date(series.created_at).toLocaleDateString()}</span>
                      </div>
                    )}
                  </div>
                  <div className="card-footer">
                    <button 
                      className="btn-show-leaderboard"
                      onClick={() => handleShowLeaderboard(series)}
                    >
                      <i className="bi bi-trophy"></i> Show Leaderboard
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button
                className="pagination-btn"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                <i className="bi bi-chevron-left"></i> Previous
              </button>
              
              <div className="pagination-numbers">
                {[...Array(totalPages)].map((_, index) => {
                  const pageNumber = index + 1;
                  if (
                    pageNumber === 1 ||
                    pageNumber === totalPages ||
                    (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
                  ) {
                    return (
                      <button
                        key={pageNumber}
                        className={`pagination-number ${currentPage === pageNumber ? 'active' : ''}`}
                        onClick={() => handlePageChange(pageNumber)}
                      >
                        {pageNumber}
                      </button>
                    );
                  } else if (pageNumber === currentPage - 2 || pageNumber === currentPage + 2) {
                    return <span key={pageNumber} className="pagination-ellipsis">...</span>;
                  }
                  return null;
                })}
              </div>

              <button
                className="pagination-btn"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Next <i className="bi bi-chevron-right"></i>
              </button>
            </div>
          )}

          <div className="pagination-info">
            Showing {startIndex + 1} - {Math.min(endIndex, filteredTestSeries.length)} of {filteredTestSeries.length} test series
          </div>
        </>
      )}
    </div>
  );
}

export default Leaderboard;
