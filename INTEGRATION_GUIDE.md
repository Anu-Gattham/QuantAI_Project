# QuantAI Frontend - Backend Integration Guide

## 🔗 API Integration Setup

This guide explains how to connect the frontend to your Python/Flask backend.

---

## 📡 API Endpoint Structure

### Base URL Configuration
```javascript
// src/App.jsx or create .env file
const API_BASE_URL = 'http://localhost:5000'
// For production:
const API_BASE_URL = 'https://api.quantai.com'
```

---

## 📋 Required API Endpoints

### 1. Get Stock Data
**Endpoint**: `GET /api/stock/<ticker>`

**Request**:
```bash
curl http://localhost:5000/api/stock/AAPL
```

**Expected Response**:
```json
{
  "ticker": "AAPL",
  "price": 185.42,
  "change": 2.45,
  "changePercent": 1.34,
  "volume": 52300000,
  "marketCap": 2800000000000,
  "pe": 28.5,
  "dividend": 0.24,
  "high52Week": 199.62,
  "low52Week": 126.45,
  "status": "success"
}
```

**Frontend Integration**:
```javascript
// In Dashboard.jsx
const handleStockSelection = async (ticker) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/stock/${ticker}`)
    const data = await response.json()
    setStockData(data)
  } catch (error) {
    console.error('Error fetching stock:', error)
  }
}
```

---

### 2. Get Technical Analysis
**Endpoint**: `GET /api/analysis/<ticker>`

**Request**:
```bash
curl http://localhost:5000/api/analysis/AAPL
```

**Expected Response**:
```json
{
  "ticker": "AAPL",
  "currentPrice": 185.42,
  "ma5": 183.21,
  "ma20": 181.54,
  "ma50": 180.32,
  "rsi": 62.5,
  "macd": 2.34,
  "bollingerHigh": 190.45,
  "bollingerLow": 175.32,
  "volatility": 18.5,
  "support": 182.00,
  "resistance": 190.00,
  "trendStrength": 75,
  "status": "success"
}
```

**Frontend Integration**:
```javascript
// In StockAnalysis.jsx
useEffect(() => {
  const fetchAnalysis = async () => {
    const response = await fetch(`${API_BASE_URL}/api/analysis/${selectedStock}`)
    const data = await response.json()
    setAnalysisData(data)
  }
  fetchAnalysis()
}, [selectedStock])
```

---

### 3. Get AI Prediction
**Endpoint**: `POST /api/predict`

**Request**:
```json
{
  "ticker": "AAPL",
  "timeframe": "1h",
  "lookback": 60
}
```

**Expected Response**:
```json
{
  "ticker": "AAPL",
  "signal": "BUY",
  "confidence": 0.87,
  "strength": 0.92,
  "prediction5m": 186.45,
  "prediction30m": 187.62,
  "predictionEod": 189.30,
  "riskRewardRatio": 3.2,
  "recommendation": "Strong Buy",
  "factors": [
    {
      "name": "Technical Analysis",
      "weight": 35,
      "score": 0.92,
      "contribution": "Positive"
    }
  ],
  "status": "success"
}
```

**Frontend Integration**:
```javascript
// In SignalGenerator.jsx
const fetchSignal = async (ticker) => {
  const response = await fetch(`${API_BASE_URL}/api/predict`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ticker: ticker,
      timeframe: '1h',
      lookback: 60
    })
  })
  const data = await response.json()
  setCurrentSignal(data)
}
```

---

### 4. Get Model Metrics
**Endpoint**: `GET /api/metrics/<ticker>`

**Request**:
```bash
curl http://localhost:5000/api/metrics/AAPL
```

**Expected Response**:
```json
{
  "ticker": "AAPL",
  "rmse": 2.45,
  "mape": 1.32,
  "r2Score": 0.892,
  "accuracy": 87.5,
  "lastUpdated": "2024-01-20T14:30:00Z",
  "status": "success"
}
```

---

### 5. Run Trading Simulation
**Endpoint**: `POST /api/simulate`

**Request**:
```json
{
  "ticker": "AAPL",
  "initialCapital": 100000,
  "riskPerTrade": 2,
  "strategy": "moderate",
  "duration": 30,
  "daysBack": 100
}
```

**Expected Response**:
```json
{
  "initialCapital": 100000,
  "finalValue": 124300,
  "totalProfit": 24300,
  "returnPercent": 24.3,
  "winRate": 65,
  "totalTrades": 23,
  "winningTrades": 15,
  "losingTrades": 8,
  "trades": [
    {
      "id": 1,
      "type": "BUY",
      "shares": 10,
      "price": 183.50,
      "date": "2024-01-15",
      "signal": "BUY"
    }
  ],
  "status": "success"
}
```

**Frontend Integration**:
```javascript
// In TradingSimulation.jsx
const handleStartSimulation = async () => {
  setSimulationState(prev => ({ ...prev, isRunning: true }))
  
  const response = await fetch(`${API_BASE_URL}/api/simulate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(simulationSettings)
  })
  
  const data = await response.json()
  setSimulationState(prev => ({
    ...prev,
    isRunning: false,
    portfolioValue: data.finalValue,
    totalProfit: data.totalProfit,
    winRate: data.winRate
  }))
}
```

---

## 🔐 Error Handling

### Standard Error Response
```json
{
  "status": "error",
  "message": "Invalid stock ticker",
  "code": 400
}
```

### Frontend Error Handler
```javascript
const fetchData = async (url) => {
  try {
    const response = await fetch(url)
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const data = await response.json()
    
    if (data.status === 'error') {
      console.error('API Error:', data.message)
      // Show user-friendly error message
      return null
    }
    
    return data
  } catch (error) {
    console.error('Fetch error:', error)
    return null
  }
}
```

---

## 🔄 Real-Time Data Updates

### WebSocket Setup (Optional)
For real-time data streaming, consider adding WebSocket support:

```javascript
// In a custom hook - useRealtimeStock.js
import { useEffect, useState } from 'react'

export const useRealtimeStock = (ticker) => {
  const [data, setData] = useState(null)
  
  useEffect(() => {
    const ws = new WebSocket(`ws://localhost:5000/api/stream/${ticker}`)
    
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data)
      setData(data)
    }
    
    return () => ws.close()
  }, [ticker])
  
  return data
}
```

---

## 🌐 CORS Configuration

### Backend (Flask) Setup
```python
from flask_cors import CORS
from flask import Flask

