import React from 'react';

const BlogCard = ({ blog, onSelect }) => {
  const { title, excerpt, category, tags, publishDate, readTime, author } = blog;

  return (
    <article 
      className="blog-card" 
      onClick={() => onSelect(blog.id)}
      id={`blog-card-${blog.id}`}
      style={{ contentVisibility: 'auto' }}
    >
      <div className="blog-card-header">
        <span className="blog-category-badge">{category}</span>
        <span className="blog-read-time">{readTime}</span>
      </div>

      <div className="blog-card-content">
        <h3 className="blog-card-title">{title}</h3>
        <p className="blog-card-excerpt">{excerpt}</p>
      </div>

      <div className="blog-card-footer">
        <div className="blog-author-info">
          <img 
            className="blog-author-avatar" 
            src={author.avatar} 
            alt={`${author.name}'s avatar`} 
            loading="lazy"
          />
          <div className="blog-author-text">
            <span className="blog-author-name">{author.name}</span>
            <span className="blog-author-role">{author.role}</span>
          </div>
        </div>
        <div className="blog-card-meta">
          <span className="blog-date">{publishDate}</span>
          <span className="read-more-link">
            Read Article
            <svg 
              width="16" 
              height="16" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </span>
        </div>
      </div>
    </article>
  );
};

export default BlogCard;
