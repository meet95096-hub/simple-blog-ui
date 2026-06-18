import React, { useState } from 'react';

const BlogDetail = ({ blog, onBack, onLike, onAddComment }) => {
  const { id, title, category, tags, publishDate, readTime, author, content, likes, comments } = blog;
  
  const [commentName, setCommentName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [formError, setFormError] = useState('');

  const handleSubmitComment = (e) => {
    e.preventDefault();
    if (!commentName.trim()) {
      setFormError('Please enter your name.');
      return;
    }
    if (!commentText.trim()) {
      setFormError('Please enter a comment.');
      return;
    }

    setFormError('');
    onAddComment(id, {
      author: commentName.trim(),
      text: commentText.trim(),
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      })
    });

    setCommentText('');
    // Keep commentName for convenience if they want to post another comment, or reset it
    setCommentName('');
  };

  return (
    <article className="blog-detail-container" id={`blog-detail-${id}`}>
      {/* Navigation Header */}
      <nav className="detail-navigation">
        <button 
          className="back-btn" 
          onClick={onBack}
          id="back-to-list-btn"
        >
          <svg 
            width="18" 
            height="18" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2.5" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          Back to Blogs
        </button>
        <span className="current-post-badge">{category}</span>
      </nav>

      {/* Main Post Header */}
      <header className="detail-header">
        <h1 className="detail-title">{title}</h1>
        
        <div className="detail-meta-wrapper">
          <div className="detail-author-card">
            <img 
              className="detail-author-avatar" 
              src={author.avatar} 
              alt={author.name} 
            />
            <div className="detail-author-meta">
              <span className="detail-author-name">{author.name}</span>
              <span className="detail-author-role">{author.role}</span>
            </div>
          </div>
          <div className="detail-reading-meta">
            <span className="detail-publish-date">{publishDate}</span>
            <span className="detail-meta-dot">•</span>
            <span className="detail-read-time">{readTime}</span>
          </div>
        </div>
      </header>

      {/* Article Body Content */}
      <section className="detail-content">
        {content.map((paragraph, index) => (
          <p key={index} className="detail-paragraph">{paragraph}</p>
        ))}
      </section>

      {/* Article Footer Tags & Actions */}
      <footer className="detail-footer">
        <div className="detail-tags">
          {tags.map(tag => (
            <span key={tag} className="detail-tag">#{tag}</span>
          ))}
        </div>

        <div className="detail-actions">
          <button 
            className="like-btn"
            onClick={() => onLike(id)}
            id={`like-btn-${id}`}
            aria-label="Like post"
          >
            <svg 
              className="heart-icon"
              width="22" 
              height="22" 
              viewBox="0 0 24 24" 
              fill={likes > 0 ? "currentColor" : "none"} 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
            <span className="like-count-text">
              {likes} {likes === 1 ? 'Like' : 'Likes'}
            </span>
          </button>
        </div>
      </footer>

      {/* Comments Section */}
      <section className="comments-section" id="comments-section">
        <h2 className="comments-section-title">
          Comments ({comments.length})
        </h2>

        <div className="comments-list">
          {comments.length > 0 ? (
            comments.map(comment => (
              <div key={comment.id} className="comment-card">
                <div className="comment-header">
                  <div className="comment-avatar">
                    {comment.author.charAt(0).toUpperCase()}
                  </div>
                  <div className="comment-meta">
                    <span className="comment-author">{comment.author}</span>
                    <span className="comment-date">{comment.date}</span>
                  </div>
                </div>
                <div className="comment-text">
                  <p>{comment.text}</p>
                </div>
              </div>
            ))
          ) : (
            <p className="no-comments-msg">Be the first to share your thoughts on this article!</p>
          )}
        </div>

        {/* Comment Form */}
        <form className="comment-form" onSubmit={handleSubmitComment}>
          <h3>Join the Discussion</h3>
          {formError && <p className="comment-form-error">{formError}</p>}
          
          <div className="form-group">
            <label htmlFor="comment-name-input">Your Name</label>
            <input
              type="text"
              id="comment-name-input"
              className="form-control"
              placeholder="e.g., Jane Doe"
              value={commentName}
              onChange={(e) => setCommentName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="comment-text-input">Comment</label>
            <textarea
              id="comment-text-input"
              className="form-control text-area-control"
              rows="4"
              placeholder="What are your thoughts on this article..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            ></textarea>
          </div>

          <button type="submit" className="submit-comment-btn" id="submit-comment-btn">
            Post Comment
          </button>
        </form>
      </section>
    </article>
  );
};

export default BlogDetail;
