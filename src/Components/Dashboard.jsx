import { useState, useEffect } from 'react'
import '../Css/Dashboard.css'
import useStockData from './useStockData'

function Dashboard({ selectedStock, onStockSelect, isLoading, settings }) {
  const { stockData, indicators, predictions } = useStockData(settings)
  const currentStockData = stockData[selectedStock] || {
    price: 185.42,
    change: 2.45,
    changePercent: 1.34,
    volume: '52.3M',
    marketCap: '$2.8T',
    pe: 28.5,
    dividend: '0.24',
    high52Week: 199.62,
    low52Week: 126.45
  }

  const [popularStocks] = useState([
    { ticker: 'AAPL', name: 'Apple', price: 185.42, change: 2.45 },
    { ticker: 'MSFT', name: 'Microsoft', price: 428.65, change: -1.23 },
    { ticker: 'GOOGL', name: 'Alphabet', price: 142.80, change: 3.15 },
    { ticker: 'AMZN', name: 'Amazon', price: 178.90, change: 0.85 },
    { ticker: 'NVDA', name: 'NVIDIA', price: 875.43, change: 5.67 },
    { ticker: 'TSLA', name: 'Tesla', price: 238.45, change: -2.34 }
  ])

  const [watchlist, setWatchlist] = useState([
    { ticker: 'AAPL', name: 'Apple', price: 185.42, change: 2.45 },
    { ticker: 'NVDA', name: 'NVIDIA', price: 875.43, change: 5.67 }
  ])

  const handleAddToWatchlist = (stock) => {
    if (!watchlist.find(s => s.ticker === stock.ticker)) {
      setWatchlist([...watchlist, stock])
    }
  }

  return (
    <div className="dashboard-container">
      {/* Hero Section with Background Image */}
      <div className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1>🚀 QuantAI Dashboard</h1>
            <p>Advanced AI-powered stock market analysis and trading signals</p>
            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">87.5%</span>
                <span className="stat-label">AI Accuracy</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">1,247</span>
                <span className="stat-label">Trades Analyzed</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">$2.3T</span>
                <span className="stat-label">Market Cap Today</span>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <img src="/market-dashboard.svg" alt="QuantAI Market Dashboard" className="dashboard-preview" />
          </div>
        </div>
      </div>

      {/* Stock Selection */}
      <div className="card stock-selector-card">
        <h3 className="card-title">🔍 Stock Selection</h3>
        <div className="stock-input-group">
          <input
            type="text"
            className="form-input"
            placeholder="Enter stock ticker (e.g., AAPL)"
            defaultValue={selectedStock}
            onChange={(e) => onStockSelect(e.target.value.toUpperCase())}
          />
          <button className="btn btn-primary" disabled={isLoading}>
            {isLoading ? '⏳ Analyzing...' : '🔍 Analyze Stock'}
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="metrics-section">
        <h3 style={{ marginBottom: '1.5rem' }}>📊 Key Metrics for {selectedStock}</h3>
        <div className="grid">
          <div className="metric-card">
            <div className="metric-label">Price</div>
            <div className="metric-value">${currentStockData.price.toFixed(2)}</div>
            <div className={`metric-change ${currentStockData.change > 0 ? 'positive' : 'negative'}`}>
              {currentStockData.change > 0 ? '📈' : '📉'} {currentStockData.change > 0 ? '+' : ''}{currentStockData.change.toFixed(2)} ({currentStockData.changePercent.toFixed(2)}%)
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-label">Volume</div>
            <div className="metric-value">{(currentStockData.volume / 1000000).toFixed(1)}M</div>
            <div className="metric-info">Trading Volume</div>
          </div>

          <div className="metric-card">
            <div className="metric-label">Market Cap</div>
            <div className="metric-value">${(currentStockData.marketCap / 1000000000000).toFixed(1)}T</div>
            <div className="metric-info">Total Value</div>
          </div>

          <div className="metric-card">
            <div className="metric-label">P/E Ratio</div>
            <div className="metric-value">{currentStockData.pe.toFixed(1)}</div>
            <div className="metric-info">Price to Earnings</div>
          </div>

          <div className="metric-card">
            <div className="metric-label">52W High</div>
            <div className="metric-value">${currentStockData.high52Week.toFixed(2)}</div>
            <div className="metric-info">52 Week High</div>
          </div>

          <div className="metric-card">
            <div className="metric-label">52W Low</div>
            <div className="metric-value">${currentStockData.low52Week.toFixed(2)}</div>
            <div className="metric-info">52 Week Low</div>
          </div>
        </div>
      </div>

      {/* Popular Stocks */}
      <div className="card">
        <h3 className="card-title">⭐ Popular Stocks</h3>
        <div className="stocks-grid">
          {popularStocks.map((stock) => (
            <div key={stock.ticker} className="stock-card">
              <div className="stock-header">
                <div>
                  <h4 className="stock-ticker">{stock.ticker}</h4>
                  <p className="stock-name">{stock.name}</p>
                </div>
                <button
                  className="btn btn-primary btn-small"
                  onClick={() => { handleAddToWatchlist(stock); onStockSelect(stock.ticker) }}
                  title="Add to watchlist and analyze"
                >
                  👁️
                </button>
              </div>
              <div className="stock-price">
                <span className="price">${stock.price.toFixed(2)}</span>
                <span className={`change ${stock.change > 0 ? 'positive' : 'negative'}`}>
                  {stock.change > 0 ? '📈 +' : '📉 '}{stock.change.toFixed(2)}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Watchlist */}
      <div className="card">
        <h3 className="card-title">📌 Your Watchlist</h3>
        {watchlist.length === 0 ? (
          <p className="empty-state">No stocks in your watchlist. Click on any stock to add it.</p>
        ) : (
          <div className="watchlist-table-wrapper">
            <table className="watchlist-table">
              <thead>
                <tr>
                  <th>Ticker</th>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Change</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {watchlist.map((stock) => (
                  <tr key={stock.ticker}>
                    <td className="ticker-cell">{stock.ticker}</td>
                    <td>{stock.name}</td>
                    <td>${stock.price.toFixed(2)}</td>
                    <td>
                      <span className={`change-badge ${stock.change > 0 ? 'positive' : 'negative'}`}>
                        {stock.change > 0 ? '📈 +' : '📉 '}{stock.change.toFixed(2)}%
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn btn-primary btn-small"
                        onClick={() => onStockSelect(stock.ticker)}
                      >
                        Analyze
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Quick Stats */}
      <div className="card quick-stats-card">
        <h3 className="card-title">⚡ Quick Statistics</h3>
        <div className="stats-grid">
          <div className="stat-item">
            <span className="stat-icon">📊</span>
            <span className="stat-title">Total Stocks Analyzed</span>
            <span className="stat-number">1,250+</span>
          </div>
          <div className="stat-item">
            <span className="stat-icon">🎯</span>
            <span className="stat-title">Prediction Accuracy</span>
            <span className="stat-number">87.5%</span>
          </div>
          <div className="stat-item">
            <span className="stat-icon">💹</span>
            <span className="stat-title">Avg Portfolio Return</span>
            <span className="stat-number">+24.3%</span>
          </div>
          <div className="stat-item">
            <span className="stat-icon">⚙️</span>
            <span className="stat-title">Models Running</span>
            <span className="stat-number">15</span>
          </div>
        </div>
      </div>

      {/* Getting Started */}
      <div className="card getting-started-card">
        <h3 className="card-title">🚀 Getting Started</h3>
        <div className="steps">
          <div className="step">
            <span className="step-number">1</span>
            <div className="step-content">
              <h4>Select a Stock</h4>
              <p>Enter a stock ticker or choose from popular stocks above</p>
            </div>
          </div>
          <div className="step">
            <span className="step-number">2</span>
            <div className="step-content">
              <h4>View Analysis</h4>
              <p>Navigate to Analysis tab to see detailed technical and AI predictions</p>
            </div>
          </div>
          <div className="step">
            <span className="step-number">3</span>
            <div className="step-content">
              <h4>Generate Signals</h4>
              <p>Use the Signals tab to get buy/sell/hold recommendations with confidence scores</p>
            </div>
          </div>
          <div className="step">
            <span className="step-number">4</span>
            <div className="step-content">
              <h4>Simulate Trading</h4>
              <p>Test your strategies with our trading simulation using virtual capital</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
