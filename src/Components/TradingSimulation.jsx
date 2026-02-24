import { useState, useEffect } from 'react'
import '../Css/TradingSimulation.css'
import useStockData from './useStockData'

function TradingSimulation({ selectedStock, isLoading, settings }) {
  const { stockData, predictions } = useStockData(settings)
  const currentStockData = stockData[selectedStock] || { price: 185.42, change: 2.45 }
  const currentPrediction = predictions[selectedStock] || { signal: 'HOLD', confidence: 50 }

  const [simulationState, setSimulationState] = useState({
    isRunning: false,
    capital: settings?.virtualCapital || 10000,
    shares: 0,
    currentPrice: currentStockData.price,
    portfolioValue: settings?.virtualCapital || 10000,
    totalProfit: 0,
    winRate: 0,
    trades: []
  })

  // Update simulation state when settings change
  useEffect(() => {
    setSimulationState(prev => ({
      ...prev,
      capital: settings?.virtualCapital || 10000,
      portfolioValue: settings?.virtualCapital || 10000,
      currentPrice: currentStockData.price
    }))
    setSimulationSettings(prev => ({
      ...prev,
      initialCapital: settings?.virtualCapital || 10000,
      riskPerTrade: settings?.riskTolerance === 'high' ? 5 : settings?.riskTolerance === 'medium' ? 2 : 1,
      strategy: settings?.aiSensitivity || 'balanced'
    }))
  }, [settings, currentStockData.price])

  const [tradeHistory, setTradeHistory] = useState([
    { id: 1, type: 'BUY', ticker: selectedStock, shares: 10, price: 183.50, date: '2024-01-15 09:30', signal: 'BUY' },
    { id: 2, type: 'SELL', ticker: selectedStock, shares: 5, price: 187.20, date: '2024-01-15 14:45', signal: 'SELL' },
    { id: 3, type: 'BUY', ticker: selectedStock, shares: 8, price: 185.00, date: '2024-01-16 10:15', signal: 'BUY' },
    { id: 4, type: 'HOLD', ticker: selectedStock, shares: 0, price: 186.30, date: '2024-01-16 13:20', signal: 'HOLD' }
  ])

  const [simulationSettings, setSimulationSettings] = useState({
    initialCapital: settings?.virtualCapital || 10000,
    riskPerTrade: settings?.riskTolerance === 'high' ? 5 : settings?.riskTolerance === 'medium' ? 2 : 1,
    strategy: settings?.aiSensitivity || 'balanced',
    timeframe: '1m'
  })

  const [showResults, setShowResults] = useState(false)

  const handleStartSimulation = () => {
    setSimulationState(prev => ({ ...prev, isRunning: true }))
    
    // Simulate trading
    setTimeout(() => {
      const profit = Math.random() * 50000 - 10000
      const finalValue = simulationSettings.initialCapital + profit
      const winRate = Math.floor(Math.random() * 40 + 60)
      
      setSimulationState(prev => ({
        ...prev,
        isRunning: false,
        portfolioValue: finalValue,
        totalProfit: profit,
        winRate: winRate
      }))
      setShowResults(true)
    }, 2000)
  }

  const handleResetSimulation = () => {
    setSimulationState({
      isRunning: false,
      capital: simulationSettings.initialCapital,
      shares: 0,
      currentPrice: currentStockData.price,
      portfolioValue: simulationSettings.initialCapital,
      totalProfit: 0,
      winRate: 0,
      trades: []
    })
    setShowResults(false)
  }

  const handleBuyTrade = () => {
    const tradePrice = currentStockData.price
    const sharesToBuy = Math.floor((simulationState.capital * 0.1) / tradePrice) // 10% of capital
    const tradeAmount = sharesToBuy * tradePrice

    if (sharesToBuy > 0 && tradeAmount <= simulationState.capital) {
      setSimulationState(prev => ({
        ...prev,
        capital: prev.capital - tradeAmount,
        shares: prev.shares + sharesToBuy,
        portfolioValue: prev.capital - tradeAmount + (prev.shares + sharesToBuy) * tradePrice
      }))

      setTradeHistory(prev => [...prev, {
        id: prev.length + 1,
        type: 'BUY',
        ticker: selectedStock,
        shares: sharesToBuy,
        price: tradePrice,
        date: new Date().toLocaleString(),
        signal: currentPrediction.signal
      }])
    }
  }

  const handleSellTrade = () => {
    const tradePrice = currentStockData.price
    
    if (simulationState.shares > 0) {
      const tradeAmount = simulationState.shares * tradePrice
      const profit = tradeAmount - (simulationState.shares * 185.42) // Assuming bought at 185.42

      setSimulationState(prev => ({
        ...prev,
        capital: prev.capital + tradeAmount,
        shares: 0,
        totalProfit: prev.totalProfit + profit,
        portfolioValue: prev.capital + tradeAmount
      }))

      setTradeHistory(prev => [...prev, {
        id: prev.length + 1,
        type: 'SELL',
        ticker: selectedStock,
        shares: simulationState.shares,
        price: tradePrice,
        date: new Date().toLocaleString(),
        signal: currentPrediction.signal
      }])
    }
  }

  const handleSettingChange = (key, value) => {
    setSimulationSettings(prev => ({ ...prev, [key]: value }))
  }

  return (
    <div className="trading-sim-container">
      {/* Trading Terminal Preview */}
      <div className="terminal-preview">
        <img src="/trading-terminal.svg" alt="QuantAI Trading Terminal" className="terminal-image" />
        <div className="terminal-overlay">
          <h3>Advanced Trading Terminal</h3>
          <p>Real-time execution with AI-powered signals</p>
        </div>
      </div>

      <h2 className="page-title">💹 Trading Simulation Engine</h2>

      {/* Simulation Setup */}
      <div className="card">
        <h3 className="card-title">⚙️ Simulation Settings</h3>
        <div className="settings-grid">
          <div className="form-group">
            <label>Initial Capital</label>
            <div className="input-addon">
              <span className="addon-icon">$</span>
              <input
                type="number"
                className="form-input"
                value={simulationSettings.initialCapital}
                onChange={(e) => handleSettingChange('initialCapital', parseFloat(e.target.value))}
                disabled={simulationState.isRunning}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Risk Per Trade (%)</label>
            <input
              type="number"
              className="form-input"
              value={simulationSettings.riskPerTrade}
              onChange={(e) => handleSettingChange('riskPerTrade', parseFloat(e.target.value))}
              disabled={simulationState.isRunning}
              min="0.5"
              max="10"
              step="0.5"
            />
          </div>

          <div className="form-group">
            <label>Trading Strategy</label>
            <select
              className="form-select"
              value={simulationSettings.strategy}
              onChange={(e) => handleSettingChange('strategy', e.target.value)}
              disabled={simulationState.isRunning}
            >
              <option value="conservative">Conservative</option>
              <option value="moderate">Moderate</option>
              <option value="aggressive">Aggressive</option>
            </select>
          </div>

          <div className="form-group">
            <label>Timeframe</label>
            <select
              className="form-select"
              value={simulationSettings.timeframe}
              onChange={(e) => handleSettingChange('timeframe', e.target.value)}
              disabled={simulationState.isRunning}
            >
              <option value="1m">1 Minute</option>
              <option value="5m">5 Minutes</option>
              <option value="15m">15 Minutes</option>
              <option value="1h">1 Hour</option>
              <option value="1d">1 Day</option>
            </select>
          </div>
        </div>

        <div className="button-group">
          <button
            className="btn btn-primary btn-large"
            onClick={handleStartSimulation}
            disabled={simulationState.isRunning || showResults}
          >
            {simulationState.isRunning ? '⏳ Running Simulation...' : '▶️ Start Simulation'}
          </button>
          {showResults && (
            <button className="btn btn-warning btn-large" onClick={handleResetSimulation}>
              🔄 Reset Simulation
            </button>
          )}
        </div>
      </div>

      {/* Manual Trading Controls */}
      <div className="card">
        <h3 className="card-title">📊 Manual Trading Controls</h3>
        <div className="trading-controls">
          <div className="current-signal">
            <span className="signal-label">Current AI Signal:</span>
            <span className={`signal-badge ${currentPrediction.signal.toLowerCase()}`}>
              {currentPrediction.signal}
            </span>
            <span className="confidence-badge">Confidence: {currentPrediction.confidence}%</span>
          </div>
          <div className="price-info">
            <span className="price-label">Stock Price (${selectedStock}):</span>
            <span className="price-value">${currentStockData.price.toFixed(2)}</span>
          </div>
          <div className="button-controls">
            <button
              className="btn btn-buy btn-large"
              onClick={handleBuyTrade}
              disabled={simulationState.capital < currentStockData.price}
              title="Buy shares with 10% of available capital"
            >
              🟢 BUY
            </button>
            <button
              className="btn btn-sell btn-large"
              onClick={handleSellTrade}
              disabled={simulationState.shares === 0}
              title="Sell all holdings"
            >
              🔴 SELL
            </button>
          </div>
        </div>
      </div>

      {/* Live Portfolio Status */}
      <div className="card">
        <h3 className="card-title">💼 Portfolio Status</h3>
        <div className="portfolio-grid">
          <div className="portfolio-stat">
            <div className="stat-label">Available Capital</div>
            <div className="stat-value">${simulationState.capital.toFixed(2)}</div>
            <div className="stat-bar">
              <div className="stat-bar-fill" style={{ width: `${(simulationState.capital / simulationSettings.initialCapital) * 100}%` }}></div>
            </div>
          </div>

          <div className="portfolio-stat">
            <div className="stat-label">Holdings (Shares)</div>
            <div className="stat-value">{simulationState.shares}</div>
            <div className="stat-subtext">
              {simulationState.shares > 0 ? `Worth: $${(simulationState.shares * simulationState.currentPrice).toFixed(2)}` : 'No holdings'}
            </div>
          </div>

          <div className="portfolio-stat">
            <div className="stat-label">Portfolio Value</div>
            <div className={`stat-value ${simulationState.portfolioValue >= simulationSettings.initialCapital ? 'positive' : 'negative'}`}>
              ${simulationState.portfolioValue.toFixed(2)}
            </div>
            <div className="stat-subtext">
              Total: ${(simulationState.capital + simulationState.shares * simulationState.currentPrice).toFixed(2)}
            </div>
          </div>

          <div className="portfolio-stat">
            <div className="stat-label">Total P/L</div>
            <div className={`stat-value ${simulationState.totalProfit >= 0 ? 'positive' : 'negative'}`}>
              ${simulationState.totalProfit.toFixed(2)}
            </div>
            <div className={`stat-subtext ${simulationState.totalProfit >= 0 ? 'positive' : 'negative'}`}>
              {simulationState.totalProfit >= 0 ? '📈' : '📉'} {((simulationState.totalProfit / simulationSettings.initialCapital) * 100).toFixed(2)}%
            </div>
          </div>
        </div>
      </div>

      {/* Simulation Results */}
      {showResults && (
        <div className="card results-card">
          <h3 className="card-title">🎯 Simulation Results</h3>
          
          <div className="results-summary">
            <div className="result-box">
              <h4>Initial Capital</h4>
              <p className="result-value">${simulationSettings.initialCapital.toFixed(2)}</p>
            </div>
            <div className="result-box">
              <h4>Final Portfolio Value</h4>
              <p className={`result-value ${simulationState.portfolioValue >= simulationSettings.initialCapital ? 'profit' : 'loss'}`}>
                ${simulationState.portfolioValue.toFixed(2)}
              </p>
            </div>
            <div className="result-box">
              <h4>Total P/L</h4>
              <p className={`result-value ${simulationState.totalProfit >= 0 ? 'profit' : 'loss'}`}>
                {simulationState.totalProfit >= 0 ? '+' : ''}{simulationState.totalProfit.toFixed(2)}
              </p>
            </div>
            <div className="result-box">
              <h4>Return on Investment</h4>
              <p className={`result-value ${simulationState.totalProfit >= 0 ? 'profit' : 'loss'}`}>
                {((simulationState.totalProfit / simulationSettings.initialCapital) * 100).toFixed(2)}%
              </p>
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="metrics-section">
            <h4>Performance Metrics</h4>
            <div className="metric-cards">
              <div className="metric-card">
                <span className="metric-icon">🎯</span>
                <span className="metric-name">Win Rate</span>
                <span className="metric-value">{simulationState.winRate}%</span>
              </div>
              <div className="metric-card">
                <span className="metric-icon">📊</span>
                <span className="metric-name">Total Trades</span>
                <span className="metric-value">{tradeHistory.length}</span>
              </div>
              <div className="metric-card">
                <span className="metric-icon">✅</span>
                <span className="metric-name">Winning Trades</span>
                <span className="metric-value">{Math.ceil((simulationState.winRate / 100) * tradeHistory.length)}</span>
              </div>
              <div className="metric-card">
                <span className="metric-icon">❌</span>
                <span className="metric-name">Losing Trades</span>
                <span className="metric-value">{Math.floor(((100 - simulationState.winRate) / 100) * tradeHistory.length)}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Trade History */}
      <div className="card">
        <h3 className="card-title">📋 Trade History</h3>
        {tradeHistory.length === 0 ? (
          <p className="empty-state">No trades yet. Start a simulation to generate trading activity.</p>
        ) : (
          <div className="trade-table-wrapper">
            <table className="trade-table">
              <thead>
                <tr>
                  <th>Trade #</th>
                  <th>Type</th>
                  <th>Ticker</th>
                  <th>Shares</th>
                  <th>Price</th>
                  <th>Signal</th>
                  <th>Date & Time</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {tradeHistory.map((trade) => (
                  <tr key={trade.id} className={`trade-row ${trade.type.toLowerCase()}`}>
                    <td className="trade-id">#{trade.id}</td>
                    <td className={`trade-type ${trade.type.toLowerCase()}`}>
                      {trade.type === 'BUY' && '📈'}
                      {trade.type === 'SELL' && '📉'}
                      {trade.type === 'HOLD' && '⏸️'}
                      {' '}{trade.type}
                    </td>
                    <td className="trade-ticker">{trade.ticker}</td>
                    <td className="trade-shares">{trade.shares}</td>
                    <td className="trade-price">${trade.price.toFixed(2)}</td>
                    <td>
                      <span className={`signal-badge ${trade.signal.toLowerCase()}`}>
                        {trade.signal}
                      </span>
                    </td>
                    <td className="trade-date">{trade.date}</td>
                    <td>
                      <span className={`status-badge ${trade.type === 'HOLD' ? 'pending' : 'executed'}`}>
                        {trade.type === 'HOLD' ? 'Pending' : 'Executed'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Strategy Comparison */}
      <div className="card">
        <h3 className="card-title">📊 Strategy Comparison</h3>
        <div className="strategies-grid">
          <div className="strategy-card conservative">
            <h4>🛡️ Conservative</h4>
            <div className="strategy-stats">
              <div className="stat">
                <span className="stat-name">Win Rate</span>
                <span className="stat-num">72%</span>
              </div>
              <div className="stat">
                <span className="stat-name">Avg Return</span>
                <span className="stat-num">+12.5%</span>
              </div>
              <div className="stat">
                <span className="stat-name">Max Drawdown</span>
                <span className="stat-num">-5.2%</span>
              </div>
              <div className="stat">
                <span className="stat-name">Risk Level</span>
                <span className="stat-num">Low</span>
              </div>
            </div>
            <p className="strategy-desc">Lower risk, steady returns. Best for beginners.</p>
            <button className="btn btn-primary btn-small">Use Strategy</button>
          </div>

          <div className="strategy-card moderate">
            <h4>⚖️ Moderate</h4>
            <div className="strategy-stats">
              <div className="stat">
                <span className="stat-name">Win Rate</span>
                <span className="stat-num">65%</span>
              </div>
              <div className="stat">
                <span className="stat-name">Avg Return</span>
                <span className="stat-num">+24.3%</span>
              </div>
              <div className="stat">
                <span className="stat-name">Max Drawdown</span>
                <span className="stat-num">-12.8%</span>
              </div>
              <div className="stat">
                <span className="stat-name">Risk Level</span>
                <span className="stat-num">Medium</span>
              </div>
            </div>
            <p className="strategy-desc">Balanced approach. Good for intermediate traders.</p>
            <button className="btn btn-primary btn-small">Use Strategy</button>
          </div>

          <div className="strategy-card aggressive">
            <h4>⚡ Aggressive</h4>
            <div className="strategy-stats">
              <div className="stat">
                <span className="stat-name">Win Rate</span>
                <span className="stat-num">58%</span>
              </div>
              <div className="stat">
                <span className="stat-name">Avg Return</span>
                <span className="stat-num">+45.7%</span>
              </div>
              <div className="stat">
                <span className="stat-name">Max Drawdown</span>
                <span className="stat-num">-28.5%</span>
              </div>
              <div className="stat">
                <span className="stat-name">Risk Level</span>
                <span className="stat-num">High</span>
              </div>
            </div>
            <p className="strategy-desc">High risk, high reward. For experienced traders.</p>
            <button className="btn btn-primary btn-small">Use Strategy</button>
          </div>
        </div>
      </div>

      {/* Risk Management */}
      <div className="card">
        <h3 className="card-title">⚠️ Risk Management Guidelines</h3>
        <div className="risk-guidelines">
          <div className="guideline">
            <span className="guideline-icon">1️⃣</span>
            <div className="guideline-content">
              <h4>Position Sizing</h4>
              <p>Never risk more than 1-2% of your capital per trade. This preserves capital for recovery.</p>
            </div>
          </div>
          <div className="guideline">
            <span className="guideline-icon">2️⃣</span>
            <div className="guideline-content">
              <h4>Stop Loss</h4>
              <p>Always set a stop loss. Exit if price moves against you by more than planned risk.</p>
            </div>
          </div>
          <div className="guideline">
            <span className="guideline-icon">3️⃣</span>
            <div className="guideline-content">
              <h4>Take Profits</h4>
              <p>Lock in gains at predefined levels. Don't be greedy waiting for bigger moves.</p>
            </div>
          </div>
          <div className="guideline">
            <span className="guideline-icon">4️⃣</span>
            <div className="guideline-content">
              <h4>Diversification</h4>
              <p>Don't put all capital in one stock. Spread risk across multiple positions.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TradingSimulation
