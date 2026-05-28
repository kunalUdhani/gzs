import React from 'react';
import { FiTwitter, FiMessageSquare, FiCopy } from 'react-icons/fi';

export default function SharePanel({ articleUrl }) {
  const shareTwitter = () => {
    window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(articleUrl)}`, '_blank');
  };
  const shareDiscord = () => {
    window.open('https://discord.com', '_blank');
  };
  const copyLink = () => {
    navigator.clipboard.writeText(articleUrl);
    alert('Link copied to clipboard!');
  };

  return (
    <div className="sidebar-section share-panel">
      <h4 className="share-title">Share Strategy</h4>
      <div className="share-buttons">
        <button onClick={shareTwitter} className="share-icon twitter" title="Twitter">
          <FiTwitter />
        </button>
        <button onClick={shareDiscord} className="share-icon discord" title="Discord">
          <FiMessageSquare />
        </button>
        <button onClick={copyLink} className="share-icon copy" title="Copy Link">
          <FiCopy />
        </button>
      </div>
    </div>
  );
}
