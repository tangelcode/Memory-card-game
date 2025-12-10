import { GameHeader } from "./components/GameHeader";
import { Card } from "./components/Card";
import WinMessage from "./components/WinMessage";
import { useGameLogic } from "./hooks/useGameLogic";  // ✅ FIXED IMPORT

const cardValues = [
  "🍥", "🧸", "🍭", "🍡", "🍪", "🥟", "🍩", "🥞",
  "🍥", "🧸", "🍭", "🍡", "🍪", "🥟", "🍩", "🥞"
];

function App() {
  const {
    cards,
    score,
    moves,
    handleCardClick,
    initializeGame,
    isGameComplete
  } = useGameLogic(cardValues);  // ✅ FIXED DESTRUCTURING

  return (
    <div className="app">
      <GameHeader score={score} moves={moves} onReset={initializeGame} />

      {isGameComplete && <WinMessage moves={moves} score={score} onRestart={initializeGame} />}

      <div className="cards-grid">
        {cards.map((card) => (
          <Card key={card.id} card={card} onClick={handleCardClick} />
        ))}
      </div>
    </div>
  );
}

export default App;
