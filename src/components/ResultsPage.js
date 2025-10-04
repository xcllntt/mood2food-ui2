import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const ResultsPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { suggestions, mood, prompt } = location.state || {};
  const [showOrderOptions, setShowOrderOptions] = useState({});

  const moods = {
    'excited': { emoji: '🤩', label: 'Excited' },
    'happy': { emoji: '😊', label: 'Happy' },
    'calm': { emoji: '😌', label: 'Calm' },
    'sad': { emoji: '😢', label: 'Sad' },
    'tired': { emoji: '😴', label: 'Tired' },
    'angry': { emoji: '😠', label: 'Angry' }
  };

  const handleBack = () => {
    navigate('/');
  };

  const handleOrder = (mealIndex) => {
    setShowOrderOptions(prev => ({
      ...prev,
      [mealIndex]: !prev[mealIndex]
    }));
  };

  const handleRecipe = (mealName) => {
    const searchQuery = encodeURIComponent(`${mealName} recipe cooking tutorial`);
    window.open(`https://www.youtube.com/results?search_query=${searchQuery}`, '_blank');
  };

  const handleOrderPlatform = (platform, mealName) => {
    // These would be actual deep links to the food delivery apps
    // For now, we'll open their websites
    if (platform === 'chowdeck') {
      window.open('https://chowdeck.com', '_blank');
    } else if (platform === 'glovo') {
      window.open('https://glovoapp.com', '_blank');
    }
  };

  if (!suggestions) {
    return (
      <div className="results-container">
        <button className="back-button" onClick={handleBack}>
          ← Back to Home
        </button>
        <div className="meal-suggestion">
          <p>No suggestions available. Please go back and try again.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="results-container">
      <button className="back-button" onClick={handleBack}>
        ← Back to Home
      </button>

      <div className="header">
        <h1>🍽️ Your Perfect Meals</h1>
        <p>
          Based on your {moods[mood]?.emoji} {moods[mood]?.label} mood and craving: "{prompt}"
        </p>
      </div>

      {suggestions.map((suggestion, index) => (
        <div key={index} className="meal-suggestion">
          <div className="meal-name">{suggestion.name}</div>
          <div className="meal-reason">{suggestion.reason}</div>
          
          <div className="meal-actions">
            <button 
              className="action-button order-button"
              onClick={() => handleOrder(index)}
            >
              🛒 Order Now
            </button>
            <button 
              className="action-button recipe-button"
              onClick={() => handleRecipe(suggestion.name)}
            >
              👨‍🍳 Get Recipe
            </button>
          </div>

          {showOrderOptions[index] && (
            <div className="order-options">
              <a 
                href="#" 
                className="order-option"
                onClick={(e) => {
                  e.preventDefault();
                  handleOrderPlatform('chowdeck', suggestion.name);
                }}
              >
                Order on Chowdeck
              </a>
              <a 
                href="#" 
                className="order-option"
                onClick={(e) => {
                  e.preventDefault();
                  handleOrderPlatform('glovo', suggestion.name);
                }}
              >
                Order on Glovo
              </a>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default ResultsPage;
