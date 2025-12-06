import React, { useState } from 'react';

const QuizPreview = ({ quizData }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});

  if (!quizData.title || quizData.questions.length === 0) {
    return (
      <div className="empty-state" style={{ marginTop: '2rem', marginBottom: '2rem' }}>
        <i className="bi bi-exclamation-circle"></i>
        <p>Vui lòng tạo tiêu đề và ít nhất một câu hỏi để xem trước</p>
      </div>
    );
  }

  const question = quizData.questions[currentQuestion];
  const questionOptions = question.options || question.choices || [];
  const progress = ((currentQuestion + 1) / quizData.questions.length) * 100;

  const handleAnswer = (optionIndex) => {
    if (question.type === 'multiple') {
      const currentAnswers = answers[currentQuestion] || [];
      if (currentAnswers.includes(optionIndex)) {
        setAnswers({
          ...answers,
          [currentQuestion]: currentAnswers.filter(i => i !== optionIndex)
        });
      } else {
        setAnswers({
          ...answers,
          [currentQuestion]: [...currentAnswers, optionIndex]
        });
      }
    } else {
      setAnswers({
        ...answers,
        [currentQuestion]: [optionIndex]
      });
    }
  };

  const goToNext = () => {
    if (currentQuestion < quizData.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const goToPrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateScore = () => {
    let score = 0;
    quizData.questions.forEach((q, qIndex) => {
      const userAnswers = answers[qIndex] || [];
      const qOptions = q.options || q.choices || [];
      const correctAnswers = qOptions
        .map((opt, optIdx) => opt.isCorrect ? optIdx : null)
        .filter(idx => idx !== null);

      if (JSON.stringify(userAnswers.sort((a, b) => a - b)) === 
          JSON.stringify(correctAnswers.sort((a, b) => a - b))) {
        score++;
      }
    });
    return score;
  };

  const allQuestionsAnswered = Object.keys(answers).length === quizData.questions.length;

  return (
    <div className="quiz-preview">
      {/* Quiz Header */}
      <div className="quiz-header-preview">
        <div className="quiz-title-preview">{quizData.title}</div>
        {quizData.description && (
          <p className="quiz-description-preview">{quizData.description}</p>
        )}
      </div>

      {/* Progress */}
      <div className="progress-container">
        <div className="progress-info">
          <span>Câu {currentQuestion + 1} / {quizData.questions.length}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="progress-bar-container">
          <div className="progress-bar" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      {/* Question */}
      <div className="question-preview">
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1.5rem' }}>
          <div className="question-number-preview">{currentQuestion + 1}</div>
          <div className="question-text-preview">{question.text}</div>
        </div>

        <div className="options-preview">
          {questionOptions.map((option, optIdx) => (
            <label 
              key={optIdx}
              className={`option-preview ${(answers[currentQuestion] || []).includes(optIdx) ? 'selected' : ''}`}
              onClick={() => handleAnswer(optIdx)}
            >
              <input
                type={question.type === 'multiple' ? 'checkbox' : 'radio'}
                name={`question-${currentQuestion}`}
                checked={(answers[currentQuestion] || []).includes(optIdx)}
                onChange={() => {}}
              />
              <span>{option.text}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="nav-buttons">
        <button
          className="btn btn-secondary nav-button"
          onClick={goToPrevious}
          disabled={currentQuestion === 0}
        >
          <i className="bi bi-chevron-left"></i>
          Câu Trước
        </button>

        {currentQuestion === quizData.questions.length - 1 ? (
          <button
            className="btn btn-success nav-button"
            disabled={!allQuestionsAnswered}
            onClick={() => {
              const score = calculateScore();
              alert(`Kết quả: ${score}/${quizData.questions.length} câu đúng\nTỷ lệ: ${Math.round((score / quizData.questions.length) * 100)}%`);
            }}
          >
            <i className="bi bi-flag-fill"></i>
            Hoàn Thành - {calculateScore()}/{quizData.questions.length}
          </button>
        ) : (
          <button
            className="btn btn-primary nav-button"
            onClick={goToNext}
          >
            Câu Tiếp
            <i className="bi bi-chevron-right"></i>
          </button>
        )}
      </div>

      {/* Question Navigation */}
      <div style={{ background: 'var(--light-bg)', padding: '1.5rem', borderRadius: '12px', marginTop: '2rem' }}>
        <h4 style={{ fontSize: '0.95rem', fontWeight: '600', marginBottom: '1rem' }}>
          <i className="bi bi-diagram-2 me-2"></i>
          Danh Sách Câu Hỏi
        </h4>
        <div className="question-pagination">
          {quizData.questions.map((_, qIndex) => (
            <button
              key={qIndex}
              className={`pagination-btn ${qIndex === currentQuestion ? 'active' : ''} ${answers[qIndex] ? 'answered' : ''}`}
              onClick={() => setCurrentQuestion(qIndex)}
              title={`Câu ${qIndex + 1}`}
            >
              {qIndex + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuizPreview;
