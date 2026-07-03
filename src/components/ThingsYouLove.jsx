import React from 'react';
import './ThingsYouLove.css';

const ThingsYouLove = () => {
  const things = [
    { id: 1, image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=400', label: 'Junk Food' },
    { id: 2, image: 'https://cdn.ferrari.com/cms/network/media/img/resize/65ccb807cfce5d0021c17244-carlos-sainz-ferrari-sf-24?width=1080', label: 'Carlos Sainz' },
    { id: 3, image: 'https://m.media-amazon.com/images/I/61Vd145P21L.jpg', label: 'Oreo Silk' },
    { id: 4, image: 'https://images.unsplash.com/photo-1563805042-7684c8e9e5cb?auto=format&fit=crop&q=80&w=400', label: 'Ice Cream' },
    { id: 5, image: 'https://m.media-amazon.com/images/I/61Nl0bF0yLL.jpg', label: 'Kinder Joy' },
    { id: 6, image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=400', label: 'Favorite Songs' },
    { id: 7, image: 'https://images.unsplash.com/photo-1517672651691-24622a91b550?auto=format&fit=crop&q=80&w=400', label: 'Our Silly Talks' },
  ];

  return (
    <section className="section things-section">
      <div className="container">
        <h2 className="heading-lg text-center mb-12">Some of Your Favorite Things 💖</h2>
        
        <div className="things-grid">
          {things.map((thing) => (
            <div key={thing.id} className="thing-card glass-panel">
              <div className="thing-image-wrapper">
                <img src={thing.image} alt={thing.label} className="thing-image" />
              </div>
              <p className="thing-label">{thing.label}</p>
            </div>
          ))}
        </div>
        
        <p className="text-center mt-8 text-secondary">Click on any card 👆</p>
      </div>
    </section>
  );
};

export default ThingsYouLove;
