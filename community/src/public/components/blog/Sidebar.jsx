import React from 'react';
import FeaturedBlogs from './FeaturedBlogs';
import RelatedBlogs from './RelatedBlogs';
import GameTagCard from './GameTagCard';
import AuthorMiniCard from './AuthorMiniCard';
import SharePanel from './SharePanel';
import './Sidebar.css';

export default function Sidebar({ article }) {
  return (
    <aside className="blog-sidebar glass-card">
      <FeaturedBlogs />
      <RelatedBlogs currentSlug={article.slug} />
      {article.gameTag && <GameTagCard game={article.gameTag} />}
      <AuthorMiniCard author={article.author} />
      <SharePanel articleUrl={window.location.href} />
    </aside>
  );
}
