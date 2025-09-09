import React, { useState } from 'react';
import '../styles/App.css';

const VocabularyPractice = ({ vocabulary, onAnswer }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showTranslation, setShowTranslation] = useState(false);
  const [userAnswer, setUserAnswer] = useState('');

  const handleCheckAnswer = () => {
    const isCorrect = userAnswer.toLowerCase() === vocabulary[currentIndex].translation.toLowerCase();
    onAnswer(vocabulary[currentIndex].id, isCorrect);
    setShowTranslation(true);
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % vocabulary.length);
    setShowTranslation(false);
    setUserAnswer('');
  };

  if (vocabulary.length === 0) return <div>No vocabulary items available</div>;

  return (
    <div className="vocabulary-practice">
      <h2>Vocabulary Practice</h2>
      <div className="flashcard">
        <div className="word">{vocabulary[currentIndex].word}</div>
        {showTranslation ? (
          <>
            <div className="translation">{vocabulary[currentIndex].translation}</div>
            <button onClick={handleNext} className="next-btn">Next</button>
          </>
        ) : (
          <>
            <input
              type="text"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              placeholder="Enter translation"
              className="answer-input"
            />
            <button onClick={handleCheckAnswer} className="check-btn">Check</button>
          </>
        )}
      </div>
      <div className="progress">
        {currentIndex + 1} / {vocabulary.length}
      </div>
    </div>
  );
};

export default VocabularyPractice;