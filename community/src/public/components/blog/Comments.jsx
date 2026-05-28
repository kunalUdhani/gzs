import React, { useState } from 'react';

export default function Comments({ articleId }) {
  const [comments, setComments] = useState([
    { id: 1, author: 'GamerMax', text: 'This was an incredibly detailed guide, thanks!', likes: 12, date: '2 hours ago' },
    { id: 2, author: 'LootGoblin', text: 'Does this apply to console or is it PC only?', likes: 4, date: '4 hours ago' }
  ]);
  const [newComment, setNewComment] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    const comment = {
      id: Date.now(),
      author: 'CurrentPlayer',
      text: newComment,
      likes: 0,
      date: 'Just now'
    };
    setComments([comment, ...comments]);
    setNewComment('');
  };

  return (
    <div className="blog-comments glass-card">
      <h3 className="section-title">Community Discussion</h3>
      
      <form onSubmit={handleSubmit} className="comment-form">
        <textarea
          placeholder="Add to the discussion..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          className="comment-textarea"
          rows={3}
        />
        <button type="submit" className="gzs-btn-primary submit-btn">
          Post Comment
        </button>
      </form>

      <div className="comments-list">
        {comments.map(c => (
          <div key={c.id} className="comment-item">
            <div className="comment-header">
              <span className="comment-author">{c.author}</span>
              <span className="comment-date">{c.date}</span>
            </div>
            <p className="comment-text">{c.text}</p>
            <div className="comment-footer">
              <button className="like-comment-btn" onClick={() => alert('Liked comment')}>
                👍 {c.likes} Likes
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
