import React, { useState } from 'react';
import { MailOpen } from 'lucide-react';
import './LetterSection.css';

const LetterSection = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="letter-section" className="section letter-section">
      <div className="container">
        {!isOpen ? (
          <div className="envelope-closed animate-fade-in" onClick={() => setIsOpen(true)}>
            <MailOpen size={64} className="envelope-icon" />
            <h2 className="heading-lg">Tap to Open</h2>
          </div>
        ) : (
          <div className="letter-paper animate-fade-in">
            <h3 className="letter-title">Dear My Favorite Friend, ❤️</h3>
            <p className="letter-text">
              I know I made a mistake.
            </p>
            <p className="letter-text">
              Hurting someone who means so much to me was never my intention.
            </p>
            <p className="letter-text">
              I'm genuinely sorry.
            </p>
            <p className="letter-text">
              I hope this little website can make you smile, even if it's just a little.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default LetterSection;
