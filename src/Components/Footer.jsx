import React from 'react';
import '../Css/Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>QuantAI</h3>
            <p>Advanced AI-powered stock market analysis and trading platform. Making sophisticated trading accessible to everyone.</p>
            <div className="social-links">
              <a href="#" className="social-link">📘</a>
              <a href="#" className="social-link">🐦</a>
              <a href="#" className="social-link">💼</a>
              <a href="#" className="social-link">📧</a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Platform</h4>
            <ul>
              <li><a href="#dashboard">Dashboard</a></li>
              <li><a href="#analysis">Stock Analysis</a></li>
              <li><a href="#signals">Trading Signals</a></li>
              <li><a href="#portfolio">Portfolio</a></li>
              <li><a href="#news">Market News</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Resources</h4>
            <ul>
              <li><a href="#docs">Documentation</a></li>
              <li><a href="#api">API Reference</a></li>
              <li><a href="#tutorials">Tutorials</a></li>
              <li><a href="#blog">Blog</a></li>
              <li><a href="#support">Support</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Legal</h4>
            <ul>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
              <li><a href="#disclaimer">Trading Disclaimer</a></li>
              <li><a href="#compliance">Compliance</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Market Status</h4>
            <div className="market-status">
              <div className="status-item">
                <span className="status-dot open"></span>
                <span>NASDAQ: Open</span>
              </div>
              <div className="status-item">
                <span className="status-dot open"></span>
                <span>NYSE: Open</span>
              </div>
              <div className="status-item">
                <span className="status-dot closed"></span>
                <span>Crypto: 24/7</span>
              </div>
            </div>
            <div className="market-hours">
              <p>Next Update: 2 min</p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; 2024 QuantAI. All rights reserved. | Market data provided for educational purposes only.</p>
            <div className="footer-badges">
              <span className="badge">🔒 Secure</span>
              <span className="badge">⚡ Real-time</span>
              <span className="badge">🤖 AI-Powered</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;