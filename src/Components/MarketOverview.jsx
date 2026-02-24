import React, { useState, useEffect } from 'react';
import '../Css/MarketOverview.css';

export default function MarketOverview({ wishlist = [], addToWishlist, removeFromWishlist }) {
  const [marketData, setMarketData] = useState([
    {
      id: 1,
      name: 'S&P 500',
      symbol: '^GSPC',
      price: 5089.21,
      change: 156.45,
      changePercent: 3.17,
      volume: '2.3B',
      type: 'Index',
      description: 'U.S. Large-Cap Equities Index'
    },
    {
      id: 2,
      name: 'Dow Jones',
      symbol: '^DJI',
      price: 41012.84,
      change: 285.32,
      changePercent: 0.70,
      volume: '156M',
      type: 'Index',
      description: 'U.S. Blue Chip Index'
    },
    {
      id: 3,
      name: 'Nasdaq-100',
      symbol: '^NDX',
      price: 21432.55,
      change: 856.21,
      changePercent: 4.16,
      volume: '890M',
      type: 'Index',
      description: 'Tech-Heavy Index'
    },
    {
      id: 4,
      name: 'Russell 2000',
      symbol: '^RUT',
      price: 2156.34,
      change: -45.67,
      changePercent: -2.07,
      volume: '234M',
      type: 'Index',
      description: 'U.S. Small-Cap Index'
    }
  ]);

  const [selectedMarket, setSelectedMarket] = useState(null);
  const [marketNews, setMarketNews] = useState([
    'Fed signals potential rate pause in upcoming meetings',
    'Tech stocks rally on strong earnings reports',
    'Oil prices spike amid Middle East tensions',
    'Cryptocurrency market gains momentum with Bitcoin surge'
  ]);

  return (
    <div className="market-overview-container">
      {/* Header Section */}
      <div className="market-header">
        <div className="header-content">
          <h1>📊 Market Overview</h1>
          <p className="subtitle">Real-time global market data and insights</p>
        </div>
        <div className="market-stats">
          <div className="stat-badge">
            <span>Last Update: </span>
            <strong>{new Date().toLocaleTimeString()}</strong>
          </div>
        </div>
      </div>

      {/* Main Indices Grid */}
      <div className="indices-grid">
        <h2 className="section-title">📈 Major Indices</h2>
        <div className="indices-cards">
          {marketData.map((market) => (
            <div
              key={market.id}
              className={`index-card ${market.change >= 0 ? 'positive' : 'negative'} ${
                selectedMarket?.id === market.id ? 'active' : ''
              }`}
              onClick={() => setSelectedMarket(market)}
            >
              <div className="index-header">
                <div className="index-title">
                  <h3>{market.name}</h3>
                  <span className="ticker">{market.symbol}</span>
                </div>
                <div className={`change-badge ${market.change >= 0 ? 'up' : 'down'}`}>
                  {market.change >= 0 ? '▲' : '▼'} {Math.abs(market.changePercent).toFixed(2)}%
                </div>
              </div>

              <div className="index-body">
                <div className="price-section">
                  <span className="label">Price</span>
                  <h2 className="price">${market.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}</h2>
                  <span className="change-amount">
                    {market.change >= 0 ? '+' : ''}{market.change.toFixed(2)} ({market.changePercent.toFixed(2)}%)
                  </span>
                </div>

                <div className="market-details">
                  <div className="detail-item">
                    <span className="detail-label">Volume</span>
                    <span className="detail-value">{market.volume}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Type</span>
                    <span className="detail-value">{market.type}</span>
                  </div>
                </div>

                <p className="description">{market.description}</p>
              </div>

              <div className="card-footer">
                {wishlist.find(w => w.id === market.id) ? (
                  <button
                    className="remove-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFromWishlist(market.id);
                    }}
                  >
                    ✓ In Watchlist
                  </button>
                ) : (
                  <button
                    className="add-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      addToWishlist(market);
                    }}
                  >
                    + Add to Watchlist
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Selected Market Details */}
      {selectedMarket && (
        <div className="market-details-panel">
          <div className="panel-header">
            <h3>📍 {selectedMarket.name} Details</h3>
            <button onClick={() => setSelectedMarket(null)} className="close-btn">✕</button>
          </div>
          
          <div className="detail-grid">
            <div className="detail-box">
              <span className="detail-title">Current Price</span>
              <span className="detail-value large">${selectedMarket.price.toFixed(2)}</span>
            </div>
            <div className="detail-box">
              <span className="detail-title">Change</span>
              <span className={`detail-value large ${selectedMarket.change >= 0 ? 'positive' : 'negative'}`}>
                {selectedMarket.change >= 0 ? '+' : ''}{selectedMarket.change.toFixed(2)}
              </span>
            </div>
            <div className="detail-box">
              <span className="detail-title">% Change</span>
              <span className={`detail-value large ${selectedMarket.changePercent >= 0 ? 'positive' : 'negative'}`}>
                {selectedMarket.changePercent.toFixed(2)}%
              </span>
            </div>
            <div className="detail-box">
              <span className="detail-title">Trading Volume</span>
              <span className="detail-value large">{selectedMarket.volume}</span>
            </div>
          </div>

          <div className="action-buttons">
            <button className="btn btn-primary">View Analysis</button>
            <button className="btn btn-secondary">Track This Index</button>
            <button className="btn btn-success">Add Alert</button>
          </div>
        </div>
      )}

      {/* Market News Section */}
      <div className="market-news-section">
        <h2 className="section-title">📰 Market News</h2>
        <div className="news-list">
          {marketNews.map((news, index) => (
            <div key={index} className="news-item">
              <span className="news-indicator">•</span>
              <p>{news}</p>
              <span className="time-ago">now</span>
            </div>
          ))}
        </div>
      </div>

      {/* Market Sectors */}
      <div className="market-sectors">
        <h2 className="section-title">🏢 Top Market Sectors</h2>
        <div className="sectors-grid">
          {[
            { name: 'Technology', gain: 5.32, color: '#00d4ff' },
            { name: 'Healthcare', gain: 2.15, color: '#4caf50' },
            { name: 'Financials', gain: -1.45, color: '#f44336' },
            { name: 'Energy', gain: 3.78, color: '#ff9800' },
            { name: 'Utilities', gain: 0.95, color: '#2196f3' },
            { name: 'Consumer', gain: 1.32, color: '#9c27b0' }
          ].map((sector, idx) => (
            <div key={idx} className="sector-card">
              <h4>{sector.name}</h4>
              <div className={`sector-change ${sector.gain >= 0 ? 'positive' : 'negative'}`}>
                {sector.gain >= 0 ? '▲' : '▼'} {Math.abs(sector.gain).toFixed(2)}%
              </div>
              <div className="sector-bar">
                <div
                  className="sector-fill"
                  style={{
                    width: `${Math.min(Math.abs(sector.gain) * 8, 100)}%`,
                    backgroundColor: sector.color
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Global Markets */}
      <div className="global-markets">
        <h2 className="section-title">🌍 Global Markets</h2>
        <div className="global-grid">
          {[
            { country: '🇬🇧 London (FTSE 100)', value: 7856.32, change: 0.45 },
            { country: '🇩🇪 Frankfurt (DAX)', value: 18234.67, change: -0.32 },
            { country: '🇯🇵 Tokyo (Nikkei)', value: 33456.78, change: 2.15 },
            { country: '🇭🇰 Hong Kong (HSI)', value: 16789.45, change: 1.82 },
            { country: '🇸🇬 Singapore (STI)', value: 3456.23, change: 0.78 },
            { country: '🇮🇳 Mumbai (SENSEX)', value: 72345.89, change: 1.25 }
          ].map((market, idx) => (
            <div key={idx} className="global-card">
              <h4>{market.country}</h4>
              <p className="global-value">{market.value.toLocaleString()}</p>
              <p className={`global-change ${market.change >= 0 ? 'positive' : 'negative'}`}>
                {market.change >= 0 ? '+' : ''}{market.change.toFixed(2)}%
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="quick-stats">
        <div className="stat">
          <h4>Today's Active Stocks</h4>
          <p>2,847</p>
        </div>
        <div className="stat">
          <h4>Market Cap Gained</h4>
          <p className="positive">+$2.3T</p>
        </div>
        <div className="stat">
          <h4>Most Traded</h4>
          <p>AAPL, MSFT, TSLA</p>
        </div>
        <div className="stat">
          <h4>Market Status</h4>
          <p className="status-open">🟢 Open</p>
        </div>
      </div>
    </div>
  );
}
