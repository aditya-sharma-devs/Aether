import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const Dashboard = () => {
  const { user, token, loading, logout } = useAuth();
  const [savedIdeas, setSavedIdeas] = useState([]);
  const [fetching, setFetching] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    const fetchSavedIdeas = async () => {
      if (!token) return;
      try {
        const response = await fetch(`${API_BASE}/api/ai/saved`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();
        if (data.success) {
          setSavedIdeas(data.ideas);
        }
      } catch (error) {
        console.error('Error fetching saved branding ideas:', error);
      } finally {
        setFetching(false);
      }
    };

    if (user) {
      fetchSavedIdeas();
    }
  }, [user, token]);

  if (loading || (fetching && user)) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-primary)' }}>
        <div style={{ fontFamily: 'Space Grotesk', fontSize: '1.2rem', color: 'var(--accent-primary)' }}>
          Retrieving creative blueprints...
        </div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="dashboard-page">
      <div className="grid-bg"></div>
      <div className="glow-overlay" style={{ top: '10%', right: '15%', width: '400px', height: '400px' }}></div>
      <div className="glow-overlay" style={{ bottom: '15%', left: '5%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(124, 58, 237, 0.15) 0%, transparent 70%)' }}></div>

      <div className="container">
        {/* Dashboard Header */}
        <div className="dashboard-header slide-up">
          <div className="dashboard-title-area">
            <h1 className="section-title" style={{ fontSize: '2.5rem', marginBottom: '0.2rem' }}>
              Aether Console
            </h1>
            <p className="dashboard-subtitle">
              Welcome back, <span style={{ color: 'var(--accent-secondary)', fontWeight: 600 }}>{user.username}</span> ({user.email})
            </p>
          </div>
          <div style={{ display: 'flex', gap: '1.2rem' }}>
            <Link to="/#brainstormer" className="btn btn-primary">
              + New Brainstorm
            </Link>
            <button className="btn btn-secondary" onClick={() => { logout(); navigate('/'); }}>
              Sign Out
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="dashboard-stats slide-up" style={{ animationDelay: '0.1s' }}>
          <div className="glass-card stat-item">
            <div className="stat-icon-wrapper">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
            </div>
            <div className="stat-details">
              <div className="stat-value">{savedIdeas.length}</div>
              <div className="stat-name">Saved Brand Models</div>
            </div>
          </div>

          <div className="glass-card stat-item">
            <div className="stat-icon-wrapper" style={{ color: 'var(--success)', background: 'rgba(16, 185, 129, 0.1)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
            </div>
            <div className="stat-details">
              <div className="stat-value">Online</div>
              <div className="stat-name">Gemini API Connectivity</div>
            </div>
          </div>

          <div className="glass-card stat-item">
            <div className="stat-icon-wrapper" style={{ color: 'var(--accent-secondary)', background: 'rgba(244, 63, 94, 0.1)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
            </div>
            <div className="stat-details">
              <div className="stat-value">Active</div>
              <div className="stat-name">Design Brief Inquiries</div>
            </div>
          </div>
        </div>

        {/* Saved Ideas Grid */}
        <div className="slide-up" style={{ animationDelay: '0.2s' }}>
          <h2 className="projects-section-title">Your Custom Branding Blueprints</h2>
          
          {savedIdeas.length === 0 ? (
            <div className="glass-card" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>No branding models saved yet. Head to the home page to start brainstorming!</p>
              <Link to="/#brainstormer" className="btn btn-primary">Go to Brainstormer</Link>
            </div>
          ) : (
            <div className="projects-grid" style={{ gridTemplateColumns: '1fr' }}>
              {savedIdeas.map((idea) => (
                <div key={idea._id} className="glass-card project-card" style={{ textAlign: 'left', gap: '1rem' }}>
                  <div className="project-card-header" style={{ marginBottom: '0.5rem' }}>
                    <div className="project-meta">
                      <h3 className="project-name" style={{ fontSize: '1.5rem' }}>{idea.businessName}</h3>
                      <div className="project-date">Industry: <span style={{ color: 'var(--accent-primary)', fontWeight: 600 }}>{idea.industry}</span> • Saved on {new Date(idea.createdAt).toLocaleDateString()}</div>
                    </div>
                  </div>
                  
                  <div style={{ fontStyle: 'italic', color: 'var(--text-primary)', borderLeft: '3px solid var(--accent-secondary)', paddingLeft: '1rem', margin: '0.5rem 0' }}>
                    "{idea.ideas.tagline}"
                  </div>

                  <div style={{ marginTop: '0.5rem' }}>
                    <strong style={{ fontSize: '0.85rem', color: 'var(--accent-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Logo Guideline:</strong>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>{idea.ideas.logoConcept}</p>
                  </div>

                  <div style={{ marginTop: '0.5rem' }}>
                    <strong style={{ fontSize: '0.85rem', color: 'var(--accent-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Color Scheme:</strong>
                    <div style={{ display: 'flex', gap: '1rem', marginTop: '0.4rem' }}>
                      {idea.ideas.colors.map((hex, idx) => (
                        <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <span style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: hex, border: '1px solid rgba(255,255,255,0.1)', display: 'inline-block' }}></span>
                          <span style={{ fontSize: '0.8rem', fontFamily: 'Space Grotesk', color: 'var(--text-secondary)' }}>{hex}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{ marginTop: '0.5rem' }}>
                    <strong style={{ fontSize: '0.85rem', color: 'var(--accent-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Strategy Details:</strong>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>{idea.ideas.strategy}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
