import React from 'react';
import { FiHeart, FiShare2 } from 'react-icons/fi';
import './EngagementBar.css';

export default function EngagementBar({ article }) {
  const handleLike = () => {
    // Stub: could call API to like
    console.log('Liked', article.id);
  };
  const handleShare = () => {
    // Simple copy to clipboard
    navigator.clipboard.writeText(window.location.href);
    alert('Link copied to clipboard!');
  };
  return (
    <div className="engagement-bar glass-card">
      <button className="engage-btn" onClick={handleLike}>
        <FiHeart className="icon" /> Like ({article.likes || 0})
      </button>
      <button className="engage-btn" onClick={handleShare}>
        <FiShare2 className="icon" /> Share
      </button>
    </div>
  );
}
