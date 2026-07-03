import React, { useEffect, useState } from 'react';
import './FloatingHearts.css';

const FloatingHearts = () => {
  const [elements, setElements] = useState([]);

  const cuteThings = [
    '❤️', '💖', '✨', '🌸', '🥺',
    'https://media.tenor.com/aCihB3W4M7wAAAAi/jungkook-bts.gif', // Jungkook
    'https://media.tenor.com/E0n-x7nJXYkAAAAi/bts-jungkook.gif', // Jungkook heart
    'https://media.tenor.com/3N3tF7_p03cAAAAi/bt21-cooky.gif', // BT21 Cooky
    'https://media.tenor.com/5XhT51NlV3wAAAAi/cinnamoroll-sanrio.gif', // Cinnamoroll
    'https://media.tenor.com/Fw8_4zJkZtIAAAAi/kuromi.gif' // Kuromi
  ];

  useEffect(() => {
    const generateElements = () => {
      const newElements = Array.from({ length: 40 }).map((_, i) => {
        const randomItem = cuteThings[Math.floor(Math.random() * cuteThings.length)];
        const isImage = randomItem.startsWith('http');
        
        return {
          id: i,
          content: randomItem,
          isImage,
          left: `${Math.random() * 100}vw`,
          animationDuration: `${Math.random() * 15 + 15}s`, // 15s to 30s
          animationDelay: `${Math.random() * 10}s`,
          size: isImage ? `${Math.random() * 40 + 60}px` : `${Math.random() * 20 + 15}px`,
          opacity: Math.random() * 0.3 + 0.3
        };
      });
      setElements(newElements);
    };

    generateElements();
  }, []);

  return (
    <div className="floating-hearts-container">
      {elements.map((el) => (
        <div 
          key={el.id} 
          className="floating-heart"
          style={{
            left: el.left,
            animationDuration: el.animationDuration,
            animationDelay: el.animationDelay,
            width: el.size,
            height: el.size,
            opacity: el.opacity,
            fontSize: el.size
          }}
        >
          {el.isImage ? (
            <img src={el.content} alt="Cute cartoon" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          ) : (
            el.content
          )}
        </div>
      ))}
    </div>
  );
};

export default FloatingHearts;
