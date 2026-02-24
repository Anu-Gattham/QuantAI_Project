import React, { useState } from 'react';
import '../Css/PortfolioTracker.css';

export default function PortfolioTracker() {
  const [portfolio, setPortfolio] = useState([
    {
      id: 1,
      symbol: 'AAPL',
      company: 'Apple Inc.',
      quantity: 50,
      buyPrice: 145.32,
      currentPrice: 178.45,
      totalCost: 7266,
      currentValue: 8922.5,
      gain: 1656.5,
      gainPercent: 22.78,
      sector: 'Technology'
    },
    {
      id: 2,
      symbol: 'MSFT',
      company: 'Microsoft Corporation',
      quantity: 30,
      buyPrice: 310.45,
      currentPrice: 385.22,
      totalCost: 9313.5,
      currentValue: 11556.6,
      gain: 2243.1,
      gainPercent: 24.09,
      sector: 'Technology'
    },
    {
      id: 3,
      symbol: 'TSLA',
      company: 'Tesla Inc.',
      quantity: 25,
      buyPrice: 245.67,
      currentPrice: 198.32,
      totalCost: 6141.75,
      currentValue: 4958,
      gain: -1183.75,
      gainPercent: -19.27,
      sector: 'Automotive'
    },
    {
      id: 4,
      symbol: 'GOOGL',
      company: 'Alphabet Inc.',
      quantity: 20,
      buyPrice: 142.15,
      currentPrice: 165.89,
      totalCost: 2843,
      currentValue: 3317.8,
      gain: 474.8,
      gainPercent: 16.71,
      sector: 'Technology'
    }
  ]);

  const [showAddStock, setShowAddStock] = useState(false);
  const [selectedStock, setSelectedStock] = useState(null);

  const totalCost = portfolio.reduce((sum, stock) => sum + stock.totalCost, 0);
  const totalValue = portfolio.reduce((sum, stock) => sum + stock.currentValue, 0);
  const totalGain = totalValue - totalCost;
  const totalGainPercent = (totalGain / totalCost) * 100;

  const handleRemoveStock = (id) => {
    setPortfolio(portfolio.filter(stock => stock.id !== id));
  };

  return (
    <div className="portfolio-container">
      {/* Portfolio Header */}
      <div className="portfolio-header">
        <div className="header-content">
          <h1>💼 My Portfolio</h1>
          <p className="subtitle">Track your investments and performance</p>
        </div>
        <button 
          className="btn btn-primary"
          onClick={() => setShowAddStock(!showAddStock)}
        >
          + Add Stock
        </button>
      </div>

      {/* Portfolio Summary Cards */}
      <div className="portfolio-summary">
        <div className="summary-card total">
          <span className="label">Total Portfolio Value</span>
          <h2>${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h2>
          <p className="updated">Updated: {new Date().toLocaleTimeString()}</p>
        </div>

        <div className="summary-card">
          <span className="label">Total Invested</span>
          <h3>${totalCost.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h3>
        </div>

        <div className={`summary-card ${totalGain >= 0 ? 'gain' : 'loss'}`}>
          <span className="label">Total Gain/Loss</span>
          <h3>{totalGain >= 0 ? '+' : ''}{totalGain.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h3>
          <span className="percent">{totalGainPercent.toFixed(2)}%</span>
        </div>

        <div className="summary-card">
          <span className="label">Holdings</span>
          <h3>{portfolio.length}</h3>
          <p>Active positions</p>
        </div>
      </div>

      {/* Add Stock Section */}
      {showAddStock && (
        <div className="add-stock-section">
          <h3>Add New Stock to Portfolio</h3>
          <div className="form-group">
            <input type="text" placeholder="Stock Symbol (e.g., AAPL)" />
            <input type="number" placeholder="Quantity" />
            <input type="number" placeholder="Buy Price" />
            <button className="btn btn-success">Add to Portfolio</button>
            <button className="btn btn-secondary" onClick={() => setShowAddStock(false)}>Cancel</button>
          </div>
        </div>
      )}

      {/* Portfolio Distribution */}
      <div className="portfolio-distribution">
        <h2>📊 Portfolio Distribution</h2>
        <div className="distribution-chart">
          {portfolio.map((stock) => {
            const percentage = (stock.currentValue / totalValue) * 100;
            return (
              <div key={stock.id} className="distribution-item">
                <div className="dist-header">
                  <span className="symbol">{stock.symbol}</span>
                  <span className="percent">{percentage.toFixed(1)}%</span>
                </div>
                <div className="dist-bar">
                  <div
                    className="dist-fill"
                    style={{
                      width: `${percentage}%`,
                      backgroundColor:
                        stock.gain >= 0
                          ? 'linear-gradient(90deg, #4caf50, #81c784)'
                          : 'linear-gradient(90deg, #f44336, #ef5350)'
                    }}
                  ></div>
                </div>
                <span className="value">${stock.currentValue.toFixed(2)}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Holdings Table */}
      <div className="holdings-section">
        <h2>📋 Your Holdings</h2>
        <div className="holdings-table">
          <table>
            <thead>
              <tr>
                <th>Symbol</th>
                <th>Company</th>
                <th>Quantity</th>
                <th>Avg Buy Price</th>
                <th>Current Price</th>
                <th>Current Value</th>
                <th>Gain/Loss</th>
                <th>Return %</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {portfolio.map((stock) => (
                <tr 
                  key={stock.id}
                  className={stock.gain >= 0 ? 'gain-row' : 'loss-row'}
                  onClick={() => setSelectedStock(stock)}
                >
                  <td className="symbol-cell">
                    <strong>{stock.symbol}</strong>
                  </td>
                  <td>{stock.company}</td>
                  <td>{stock.quantity}</td>
                  <td>${stock.buyPrice.toFixed(2)}</td>
                  <td>${stock.currentPrice.toFixed(2)}</td>
                  <td>${stock.currentValue.toFixed(2)}</td>
                  <td className={stock.gain >= 0 ? 'positive' : 'negative'}>
                    {stock.gain >= 0 ? '+' : ''}{stock.gain.toFixed(2)}
                  </td>
                  <td className={stock.gainPercent >= 0 ? 'positive' : 'negative'}>
                    {stock.gainPercent >= 0 ? '▲' : '▼'} {Math.abs(stock.gainPercent).toFixed(2)}%
                  </td>
                  <td>
                    <button 
                      className="action-btn view"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedStock(stock);
                      }}
                    >
                      View
                    </button>
                    <button 
                      className="action-btn remove"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveStock(stock.id);
                      }}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Selected Stock Details */}
      {selectedStock && (
        <div className="stock-details-modal">
          <div className="modal-content">
            <button className="close-btn" onClick={() => setSelectedStock(null)}>✕</button>
            
            <h3>{selectedStock.company} ({selectedStock.symbol})</h3>
            
            <div className="modal-grid">
              <div className="modal-item">
                <span className="label">Quantity Owned</span>
                <p className="value">{selectedStock.quantity} shares</p>
              </div>
              <div className="modal-item">
                <span className="label">Average Buy Price</span>
                <p className="value">${selectedStock.buyPrice.toFixed(2)}</p>
              </div>
              <div className="modal-item">
                <span className="label">Current Price</span>
                <p className="value">${selectedStock.currentPrice.toFixed(2)}</p>
              </div>
              <div className="modal-item">
                <span className="label">Total Invested</span>
                <p className="value">${selectedStock.totalCost.toFixed(2)}</p>
              </div>
              <div className="modal-item">
                <span className="label">Current Value</span>
                <p className="value">${selectedStock.currentValue.toFixed(2)}</p>
              </div>
              <div className={`modal-item ${selectedStock.gain >= 0 ? 'positive' : 'negative'}`}>
                <span className="label">Total Gain/Loss</span>
                <p className="value">{selectedStock.gain >= 0 ? '+' : ''}{selectedStock.gain.toFixed(2)}</p>
                <span className="percent">({selectedStock.gainPercent.toFixed(2)}%)</span>
              </div>
            </div>

            <div className="modal-actions">
              <button className="btn btn-primary">Sell Stock</button>
              <button className="btn btn-secondary">Add More</button>
              <button className="btn btn-success">View Analysis</button>
            </div>
          </div>
        </div>
      )}

      {/* Performance Metrics */}
      <div className="performance-metrics">
        <h2>📈 Performance Metrics</h2>
        <div className="metrics-grid">
          <div className="metric">
            <h4>Best Performer</h4>
            <p className="positive">MSFT +24.09%</p>
          </div>
          <div className="metric">
            <h4>Worst Performer</h4>
            <p className="negative">TSLA -19.27%</p>
          </div>
          <div className="metric">
            <h4>Avg Return</h4>
            <p className="positive">{(portfolio.reduce((sum, s) => sum + s.gainPercent, 0) / portfolio.length).toFixed(2)}%</p>
          </div>
          <div className="metric">
            <h4>Sector Lead</h4>
            <p>Technology</p>
          </div>
        </div>
      </div>
    </div>
  );
}
