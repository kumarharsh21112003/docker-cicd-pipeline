import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import './App.css';

// Pages
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import About from './pages/About';

function App() {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app">
      {/* Navigation */}
      <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
        <div className="container">
          <Link to="/" className="navbar-brand">
            <span className="brand-icon">🐳</span>
            <span className="brand-text">Docker<span className="text-gradient">Pipeline</span></span>
          </Link>
          
          <div className="navbar-menu">
            <Link 
              to="/" 
              className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
            >
              Dashboard
            </Link>
            <Link 
              to="/products" 
              className={`nav-link ${location.pathname === '/products' ? 'active' : ''}`}
            >
              Products
            </Link>
            <Link 
              to="/about" 
              className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}
            >
              About
            </Link>
          </div>

          <div className="navbar-actions">
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              ⭐ GitHub
            </a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/products" element={<Products />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <span className="brand-icon">🐳</span>
              <span>Docker CI/CD Pipeline</span>
            </div>
            <p className="footer-text">
              Built with ❤️ for DevOps Learning
            </p>
            <div className="footer-links">
              <a href="/api/docs" target="_blank" rel="noopener noreferrer">API Docs</a>
              <span>•</span>
              <a href="/health" target="_blank" rel="noopener noreferrer">Health Check</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