app = Flask(__name__)
CORS(app)  # Allow all origins in development

# For production, specify allowed origins:
CORS(app, origins=['https://quantai.com'])
```

### Frontend .env
```env
VITE_API_URL=http://localhost:5000
VITE_ENV=development
```

### Using Environment Variable
```javascript
// In components
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'
```

---

## 📊 Data Transformation Examples

### Converting API Response to Component State
```javascript
// Dashboard.jsx
const setStockData = (apiResponse) => {
  // Transform API response to match component state
  setData({
    price: apiResponse.price,
    change: apiResponse.change,
    changePercent: (apiResponse.change / apiResponse.price) * 100,
    volume: formatVolume(apiResponse.volume),
    marketCap: formatMarketCap(apiResponse.marketCap),
    pe: apiResponse.pe,
    dividend: apiResponse.dividend
  })
}

const formatVolume = (volume) => {
  if (volume >= 1000000) {
    return (volume / 1000000).toFixed(1) + 'M'
  }
  return (volume / 1000).toFixed(1) + 'K'
}

const formatMarketCap = (cap) => {
  if (cap >= 1000000000000) {
    return '$' + (cap / 1000000000000).toFixed(1) + 'T'
  }
  return '$' + (cap / 1000000000).toFixed(1) + 'B'
}
```

---

## 🔄 State Management Pattern

```javascript
// Hook for API calls
const useStockData = (ticker) => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      try {
        const response = await fetch(`${API_BASE_URL}/api/stock/${ticker}`)
        const result = await response.json()
        
        if (result.status === 'success') {
          setData(result)
          setError(null)
        } else {
          setError(result.message)
          setData(null)
        }
      } catch (err) {
        setError(err.message)
        setData(null)
      } finally {
        setLoading(false)
      }
    }
    
    fetchData()
  }, [ticker])
  
  return { data, loading, error }
}
```

---

## 📝 Testing API Integration

### Manual Testing with curl
```bash
# Test stock data endpoint
curl -X GET "http://localhost:5000/api/stock/AAPL"

# Test prediction with POST
curl -X POST "http://localhost:5000/api/predict" \
  -H "Content-Type: application/json" \
  -d '{"ticker":"AAPL","timeframe":"1h"}'
```

### Browser DevTools Testing
```javascript
// In console
fetch('http://localhost:5000/api/stock/AAPL')
  .then(r => r.json())
  .then(d => console.log(d))
```

---

## 🚀 Deployment Checklist

Before deploying to production:

- [ ] Update `API_BASE_URL` to production endpoint
- [ ] Enable HTTPS for API calls
- [ ] Configure CORS for your domain
- [ ] Add request/response logging
- [ ] Implement rate limiting
- [ ] Add authentication tokens if needed
- [ ] Test all endpoints thoroughly
- [ ] Monitor API performance
- [ ] Set up error tracking
- [ ] Document API changes

---

## 📚 Sample Implementation File

Create `src/services/api.js`:

```javascript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export const apiService = {
  // Stock Data
  getStock: async (ticker) => {
    const res = await fetch(`${API_BASE_URL}/api/stock/${ticker}`)
    return res.json()
  },

  // Analysis
  getAnalysis: async (ticker) => {
    const res = await fetch(`${API_BASE_URL}/api/analysis/${ticker}`)
    return res.json()
  },

  // Prediction
  getPrediction: async (ticker, timeframe) => {
    const res = await fetch(`${API_BASE_URL}/api/predict`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ticker, timeframe })
    })
    return res.json()
  },

  // Metrics
  getMetrics: async (ticker) => {
    const res = await fetch(`${API_BASE_URL}/api/metrics/${ticker}`)
    return res.json()
  },

  // Simulation
  runSimulation: async (params) => {
    const res = await fetch(`${API_BASE_URL}/api/simulate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params)
    })
    return res.json()
  }
}
```

Then use it in components:
```javascript
import { apiService } from '../services/api'

const handleStockSelect = async (ticker) => {
  const data = await apiService.getStock(ticker)
  setStockData(data)
}
```

---

## 🆘 Common Integration Issues

| Issue | Solution |
|-------|----------|
| CORS Error | Enable CORS on backend, check headers |
| 404 Errors | Verify endpoint URLs and backend routes |
| Timeout | Increase fetch timeout, check backend performance |
| Empty Data | Verify API response format matches expectations |
| Stale Data | Implement cache invalidation strategy |

---

## 📞 API Support

For issues with API integration:
1. Check backend logs
2. Verify endpoint URLs
3. Test with curl/Postman
4. Check network tab in DevTools
5. Validate request/response format

---

**Ready to integrate! 🚀**
