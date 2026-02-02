import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Dashboard() {
  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHealth();
  }, []);

  const fetchHealth = async () => {
    try {
      const response = await axios.get('/health/detailed');
      setHealth(response.data);
    } catch (error) {
      console.log('Health check failed - API might not be running');
    } finally {
      setLoading(false);
    }
  };

  const stats = [
    { icon: '🐳', value: '6+', label: 'Docker Containers' },
    { icon: '⚡', value: '4', label: 'CI/CD Stages' },
    { icon: '🔒', value: '100%', label: 'Secure' },
    { icon: '🚀', value: '< 30s', label: 'Deploy Time' },
  ];

  const features = [
    {
      icon: '📦',
      title: 'Multi-Stage Builds',
      description: 'Optimized Docker images with separate development and production stages.',
    },
    {
      icon: '🔄',
      title: 'CI/CD Pipeline',
      description: 'Automated build, test, and deploy with GitHub Actions.',
    },
    {
      icon: '🗄️',
      title: 'Database Integration',
      description: 'MongoDB for data persistence with Redis caching layer.',
    },
    {
      icon: '🌐',
      title: 'Nginx Reverse Proxy',
      description: 'Load balancing, SSL termination, and rate limiting.',
    },
    {
      icon: '📊',
      title: 'Health Monitoring',
      description: 'Built-in health checks and Kubernetes-ready probes.',
    },
    {
      icon: '🔐',
      title: 'Security First',
      description: 'JWT authentication, helmet.js, and container scanning.',
    },
  ];

  const services = [
    { icon: '🌐', name: 'Nginx', port: '80/443', status: 'running' },
    { icon: '⚛️', name: 'Frontend (React)', port: '3000', status: 'running' },
    { icon: '🟢', name: 'Backend (Node.js)', port: '5000', status: 'running' },
    { icon: '🍃', name: 'MongoDB', port: '27017', status: 'running' },
    { icon: '🔴', name: 'Redis', port: '6379', status: 'running' },
    { icon: '📚', name: 'Mongo Express', port: '8081', status: 'running' },
  ];

  return (
    <div className="dashboard container">
      {/* Hero Section */}
      <section className="hero">
        <h1 className="hero-title">
          <span className="text-gradient">Docker CI/CD</span> Pipeline
        </h1>
        <p className="hero-subtitle">
          Production-ready microservices architecture with automated build, test, 
          and deployment pipeline using Docker and GitHub Actions.
        </p>
        <div className="hero-actions">
          <button className="btn btn-docker">
            🐳 View Docker Compose
          </button>
          <a 
            href="/api/docs" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            📚 API Documentation
          </a>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-grid">
        {stats.map((stat, index) => (
          <div 
            key={index} 
            className="glass-card stat-card"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-value text-gradient">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </section>

      {/* Services Status */}
      <section className="architecture-section">
        <h2 className="section-title">
          🏗️ Running <span className="text-gradient">Services</span>
        </h2>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="glass-card service-card">
              <div className="service-icon">{service.icon}</div>
              <div className="service-info">
                <h4>{service.name}</h4>
                <p>Port: {service.port}</p>
              </div>
              <span className={`badge badge-success service-status`}>
                ● {service.status}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Terminal Output */}
      <section className="architecture-section">
        <h2 className="section-title">
          💻 Quick <span className="text-gradient">Commands</span>
        </h2>
        <div className="terminal">
          <div className="terminal-header">
            <span className="terminal-dot red"></span>
            <span className="terminal-dot yellow"></span>
            <span className="terminal-dot green"></span>
          </div>
          <div className="terminal-content">
            <div className="terminal-line">
              <span className="terminal-prompt">$ </span>
              <span className="terminal-command">docker-compose up -d --build</span>
            </div>
            <div className="terminal-line terminal-output">
              Creating network "cicd-pipeline-network"...
            </div>
            <div className="terminal-line terminal-output">
              Creating mongodb... done
            </div>
            <div className="terminal-line terminal-output">
              Creating redis-cache... done
            </div>
            <div className="terminal-line terminal-output">
              Creating backend-api... done
            </div>
            <div className="terminal-line terminal-output">
              Creating frontend-app... done
            </div>
            <div className="terminal-line terminal-output">
              Creating nginx-proxy... done
            </div>
            <div className="terminal-line">
              <span className="terminal-prompt">$ </span>
              <span className="terminal-command">docker ps</span>
            </div>
            <div className="terminal-line terminal-output">
              ✅ All 6 containers running successfully!
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <h2 className="section-title">
          ✨ Key <span className="text-gradient">Features</span>
        </h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="glass-card feature-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Health Status */}
      {health && (
        <section className="architecture-section">
          <h2 className="section-title">
            💚 System <span className="text-gradient">Health</span>
          </h2>
          <div className="glass-card">
            <pre style={{ color: 'var(--success)', fontSize: '0.9rem' }}>
              {JSON.stringify(health, null, 2)}
            </pre>
          </div>
        </section>
      )}
    </div>
  );
}

export default Dashboard;
