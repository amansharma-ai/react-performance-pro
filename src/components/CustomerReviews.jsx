import React, { useState } from 'react';

const CustomerReviews = () => {
  const [votes, setVotes] = useState(24);

  return (
    <div className="reviews-loaded">
      <div className="review-card">
        <p className="stars">⭐⭐⭐⭐⭐</p>
        <p className="review-text">"The dashboard performance is incredibly smooth!"</p>
        <button className="vote-btn" onClick={() => setVotes(votes + 1)}>
           Is this helpful? ({votes})
        </button>
      </div>
      <p className="hard-status">✓ BUNDLE SPLIT DOWNLOADED SUCCESSFULLY</p>
    </div>
  );
};

export default CustomerReviews;