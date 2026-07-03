import React from 'react';
import { Flag } from 'lucide-react';
import './CarlosSainzZone.css';

const CarlosSainzZone = () => {
  const scrollToNext = () => {
    document.getElementById('ice-cream-shop').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="section sainz-section">
      <div className="container sainz-container">
        
        <div className="sainz-content glass-panel animate-fade-in">
          <h2 className="heading-lg text-red">Carlos Sainz Fan Zone 🏎️</h2>
          
          <div className="sainz-image-wrapper">
            {/* Real Carlos Sainz Image */}
            <img 
              src="https://cdn.ferrari.com/cms/network/media/img/resize/65ccb807cfce5d0021c17244-carlos-sainz-ferrari-sf-24?width=1080" 
              alt="Carlos Sainz" 
              className="sainz-image"
            />
            <div className="number-55">55</div>
          </div>

          <p className="sainz-quote">
            "If Carlos Sainz can keep fighting every lap,<br/>
            I'll keep trying until you smile again."
          </p>

          <button className="glass-button sainz-btn" onClick={scrollToNext}>
            Race to the Next Section <Flag size={18} />
          </button>
        </div>

      </div>
    </section>
  );
};

export default CarlosSainzZone;
