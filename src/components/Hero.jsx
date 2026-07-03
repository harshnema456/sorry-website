import React from 'react';
import { ArrowDown } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  const scrollToNotes = () => {
    document.getElementById('special-note').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero-section section">
      <div className="container hero-container">
        <div className="hero-content glass-panel animate-fade-in">
          <img 
            src="https://media.tenor.com/qR-e523-tU4AAAAi/peach-goma-sorry.gif" 
            alt="Cute Sorry Cartoon" 
            className="hero-cartoon"
          />
          
          <h1 className="heading-xl">Mujhe Maaf Kardo...</h1>
          
          <p className="hero-subtitle text-secondary delay-100">
            Yaar main janta hoon galti ho gayi mujhse. Tumhare bina sab kuch adhoora sa lagta hai. 
            Please ek aur chance de do, I promise I'll make it right.
          </p>
          
          <div className="hero-actions delay-200">
            <button className="glass-button primary" onClick={scrollToNotes}>
              Ek Chhoti Si Baat... <ArrowDown size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
