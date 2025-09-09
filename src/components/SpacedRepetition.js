import React, { useState, useEffect } from 'react';
import '../styles/App.css';

const SpacedRepetition = ({ vocabulary, onAnswer }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showTranslation, setShowTranslation] = useState(false);
  const [dueItems, setDueItems] = useState([]);

  // Simple spaced repetition algorithm - prioritize items with lower level
  useEffect(() => {
    const sorted = [...vocabulary].sort((a, b) => a.level - b.level);
    setDueItems(sorted);
  }, [vocabulary]);

  const handleRate = (difficulty) => {
    // Update the item's level based on difficulty
    const updatedItem = { ...dueItems[currentIndex] };
    
    if (difficulty === 'easy') {
      updatedItem.level = Math.min(updatedItem.level + 1, 5);
    } else if (difficulty === 'medium') {
      // Level remains the same
    } else if (difficulty === 'hard') {
      updatedItem.level = Math.max(updatedItem.level - 1, 1);
    }
    
    onAnswer(updatedItem.id, difficulty !== 'hard');
    setShowTranslation(false);
    
    // Move to next item
    if (currentIndex < dueItems.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0);
    }
  };

  if (dueItems.length === 0) return <div>No items due for review</div>;

  return (
    <div className="spaced-repetition">
      <h2>Spaced Repetition</h2>
      <div className="flashcard">
        <div className="word">{dueItems[currentIndex].word}</div>
        {showTranslation ? (
          <>
            <div className="translation">{dueItems[currentIndex].translation}</div>
            <div className="difficulty-buttons">
              <button onClick={() => handleRate('hard')} className="hard-btn">Hard</button>
              <button onClick={() => handleRate('medium')} className="medium-btn">Medium</button>
              <button onClick={() => handleRate('easy')} className="easy-btn">Easy</button>
            </div>
          </>
        ) : (
          <button onClick={() => setShowTranslation(true)} className="show-btn">
            Show Translation
          </button>
        )}
      </div>
      <div className="progress">
        {currentIndex + 1} / {dueItems.length}
      </div>
    </div>
  );
};

export default SpacedRepetition;