import React from 'react';

function About() {
  const techStack = [
    { name: 'Docker', icon: '🐳' },
    { name: 'Node.js', icon: '🟢' },
    { name: 'React', icon: '⚛️' },
    { name: 'MongoDB', icon: '🍃' },
    { name: 'Redis', icon: '🔴' },
    { name: 'Nginx', icon: '🌐' },
    { name: 'GitHub Actions', icon: '⚡' },
    { name: 'Express.js', icon: '🚂' },
  ];

  const skills = [
    'Multi-stage Docker builds',
    'Docker Compose orchestration',
    'CI/CD pipeline automation',
    'Container security best practices',
    'Microservices architecture',
    'Database containerization',
    'Load balancing & reverse proxy',
    'Health monitoring & logging',
  ];

  return (
    <div className="about-page container">
      <div className="about-content">
        {/* Header */}
        <div className="glass-card" style={{ textAlign: 'center', marginBottom: 'var(--space-xl)' }}>
          <h1>
            🚀 About This <span className="text-gradient">Project</span>
          </h1>
          <p style={{ maxWidth: '600px', margin: '0 auto' }}>
            A production-ready CI/CD pipeline demonstrating Docker best practices,
            microservices architecture, and automated deployment workflows.
          </p>
        </div>

        {/* Purpose */}
        <div className="glass-card mb-lg">
          <h2>🎯 Purpose</h2>
          <p>
            This project serves as a comprehensive learning resource and portfolio piece 
            for DevOps engineering. It demonstrates real-world practices used by companies 
            like Netflix, Google, and Amazon in their deployment pipelines.
          </p>
          <p style={{ margin: 0 }}>
            Perfect for job interviews, especially for roles at companies like 
            <strong> Walmart, Amazon, Microsoft</strong>, and other tech giants that 
            heavily rely on containerization and CI/CD practices.
          </p>
        </div>

        {/* Tech Stack */}
        <div className="glass-card mb-lg">
          <h2>🛠️ Tech Stack</h2>
          <div className="tech-stack">
            {techStack.map((tech, index) => (
              <div key={index} className="tech-badge">
                <span>{tech.icon}</span>
                <span>{tech.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Skills Demonstrated */}
        <div className="glass-card mb-lg">
          <h2>💪 Skills Demonstrated</h2>
          <div className="skills-list" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 'var(--space-sm)' }}>
            {skills.map((skill, index) => (
              <div 
                key={index} 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 'var(--space-sm)',
                  padding: 'var(--space-sm)',
                  background: 'var(--surface)',
                  borderRadius: 'var(--radius-sm)'
                }}
              >
                <span style={{ color: 'var(--success)' }}>✓</span>
                <span>{skill}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Architecture */}
        <div className="glass-card mb-lg">
          <h2>📐 Architecture</h2>
          <div className="architecture-diagram">
            <pre>{`
┌────────────────────────────────────────────────────────┐
│                   GitHub Actions                       │
│  [Build] ──▶ [Test] ──▶ [Push to Hub] ──▶ [Deploy]    │
└────────────────────────────────────────────────────────┘
                            │
                            ▼
┌────────────────────────────────────────────────────────┐
│                    Docker Compose                      │
│                                                        │
│   ┌─────────────┐  ┌─────────────┐  ┌─────────────┐   │
│   │   Nginx     │  │   React     │  │   Node.js   │   │
│   │   :80       │  │   :3000     │  │   :5000     │   │
│   └─────────────┘  └─────────────┘  └─────────────┘   │
│                                            │           │
│                    ┌───────────────────────┤           │
│                    │                       │           │
│              ┌─────┴─────┐          ┌─────┴─────┐     │
│              │  MongoDB  │          │   Redis   │     │
│              │   :27017  │          │   :6379   │     │
│              └───────────┘          └───────────┘     │
│                                                        │
└────────────────────────────────────────────────────────┘
            `}</pre>
          </div>
        </div>

        {/* Resume Value */}
        <div className="glass-card" style={{ background: 'var(--primary-gradient)', border: 'none' }}>
          <h2 style={{ color: 'white' }}>📄 Resume Value</h2>
          <p style={{ color: 'rgba(255,255,255,0.9)', margin: 0 }}>
            This project demonstrates proficiency in Docker, CI/CD, microservices, 
            and DevOps practices - skills highly valued by top tech companies. 
            Add it to your portfolio to showcase real-world engineering capabilities!
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
