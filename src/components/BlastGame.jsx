import React, { useState, useEffect } from 'react';
import { useI18n } from '../i18n';

const BlastGame = ({ questions }) => {
  const { t } = useI18n();
  const [tiles, setTiles] = useState([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [gameOver, setGameOver] = useState(false);
  const [combo, setCombo] = useState(0);

  useEffect(() => {
    if (questions && questions.length > 0) {
      generateTiles();
    }
  }, [questions]);

  useEffect(() => {
    if (!gameOver && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      setGameOver(true);
    }
  }, [timeLeft, gameOver]);

  const generateTiles = () => {
    const allOptions = [];
    questions.forEach(q => {
      q.options.forEach(opt => {
        allOptions.push({
          text: opt.text,
          isCorrect: opt.isCorrect,
          color: opt.isCorrect ? 'green' : 'red',
          id: Math.random()
        });
      });
    });

    // Shuffle and take 20 tiles
    const shuffled = allOptions.sort(() => Math.random() - 0.5).slice(0, 20);
    setTiles(shuffled);
  };

  const handleTileClick = (tile, index) => {
    if (gameOver) return;

    if (tile.isCorrect) {
      const points = 10 + (combo * 2);
      setScore(score + points);
      setCombo(combo + 1);
      
      // Remove tile with animation
      const newTiles = tiles.filter((_, i) => i !== index);
      setTiles(newTiles);

      // Add more tiles if running low
      if (newTiles.length < 5 && questions.length > 0) {
        const moreTiles = questions[Math.floor(Math.random() * questions.length)]
          .options.map(opt => ({
            text: opt.text,
            isCorrect: opt.isCorrect,
            color: opt.isCorrect ? 'green' : 'red',
            id: Math.random()
          }));
        setTiles([...newTiles, ...moreTiles]);
      }
    } else {
      setCombo(0);
      setScore(Math.max(0, score - 5));
      // Flash red animation
      const newTiles = [...tiles];
      newTiles[index] = { ...tile, flash: true };
      setTiles(newTiles);
      setTimeout(() => {
        const resetTiles = [...tiles];
        resetTiles[index] = { ...tile, flash: false };
        setTiles(resetTiles);
      }, 300);
    }
  };

  const restartGame = () => {
    setScore(0);
    setTimeLeft(60);
    setGameOver(false);
    setCombo(0);
    generateTiles();
  };

  if (!questions || questions.length === 0) {
    return <div className="game-container"><p>No questions available</p></div>;
  }

  return (
    <div className="blast-game">
      <div className="game-header">
        <h2><i className="bi bi-lightning-fill"></i> Blast</h2>
        <div className="game-stats">
          <span className="score">Score: {score}</span>
          {combo > 0 && <span className="combo">Combo: x{combo}</span>}
          <span className={`timer ${timeLeft <= 10 ? 'warning' : ''}`}>
            <i className="bi bi-clock"></i> {timeLeft}s
          </span>
        </div>
      </div>

      {!gameOver ? (
        <div className="blast-content">
          <div className="blast-instructions">
            <p><i className="bi bi-info-circle"></i> Click correct answers only! Wrong clicks break your combo.</p>
          </div>

          <div className="blast-grid">
            {tiles.map((tile, index) => (
              <div
                key={tile.id}
                className={`blast-tile ${tile.isCorrect ? 'correct-tile' : 'wrong-tile'} ${tile.flash ? 'flash' : ''}`}
                onClick={() => handleTileClick(tile, index)}
              >
                <span>{tile.text}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="game-over">
          <div className="game-over-content">
            <i className="bi bi-trophy-fill"></i>
            <h3>Time's Up!</h3>
            <p className="final-score">Final Score: <strong>{score}</strong></p>
            <p className="max-combo">Best Combo: x{combo}</p>
            <button className="btn btn-primary" onClick={restartGame}>
              <i className="bi bi-arrow-clockwise"></i> Play Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BlastGame;
