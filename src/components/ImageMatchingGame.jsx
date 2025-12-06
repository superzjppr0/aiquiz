import { useState, useEffect } from 'react';
import '../games.css';
import { useI18n } from '../i18n';

const ImageMatchingGame = ({ questions }) => {
  const { t } = useI18n();
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedPairs, setMatchedPairs] = useState([]);
  const [moves, setMoves] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  
  // Scoring system
  const [startTime, setStartTime] = useState(Date.now());
  const [totalScore, setTotalScore] = useState(1000);
  const [wrongCount, setWrongCount] = useState(0);

  useEffect(() => {
    initializeGame();
  }, [questions]);

  useEffect(() => {
    if (flippedCards.length === 2) {
      checkMatch();
    }
  }, [flippedCards]);

  useEffect(() => {
    if (matchedPairs.length > 0 && matchedPairs.length === cards.length / 2) {
      setGameOver(true);
    }
  }, [matchedPairs]);

  const initializeGame = () => {
    // Create pairs from questions
    const pairs = questions.slice(0, 8).map((q, index) => {
      const correctAnswer = q.options.find(opt => opt.isCorrect);
      return {
        id: index,
        question: q.text,
        answer: correctAnswer?.text || q.options[0].text,
        image: q.image || null
      };
    });

    // Create card deck with pairs (question + answer)
    const cardDeck = [];
    pairs.forEach((pair, index) => {
      cardDeck.push({
        id: `q-${index}`,
        pairId: index,
        type: 'question',
        content: pair.question,
        image: pair.image
      });
      cardDeck.push({
        id: `a-${index}`,
        pairId: index,
        type: 'answer',
        content: pair.answer,
        image: null
      });
    });

    // Shuffle cards
    const shuffled = cardDeck.sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setMatchedPairs([]);
    setFlippedCards([]);
    setMoves(0);
    setStartTime(Date.now());
    setTotalScore(1000);
    setWrongCount(0);
    setGameOver(false);
  };

  const handleCardClick = (card) => {
    if (flippedCards.length >= 2 || 
        flippedCards.some(c => c.id === card.id) || 
        matchedPairs.includes(card.pairId)) {
      return;
    }

    setFlippedCards([...flippedCards, card]);
  };

  const checkMatch = () => {
    const [first, second] = flippedCards;
    setMoves(moves + 1);

    if (first.pairId === second.pairId && first.type !== second.type) {
      // Match found
      setMatchedPairs([...matchedPairs, first.pairId]);
      setFlippedCards([]);
    } else {
      // No match - penalty
      const penalty = 50;
      setTotalScore(prev => Math.max(0, prev - penalty));
      setWrongCount(wrongCount + 1);
      
      setTimeout(() => {
        setFlippedCards([]);
      }, 1000);
    }
  };

  const restartGame = () => {
    initializeGame();
  };

  const isCardFlipped = (card) => {
    return flippedCards.some(c => c.id === card.id) || matchedPairs.includes(card.pairId);
  };

  if (gameOver) {
    const totalTime = Math.floor((Date.now() - startTime) / 1000);
    const totalPairs = cards.length / 2;
    const accuracy = moves > 0 ? ((totalPairs / moves) * 100).toFixed(1) : 0;

    return (
      <div className="game-container">
        <div className="game-over-content">
          <i className="bi bi-trophy-fill"></i>
          <h3>{t('gameOver')}</h3>
          <div className="final-score">
            <strong>{totalScore}</strong> {t('points')}
          </div>
          <div className="game-statistics">
            <div className="stat-item">
              <i className="bi bi-clock-history"></i>
              <span>{t('totalTime')}: {Math.floor(totalTime / 60)}:{(totalTime % 60).toString().padStart(2, '0')}</span>
            </div>
            <div className="stat-item">
              <i className="bi bi-collection-fill"></i>
              <span>{t('totalMoves')}: {moves}</span>
            </div>
            <div className="stat-item">
              <i className="bi bi-check-circle-fill" style={{color: '#10b981'}}></i>
              <span>{t('matchedPairs')}: {matchedPairs.length}</span>
            </div>
            <div className="stat-item">
              <i className="bi bi-x-circle-fill" style={{color: '#ef4444'}}></i>
              <span>{t('wrongMatches')}: {wrongCount}</span>
            </div>
            <div className="stat-item">
              <i className="bi bi-percent"></i>
              <span>{t('efficiency')}: {accuracy}%</span>
            </div>
          </div>
          <button className="btn btn-primary" onClick={restartGame}>
            <i className="bi bi-arrow-clockwise"></i> {t('playAgain')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="game-container">
      <div className="game-header">
        <h2><i className="bi bi-grid-3x3-gap-fill"></i> {t('imageMatching')}</h2>
        <div className="game-stats">
          <span className="progress">
            <i className="bi bi-heart-fill"></i> {matchedPairs.length} / {cards.length / 2}
          </span>
          <span className="score">
            <i className="bi bi-cursor-fill"></i> {moves} {t('moves')}
          </span>
          <span className="score">
            <i className="bi bi-star-fill"></i> {totalScore}
          </span>
        </div>
      </div>

      <div className="matching-content">
        <div className="matching-grid">
          {cards.map((card) => (
            <div
              key={card.id}
              className={`matching-card ${isCardFlipped(card) ? 'flipped' : ''} ${
                matchedPairs.includes(card.pairId) ? 'matched' : ''
              }`}
              onClick={() => handleCardClick(card)}
            >
              <div className="card-inner">
                <div className="card-front">
                  <i className="bi bi-question-circle"></i>
                </div>
                <div className="card-back">
                  {card.image ? (
                    <div className="card-image-wrapper">
                      <img src={card.image} alt={card.content} />
                    </div>
                  ) : null}
                  <div className={`card-content ${card.type === 'question' ? 'question-card' : 'answer-card'}`}>
                    {card.type === 'question' ? (
                      <><i className="bi bi-question-lg"></i> {card.content}</>
                    ) : (
                      <><i className="bi bi-check-lg"></i> {card.content}</>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ImageMatchingGame;
