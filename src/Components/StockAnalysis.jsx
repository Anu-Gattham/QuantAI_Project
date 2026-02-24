import { useState, useEffect } from 'react'
import '../Css/StockAnalysis.css'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

function StockAnalysis({ selectedStock, isLoading, settings }) {
  const [analysisData, setAnalysisData] = useState({
    currentPrice: 185.42,
    ma5: 183.21,
    ma20: 181.54,
    ma50: 180.32,
    rsi: 62.5,
    macd: 2.34,
    bollingerHigh: 190.45,
    bollingerLow: 175.32,
    volatility: 18.5,
    trendStrength: 75,
    support: 182.00,
    resistance: 190.00,
    volume: 52300000,
    avgVolume: 48500000
  })

  const [modelMetrics, setModelMetrics] = useState({
    rmse: 2.45,
    mape: 1.32,
    r2Score: 0.892,
    accuracy: 87.5
  })

  const [technicalIndicators] = useState([
    { name: 'RSI', value: 62.5, status: 'Neutral', range: '0-100' },
    { name: 'MACD', value: 2.34, status: 'Bullish', range: '...' },
    { name: 'Stochastic', value: 58.2, status: 'Overbought', range: '0-100' },
    { name: 'CCI', value: 85.3, status: 'Strong', range: '...' }
  ])

  const [priceChart, setPriceChart] = useState(generateChartData())

  function generateChartData() {
    const data = []
    let basePrice = 180
    for (let i = 0; i < 50; i++) {
      basePrice += (Math.random() - 0.45) * 2
      data.push({
        time: `${i % 24}:00`,
        price: parseFloat(basePrice.toFixed(2)),
        ma5: parseFloat((basePrice + (Math.random() - 0.5) * 3).toFixed(2)),
        ma20: parseFloat((basePrice + (Math.random() - 0.5) * 5).toFixed(2))
      })
    }
    return data
  }

  useEffect(() => {
    if (isLoading) {
      const timer = setTimeout(() => {
        // Simulate data update
        setAnalysisData(prev => ({
          ...prev,
          currentPrice: prev.currentPrice + (Math.random() - 0.5) * 5
        }))
        // Update chart with new data
        setPriceChart(generateChartData())
      }, 1000)
      return () => clearTimeout(timer)
    }
  }, [isLoading, selectedStock])

  const getTrendColor = (value, threshold) => {
    return value > threshold ? 'positive' : 'negative'
  }

  return (
    <div className="analysis-container">
      <h2 className="page-title">📈 Technical Analysis - {selectedStock}</h2>

      {/* Price Chart Section */}
      <div className="card">
        <h3 className="card-title">Price Movement & Moving Averages</h3>
        <div className="chart-container" style={{ height: '400px', width: '100%' }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={priceChart}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="time" stroke="#a0a0a0" />
              <YAxis stroke="#a0a0a0" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1a1f3a', border: '1px solid #00d4ff' }}
                labelStyle={{ color: '#00d4ff' }}
              />
              <Line 
                type="monotone" 
                dataKey="price" 
                stroke="#00d4ff" 
                dot={false}
                strokeWidth={2}
                name="Current Price"
              />
              <Line 
                type="monotone" 
                dataKey="ma5" 
                stroke="#4caf50" 
                dot={false}
                strokeWidth={1.5}
                strokeDasharray="5 5"
                name="MA5"
              />
              <Line 
                type="monotone" 
                dataKey="ma20" 
                stroke="#ff9800" 
                dot={false}
                strokeWidth={1.5}
                strokeDasharray="5 5"
                name="MA20"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="chart-legend">
          <div className="legend-item">
            <span className="legend-color" style={{ backgroundColor: '#00d4ff' }}></span>
            <span>Current Price</span>
          </div>
          <div className="legend-item">
            <span className="legend-color" style={{ backgroundColor: '#4caf50' }}></span>
            <span>MA5 (Moving Average 5)</span>
          </div>
          <div className="legend-item">
            <span className="legend-color" style={{ backgroundColor: '#ff9800' }}></span>
            <span>Support/Resistance</span>
          </div>
        </div>
      </div>

      {/* Key Levels */}
      <div className="card">
        <h3 className="card-title">📍 Support & Resistance Levels</h3>
        <div className="grid-2">
          <div className="level-box">
            <h4>Resistance Level</h4>
            <div className="level-value">${analysisData.resistance.toFixed(2)}</div>
            <div className="level-description">
              Selling pressure zone. Prices struggle above this level.
            </div>
          </div>
          <div className="level-box">
            <h4>Support Level</h4>
            <div className="level-value">${analysisData.support.toFixed(2)}</div>
            <div className="level-description">
              Buying interest zone. Price tends to bounce from this level.
            </div>
          </div>
          <div className="level-box">
            <h4>Current Price</h4>
            <div className="level-value">${analysisData.currentPrice.toFixed(2)}</div>
            <div className="level-description">
              Real-time price in the market.
            </div>
          </div>
          <div className="level-box">
            <h4>52W Range</h4>
            <div className="level-value">${analysisData.bollingerLow.toFixed(2)} - ${analysisData.bollingerHigh.toFixed(2)}</div>
            <div className="level-description">
              52 week high and low price range.
            </div>
          </div>
        </div>
      </div>

      {/* Moving Averages */}
      <div className="card">
        <h3 className="card-title">📊 Moving Averages</h3>
        <div className="grid-3">
          <div className="ma-box">
            <span className="ma-label">MA5</span>
            <span className="ma-value">${analysisData.ma5.toFixed(2)}</span>
            <div className={`ma-signal ${analysisData.currentPrice > analysisData.ma5 ? 'bullish' : 'bearish'}`}>
              {analysisData.currentPrice > analysisData.ma5 ? '📈 Above' : '📉 Below'} MA5
            </div>
          </div>
          <div className="ma-box">
            <span className="ma-label">MA20</span>
            <span className="ma-value">${analysisData.ma20.toFixed(2)}</span>
            <div className={`ma-signal ${analysisData.currentPrice > analysisData.ma20 ? 'bullish' : 'bearish'}`}>
              {analysisData.currentPrice > analysisData.ma20 ? '📈 Above' : '📉 Below'} MA20
            </div>
          </div>
          <div className="ma-box">
            <span className="ma-label">MA50</span>
            <span className="ma-value">${analysisData.ma50.toFixed(2)}</span>
            <div className={`ma-signal ${analysisData.currentPrice > analysisData.ma50 ? 'bullish' : 'bearish'}`}>
              {analysisData.currentPrice > analysisData.ma50 ? '📈 Above' : '📉 Below'} MA50
            </div>
          </div>
        </div>
      </div>

      {/* Technical Indicators */}
      <div className="card">
        <h3 className="card-title">⚙️ Technical Indicators</h3>
        <div className="indicators-grid">
          {technicalIndicators.map((indicator) => (
            <div key={indicator.name} className="indicator-card">
              <h4 className="indicator-name">{indicator.name}</h4>
              <div className="indicator-value">{indicator.value.toFixed(1)}</div>
              <div className={`indicator-status ${indicator.status.toLowerCase().replace(' ', '-')}`}>
                {indicator.status}
              </div>
              <div className="indicator-range">{indicator.range}</div>
            </div>
          ))}
        </div>

        {/* Indicator Details */}
        <div className="indicator-details">
          <div className="detail-item">
            <h5>RSI (Relative Strength Index)</h5>
            <p>Measures momentum on a scale of 0-100. Above 70 = Overbought, Below 30 = Oversold</p>
            <div className="rsi-bar">
              <div className="rsi-zone oversold">Oversold</div>
              <div className="rsi-zone neutral">Neutral</div>
              <div className="rsi-zone overbought">Overbought</div>
              <div className="rsi-pointer" style={{ left: `${(analysisData.rsi / 100) * 100}%` }}></div>
            </div>
            <p className="value-label">Current RSI: {analysisData.rsi}</p>
          </div>

          <div className="detail-item">
            <h5>MACD (Moving Average Convergence Divergence)</h5>
            <p>Tracks momentum and trend direction. Positive = Bullish, Negative = Bearish</p>
            <div className={`macd-signal ${analysisData.macd > 0 ? 'bullish' : 'bearish'}`}>
              {analysisData.macd > 0 ? '📈 Bullish' : '📉 Bearish'} Signal: {analysisData.macd.toFixed(2)}
            </div>
          </div>

          <div className="detail-item">
            <h5>Bollinger Bands</h5>
            <p>Shows volatility and potential price extremes</p>
            <div className="bb-display">
              <div className="bb-level">
                <span>Upper Band:</span>
                <strong>${analysisData.bollingerHigh.toFixed(2)}</strong>
              </div>
              <div className="bb-level">
                <span>Middle (SMA):</span>
                <strong>${analysisData.ma20.toFixed(2)}</strong>
              </div>
              <div className="bb-level">
                <span>Lower Band:</span>
                <strong>${analysisData.bollingerLow.toFixed(2)}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Volatility & Volume */}
      <div className="card">
        <h3 className="card-title">📊 Volatility & Volume Analysis</h3>
        <div className="grid-2">
          <div className="analysis-box">
            <h4>Volatility</h4>
            <div className="analysis-value">{analysisData.volatility.toFixed(1)}%</div>
            <div className="volatility-meter">
              <div className="volatility-bar" style={{ width: `${analysisData.volatility * 2}%` }}></div>
            </div>
            <p className="analysis-description">
              {analysisData.volatility > 20 ? 'High volatility - Increased price swings expected' : 'Moderate volatility'}
            </p>
          </div>

          <div className="analysis-box">
            <h4>Trading Volume</h4>
            <div className="analysis-value">{(analysisData.volume / 1000000).toFixed(1)}M</div>
            <div className="volume-comparison">
              <span>Current: {(analysisData.volume / 1000000).toFixed(1)}M</span>
              <span>Avg: {(analysisData.avgVolume / 1000000).toFixed(1)}M</span>
            </div>
            <p className="analysis-description">
              {analysisData.volume > analysisData.avgVolume ? '📈 Above average volume' : '📉 Below average volume'}
            </p>
          </div>
        </div>
      </div>

      {/* AI Model Performance */}
      <div className="card">
        <h3 className="card-title">🤖 AI Model Performance Metrics</h3>
        <div className="grid-2">
          <div className="metric-box">
            <div className="metric-header">RMSE (Root Mean Squared Error)</div>
            <div className="metric-value">{modelMetrics.rmse.toFixed(2)}</div>
            <div className="metric-bar">
              <div className="metric-fill good" style={{ width: '75%' }}></div>
            </div>
            <p className="metric-note">Lower is better. Measures prediction accuracy.</p>
          </div>

          <div className="metric-box">
            <div className="metric-header">MAPE (Mean Absolute Percentage Error)</div>
            <div className="metric-value">{modelMetrics.mape.toFixed(2)}%</div>
            <div className="metric-bar">
              <div className="metric-fill excellent" style={{ width: '90%' }}></div>
            </div>
            <p className="metric-note">Average % deviation from actual prices.</p>
          </div>

          <div className="metric-box">
            <div className="metric-header">R² Score (Coefficient of Determination)</div>
            <div className="metric-value">{modelMetrics.r2Score.toFixed(3)}</div>
            <div className="metric-bar">
              <div className="metric-fill excellent" style={{ width: '89.2%' }}></div>
            </div>
            <p className="metric-note">How well the model explains variance (0-1).</p>
          </div>

          <div className="metric-box">
            <div className="metric-header">Overall Accuracy</div>
            <div className="metric-value">{modelMetrics.accuracy.toFixed(1)}%</div>
            <div className="metric-bar">
              <div className="metric-fill excellent" style={{ width: '87.5%' }}></div>
            </div>
            <p className="metric-note">Historical prediction accuracy rate.</p>
          </div>
        </div>
      </div>

      {/* Trend Analysis */}
      <div className="card">
        <h3 className="card-title">🎯 Trend Analysis</h3>
        <div className="trend-strength-container">
          <div className="trend-meter">
            <div className="trend-label">Uptrend Strength</div>
            <div className="trend-bar">
              <div className="trend-fill" style={{ width: `${analysisData.trendStrength}%` }}></div>
            </div>
            <div className="trend-percentage">{analysisData.trendStrength}%</div>
          </div>
          <div className="trend-interpretation">
            <h4>Trend Interpretation</h4>
            {analysisData.trendStrength > 60 ? (
              <p>🟢 <strong>Strong Uptrend:</strong> Multiple indicators signal bullish momentum. The stock shows strength with price above key moving averages.</p>
            ) : analysisData.trendStrength > 40 ? (
              <p>🟡 <strong>Neutral Trend:</strong> Mixed signals from indicators. Wait for clearer direction before committing capital.</p>
            ) : (
              <p>🔴 <strong>Downtrend:</strong> Bearish indicators dominate. Price is below key moving averages with declining momentum.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function generateLinePoints() {
  let points = []
  let y = 200
  for (let x = 50; x < 980; x += 50) {
    y += (Math.random() - 0.45) * 40
    points.push(`${x},${y}`)
  }
  return points.join(' ')
}

function generateMaPoints() {
  let points = []
  let y = 200
  for (let x = 50; x < 980; x += 50) {
    y += (Math.random() - 0.48) * 30
    points.push(`${x},${y}`)
  }
  return points.join(' ')
}

export default StockAnalysis
