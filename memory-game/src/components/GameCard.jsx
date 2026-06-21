function GameCard({ card, isFlipped, onClick }) {
  return (
    <button
      className={`memory-card ${isFlipped ? 'flipped' : ''}`}
      onClick={() => onClick(card)}
      disabled={isFlipped}
    >
      <span className="card-back">?</span>
      <span className="card-front">{card.value}</span>
    </button>
  );
}

export default GameCard;