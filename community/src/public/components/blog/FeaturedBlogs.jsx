import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { getAllBlogs } from '@data/blogService';
import placeholderWhite from '@assets/images/placeholderWhite.svg';

export default function FeaturedBlogs() {
  const featured = useMemo(() => {
    const all = getAllBlogs();
    return all.slice(0, 3);
  }, []);

  return (
    <div className="sidebar-section featured-blogs">
      <h3 className="sidebar-title">Featured Blogs</h3>
      <div className="featured-list">
        {featured.map(post => (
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
