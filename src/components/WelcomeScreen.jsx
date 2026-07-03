import React from 'react';
import { Heart, ArrowDown } from 'lucide-react';
import './WelcomeScreen.css';

const WelcomeScreen = () => {
  const scrollToNext = () => {
    document.getElementById('letter-section').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="welcome-section section">
      <div className="container welcome-container">
        <div className="welcome-content glass-panel animate-fade-in">
          <h1 className="heading-xl">Hey Friend... <Heart className="inline-heart animate-pulse" size={64} color="#ff2a5f" fill="#ff2a5f" /></h1>
          
          <p className="welcome-subtitle text-secondary delay-100">
            Before you scroll... I have something to tell you.
          </p>
          
          <div className="welcome-actions delay-200">
            <button className="glass-button primary" onClick={scrollToNext}>
              Open My Apology <ArrowDown size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WelcomeScreen;
