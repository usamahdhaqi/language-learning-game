import React from 'react';
import '../styles/App.css';

const ProgressTracking = ({ progress }) => {
  const totalWords = progress.total || 1;
  const masteredWords = progress.mastered || 0;
  const masteryPercentage = Math.round((masteredWords / totalWords) * 100);

  return (
    <div className="progress-tracking">
      <h2>Your Progress</h2>
      <div className="progress-stats">
        <div className="stat">
          <h3>{totalWords}</h3>
          <p>Total Words</p>
        </div>
        <div className="stat">
          <h3>{masteredWords}</h3>
          <p>Mastered Words</p>
        </div>
        <div className="stat">
          <h3>{masteryPercentage}%</h3>
          <p>Mastery</p>
        </div>
      </div>
      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ width: `${masteryPercentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ProgressTracking;