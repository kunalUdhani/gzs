import React from 'react';
import { Link } from 'react-router-dom';

export default function GameTagCard({ game }) {
  if (!game) return null;
  const gameName = typeof game === 'object' ? game.title : game;
  const gameSlug = typeof game === 'object' ? game.slug : String(game).toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="sidebar-section game-tag-card glass-card">
      <h4 className="card-subtitle">Active Game Hub</h4>
      <div className="game-mini-info">
        <span className="game-title">{gameName}</span>
        <Link to={`/games/${gameSlug}`} className="gzs-btn-outline mini-btn">
          View Game
        </Link>
      </div>
    </div>
  );
}
