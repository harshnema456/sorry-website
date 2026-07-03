import React from 'react';
import './Promises.css';

const Promises = () => {
  const promisesList = [
    { id: 1, image: 'https://images.unsplash.com/photo-1516280440502-86927a7c13ac?w=200', text: "I'll listen better." },
    { id: 2, image: 'https://images.unsplash.com/photo-1494774157365-9e04c6720e47?w=200', text: "I'll respect your feelings." },
    { id: 3, image: 'https://images.unsplash.com/photo-1529156069898-49953eb1b5ae?w=200', text: "I'll always value our friendship." },
    { id: 4, image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=200', text: "I'll try to make you smile again." },
    { id: 5, image: 'https://images.unsplash.com/photo-1522856339183-4ee1fb72d425?w=200', text: "More happy memories together." }
  ];

  return (
    <section className="section promises-section">
      <div className="container">
        <div className="promises-card glass-panel">
          <h2 className="heading-lg text-center mb-8">My Friendship Promises 🤝</h2>
          
          <ul className="promises-list">
            {promisesList.map(promise => (
              <li key={promise.id} className="promise-item animate-fade-in">
                <div className="promise-image-wrapper">
                  <img src={promise.image} alt="promise" className="promise-image" />
                </div>
                <span className="promise-text">{promise.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Promises;
