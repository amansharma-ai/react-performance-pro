import React from 'react';

const CustomerReviews = () => {
  return (
    <div className="section-box border-h">
      <h2 className="title-large">Hard: React.lazy</h2>
      <p className="text-large">Requirement: Code-Splitting / Lazy Loading</p>
      <div className="review-container">
        <div className="review-star">⭐⭐⭐⭐⭐</div>
        <p>"Fastest checkout experience ever!"</p>
        <p className="user">- Happy Shopper</p>
      </div>
    </div>
  );
};

export default CustomerReviews;