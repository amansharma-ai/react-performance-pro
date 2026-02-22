import React from 'react';

const PromoBanner = React.memo(({ discount }) => {
  console.log("%c 🟢 Easy: Promo Banner Memoized", "color: #10b981");
  return (
    <div className="section-box border-e">
      <h2 className="title-large">Easy: React.memo</h2>
      <p className="text-large">Requirement: Prevent unnecessary re-renders.</p>
      <div className="promo-card">
        <h3>SEASON SALE</h3>
        <div className="discount-badge">{discount}% OFF</div>
      </div>
      <p className="footer-note">This banner is frozen in memory to save CPU.</p>
    </div>
  );
});

export default PromoBanner;