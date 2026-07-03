import React, { useState } from 'react';
import './CouponBook.css';

const CouponBook = () => {
  const [redeemed, setRedeemed] = useState({});

  const coupons = [
    { id: 'choc', title: 'Unlimited Silk Oreo', image: 'https://m.media-amazon.com/images/I/61Vd145P21L.jpg' },
    { id: 'junk', title: 'Junk Food Treat', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=200' },
    { id: 'ice', title: 'One Ice Cream Party', image: 'https://images.unsplash.com/photo-1563805042-7684c8e9e5cb?auto=format&fit=crop&q=80&w=200' },
    { id: 'kinder', title: 'One Kinder Joy', image: 'https://images.unsplash.com/photo-1541781257121-72f10b7b1392?auto=format&fit=crop&q=80&w=200' },
    { id: 'right', title: 'One Free "You\'re Right" Card', image: 'https://images.unsplash.com/photo-1516962126636-27ad087061cc?auto=format&fit=crop&q=80&w=200' },
    { id: 'meme', title: 'Unlimited Meme Sharing', image: 'https://images.unsplash.com/photo-1531256456869-ce957207b992?auto=format&fit=crop&q=80&w=200' }
  ];

  const redeemCoupon = (id) => {
    setRedeemed(prev => ({ ...prev, [id]: true }));
  };

  return (
    <section className="section coupon-section">
      <div className="container">
        <h2 className="heading-lg text-center mb-8">Your Special Coupons 🎟️</h2>
        <p className="text-center mb-12 text-secondary">Click on a coupon to use it!</p>
        
        <div className="coupon-grid">
          {coupons.map(coupon => (
            <div 
              key={coupon.id} 
              className={`coupon-card ${redeemed[coupon.id] ? 'redeemed' : ''}`}
              onClick={() => !redeemed[coupon.id] && redeemCoupon(coupon.id)}
            >
              <div className="coupon-edge left"></div>
              <div className="coupon-content">
                <div className="coupon-image-wrapper">
                  <img src={coupon.image} alt={coupon.title} className="coupon-image" />
                </div>
                <h3 className="coupon-title">{coupon.title}</h3>
                {redeemed[coupon.id] && <div className="redeemed-stamp">REDEEMED</div>}
              </div>
              <div className="coupon-edge right"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CouponBook;
