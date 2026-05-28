import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { getAllBlogs } from '@data/blogService';
import placeholderWhite from '@assets/images/placeholderWhite.svg';

export default function RelatedBlogs({ currentSlug }) {
  const related = useMemo(() => {
    const all = getAllBlogs();
    return all.filter(p => String(p.id) !== String(currentSlug)).slice(0, 3);
  }, [currentSlug]);

  return (
    <div className="sidebar-section related-blogs">
      <h3 className="sidebar-title">Related Guides</h3>
      <div className="featured-list">
        {related.map(post => (
          <Link key={post.id} to={`/blog/${post.id}`} className="featured-item-link">
            <div className="featured-item">
              <img src={post.image || placeholderWhite} alt={post.title} className="thumb" />
              <div className="info">
                <span className="cat">{post.category}</span>
                <p className="title">{post.title}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
