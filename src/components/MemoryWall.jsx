import React, { useState } from 'react';
import './MemoryWall.css';

const MemoryWall = () => {
  const [flippedIndex, setFlippedIndex] = useState(null);

  const memories = [
    { id: 1, image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=400', text: 'Our first date...' },
    { id: 2, image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=400', text: 'When we got lost in the city' },
    { id: 3, image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400', text: 'Movie night laughs' },
    { id: 4, image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80&w=400', text: 'Just us being silly' }
  ];

  return (
    <section className="section wall-section">
      <div className="container">
        <h2 className="heading-lg text-center mb-12">Our Amazing Memories 💫</h2>
        
        <div className="polaroid-wall">
          {/* Fairy lights wire simulation */}
          <div className="fairy-wire"></div>
          <div className="fairy-wire lower"></div>

          {memories.map((mem, index) => (
            <div 
              key={mem.id} 
              className={`polaroid ${flippedIndex === index ? 'flipped' : ''}`}
              onClick={() => setFlippedIndex(flippedIndex === index ? null : index)}
            >
              <div className="polaroid-inner">
                <div className="polaroid-front">
                  <div className="polaroid-clip"></div>
                  <img src={mem.image} alt="Memory" className="polaroid-img" />
                </div>
                <div className="polaroid-back">
                  <p className="polaroid-text">{mem.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center mt-8 text-secondary">Hover or Click on any photo to see the memory ✨</p>
      </div>
    </section>
  );
};

export default MemoryWall;
