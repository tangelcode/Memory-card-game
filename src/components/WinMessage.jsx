const WinMessage = ({ moves, score, onRestart }) => {
  return (
    <div className="win-message">
      <h2>🎉 Congratulations!</h2>
      <p>You completed the game in <strong>{moves}</strong> moves!</p>
      <p>Your score is: <strong>{score}</strong></p>
      <button className="restart-button" onClick={onRestart}>
        🔄 Play Again
      </button>
    </div>
  );
};

export default WinMessage;
