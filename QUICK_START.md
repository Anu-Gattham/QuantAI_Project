# QuantAI Frontend - Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Run Development Server
```bash
npm run dev
```

### Step 3: Open in Browser
```
http://localhost:5173
```

## 📊 What You'll See

### Dashboard Tab
- Search for stocks (AAPL, MSFT, GOOGL, etc.)
- View current stock metrics
- Browse popular stocks
- Manage your watchlist

### Analysis Tab
- Real-time technical analysis
- Price charts with moving averages
- RSI, MACD, Bollinger Bands indicators
- Model performance metrics
- Trend analysis

### Trading Simulation Tab
- Configure trading parameters
- Set initial capital ($100,000 default)
- Choose risk level (0.5% - 10%)
- Select strategy (Conservative, Moderate, Aggressive)
- View trading results and performance

### Signals Tab
- Get AI-powered BUY/SELL/HOLD signals
- See confidence scores (0-100%)
- View price predictions (5m, 30m, EOD)
- Understand model decision factors
- Analyze risk-reward ratios

## 🎨 Key Features

### 1. Stock Selection
```javascript
// Click on any stock or search to analyze
Enter ticker → Click "Analyze Stock"
```

### 2. Real-Time Metrics
- Current Price
- 24h Change & Percentage
- Trading Volume
- Market Cap
- P/E Ratio
- 52-Week High/Low

### 3. Technical Indicators
- **RSI** (0-100): Momentum indicator
- **MACD**: Trend direction
- **Bollinger Bands**: Volatility bands
- **Moving Averages**: Trend detection

### 4. AI Signals
- **BUY**: Strong bullish signals (Confidence > 75%)
- **SELL**: Strong bearish signals (Confidence > 75%)
- **HOLD**: Wait for clearer direction (Confidence 40-75%)

### 5. Trading Simulation
- Simulate trades with virtual capital
- Test different strategies risk-free
- View win rates and profit/loss
- Compare strategy performance

## 🔧 Configuration

### Modify Default Settings
Edit `src/Components/Dashboard.jsx` or component state:

```javascript
const [stockData, setStockData] = useState({
  price: 185.42,        // Current price
  change: 2.45,         // Daily change
  changePercent: 1.34   // % change
})
```

### Customize API Endpoint
In components, update API calls:
```javascript
const API_URL = "http://your-backend-api:5000"
```

## 📱 Responsive Features

- ✅ Works on Desktop (1024px+)
- ✅ Optimized for Tablet (768px - 1023px)
- ✅ Mobile Friendly (<768px)

Test responsiveness:
1. Open DevTools (F12)
2. Click Device Toggle (Ctrl+Shift+M)
3. Test different screen sizes

## 🎯 Common Tasks

### Search for a Stock
1. Go to Dashboard
2. Enter stock ticker (e.g., "AAPL")
3. Click "Analyze Stock"

### Add to Watchlist
1. In Dashboard, click the eye icon on any stock
2. Stock appears in "Your Watchlist"
3. Click "Analyze" to view details

### Run Trading Simulation
1. Go to Trading Simulation tab
2. Set initial capital
3. Set risk percentage
4. Choose strategy
5. Click "Start Simulation"
6. View results

### Get Trading Signal
1. Go to Signals tab
2. View current BUY/SELL/HOLD signal
3. Check confidence score
4. View price predictions
5. Analyze risk-reward setup

## 🔍 Debugging Tips

### Check Console Errors
```javascript
// Open DevTools (F12) → Console tab
// Look for any red error messages
```

### Test API Integration
```javascript
// In DevTools Console
fetch('http://localhost:5000/api/stock/AAPL')
  .then(r => r.json())
  .then(d => console.log(d))
```

### Performance Profiling
1. DevTools → Performance tab
2. Click Record
3. Interact with the app
4. Stop recording
5. Analyze the flame chart

## 📚 Component Structure

```
App.jsx (Main)
├── Navigation (Tabs)
├── Dashboard
│   ├── Stock Selection
│   ├── Key Metrics
│   ├── Popular Stocks
│   └── Watchlist
├── StockAnalysis
│   ├── Price Chart
│   ├── Support/Resistance
│   ├── Moving Averages
│   ├── Technical Indicators
│   └── Model Metrics
├── TradingSimulation
│   ├── Settings
│   ├── Portfolio Status
│   ├── Trade History
│   └── Strategy Comparison
└── SignalGenerator
    ├── Current Signal
    ├── Price Predictions
    ├── Model Factors
    ├── Risk-Reward
    └── Signal History
```

## 🎨 Customizing Styles

### Color Scheme
Edit `src/index.css`:
```css
:root {
  --primary: #00d4ff;
  --success: #4caf50;
  --danger: #f44336;
}
```

### Component Styling
Each component has its own CSS file:
```
Dashboard.css
StockAnalysis.css
TradingSimulation.css
SignalGenerator.css
Navigation.css
```

## 🚀 Production Build

### Create Optimized Build
```bash
npm run build
```

### Output
```
dist/
├── index.html
├── assets/
│   ├── index-xxx.js
│   ├── index-xxx.css
│   └── ...
```

### Deploy
1. Copy `dist/` folder
2. Upload to hosting (Vercel, Netlify, etc.)
3. Configure domain
4. Test in production

## ⚡ Performance Tips

### Optimize Re-renders
```javascript
import { useMemo } from 'react'

const Component = ({ data }) => {
  const memo = useMemo(() => processData(data), [data])
  return <div>{memo}</div>
}
```

### Lazy Load Components
```javascript
import { lazy, Suspense } from 'react'

const Dashboard = lazy(() => import('./Dashboard'))

<Suspense fallback={<Loading />}>
  <Dashboard />
</Suspense>
```

## 🐛 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Blank page | Check index.html, verify root element exists |
| Styling not applied | Clear browser cache, check CSS imports |
| Components not updating | Check state management, verify useState |
| Slow performance | Use DevTools Profiler, optimize re-renders |
| Mobile layout broken | Check viewport meta tag, test media queries |

## 📖 File Reference

| File | Purpose |
|------|---------|
| `App.jsx` | Main app component and routing |
| `Dashboard.jsx` | Home page with stock overview |
| `StockAnalysis.jsx` | Technical analysis page |
| `TradingSimulation.jsx` | Trading simulator |
| `SignalGenerator.jsx` | AI signal generator |
| `Navigation.jsx` | Tab navigation |
| `App.css` | Global app styles |
| `index.css` | Global styles and variables |

## 🔗 Useful Links

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [CSS Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)
- [Flexbox Guide](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)

## 📞 Need Help?

1. Check the full README.md
2. Review component comments
3. Check browser console for errors
4. Test with sample data
5. Verify API connections

---

**Happy Coding! 🎉**
