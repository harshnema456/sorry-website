import React, { useState, useEffect } from 'react';
import './MiniGames.css';

const MiniGames = () => {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isPlaying, setIsPlaying] = useState(false);
  const [items, setItems] = useState([]);

  // Chocolate rain messages
  const [rainMessage, setRainMessage] = useState("");

  const rainMessages = [
    "You are sweeter than chocolate!",
    "I'm sorry for being dumb.",
    "Let's share a Kinder Joy?",
    "Please smile! 🥺"
  ];

  const handleRainClick = () => {
    const randomMsg = rainMessages[Math.floor(Math.random() * rainMessages.length)];
    setRainMessage(randomMsg);
  };

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setIsPlaying(true);
    setItems([]);
  };

  useEffect(() => {
    if (isPlaying && timeLeft > 0) {
      const timerId = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      
      // Spawn items
      if (Math.random() > 0.5) {
        const isGood = Math.random() > 0.3; // 70% good, 30% bad
        const isKinder = Math.random() > 0.5; // 50% chance if good
        const newItem = {
          id: Date.now(),
          left: `${Math.random() * 80 + 10}%`,
          image: isGood ? (isKinder ? 'https://m.media-amazon.com/images/I/61Nl0bF0yLL.jpg' : 'https://m.media-amazon.com/images/I/61Vd145P21L.jpg') : 'https://images.unsplash.com/photo-1596701550505-8bb2a792c3a5?w=100',
          isGood
        };
        setItems(prev => [...prev, newItem]);
      }

      return () => clearTimeout(timerId);
    } else if (timeLeft === 0 && isPlaying) {
      setIsPlaying(false);
    }
  }, [isPlaying, timeLeft]);

  const catchItem = (id, isGood) => {
    if (!isPlaying) return;
    if (isGood) setScore(score + 10);
    else setScore(score - 10);
    
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <section className="section games-section">
      <div className="container">
        
        {/* Chocolate Rain */}
        <div className="chocolate-rain-area glass-panel mb-12">
          <h2 className="heading-lg text-center">Chocolate Rain</h2>
          <p className="text-center mb-8">Click on the chocolates to read a message 🍫</p>
          
          <div className="rain-container" onClick={handleRainClick}>
            <img src="https://m.media-amazon.com/images/I/61Vd145P21L.jpg" className="falling-choc-img" style={{left: '20%', animationDelay: '0s'}} alt="choc" />
            <img src="https://m.media-amazon.com/images/I/61Vd145P21L.jpg" className="falling-choc-img" style={{left: '50%', animationDelay: '1s'}} alt="choc" />
            <img src="https://m.media-amazon.com/images/I/61Vd145P21L.jpg" className="falling-choc-img" style={{left: '80%', animationDelay: '0.5s'}} alt="choc" />
            <img src="https://m.media-amazon.com/images/I/61Vd145P21L.jpg" className="falling-choc-img" style={{left: '35%', animationDelay: '2s'}} alt="choc" />
          </div>
          
          {rainMessage && (
            <div className="rain-message animate-fade-in">
              {rainMessage}
            </div>
          )}
        </div>

        {/* Catch Game */}
        <div className="catch-game-area glass-panel">
          <h2 className="heading-lg text-center">Catch The Good Stuff!</h2>
          
          <div className="game-stats">
            <span className="stat">Score: {score}</span>
            <span className="stat">Time: {timeLeft}s</span>
          </div>

          <div className="game-board">
            {!isPlaying && timeLeft === 30 && (
              <button className="glass-button primary game-btn" onClick={startGame}>Start Game</button>
            )}
            
            {!isPlaying && timeLeft === 0 && (
              <div className="game-over">
                <h3>Game Over!</h3>
                <p>You scored {score} points!</p>
                <button className="glass-button primary game-btn" onClick={startGame}>Play Again</button>
              </div>
            )}

            {isPlaying && items.map(item => (
              <div 
                key={item.id} 
                className="game-item-img-wrapper"
                style={{ left: item.left }}
                onMouseEnter={() => catchItem(item.id, item.isGood)}
                onTouchStart={() => catchItem(item.id, item.isGood)}
              >
                <img src={item.image} alt="falling" className="game-item-img" />
              </div>
            ))}
          </div>

          <p className="text-center mt-8 text-secondary">Catch: Chocolates & Kinder Joys | Avoid: Sad hearts</p>
        </div>

      </div>
    </section>
  );
};

export default MiniGames;
