import { useState, useEffect } from 'react'
import './App.css'
import Dashboard from './Components/Dashboard'
import StockAnalysis from './Components/StockAnalysis'
import TradingSimulation from './Components/TradingSimulation'
import SignalGenerator from './Components/SignalGenerator'
import MarketOverview from './Components/MarketOverview'
import PortfolioTracker from './Components/PortfolioTracker'
import NewsAndHeadlines from './Components/NewsAndHeadlines'
import StockQuotes from './Components/StockQuotes'
import Navigation from './Components/Navigation'
import AuthForm from './Components/AuthForm'
import Footer from './Components/Footer'
import LandingPage from './Components/LandingPage'
import Settings from './Components/Settings'
import ModelAnalytics from './Components/ModelAnalytics'

function App() {
  const [activeTab, setActiveTab] = useState('market')
  const [selectedStock, setSelectedStock] = useState('AAPL')
  const [isLoading, setIsLoading] = useState(false)
  const [predictionData, setPredictionData] = useState(null)
  const [wishlist, setWishlist] = useState([])
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [showAuth, setShowAuth] = useState(false)
  const [authMode, setAuthMode] = useState('signup') // 'signin' or 'signup'
  const [justSignedUp, setJustSignedUp] = useState(false)
  const [settings, setSettings] = useState({
    selectedStocks: ['AAPL', 'GOOGL', 'MSFT', 'TSLA', 'NVDA'],
    volatilityLevel: 'medium',
    marketCrashEnabled: false,
    updateInterval: 2000,
    aiSensitivity: 'balanced',
    virtualCapital: 10000,
    riskTolerance: 'medium'
  })

  // Check for existing authentication on app load
  useEffect(() => {
    const savedUser = localStorage.getItem('quantai_user')
    if (savedUser) {
      setIsAuthenticated(true)
    } else {
      setShowAuth(true) // Show auth modal for new users
    }
  }, [])

  const handleStockSelection = (ticker) => {
    setSelectedStock(ticker)
    setIsLoading(true)
    // Simulate API call delay
    setTimeout(() => {
      setIsLoading(false)
    }, 1000)
  }

  const addToWishlist = (item) => {
    if (!wishlist.find(w => w.id === item.id)) {
      setWishlist([...wishlist, item])
    }
  }

  const removeFromWishlist = (itemId) => {
    setWishlist(wishlist.filter(w => w.id !== itemId))
  }

  const handleAuth = (userData) => {
    if (authMode === 'signup') {
      // After successful signup, switch to signin mode
      setJustSignedUp(true)
      setAuthMode('signin')
      // Don't close the modal, let user sign in
    } else {
      // Successful signin
      setIsAuthenticated(true)
      setShowAuth(false)
      setJustSignedUp(false)
      // In a real app, you'd store user data and token
      localStorage.setItem('quantai_user', JSON.stringify(userData))
    }
  }

  const handleShowAuth = (mode) => {
    setAuthMode(mode)
    setShowAuth(true)
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setWishlist([])
    localStorage.removeItem('quantai_user')
    setShowAuth(true) // Show landing page after logout
  }

  const handleSettingsChange = (newSettings) => {
    setSettings(newSettings)
    // Save settings to localStorage
    localStorage.setItem('quantai_settings', JSON.stringify(newSettings))
  }

  // Load settings from localStorage on app start
  useEffect(() => {
    const savedSettings = localStorage.getItem('quantai_settings')
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings))
    }
  }, [])

  // If not authenticated, show landing page
  if (!isAuthenticated) {
    return (
      <div className="app-container">
        <LandingPage onShowAuth={handleShowAuth} />

        {/* Authentication Modal */}
        {showAuth && (
          <div className="auth-modal-overlay" onClick={() => setShowAuth(false)}>
            <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
              <div className="auth-header">
                <h2>
                  {authMode === 'signin'
                    ? (justSignedUp ? 'Account Created! Please Sign In' : 'Sign In to QuantAI')
                    : 'Create Your QuantAI Account'
                  }
                </h2>
                <button onClick={() => setShowAuth(false)} className="close-modal">✕</button>
              </div>
              {justSignedUp && authMode === 'signin' && (
                <div className="success-message">
                  <div className="success-icon">✅</div>
                  <p>Your account has been created successfully! Please sign in to continue.</p>
                </div>
              )}
              <AuthForm mode={authMode} onAuth={handleAuth} onSwitchMode={() => setAuthMode(authMode === 'signin' ? 'signup' : 'signin')} />
            </div>
          </div>
        )}
      </div>
    )
  }

  // Authenticated user - show full app
  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <div className="logo-section">
            <div className="logo-container">
              <img src="/logo.svg" alt="QuantAI Logo" className="app-logo" />
              <div className="logo-text">
                <h1 className="app-title">QuantAI Finance Hub</h1>
                <p className="app-subtitle">Professional Stock Market Platform with AI Predictions & Trading Simulation</p>
              </div>
            </div>
          </div>
          <div className="header-info">
            <span className="stock-ticker">Current Stock: <strong>{selectedStock}</strong></span>
            <span className={`status-indicator ${isLoading ? 'loading' : 'active'}`}>
              {isLoading ? '⏳ Loading' : '🟢 Live'}
            </span>
            {isAuthenticated ? (
              <div className="user-menu">
                <span className="user-greeting">Welcome back!</span>
                <button onClick={handleLogout} className="btn btn-secondary">Logout</button>
              </div>
            ) : (
              <div className="auth-buttons">
                <button onClick={() => { setShowAuth(true); setAuthMode('signin'); }} className="btn btn-secondary">Sign In</button>
                <button onClick={() => { setShowAuth(true); setAuthMode('signup'); }} className="btn btn-primary">Sign Up</button>
              </div>
            )}
          </div>
        </div>
      </header>

      <nav className="main-navigation">
        <button 
          className={`nav-btn ${activeTab === 'market' ? 'active' : ''}`}
          onClick={() => setActiveTab('market')}
        >
          📊 Market Overview
        </button>
        <button 
          className={`nav-btn ${activeTab === 'news' ? 'active' : ''}`}
          onClick={() => setActiveTab('news')}
        >
          📰 News & Headlines
        </button>
        <button 
          className={`nav-btn ${activeTab === 'quotes' ? 'active' : ''}`}
          onClick={() => setActiveTab('quotes')}
        >
          🔍 Stock Quotes
        </button>
        <button 
          className={`nav-btn ${activeTab === 'portfolio' ? 'active' : ''}`}
          onClick={() => setActiveTab('portfolio')}
        >
          💼 Portfolio
        </button>
        <button 
          className={`nav-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          📈 AI Dashboard
        </button>
        <button 
          className={`nav-btn ${activeTab === 'analysis' ? 'active' : ''}`}
          onClick={() => setActiveTab('analysis')}
        >
          📊 Analysis
        </button>
        <button 
          className={`nav-btn ${activeTab === 'trading' ? 'active' : ''}`}
          onClick={() => setActiveTab('trading')}
        >
          💹 Trading
        </button>
        <button 
          className={`nav-btn ${activeTab === 'signals' ? 'active' : ''}`}
          onClick={() => setActiveTab('signals')}
        >
          ⚡ Signals
        </button>
        <button 
          className={`nav-btn ${activeTab === 'analytics' ? 'active' : ''}`}
          onClick={() => setActiveTab('analytics')}
        >
          🤖 Model Analytics
        </button>
        <button 
          className={`nav-btn ${activeTab === 'settings' ? 'active' : ''}`}
          onClick={() => setActiveTab('settings')}
        >
          ⚙️ Settings
        </button>
      </nav>

      <main className="app-content">
        {activeTab === 'market' && <MarketOverview wishlist={wishlist} addToWishlist={addToWishlist} removeFromWishlist={removeFromWishlist} />}
        {activeTab === 'news' && <NewsAndHeadlines />}
        {activeTab === 'quotes' && <StockQuotes />}
        {activeTab === 'portfolio' && <PortfolioTracker />}
        {activeTab === 'dashboard' && (
          <Dashboard 
            selectedStock={selectedStock}
            onStockSelect={handleStockSelection}
            isLoading={isLoading}
            settings={settings}
          />
        )}
        {activeTab === 'analysis' && (
          <StockAnalysis 
            selectedStock={selectedStock}
            isLoading={isLoading}
            settings={settings}
          />
        )}
        {activeTab === 'trading' && (
          <TradingSimulation 
            selectedStock={selectedStock}
            isLoading={isLoading}
            settings={settings}
          />
        )}
        {activeTab === 'signals' && (
          <SignalGenerator 
            selectedStock={selectedStock}
            isLoading={isLoading}
            settings={settings}
          />
        )}
        {activeTab === 'analytics' && <ModelAnalytics />}
        {activeTab === 'settings' && <Settings onSettingsChange={handleSettingsChange} />}
      </main>

      <Footer />

      {/* Authentication Modal */}
      {showAuth && (
        <div className="auth-modal-overlay" onClick={() => setShowAuth(false)}>
          <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
            <div className="auth-header">
              <h2>{authMode === 'signin' ? 'Sign In to QuantAI' : 'Create QuantAI Account'}</h2>
              <button onClick={() => setShowAuth(false)} className="close-modal">✕</button>
            </div>
            <AuthForm mode={authMode} onAuth={handleAuth} onSwitchMode={() => setAuthMode(authMode === 'signin' ? 'signup' : 'signin')} />
          </div>
        </div>
      )}
    </div>
  )
}

export default App
