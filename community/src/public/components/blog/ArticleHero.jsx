import React from 'react';
import { Link } from 'react-router-dom';
import './ArticleHero.css';
import placeholderWhite from '@assets/images/placeholderWhite.svg';

export default function ArticleHero({ article }) {
  if (!article) return null;

  // Safety fallbacks to prevent runtime errors
  const authorName = typeof article.author === 'object' ? article.author?.name : article.author || 'Anonymous';
  const authorUsername = typeof article.author === 'object' ? article.author?.username : String(article.author || '').toLowerCase().replace(/\s+/g, '-');
  const authorAvatar = typeof article.author === 'object' ? article.author?.avatar : `https://api.dicebear.com/7.x/adventurer/svg?seed=${authorName}`;
  
  const readTime = article.readTime || (Math.ceil((article.body || article.description || '').split(' ').length / 200) || 1) + ' min read';
  const heroImage = article.image || article.heroUrl || placeholderWhite;
  const dateStr = article.date || (article.publishedAt ? new Date(article.publishedAt).toLocaleDateString() : new Date().toLocaleDateString());

  return (
    <section className="article-hero" style={{ backgroundImage: `url(${heroImage})` }}>
      <div className="hero-overlay" />
      <div className="hero-content">
        <span className="category-badge">{article.category}</span>
        <h1 className="title">{article.title}</h1>
        <div className="author-meta">
          <img src={authorAvatar} alt="author" className="avatar" />
          <div className="author-info">
            <Link to={`/profile/${authorUsername}`} className="author-name">
              {authorName}
            </Link>
            <span className="meta">{readTime} • {dateStr}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
