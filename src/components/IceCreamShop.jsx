import React, { useState } from 'react';
import './IceCreamShop.css';

const IceCreamShop = () => {
  const [selectedFlavor, setSelectedFlavor] = useState(null);

  const flavors = [
    { id: 'vanilla', name: 'Vanilla', image: 'https://images.unsplash.com/photo-1570197781417-0e52366c0ce6?auto=format&fit=crop&q=80&w=400', color: '#f3e5ab' },
    { id: 'chocolate', name: 'Chocolate', image: 'https://images.unsplash.com/photo-1563805042-7684c8e9e5cb?auto=format&fit=crop&q=80&w=400', color: '#4a2511' },
    { id: 'strawberry', name: 'Strawberry', image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&q=80&w=400', color: '#ffb6c1' }
  ];

  return (
    <section id="ice-cream-shop" className="section icecream-section">
      <div className="container">
        <div className="shop-awning"></div>
        
        <div className="shop-content glass-panel">
          <h2 className="heading-lg text-center">ICE CREAM SHOP</h2>
          <p className="text-center mb-8">Pick your favorite flavor</p>
          
          <div className="flavors-container">
            {flavors.map((flavor) => (
              <div 
                key={flavor.id} 
                className={`flavor-card ${selectedFlavor === flavor.id ? 'selected' : ''}`}
                onClick={() => setSelectedFlavor(flavor.id)}
                style={{ '--flavor-color': flavor.color }}
              >
                <div className="flavor-image-wrapper">
                  <img src={flavor.image} alt={flavor.name} className="flavor-image" />
                </div>
                <div className="flavor-name">{flavor.name}</div>
              </div>
            ))}
          </div>

          {selectedFlavor && (
            <div className="treat-message animate-fade-in">
              <p>One {flavors.find(f => f.id === selectedFlavor)?.name} ice cream treat after you forgive me? 🥺</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default IceCreamShop;
