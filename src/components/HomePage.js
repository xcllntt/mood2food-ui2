import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const [selectedMood, setSelectedMood] = useState('');
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const moods = [
    { id: 'excited', emoji: '🤩', label: 'Excited' },
    { id: 'happy', emoji: '😊', label: 'Happy' },
    { id: 'calm', emoji: '😌', label: 'Calm' },
    { id: 'sad', emoji: '😢', label: 'Sad' },
    { id: 'tired', emoji: '😴', label: 'Tired' },
    { id: 'angry', emoji: '😠', label: 'Angry' }
  ];

  const handleMoodSelect = (moodId) => {
    setSelectedMood(moodId);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedMood || !prompt.trim()) {
      alert('Please select a mood and enter your craving or feeling!');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(`https://foodsuggester.onrender.com/suggestions?mood=${selectedMood}&prompt=${encodeURIComponent(prompt)}`);
      
      if (!response.ok) {
        throw new Error('Failed to get suggestions');
      }

      const data = await response.json();
      
      // Navigate to results page with the data
      navigate('/results', { 
        state: { 
          suggestions: data,
          mood: selectedMood,
          prompt: prompt
        }
      });
    } catch (error) {
      console.error('Error fetching suggestions:', error);
      alert('Sorry, we couldn\'t get your suggestions right now. Please try again!');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h1>🍽️ Mood2Food</h1>
        <p>Tell us how you feel, and we'll suggest the perfect meal!</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="mood-selection">
          <h2>How are you feeling today?</h2>
          <div className="mood-grid">
            {moods.map((mood) => (
              <div
                key={mood.id}
                className={`mood-option ${selectedMood === mood.id ? 'selected' : ''}`}
                onClick={() => handleMoodSelect(mood.id)}
              >
                <div className="mood-emoji">{mood.emoji}</div>
                <div className="mood-label">{mood.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="prompt-section">
          <h2>What are you craving?</h2>
          <textarea
            className="prompt-input"
            placeholder='e.g., "I want something spicy" or "not sure"'
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            maxLength={200}
          />
        </div>

        <button 
          type="submit" 
          className="submit-button"
          disabled={isLoading || !selectedMood || !prompt.trim()}
        >
          {isLoading ? (
            <div className="loading">
              <div className="spinner"></div>
              Getting your suggestions...
            </div>
          ) : (
            'What should I eat? 🍽️'
          )}
        </button>
      </form>
    </div>
  );
};

export default HomePage;
