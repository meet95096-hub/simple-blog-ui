import React from 'react';
import BlogCard from './BlogCard';

const BlogList = ({ 
  blogs, 
  onSelectBlog, 
  searchQuery, 
  setSearchQuery, 
  selectedCategory, 
  setSelectedCategory 
}) => {
  // Categories derived dynamically from blogs + "All"
  const categories = ["All", "Technology", "Design", "Development"];

  // Filter logic
  const filteredBlogs = blogs.filter(blog => {
    const matchesCategory = selectedCategory === "All" || blog.category === selectedCategory;
    const matchesSearch = blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          blog.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="blog-list-container">
      {/* Blog Hero/Header */}
      <header className="blog-hero">
        <h1 className="blog-hero-title">Insights & Perspectives</h1>
        <p className="blog-hero-subtitle">
          Explore thought-provoking articles, tutorials, and insights from our team of creators and builders.
        </p>
      </header>

      {/* Filter and Search Controls */}
      <div className="blog-controls">
        <div className="search-bar-wrapper">
          <svg 
            className="search-icon"
            width="20" 
            height="20" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input 
            type="text" 
            id="blog-search-input"
            className="search-input"
            placeholder="Search articles by title, tag, description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button 
              className="clear-search-btn"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
            >
              &times;
            </button>
          )}
        </div>

        <div className="category-pills">
          {categories.map(category => (
            <button
              key={category}
              id={`cat-pill-${category.toLowerCase()}`}
              className={`category-pill ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Blog Cards Grid */}
      {filteredBlogs.length > 0 ? (
        <div className="blog-grid" id="blog-grid-list">
          {filteredBlogs.map(blog => (
            <BlogCard 
              key={blog.id} 
              blog={blog} 
              onSelect={onSelectBlog} 
            />
          ))}
        </div>
      ) : (
        <div className="no-results" id="no-blogs-found">
          <svg 
            width="64" 
            height="64" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="1" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="8" y1="12" x2="16" y2="12"></line>
          </svg>
          <h3>No articles found</h3>
          <p>We couldn't find any posts matching "{searchQuery}". Try adjusting your keywords or filters.</p>
          <button 
            className="reset-filters-btn"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("All");
            }}
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default BlogList;
