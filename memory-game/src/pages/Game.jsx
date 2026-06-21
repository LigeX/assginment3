import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import GameBoard from '../components/GameBoard';
import { levels } from '../data/levels';
import { themes } from '../data/themes';
import { shuffleCards } from '../utils/shuffle';

function Game() {
  const [searchParams] = useSearchParams();

  const levelKey = searchParams.get('level') || 'easy';
  const themeKey = searchParams.get('theme') || 'emojis';

  const level = levels[levelKey] || levels.easy;
  const theme = themes[themeKey] || themes.emojis;

  const initialCards = useMemo(() => {
    const selectedValues = theme.cards.slice(0, level.pairs);

    const cardPairs = selectedValues.flatMap((value, index) => [
      {
        id: `${index}-a`,
        matchId: index,
        value,
      },
      {
        id: `${index}-b`,
        matchId: index,
        value,
      },
    ]);

    return shuffleCards(cardPairs);
  }, [level.pairs, theme.cards]);

  const [cards, setCards] = useState(initialCards);
  const [selectedCards, setSelectedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [moves, setMoves] = useState(0);
  const [timeLeft, setTimeLeft] = useState(level.timeLimit);
  const [message, setMessage] = useState('Find all matching pairs.');

  const isGameComplete = matchedCards.length === level.pairs;
  const isTimeUp = timeLeft === 0 && !isGameComplete;
  const progress = Math.round((matchedCards.length / level.pairs) * 100);
  const score = Math.max(1000 - moves * 25 + timeLeft * 5, 100);

  useEffect(() => {
    setCards(initialCards);
    setSelectedCards([]);
    setMatchedCards([]);
    setMoves(0);
    setTimeLeft(level.timeLimit);
    setMessage('Find all matching pairs.');
  }, [initialCards, level.timeLimit]);

  useEffect(() => {
    if (isGameComplete || timeLeft <= 0) {
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((currentTime) => currentTime - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isGameComplete, timeLeft]);

  function handleCardClick(card) {
    if (selectedCards.length === 2 || isGameComplete || isTimeUp) {
      return;
    }

    if (matchedCards.includes(card.matchId)) {
      return;
    }

    const nextSelectedCards = [...selectedCards, card];
    setSelectedCards(nextSelectedCards);

    if (nextSelectedCards.length === 2) {
      setMoves((currentMoves) => currentMoves + 1);

      const [firstCard, secondCard] = nextSelectedCards;

      if (firstCard.matchId === secondCard.matchId) {
        setMatchedCards((currentMatchedCards) => [
          ...currentMatchedCards,
          firstCard.matchId,
        ]);
        setSelectedCards([]);
        setMessage('Nice match! Keep going.');
      } else {
        setMessage('Try again. Remember their positions.');

        setTimeout(() => {
          setSelectedCards([]);
          setMessage('Find all matching pairs.');
        }, 900);
      }
    }
  }

  function handleRestart() {
    setCards(shuffleCards(initialCards));
    setSelectedCards([]);
    setMatchedCards([]);
    setMoves(0);
    setTimeLeft(level.timeLimit);
    setMessage('Find all matching pairs.');
  }

  return (
    <div className="container py-5">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <div className="hero-kicker">Active Challenge</div>
          <h1 className="fw-bold display-4 mb-1">Memory Game</h1>
          <p className="text-muted mb-0">
            Level: {level.label} | Theme: {theme.label}
          </p>
        </div>

        <div className="d-flex gap-2">
          <Link className="btn btn-outline-primary" to="/setup">
            Change Setup
          </Link>
          <button className="btn btn-primary" onClick={handleRestart}>
            Restart
          </button>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="hero-panel p-3 p-md-4">
            <GameBoard
              cards={cards}
              selectedCards={selectedCards}
              matchedCards={matchedCards}
              onCardClick={handleCardClick}
            />
          </div>
        </div>

        <div className="col-lg-4">
          <div className="hero-panel p-4 h-100">
            <h2 className="h4 fw-bold mb-4">Game Status</h2>

            <div className="status-grid mb-4">
              <div className="status-tile">
                <span>Moves</span>
                <strong>{moves}</strong>
              </div>

              <div className="status-tile">
                <span>Time</span>
                <strong>{timeLeft}s</strong>
              </div>

              <div className="status-tile">
                <span>Matched</span>
                <strong>
                  {matchedCards.length}/{level.pairs}
                </strong>
              </div>

              <div className="status-tile">
                <span>Score</span>
                <strong>{score}</strong>
              </div>
            </div>

            <div className="mb-3">
              <div className="d-flex justify-content-between mb-2">
                <span className="fw-bold">Progress</span>
                <span>{progress}%</span>
              </div>

              <div className="progress progress-soft">
                <div
                  className="progress-bar"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div
              className={`alert ${
                isGameComplete
                  ? 'alert-success'
                  : isTimeUp
                    ? 'alert-danger'
                    : 'alert-info'
              }`}
            >
              {isGameComplete
                ? `You won in ${moves} moves with a score of ${score}!`
                : isTimeUp
                  ? 'Time is up. Try again!'
                  : message}
            </div>

            {isGameComplete && (
              <Link
                className="btn btn-success btn-lg w-100"
                to={`/result?moves=${moves}&time=${timeLeft}&score=${score}&level=${levelKey}&theme=${themeKey}`}
              >
                View Result
              </Link>
            )}

            {isTimeUp && (
              <button className="btn btn-danger btn-lg w-100" onClick={handleRestart}>
                Try Again
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Game;