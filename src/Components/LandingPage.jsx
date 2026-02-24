import React from 'react';
import '../Css/LandingPage.css';

function LandingPage({ onShowAuth }) {
  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Welcome to <span className="highlight">QuantAI</span>
            </h1>
            <p className="hero-subtitle">
              Professional Stock Market Platform with AI-Powered Trading Signals & Real-Time Analysis
            </p>
            <div className="hero-features">
              <div className="feature-item">
                <span className="feature-icon">🤖</span>
                <span>AI Trading Signals</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">📊</span>
                <span>Real-Time Analytics</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">📈</span>
                <span>Portfolio Tracking</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">📰</span>
                <span>Market News</span>
              </div>
            </div>
            <div className="hero-actions">
              <button
                onClick={() => onShowAuth('signup')}
                className="btn btn-primary btn-large"
              >
                Get Started - Sign Up Free
              </button>
              <button
                onClick={() => onShowAuth('signin')}
                className="btn btn-secondary btn-large"
              >
                Already have an account? Sign In
              </button>
            </div>
          </div>
          <div className="hero-visual">
            <div className="dashboard-preview">
              <img src="/market-dashboard.svg" alt="QuantAI Dashboard Preview" className="preview-image" />
              <div className="preview-overlay">
                <h3>Professional Trading Dashboard</h3>
                <p>Access advanced tools and real-time market data</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="features-container">
          <h2 className="section-title">Why Choose QuantAI?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon-large">🎯</div>
              <h3>AI-Powered Signals</h3>
              <p>Get accurate buy/sell signals powered by advanced machine learning algorithms</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon-large">⚡</div>
              <h3>Real-Time Data</h3>
              <p>Access live market data, charts, and analysis updated in real-time</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon-large">📊</div>
              <h3>Technical Analysis</h3>
              <p>Comprehensive technical analysis tools with multiple indicators and patterns</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon-large">💼</div>
              <h3>Portfolio Management</h3>
              <p>Track your investments, monitor performance, and manage your portfolio</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon-large">📰</div>
              <h3>Market News</h3>
              <p>Stay informed with curated market news and trending topics</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon-large">🎮</div>
              <h3>Trading Simulation</h3>
              <p>Practice trading strategies with our advanced simulation platform</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-container">
          <div className="stat-item">
            <div className="stat-number">10K+</div>
            <div className="stat-label">Active Traders</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">500+</div>
            <div className="stat-label">Stocks Covered</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">99.9%</div>
            <div className="stat-label">Uptime</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">24/7</div>
            <div className="stat-label">Market Monitoring</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-container">
          <h2>Ready to Start Your Trading Journey?</h2>
          <p>Join thousands of traders who trust QuantAI for their investment decisions</p>
          <button
            onClick={() => onShowAuth('signup')}
            className="btn btn-primary btn-xlarge"
          >
            Create Your Free Account
          </button>
        </div>
      </section>
    </div>
  );
}

export default LandingPage;