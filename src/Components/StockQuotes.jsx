import React, { useState } from 'react';
import '../Css/StockQuotes.css';

export default function StockQuotes() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [selectedStock, setSelectedStock] = useState(null);
  const [watchlist, setWatchlist] = useState(['AAPL', 'MSFT', 'GOOGL', 'AMZN']);

  const stockDatabase = [
    {
      symbol: 'AAPL',
      name: 'Apple Inc.',
      price: 178.45,
      change: 2.15,
      changePercent: 1.22,
      volume: '52.3M',
      marketCap: '2.8T',
      pe: 28.5,
      div: 0.92,
      sector: 'Technology',
      description: 'Apple is a leading technology company known for iPhone, Mac, and Services.',
      high52w: 189.95,
      low52w: 124.17,
      avg50d: 172.34
    },
    {
      symbol: 'MSFT',
      name: 'Microsoft Corporation',
      price: 385.22,
      change: 5.67,
      changePercent: 1.49,
      volume: '18.9M',
      marketCap: '2.87T',
      pe: 32.1,
      div: 2.72,
      sector: 'Technology',
      description: 'Microsoft develops software, cloud services, and gaming platforms.',
      high52w: 412.56,
      low52w: 283.45,
      avg50d: 378.23
    },
    {
      symbol: 'GOOGL',
      name: 'Alphabet Inc.',
      price: 165.89,
      change: 1.23,
      changePercent: 0.75,
      volume: '22.1M',
      marketCap: '2.16T',
      pe: 24.8,
      div: 0,
      sector: 'Technology',
      description: 'Alphabet operates Google search, Android, and YouTube.',
      high52w: 192.36,
      low52w: 122.48,
      avg50d: 168.56
    },
    {
      symbol: 'AMZN',
      name: 'Amazon.com Inc.',
      price: 189.34,
      change: -2.45,
      changePercent: -1.28,
      volume: '45.6M',
      marketCap: '1.95T',
      pe: 61.2,
      div: 0,
      sector: 'Consumer Cyclical',
      description: 'Amazon is an e-commerce and cloud computing giant.',
      high52w: 208.94,
      low52w: 98.34,
      avg50d: 191.23
    },
    {
      symbol: 'TSLA',
      name: 'Tesla Inc.',
      price: 198.32,
      change: -5.67,
      changePercent: -2.78,
      volume: '134.2M',
      marketCap: '627B',
      pe: 68.9,
      div: 0,
      sector: 'Automotive',
      description: 'Tesla manufactures electric vehicles and energy systems.',
      high52w: 299.29,
      low52w: 101.81,
      avg50d: 205.67
    },
    {
      symbol: 'NVDA',
      name: 'NVIDIA Corporation',
      price: 875.43,
      change: 12.34,
      changePercent: 1.43,
      volume: '28.3M',
      marketCap: '2.16T',
      pe: 56.7,
      div: 0.04,
      sector: 'Technology',
      description: 'NVIDIA designs GPUs for gaming, data centers, and AI.',
      high52w: 915.67,
      low52w: 234.56,
      avg50d: 858.92
    },
    {
      symbol: 'META',
      name: 'Meta Platforms Inc.',
      price: 456.78,
      change: 8.92,
      changePercent: 1.99,
      volume: '12.4M',
      marketCap: '1.16T',
      pe: 24.3,
      div: 0,
      sector: 'Technology',
      description: 'Meta operates Facebook, Instagram, and WhatsApp.',
      high52w: 498.34,
      low52w: 88.09,
      avg50d: 448.56
    },
    {
      symbol: 'JPM',
      name: 'JPMorgan Chase & Co.',
      price: 189.45,
      change: 3.21,
      changePercent: 1.72,
      volume: '8.7M',
      marketCap: '531B',
      pe: 12.5,
      div: 4.20,
      sector: 'Financial',
      description: 'JPMorgan Chase is a leading global financial services firm.',
      high52w: 198.34,
      low52w: 125.67,
      avg50d: 185.23
    }
  ];

  const handleSearch = (value) => {
    setSearchQuery(value);
    if (value.trim()) {
      const results = stockDatabase.filter(stock =>
        stock.symbol.toUpperCase().includes(value.toUpperCase()) ||
        stock.name.toUpperCase().includes(value.toUpperCase())
      );
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  };

  const handleSelectStock = (stock) => {
    setSelectedStock(stock);
    setSearchQuery('');
    setSearchResults([]);
  };

  const toggleWatchlist = (symbol) => {
    if (watchlist.includes(symbol)) {
      setWatchlist(watchlist.filter(s => s !== symbol));
    } else {
      setWatchlist([...watchlist, symbol]);
    }
  };

  return (
    <div className="stock-quotes-container">
      {/* Header */}
      <div className="quotes-header">
        <div className="header-content">
          <h1>📊 Stock Quotes & Research</h1>
          <p className="subtitle">Find and analyze any stock with real-time data</p>
        </div>
      </div>

      {/* Search Section */}
      <div className="search-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search by ticker or company name (e.g., AAPL, Apple)"
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            className="search-input"
            autoFocus
          />
          <span className="search-icon">🔍</span>
        </div>

        {searchResults.length > 0 && (
          <div className="search-results">
            {searchResults.map(stock => (
              <div
                key={stock.symbol}
                className="search-result-item"
                onClick={() => handleSelectStock(stock)}
              >
                <div className="result-header">
                  <strong>{stock.symbol}</strong>
                  <span className="result-name">{stock.name}</span>
                </div>
                <div className="result-price">
                  ${stock.price.toFixed(2)}
                  <span className={stock.change >= 0 ? 'positive' : 'negative'}>
                    {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Access Popular Stocks */}
      {!selectedStock && (
        <div className="popular-stocks">
          <h2>⭐ Popular Stocks</h2>
          <div className="popular-grid">
            {stockDatabase.slice(0, 6).map(stock => (
              <div
                key={stock.symbol}
                className={`popular-stock-card ${stock.change >= 0 ? 'up' : 'down'}`}
                onClick={() => handleSelectStock(stock)}
              >
                <div className="card-symbol">{stock.symbol}</div>
                <div className="card-price">${stock.price.toFixed(2)}</div>
                <div className={`card-change ${stock.change >= 0 ? 'positive' : 'negative'}`}>
                  {stock.change >= 0 ? '▲' : '▼'} {Math.abs(stock.changePercent).toFixed(2)}%
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Stock Detail View */}
      {selectedStock && (
        <div className="stock-detail-container">
          <button 
            className="back-btn"
            onClick={() => setSelectedStock(null)}
          >
            ← Back to Search
          </button>

          {/* Stock Header */}
          <div className="stock-detail-header">
            <div className="header-left">
              <h2>{selectedStock.symbol}</h2>
              <p className="company-name">{selectedStock.name}</p>
            </div>
            <div className="header-right">
              <div className="price-section">
                <h1 className="price">${selectedStock.price.toFixed(2)}</h1>
                <div className={`change ${selectedStock.change >= 0 ? 'positive' : 'negative'}`}>
                  {selectedStock.change >= 0 ? '▲' : '▼'} {selectedStock.change.toFixed(2)} ({selectedStock.changePercent.toFixed(2)}%)
                </div>
              </div>
              <button
                className={`watchlist-btn ${watchlist.includes(selectedStock.symbol) ? 'active' : ''}`}
                onClick={() => toggleWatchlist(selectedStock.symbol)}
              >
                {watchlist.includes(selectedStock.symbol) ? '★ In Watchlist' : '☆ Add to Watchlist'}
              </button>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="key-metrics">
            <div className="metric-card">
              <span className="metric-label">Market Cap</span>
              <span className="metric-value">{selectedStock.marketCap}</span>
            </div>
            <div className="metric-card">
              <span className="metric-label">P/E Ratio</span>
              <span className="metric-value">{selectedStock.pe}</span>
            </div>
            <div className="metric-card">
              <span className="metric-label">Dividend Yield</span>
              <span className="metric-value">${selectedStock.div}</span>
            </div>
            <div className="metric-card">
              <span className="metric-label">Volume</span>
              <span className="metric-value">{selectedStock.volume}</span>
            </div>
          </div>

          {/* 52-Week Stats */}
          <div className="stats-section">
            <h3>📊 52-Week Statistics</h3>
            <div className="stats-grid">
              <div className="stat-item">
                <span className="stat-label">52-Week High</span>
                <span className="stat-value">${selectedStock.high52w.toFixed(2)}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">52-Week Low</span>
                <span className="stat-value">${selectedStock.low52w.toFixed(2)}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">50-Day Average</span>
                <span className="stat-value">${selectedStock.avg50d.toFixed(2)}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Sector</span>
                <span className="stat-value">{selectedStock.sector}</span>
              </div>
            </div>
          </div>

          {/* Company Description */}
          <div className="company-section">
            <h3>ℹ️ About {selectedStock.symbol}</h3>
            <p className="description">{selectedStock.description}</p>
          </div>

          {/* Action Buttons */}
          <div className="detail-actions">
            <button className="btn btn-primary">Buy {selectedStock.symbol}</button>
            <button className="btn btn-secondary">View Analysis</button>
            <button className="btn btn-success">Get AI Prediction</button>
            <button className="btn btn-warning">Set Price Alert</button>
          </div>

          {/* Analysis Section */}
          <div className="analysis-section">
            <h3>📈 Technical Analysis</h3>
            <div className="analysis-grid">
              <div className="analysis-card">
                <h4>Trend</h4>
                <p className="trend-strong">Strong Uptrend</p>
                <span className="analysis-detail">Price above all major moving averages</span>
              </div>
              <div className="analysis-card">
                <h4>Support Level</h4>
                <p className="analysis-value">${(selectedStock.price * 0.95).toFixed(2)}</p>
                <span className="analysis-detail">Key support at recent lows</span>
              </div>
              <div className="analysis-card">
                <h4>Resistance Level</h4>
                <p className="analysis-value">${(selectedStock.price * 1.05).toFixed(2)}</p>
                <span className="analysis-detail">Key resistance near 52-week high</span>
              </div>
              <div className="analysis-card">
                <h4>Signal</h4>
                <p className="signal-buy">BUY</p>
                <span className="analysis-detail">AI model confidence: 78%</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Watchlist Display */}
      {!selectedStock && watchlist.length > 0 && (
        <div className="watchlist-section">
          <h2>⭐ Your Watchlist</h2>
          <div className="watchlist-grid">
            {stockDatabase
              .filter(stock => watchlist.includes(stock.symbol))
              .map(stock => (
                <div
                  key={stock.symbol}
                  className={`watchlist-card ${stock.change >= 0 ? 'up' : 'down'}`}
                  onClick={() => handleSelectStock(stock)}
                >
                  <div className="watchlist-symbol">{stock.symbol}</div>
                  <div className="watchlist-price">${stock.price.toFixed(2)}</div>
                  <div className={`watchlist-change ${stock.change >= 0 ? 'positive' : 'negative'}`}>
                    {stock.change >= 0 ? '▲' : '▼'} {stock.changePercent.toFixed(2)}%
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
