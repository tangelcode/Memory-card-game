import { useState, useEffect } from "react";

export const useGameLogic = (cardValues) => {
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [isLocked, setIsLocked] = useState(false);

  // ---------- SHUFFLE ----------
  const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  // ---------- INITIALIZE GAME ----------
  const initializeGame = () => {
    const shuffled = shuffleArray(cardValues);
    const finalCards = shuffled.map((value, index) => ({
      id: index,
      value,
      isFlipped: false,
      isMatched: false,
    }));

    setCards(finalCards);
    setMoves(0);
    setScore(0);
    setMatchedCards([]);
    setFlippedCards([]);
    setIsLocked(false);
  };

  useEffect(() => {
    initializeGame();
  }, []);

  // ---------- HANDLE CARD CLICK ----------
  const handleCardClick = (card) => {
    if (card.isFlipped || card.isMatched || isLocked) return;

    // Flip the selected card
    setCards(prev =>
      prev.map(c => (c.id === card.id ? { ...c, isFlipped: true } : c))
    );

    setFlippedCards(prev => {
      const newFlipped = [...prev, card];

      if (newFlipped.length === 2) {
        setIsLocked(true);
        setMoves(m => m + 1);

        const [firstCard, secondCard] = newFlipped;

        if (firstCard.value === secondCard.value) {
          // MATCH
          setTimeout(() => {
            setCards(prev =>
              prev.map(c =>
                c.id === firstCard.id || c.id === secondCard.id
                  ? { ...c, isMatched: true }
                  : c
              )
            );
            setMatchedCards(prev => [...prev, firstCard.id, secondCard.id]);
            setScore(s => s + 1);
            setFlippedCards([]);
            setIsLocked(false);
          }, 500);
        } else {
          // NO MATCH → flip back
          setTimeout(() => {
            setCards(prev =>
              prev.map(c =>
                c.id === firstCard.id || c.id === secondCard.id
                  ? { ...c, isFlipped: false }
                  : c
              )
            );
            setFlippedCards([]);
            setIsLocked(false);
          }, 1000);
        }
      }

      return newFlipped;
    });
  };

  const isGameComplete = matchedCards.length === cardValues.length;

  return { cards, score, moves, handleCardClick, initializeGame, isGameComplete };
};
