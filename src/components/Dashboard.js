import React, { useState } from 'react';
import VocabularyPractice from './VocabularyPractice';
import SpacedRepetition from './SpacedRepetition';
import ProgressTracking from './ProgressTracking';
import '../styles/App.css';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('practice');
  const [vocabulary, setVocabulary] = useState([
    { id: 1, word: "Hello", translation: "Halo", category: "Greetings", level: 1 },
    { id: 2, word: "Goodbye", translation: "Selamat tinggal", category: "Greetings", level: 1 },
    { id: 3, word: "Thank you", translation: "Terima kasih", category: "Common Phrases", level: 1 },
    { id: 4, word: "Please", translation: "Silakan", category: "Common Phrases", level: 1 },
    { id: 5, word: "Computer", translation: "Komputer", category: "Technology", level: 2 },
    { id: 6, word: "Book", translation: "Buku", category: "Education", level: 2 },
  ]);
  
  const [progress, setProgress] = useState({
    total: vocabulary.length,
    mastered: 0,
    learning: 0
  });

  const handleAnswer = (id, isCorrect) => {
    // Update progress based on correct answers
    if (isCorrect) {
      setProgress(prev => ({
        ...prev,
        mastered: prev.mastered + 1
      }));
    }
  };

  return (
    <div className="dashboard">
      <div className="tabs">
        <button 
          className={activeTab === 'practice' ? 'active' : ''} 
          onClick={() => setActiveTab('practice')}
        >
          Practice
        </button>
        <button 
          className={activeTab === 'repetition' ? 'active' : ''} 
          onClick={() => setActiveTab('repetition')}
        >
          Spaced Repetition
        </button>
        <button 
          className={activeTab === 'progress' ? 'active' : ''} 
          onClick={() => setActiveTab('progress')}
        >
          Progress
        </button>
      </div>
      
      <div className="tab-content">
        {activeTab === 'practice' && (
          <VocabularyPractice vocabulary={vocabulary} onAnswer={handleAnswer} />
        )}
        {activeTab === 'repetition' && (
          <SpacedRepetition vocabulary={vocabulary} onAnswer={handleAnswer} />
        )}
        {activeTab === 'progress' && (
          <ProgressTracking progress={progress} />
        )}
      </div>
    </div>
  );
};

export default Dashboard;