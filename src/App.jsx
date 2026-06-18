import React, { useState, useEffect } from 'react';
import { initialBlogs } from './data/blogData';
import BlogList from './components/BlogList';
import BlogDetail from './components/BlogDetail';

function App() {
  const [blogs, setBlogs] = useState(() => {
    const saved = localStorage.getItem('aether_blogs');
    return saved ? JSON.parse(saved) : initialBlogs;
  });

  const [currentBlogId, setCurrentBlogId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('aether_theme');
    return savedTheme || 'dark';
  });

  // Persist state changes
  useEffect(() => {
    localStorage.setItem('aether_blogs', JSON.stringify(blogs));
  }, [blogs]);

  useEffect(() => {
    localStorage.setItem('aether_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const handleSelectBlog = (id) => {
    setCurrentBlogId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToList = () => {
    setCurrentBlogId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLikeBlog = (blogId) => {
    setBlogs(prevBlogs => 
      prevBlogs.map(blog => 
        blog.id === blogId 
          ? { ...blog, likes: blog.likes + 1 }
          : blog
      )
    );
  };

  const handleAddComment = (blogId, commentData) => {
    setBlogs(prevBlogs => 
      prevBlogs.map(blog => {
        if (blog.id === blogId) {
          const newComment = {
            id: `c_${Date.now()}`,
            ...commentData
          };
          return {
            ...blog,
            comments: [...blog.comments, newComment]
          };
        }
        return blog;
      })
    );
  };

  // Find currently selected blog
  const currentBlog = blogs.find(blog => blog.id === currentBlogId);

  return (
    <div className={`app-wrapper ${theme}-mode`}>
      {/* Top Navigation Header */}
      <nav className="main-navbar">
        <div className="navbar-container">
          <div className="navbar-logo" onClick={handleBackToList}>
            <span className="logo-icon">▲</span>
            <span className="logo-text">AETHER<span>BLOG</span></span>
          </div>

          <div className="navbar-actions">
            <button 
              className="nav-link" 
              onClick={handleBackToList}
              aria-label="Home"
            >
              Feed
            </button>
            <button 
              className="theme-toggle-btn"
              onClick={toggleTheme}
              id="theme-toggle-button"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? (
                // Sun Icon
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="5"></circle>
                  <line x1="12" y1="1" x2="12" y2="3"></line>
                  <line x1="12" y1="21" x2="12" y2="23"></line>
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                  <line x1="1" y1="12" x2="3" y2="12"></line>
                  <line x1="21" y1="12" x2="23" y2="12"></line>
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                </svg>
              ) : (
                // Moon Icon
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                </svg>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="main-content-container">
        {currentBlog ? (
          <BlogDetail 
            blog={currentBlog} 
            onBack={handleBackToList}
            onLike={handleLikeBlog}
            onAddComment={handleAddComment}
          />
        ) : (
          <BlogList 
            blogs={blogs} 
            onSelectBlog={handleSelectBlog}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />
        )}
      </main>

      {/* Interactive Floating Background Elements */}
      <div className="bg-glow bg-glow-1"></div>
      <div className="bg-glow bg-glow-2"></div>

      {/* Footer */}
      <footer className="main-footer">
        <div className="footer-container">
          <p>© {new Date().getFullYear()} AetherBlog. All rights reserved.</p>
          <p className="footer-credits">Crafted with React & Modern Glassmorphism CSS</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
