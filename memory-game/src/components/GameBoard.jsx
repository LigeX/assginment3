import GameCard from './GameCard';

function GameBoard({ cards, selectedCards, matchedCards, onCardClick }) {
  function isCardFlipped(card) {
    return (
      selectedCards.some((selected) => selected.id === card.id) ||
      matchedCards.includes(card.matchId)
    );
  }

  return (
    <div className="memory-board">
      {cards.map((card) => (
        <GameCard
          key={card.id}
          card={card}
          isFlipped={isCardFlipped(card)}
          onClick={onCardClick}
        />
      ))}
    </div>
  );
}

export default GameBoard;