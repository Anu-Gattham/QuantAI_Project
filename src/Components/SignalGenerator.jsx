import { useState, useEffect } from 'react'
import '../Css/SignalGenerator.css'

function SignalGenerator({ selectedStock, isLoading }) {
  const [currentSignal, setCurrentSignal] = useState({
    signal: 'BUY',
    confidence: 0.87,
    strength: 0.92,
    recommendation: 'Strong Buy'
  })

  const [signalHistory, setSignalHistory] = useState([
    { id: 1, time: '09:30:45', signal: 'BUY', confidence: 0.87, price: 185.42, status: 'Active' },
    { id: 2, time: '10:15:22', signal: 'HOLD', confidence: 0.65, price: 186.30, status: 'Closed' },
    { id: 3, time: '11:45:10', signal: 'SELL', confidence: 0.76, price: 188.15, status: 'Closed' },
    { id: 4, time: '13:20:33', signal: 'BUY', confidence: 0.79, price: 185.90, status: 'Active' },
    { id: 5, time: '14:50:15', signal: 'HOLD', confidence: 0.58, price: 186.75, status: 'Active' }
  ])

  const [modelFactors] = useState([
    { factor: 'Technical Analysis', weight: 35, contribution: 'Positive', score: 0.92 },
    { factor: 'Sentiment Analysis', weight: 25, contribution: 'Positive', score: 0.84 },
    { factor: 'Volume Trend', weight: 20, contribution: 'Positive', score: 0.78 },
    { factor: 'Market Conditions', weight: 15, contribution: 'Neutral', score: 0.65 },
    { factor: 'News Impact', weight: 5, contribution: 'Positive', score: 0.88 }
  ])

  const [priceAction, setPriceAction] = useState({
    current: 185.42,
    predicted5m: 186.45,
    predicted30m: 187.62,
    predictedEod: 189.30,
    support: 182.00,
    resistance: 190.00
  })

  const [riskRewardRatio, setRiskRewardRatio] = useState({
    entryPrice: 185.42,
    stopLoss: 183.50,
    target: 192.15,
    ratio: 3.2
  })

  const getSignalColor = (signal) => {
    if (signal === 'BUY') return '#4caf50'
    if (signal === 'SELL') return '#f44336'
    return '#ff9800'
  }

  const getConfidenceColor = (confidence) => {
    if (confidence > 0.80) return '#4caf50'
    if (confidence > 0.60) return '#ff9800'
    return '#f44336'
  }

  return (
    <div className="signal-generator-container">
      <h2 className="page-title">⚡ Trading Signal Generator</h2>

      {/* Current Signal */}
      <div className="card signal-card">
        <h3 className="card-title">🎯 Current Signal - {selectedStock}</h3>
        
        <div className="signal-display">
          <div className="signal-indicator" style={{ borderColor: getSignalColor(currentSignal.signal) }}>
            <div className="signal-icon">
              {currentSignal.signal === 'BUY' && '📈'}
              {currentSignal.signal === 'SELL' && '📉'}
              {currentSignal.signal === 'HOLD' && '⏸️'}
            </div>
            <div className="signal-text">
              <div className="signal-name" style={{ color: getSignalColor(currentSignal.signal) }}>
                {currentSignal.signal}
              </div>
              <div className="signal-subtext">{currentSignal.recommendation}</div>
            </div>
          </div>

          <div className="signal-metrics">
            <div className="metric">
              <span className="metric-label">Confidence</span>
              <div className="confidence-bar">
                <div 
                  className="confidence-fill" 
                  style={{ 
                    width: `${currentSignal.confidence * 100}%`,
                    backgroundColor: getConfidenceColor(currentSignal.confidence)
                  }}
                ></div>
              </div>
              <span className="metric-value">{(currentSignal.confidence * 100).toFixed(1)}%</span>
            </div>

            <div className="metric">
              <span className="metric-label">Signal Strength</span>
              <div className="strength-bar">
                <div 
                  className="strength-fill" 
                  style={{ width: `${currentSignal.strength * 100}%` }}
                ></div>
              </div>
              <span className="metric-value">{(currentSignal.strength * 100).toFixed(1)}%</span>
            </div>
          </div>
        </div>

        <div className="signal-recommendation">
          <h4>Signal Analysis</h4>
          <p>
            {currentSignal.signal === 'BUY' && 
              'Strong bullish signals detected. Multiple indicators align positively. Good entry point with clear risk/reward setup.'}
            {currentSignal.signal === 'SELL' && 
              'Bearish momentum observed. Consider closing positions or short selling with appropriate risk management.'}
            {currentSignal.signal === 'HOLD' && 
              'Mixed signals suggest waiting for clearer direction. Avoid new positions until confirmation.'}
          </p>
        </div>
      </div>

      {/* Price Predictions */}
      <div className="card">
        <h3 className="card-title">🔮 Price Predictions</h3>
        <div className="predictions-grid">
          <div className="prediction-box">
            <div className="prediction-time">Current Price</div>
            <div className="prediction-price">${priceAction.current.toFixed(2)}</div>
            <div className="prediction-info">Live Market Price</div>
          </div>

          <div className="prediction-box">
            <div className="prediction-time">Next 5 Minutes</div>
            <div className="prediction-price">${priceAction.predicted5m.toFixed(2)}</div>
            <div className={`prediction-change ${priceAction.predicted5m > priceAction.current ? 'up' : 'down'}`}>
              {priceAction.predicted5m > priceAction.current ? '📈' : '📉'} {Math.abs(priceAction.predicted5m - priceAction.current).toFixed(2)}
            </div>
          </div>

          <div className="prediction-box">
            <div className="prediction-time">Next 30 Minutes</div>
            <div className="prediction-price">${priceAction.predicted30m.toFixed(2)}</div>
            <div className={`prediction-change ${priceAction.predicted30m > priceAction.current ? 'up' : 'down'}`}>
              {priceAction.predicted30m > priceAction.current ? '📈' : '📉'} {Math.abs(priceAction.predicted30m - priceAction.current).toFixed(2)}
            </div>
          </div>

          <div className="prediction-box">
            <div className="prediction-time">End of Day</div>
            <div className="prediction-price">${priceAction.predictedEod.toFixed(2)}</div>
            <div className={`prediction-change ${priceAction.predictedEod > priceAction.current ? 'up' : 'down'}`}>
              {priceAction.predictedEod > priceAction.current ? '📈' : '📉'} {Math.abs(priceAction.predictedEod - priceAction.current).toFixed(2)}
            </div>
          </div>
        </div>
      </div>

      {/* Model Factors */}
      <div className="card">
        <h3 className="card-title">🤖 Model Decision Factors</h3>
        <div className="factors-container">
          {modelFactors.map((factor, idx) => (
            <div key={idx} className="factor-item">
              <div className="factor-header">
                <span className="factor-name">{factor.factor}</span>
                <span className="factor-weight">Weight: {factor.weight}%</span>
              </div>
              <div className="factor-bar">
                <div 
                  className="factor-fill" 
                  style={{ width: `${factor.score * 100}%` }}
                ></div>
              </div>
              <div className="factor-footer">
                <span className="factor-score">{(factor.score * 100).toFixed(1)}%</span>
                <span className={`factor-contribution ${factor.contribution.toLowerCase()}`}>
                  {factor.contribution}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="weighted-score">
          <h4>Weighted Combined Score</h4>
          <div className="score-display">
            <div className="score-value">{(currentSignal.confidence * 100).toFixed(1)}%</div>
            <div className="score-bar">
              <div 
                className="score-fill" 
                style={{ width: `${currentSignal.confidence * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Risk-Reward Setup */}
      <div className="card">
        <h3 className="card-title">⚠️ Risk-Reward Setup</h3>
        <div className="risk-reward-container">
          <div className="rr-diagram">
            <div className="rr-level resistance">
              <span className="rr-label">Target (Profit)</span>
              <span className="rr-value">${riskRewardRatio.target.toFixed(2)}</span>
            </div>
            <div className="rr-level entry">
              <span className="rr-label">Entry Price</span>
              <span className="rr-value">${riskRewardRatio.entryPrice.toFixed(2)}</span>
            </div>
            <div className="rr-level support">
              <span className="rr-label">Stop Loss (Risk)</span>
              <span className="rr-value">${riskRewardRatio.stopLoss.toFixed(2)}</span>
            </div>
          </div>

          <div className="rr-metrics">
            <div className="rr-metric">
              <span className="rr-label">Risk Amount</span>
              <span className="rr-value">${(riskRewardRatio.entryPrice - riskRewardRatio.stopLoss).toFixed(2)}</span>
            </div>
            <div className="rr-metric">
              <span className="rr-label">Reward Amount</span>
              <span className="rr-value">${(riskRewardRatio.target - riskRewardRatio.entryPrice).toFixed(2)}</span>
            </div>
            <div className="rr-metric">
              <span className="rr-label">Risk:Reward Ratio</span>
              <span className="rr-value highlight">1:{riskRewardRatio.ratio.toFixed(1)}</span>
            </div>
            <div className="rr-metric">
              <span className="rr-label">Break-even Point</span>
              <span className="rr-value">${(riskRewardRatio.entryPrice - (riskRewardRatio.target - riskRewardRatio.entryPrice) / 2).toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="rr-note">
          <strong>Note:</strong> A risk:reward ratio of 1:{riskRewardRatio.ratio.toFixed(1)} means for every $1 risked, you can potentially make ${riskRewardRatio.ratio.toFixed(1)}. This is a favorable setup for trading.
        </div>
      </div>

      {/* Signal History */}
      <div className="card">
        <h3 className="card-title">📋 Signal History</h3>
        <div className="history-table-wrapper">
          <table className="history-table">
            <thead>
              <tr>
                <th>Time</th>
                <th>Signal</th>
                <th>Confidence</th>
                <th>Price at Signal</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {signalHistory.map((sig) => (
                <tr key={sig.id} className={`signal-row ${sig.signal.toLowerCase()}`}>
                  <td className="time-cell">{sig.time}</td>
                  <td className={`signal-cell ${sig.signal.toLowerCase()}`}>
                    {sig.signal === 'BUY' && '📈'}
                    {sig.signal === 'SELL' && '📉'}
                    {sig.signal === 'HOLD' && '⏸️'}
                    {' '}{sig.signal}
                  </td>
                  <td>
                    <div className="confidence-inline">
                      <div className="confidence-bar-small">
                        <div 
                          className="confidence-fill-small" 
                          style={{ 
                            width: `${sig.confidence * 100}%`,
                            backgroundColor: getConfidenceColor(sig.confidence)
                          }}
                        ></div>
                      </div>
                      <span className="confidence-text">{(sig.confidence * 100).toFixed(0)}%</span>
                    </div>
                  </td>
                  <td className="price-cell">${sig.price.toFixed(2)}</td>
                  <td>
                    <span className={`status-badge ${sig.status.toLowerCase()}`}>
                      {sig.status}
                    </span>
                  </td>
                  <td>
                    <button className="btn btn-small btn-primary">View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Signal Reliability */}
      <div className="card">
        <h3 className="card-title">📊 Signal Reliability & Performance</h3>
        <div className="reliability-grid">
          <div className="reliability-box">
            <h4>🎯 Accuracy Rate</h4>
            <div className="reliability-value">87.5%</div>
            <p>Historical accuracy of signals based on backtesting</p>
            <div className="mini-bar" style={{ width: '87.5%' }}></div>
          </div>

          <div className="reliability-box">
            <h4>⚡ Win Rate</h4>
            <div className="reliability-value">72.3%</div>
            <p>Percentage of profitable trades from signals</p>
            <div className="mini-bar" style={{ width: '72.3%' }}></div>
          </div>

          <div className="reliability-box">
            <h4>📈 Profit Factor</h4>
            <div className="reliability-value">2.4</div>
            <p>Ratio of gross profit to gross loss</p>
            <div className="mini-bar" style={{ width: '60%' }}></div>
          </div>

          <div className="reliability-box">
            <h4>⏱️ Avg Hold Time</h4>
            <div className="reliability-value">4.5h</div>
            <p>Average duration trades stay open</p>
            <div className="mini-bar" style={{ width: '45%' }}></div>
          </div>
        </div>
      </div>

      {/* Important Disclaimer */}
      <div className="card disclaimer-card">
        <h3 className="card-title">⚠️ Important Disclaimer</h3>
        <div className="disclaimer-content">
          <p>
            <strong>Educational Purpose Only:</strong> QuantAI signals are generated for educational and simulation purposes only. 
            They are not financial advice and should not be used as the sole basis for trading decisions.
          </p>
          <p>
            <strong>No Guarantee:</strong> Past performance and high accuracy rates do not guarantee future results. 
            Markets are unpredictable and subject to sudden changes due to news, events, and external factors.
          </p>
          <p>
            <strong>Risk Management:</strong> Always use proper risk management including stop losses. Never risk more than you can afford to lose. 
            Consider consulting with a financial advisor before making real trading decisions.
          </p>
          <p>
            <strong>Backtesting Limitations:</strong> Backtested results are simulated and may not reflect actual trading conditions, 
            slippage, commissions, and market liquidity.
          </p>
        </div>
      </div>
    </div>
  )
}

export default SignalGenerator
