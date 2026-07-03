import React, { useState } from 'react';
import { Heart, TimerReset } from 'lucide-react';
import './FinalQuestion.css';

const FinalQuestion = () => {
  const [outcome, setOutcome] = useState(null); // 'fresh' or 'time'

  return (
    <section className="section final-section">
      <div className="container">
        
        {!outcome ? (
          <div className="final-card glass-panel animate-fade-in">
            <Heart className="bg-heart left" size={100} />
            <Heart className="bg-heart right" size={100} />
            
            <h2 className="heading-xl text-center mb-8">Can We Be Okay Again?</h2>
            
            <p className="final-text text-center">
              Our friendship means much more to me than one mistake. <br/>
              I'm really sorry. <br/>
              Whenever you're ready, I'll be here.
            </p>
            
            <div className="final-actions">
              <button className="glass-button primary btn-large" onClick={() => setOutcome('fresh')}>
                Let's Start Fresh ❤️
              </button>
              <button className="glass-button secondary btn-large" onClick={() => setOutcome('time')}>
                I Need More Time ⏱️
              </button>
            </div>
          </div>
        ) : (
          <div className={`outcome-card glass-panel animate-fade-in ${outcome}`}>
            {outcome === 'fresh' ? (
              <>
                <h2 className="heading-xl text-center text-gradient">Thank you, my friend!</h2>
                <p className="outcome-text text-center">This means a lot to me. 💛</p>
                {/* CSS Fireworks will be here */}
                <div className="firework"></div>
                <div className="firework"></div>
                <div className="firework"></div>
              </>
            ) : (
              <>
                <h2 className="heading-xl text-center text-blue">That's totally okay. 💙</h2>
                <p className="outcome-text text-center">Take all the time you need.<br/>I'll be here, waiting.</p>
                <div className="star">⭐</div>
              </>
            )}
          </div>
        )}

      </div>
    </section>
  );
};

export default FinalQuestion;
