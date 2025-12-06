import React, { useState, useEffect } from 'react';
import { useI18n } from '../i18n';

const TrueFalseGame = ({ questions }) => {
  const { t } = useI18n();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const maxTime = 15;
  
  // Scoring tracking
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [startTime, setStartTime] = useState(Date.now());

  useEffect(() => {
    if (!showResult && !gameOver && timeElapsed < maxTime) {
      const timer = setTimeout(() => setTimeElapsed(timeElapsed + 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeElapsed >= maxTime && !showResult) {
      handleAnswer(null);
    }
  }, [timeElapsed, showResult, gameOver]);

  // Generate true/false statement from question
  const generateStatement = (question) => {
    const correctChoice = question.options.find(opt => opt.isCorrect);
    const incorrectChoice = question.options.find(opt => !opt.isCorrect);
    
    // Randomly decide if statement should be true or false
    const shouldBeTrue = Math.random() > 0.5;
    const chosenAnswer = shouldBeTrue ? correctChoice : incorrectChoice;
    
    return {
      statement: chosenAnswer?.text || '',
      isTrue: shouldBeTrue,
      correctAnswer: correctChoice?.text || ''
    };
  };

  const [currentStatement, setCurrentStatement] = useState(() => 
    questions.length > 0 ? generateStatement(questions[0]) : null
  );

  const handleAnswer = (answer) => {
    setSelectedAnswer(answer);
    setShowResult(true);

    const isCorrect = answer === currentStatement.isTrue;

    if (isCorrect) {
      const baseScore = 100;
      const timeBonus = Math.max(0, (maxTime - timeElapsed) * 5);
      const questionScore = baseScore + timeBonus;
      setScore(score + questionScore);
      setCorrectCount(correctCount + 1);
    } else {
      // Penalty for wrong answer - can go negative
      const penalty = 50;
      setScore(score - penalty);
      setWrongCount(wrongCount + 1);
    }

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        const nextIndex = currentQuestion + 1;
        setCurrentQuestion(nextIndex);
        setCurrentStatement(generateStatement(questions[nextIndex]));
        setShowResult(false);
        setSelectedAnswer(null);
        setTimeElapsed(0);
      } else {
        setGameOver(true);
      }
    }, 1500);
  };

  const restartGame = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setSelectedAnswer(null);
    setTimeElapsed(0);
    setGameOver(false);
    setCorrectCount(0);
    setWrongCount(0);
    setStartTime(Date.now());
    setCurrentStatement(generateStatement(questions[0]));
  };

  if (!questions || questions.length === 0) {
    return <div className="game-container"><p>No questions available</p></div>;
  }

  const isCorrect = selectedAnswer === currentStatement?.isTrue;

  return (
    <div className="truefalse-game">
      <div className="game-header">
        <h2><i className="bi bi-check2-circle"></i> {t('trueOrFalse')}</h2>
        <div className="game-stats">
          <span className="score"><i className="bi bi-star-fill"></i> {score}</span>
          <span className="progress">{currentQuestion + 1} / {questions.length}</span>
          {!showResult && !gameOver && (
            <span className={`timer ${timeElapsed >= maxTime - 3 ? 'warning' : ''}`}>
              <i className="bi bi-clock"></i> {timeElapsed}s / {maxTime}s
            </span>
          )}
        </div>
      </div>

      {!gameOver ? (
        <div className="truefalse-content">
          <div className="question-card">
            <div className="tf-question-section">
              <h3 className="tf-question-label">Question:</h3>
              <p className="tf-question-text">{questions[currentQuestion].text}</p>
            </div>
            
            <div className="tf-statement-section">
              <h4 className="tf-statement-label">Statement:</h4>
              <p className="tf-statement-text">{currentStatement?.statement}</p>
            </div>
            
            <div className="truefalse-options">
              <button
                className={`tf-btn true-btn ${showResult && selectedAnswer === true ? (isCorrect ? 'correct' : 'wrong') : ''}`}
                onClick={() => !showResult && handleAnswer(true)}
                disabled={showResult}
              >
                <i className="bi bi-check-circle-fill"></i>
                <span>{t('true').toUpperCase()}</span>
              </button>

              <button
                className={`tf-btn false-btn ${showResult && selectedAnswer === false ? (isCorrect ? 'correct' : 'wrong') : ''}`}
                onClick={() => !showResult && handleAnswer(false)}
                disabled={showResult}
              >
                <i className="bi bi-x-circle-fill"></i>
                <span>{t('false').toUpperCase()}</span>
              </button>
            </div>

            {showResult && (
              <div className={`result-message ${isCorrect ? 'correct' : 'wrong'}`}>
                {isCorrect ? (
                  <>
                    <i className="bi bi-check-circle-fill"></i>
                    <span>{t('correct')}! +{100 + Math.max(0, (maxTime - timeElapsed) * 5)} {t('points')}</span>
                  </>
                ) : (
                  <>
                    <i className="bi bi-x-circle-fill"></i>
                    <span>{t('wrong')}! -50 {t('points')}</span>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="game-over">
          <div className="game-over-content">
            <i className="bi bi-trophy-fill"></i>
            <h3>{t('gameOver')}</h3>
            <div className="final-score">
              <strong>{score}</strong> {t('points')}
            </div>
            <div className="game-statistics">
              <div className="stat-item">
                <i className="bi bi-clock-history"></i>
                <span>{t('totalTime')}: {Math.floor((Date.now() - startTime) / 60000)}:{(Math.floor((Date.now() - startTime) / 1000) % 60).toString().padStart(2, '0')}</span>
              </div>
              <div className="stat-item">
                <i className="bi bi-check-circle-fill" style={{color: '#10b981'}}></i>
                <span>{t('correctAnswers')}: {correctCount}</span>
              </div>
              <div className="stat-item">
                <i className="bi bi-x-circle-fill" style={{color: '#ef4444'}}></i>
                <span>{t('wrongAnswers')}: {wrongCount}</span>
              </div>
              <div className="stat-item">
                <i className="bi bi-percent"></i>
                <span>{t('accuracy')}: {questions.length > 0 ? ((correctCount / questions.length) * 100).toFixed(1) : 0}%</span>
              </div>
            </div>
            <button className="btn btn-primary" onClick={restartGame}>
              <i className="bi bi-arrow-clockwise"></i> {t('playAgain')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrueFalseGame;
