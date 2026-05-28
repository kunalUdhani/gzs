import React from 'react';
import { Link } from 'react-router-dom';

export default function AuthorMiniCard({ author }) {
  const authorName = typeof author === 'object' ? author?.name : author || 'Anonymous';
  const authorUsername = typeof author === 'object' ? author?.username : String(author || '').toLowerCase().replace(/\s+/g, '-');
  const authorAvatar = typeof author === 'object' ? author?.avatar : `https://api.dicebear.com/7.x/adventurer/svg?seed=${authorName}`;
  const bio = typeof author === 'object' ? author?.bio : 'Gaming enthusiast and content creator at GzoneSphere.';

  return (
    <div className="sidebar-section author-mini-card glass-card">
      <h3 className="sidebar-title">About The Author</h3>
      <div className="author-detail">
        <img src={authorAvatar} alt={authorName} className="avatar" />
        <div className="info">
          <Link to={`/profile/${authorUsername}`} className="name">
            {authorName}
          </Link>
          <span className="role">Contributor</span>
        </div>
      </div>
      <p className="bio">{bio}</p>
      <button className="gzs-btn-outline follow-btn" onClick={() => alert(`Following ${authorName}`)}>
        Follow Author
      </button>
    </div>
  );
}
