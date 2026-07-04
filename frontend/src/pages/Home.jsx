import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const Home = () => {
  const { token, user } = useAuth();
  
  // AI Brainstormer States
  const [businessName, setBusinessName] = useState('');
  const [industry, setIndustry] = useState('');
  const [brainstormStatus, setBrainstormStatus] = useState('idle'); // idle | loading | done
  const [consoleLogs, setConsoleLogs] = useState([]);
  const [brandResult, setBrandResult] = useState(null);
  const consoleBodyRef = useRef(null);

  // Contact States
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactStatus, setContactStatus] = useState({ type: '', text: '' }); // type: success | error

  const mockLogSequence = [
    { text: '⚡ Aether Creative Engine online...', delay: 150 },
    { text: '🔍 Scanning global branding patterns for industry trends...', delay: 350 },
    { text: '🧠 Forwarding request parameters to Gemini API node...', delay: 650 },
    { text: '🎨 Synthesizing color schemes & starlight typography rules...', delay: 950 },
    { text: '🖋️ Drafting tagline copy variations & brand slogans...', delay: 1250 },
    { text: '📐 Formulating custom logo symbol geometry...', delay: 1550 },
    { text: '🎉 Strategy generated successfully in 1.8s!', delay: 1850 },
  ];

  // Auto scroll console logs
  useEffect(() => {
    if (consoleBodyRef.current) {
      consoleBodyRef.current.scrollTop = consoleBodyRef.current.scrollHeight;
    }
  }, [consoleLogs]);

  const handleBrainstormSubmit = async (e) => {
    e.preventDefault();
    if (!businessName.trim() || !industry.trim() || brainstormStatus === 'loading') return;

    setBrainstormStatus('loading');
    setConsoleLogs([]);
    setBrandResult(null);

    // Run terminal log simulations
    mockLogSequence.forEach((item) => {
      setTimeout(() => {
        setConsoleLogs((prev) => [...prev, item.text]);
      }, item.delay);
    });

    // Make API request in parallel
    try {
      const headers = {
        'Content-Type': 'application/json',
      };
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const response = await fetch(`${API_BASE}/api/ai/brainstorm`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ businessName, industry }),
      });

      const data = await response.json();

      setTimeout(() => {
        if (data.success) {
          setBrandResult(data.ideas);
          setBrainstormStatus('done');
        } else {
          setConsoleLogs((prev) => [...prev, `❌ Error: ${data.message || 'API request failed'}`]);
          setBrainstormStatus('idle');
        }
      }, 2000); // Sync with our log timeline

    } catch (error) {
      setTimeout(() => {
        setConsoleLogs((prev) => [...prev, '❌ Network failure: Could not reach Gemini node.']);
        setBrainstormStatus('idle');
      }, 2000);
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) return;

    try {
      setContactStatus({ type: '', text: '' });
      const response = await fetch(`${API_BASE}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: contactName,
          email: contactEmail,
          message: contactMessage,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setContactStatus({ type: 'success', text: 'Thank you! Your message was saved successfully in MongoDB.' });
        setContactName('');
        setContactEmail('');
        setContactMessage('');
      } else {
        setContactStatus({ type: 'error', text: data.message || 'Submission failed.' });
      }
    } catch (error) {
      setContactStatus({ type: 'error', text: 'Could not connect to API server.' });
    }
  };

  const handleCopyColor = (hex) => {
    navigator.clipboard.writeText(hex);
    alert(`Hex color ${hex} copied to clipboard!`);
  };

  return (
    <div className="home-page">
      {/* Dot overlay background */}
      <div className="grid-bg"></div>

      {/* HERO SECTION */}
      <section className="section hero">
        <div className="glow-overlay" style={{ top: '10%', left: '10%' }}></div>
        <div className="glow-overlay" style={{ bottom: '20%', right: '5%', background: 'radial-gradient(circle, rgba(244, 63, 94, 0.25) 0%, transparent 70%)' }}></div>
        
        <div className="container hero-grid">
          <div className="hero-content slide-up">
            <div className="hero-badge">
              <span className="hero-badge-dot"></span>
              Aether Design Universe Active
            </div>
            <h1 className="hero-title">
              We Forge <br />
              <span className="accent-gradient-text">Stunning Brands</span>
            </h1>
            <p className="hero-desc">
              We are a next-generation visual design and branding studio. We build premium, high-converting digital identities, custom typography layouts, and clean web applications.
            </p>
            <div className="hero-btns">
              <a href="#brainstormer" className="btn btn-primary">
                Try AI Brainstormer
              </a>
              <a href="#portfolio" className="btn btn-secondary">
                View Showcase
              </a>
            </div>
          </div>

          <div className="hero-visual float-element">
            <div className="blob-container">
              <div className="blob-orbit-1"></div>
              <div className="blob-orbit-2"></div>
              <div className="morphing-sphere"></div>
            </div>
          </div>
        </div>
      </section>

      {/* METRICS SECTION */}
      <section className="section" style={{ padding: '4rem 0' }}>
        <div className="container metrics-grid">
          <div className="glass-card metric-card">
            <div className="metric-number">50+</div>
            <div className="metric-label">Brand Deployments</div>
          </div>
          <div className="glass-card metric-card">
            <div className="metric-number">99.9%</div>
            <div className="metric-label">Client Satisfaction</div>
          </div>
          <div className="glass-card metric-card">
            <div className="metric-number">250M+</div>
            <div className="metric-label">Impressions Crafted</div>
          </div>
          <div className="glass-card metric-card">
            <div className="metric-number">30%</div>
            <div className="metric-label">Average Conversion Lift</div>
          </div>
        </div>
      </section>

      {/* CORE SERVICES SECTION */}
      <section id="services" className="section">
        <div className="container">
          <div className="services-header">
            <h2 className="section-title">Design Ecosystem</h2>
            <p className="section-subtitle">
              Sleek strategies configured to deliver aesthetic value and scale visual reach.
            </p>
          </div>

          <div className="services-grid">
            <div className="glass-card">
              <div className="service-icon-box">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 2 7 12 12 22 7 12 2z"></polygon>
                  <polyline points="2 17 12 22 22 17"></polyline>
                  <polyline points="2 12 12 17 22 12"></polyline>
                </svg>
              </div>
              <h3 className="service-title">Visual Brand Identity</h3>
              <p className="service-desc">
                Custom vector concepts, layout systems, typography alignments, and detailed core styling guidelines.
              </p>
            </div>

            <div className="glass-card">
              <div className="service-icon-box">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                  <line x1="8" y1="21" x2="16" y2="21"></line>
                  <line x1="12" y1="17" x2="12" y2="21"></line>
                </svg>
              </div>
              <h3 className="service-title">Fullstack Interfaces</h3>
              <p className="service-desc">
                React-centric layouts and customizable CSS frameworks built with starlight pixel speed.
              </p>
            </div>

            <div className="glass-card">
              <div className="service-icon-box">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
              </div>
              <h3 className="service-title">AI Copy Engineering</h3>
              <p className="service-desc">
                Fine-tuned marketing outlines, content copy maps, and custom slogan sets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PORTFOLIO SECTION */}
      <section id="portfolio" className="section" style={{ borderTop: '1px solid var(--card-border)' }}>
        <div className="container">
          <div className="services-header">
            <h2 className="section-title">Visual Showcase</h2>
            <p className="section-subtitle">A curated gallery of our recent visual transformations.</p>
          </div>

          <div className="portfolio-grid">
            <div className="glass-card portfolio-card">
              <div className="portfolio-img-placeholder" style={{ background: 'linear-gradient(135deg, #1e1b4b, #311042)' }}>
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path></svg>
              </div>
              <div className="portfolio-overlay">
                <span className="portfolio-tag">Interactive Design</span>
                <h3 className="portfolio-title">Evelyn Thorne Creative</h3>
              </div>
            </div>

            <div className="glass-card portfolio-card">
              <div className="portfolio-img-placeholder" style={{ background: 'linear-gradient(135deg, #062f27, #0b1a30)' }}>
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2z"></polygon><polyline points="2 17 12 22 22 17"></polyline></svg>
              </div>
              <div className="portfolio-overlay">
                <span className="portfolio-tag">Brand Strategy</span>
                <h3 className="portfolio-title">Apex Automation Labs</h3>
              </div>
            </div>

            <div className="glass-card portfolio-card">
              <div className="portfolio-img-placeholder" style={{ background: 'linear-gradient(135deg, #2d0b1d, #140b2b)' }}>
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
              </div>
              <div className="portfolio-overlay">
                <span className="portfolio-tag">Cosmic Branding</span>
                <h3 className="portfolio-title">Veloce Ventures</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI BRAINSTORMER (GEMINI INTEGRATION) */}
      <section id="brainstormer" className="section" style={{ borderTop: '1px solid var(--card-border)' }}>
        <div className="container playground-container">
          <div className="playground-left">
            <h2 className="section-title">
              AI Creative <br />
              <span className="accent-gradient-text">Brand Brainstormer</span>
            </h2>
            <p className="hero-desc">
              Input your brand name and target industry below to summon our custom **Gemini-backed** strategy console. It generates custom slogans, logo design paths, and starlight palettes instantly.
            </p>

            <form onSubmit={handleBrainstormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="form-group" style={{ marginBottom: '0.5rem' }}>
                <label className="form-label">Business Name</label>
                <input
                  type="text"
                  placeholder="e.g. Zenith Studio"
                  className="form-input"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group" style={{ marginBottom: '0.5rem' }}>
                <label className="form-label">Industry Profile</label>
                <input
                  type="text"
                  placeholder="e.g. Architectural Design"
                  className="form-input"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={brainstormStatus === 'loading'}
                style={{ alignSelf: 'flex-start' }}
              >
                {brainstormStatus === 'loading' ? 'Brainstorming...' : 'Generate Brand Strategy'}
              </button>
            </form>
          </div>

          {/* AI INTERACTIVE CONSOLE */}
          <div className="playground-console">
            <div className="console-header">
              <span className="console-title">Gemini Synthesis Console</span>
              <div style={{ display: 'flex', gap: '5px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#ff5f56' }}></span>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#ffbd2e' }}></span>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#27c93f' }}></span>
              </div>
            </div>

            <div className="console-body" ref={consoleBodyRef}>
              {brainstormStatus === 'idle' && (
                <div style={{ color: 'var(--text-secondary)', textAlign: 'center', marginTop: '7rem' }}>
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '1rem', opacity: 0.5 }}>
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                    <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                    <line x1="12" y1="22.08" x2="12" y2="12"></line>
                  </svg>
                  <p>Input parameters to compile branding outline...</p>
                </div>
              )}

              {brainstormStatus === 'loading' && (
                <div>
                  {consoleLogs.map((log, idx) => (
                    <div key={idx} className="console-log" style={{ color: 'var(--text-secondary)' }}>{log}</div>
                  ))}
                </div>
              )}

              {brainstormStatus === 'done' && brandResult && (
                <div className="brand-report">
                  <div className="brand-tagline-box">
                    "{brandResult.tagline}"
                  </div>

                  <div>
                    <div className="brand-section-header">Logo Concept Description</div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontFamily: 'Outfit, sans-serif' }}>
                      {brandResult.logoConcept}
                    </p>
                  </div>

                  <div>
                    <div className="brand-section-header">Recommended Color Palette</div>
                    <div className="colors-swatches-grid">
                      {brandResult.colors.map((hex, idx) => (
                        <div
                          key={idx}
                          className="color-swatch-circle"
                          style={{ backgroundColor: hex }}
                          onClick={() => handleCopyColor(hex)}
                          title={`Click to copy: ${hex}`}
                        ></div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="brand-section-header">Digital Strategy Framework</div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontFamily: 'Outfit, sans-serif' }}>
                      {brandResult.strategy}
                    </p>
                  </div>
                  
                  {user ? (
                    <span style={{ fontSize: '0.75rem', color: 'var(--success)', fontWeight: 600, marginTop: '0.5rem' }}>✓ Brand Concept automatically saved to your Console!</span>
                  ) : (
                    <Link to="/signup" style={{ fontSize: '0.75rem', color: 'var(--accent-secondary)', fontWeight: 600, marginTop: '0.5rem' }}>Sign up to persist AI ideas to your console</Link>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT FORM (MONGODB) */}
      <section id="contact" className="section" style={{ borderTop: '1px solid var(--card-border)' }}>
        <div className="container contact-section-grid">
          <div className="contact-info-panel slide-up">
            <h2 className="section-title">Let's Craft <br /><span className="accent-gradient-text">Your Identity</span></h2>
            <p className="hero-desc">
              Have a digital idea or design challenge? Get in touch with Aether Studio to establish a premium online footprint.
            </p>

            <div className="contact-info-item">
              <div className="contact-icon-wrapper">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              </div>
              <div>
                <h4 className="contact-info-title">Design Inquiry</h4>
                <p className="contact-info-desc">hello@aetheragency.com</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon-wrapper">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
              </div>
              <div>
                <h4 className="contact-info-title">Virtual Headquarter</h4>
                <p className="contact-info-desc">Pune, Maharashtra, India</p>
              </div>
            </div>
          </div>

          {/* Frosted Glass Contact Box */}
          <div className="glass-card slide-up" style={{ animationDelay: '0.2s', padding: '3.5rem 3rem' }}>
            <h3 style={{ fontSize: '1.6rem', marginBottom: '2rem', textAlign: 'left' }}>Send Design Brief</h3>

            {contactStatus.text && (
              <div className={`auth-alert ${contactStatus.type === 'success' ? 'auth-alert-success' : 'auth-alert-error'}`}>
                {contactStatus.text}
              </div>
            )}

            <form onSubmit={handleContactSubmit}>
              <div className="form-group">
                <label className="form-label">Your Name</label>
                <input
                  type="text"
                  placeholder="e.g. John Doe"
                  className="form-input"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="form-input"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Project Scope</label>
                <textarea
                  placeholder="Outline your creative vision..."
                  className="form-input"
                  style={{ minHeight: '120px', resize: 'vertical' }}
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                Securely Dispatch Brief
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
