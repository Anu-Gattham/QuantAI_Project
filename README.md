# QuantAI: Real-Time Stock Market Prediction & Algorithmic Trading Simulation

## 🎯 Project Overview

QuantAI is a comprehensive, production-ready web application for real-time stock market prediction and algorithmic trading simulation. This project demonstrates advanced AI/ML concepts through a fully functional trading platform with realistic market simulation, technical indicators, and AI-powered trading signals.

### ✨ Key Features

- **🤖 AI-Powered Predictions**: Rule-based AI algorithms with technical indicators (EMA, RSI, Volatility)
- **📊 Real-Time Market Simulation**: Live stock data streaming with customizable volatility levels
- **💹 Algorithmic Trading**: Virtual trading simulation with profit/loss tracking
- **📈 Professional Analytics**: Model performance metrics, training visualization, and feature importance
- **⚙️ Advanced Settings**: Customizable stock selection, volatility controls, and market crash simulation
- **🎨 Modern UI**: Dark theme design with responsive layout and professional styling
- **🔐 User Authentication**: Secure signup/signin system with local storage persistence

## 🚀 Technology Stack

### Frontend
- **React 19.2.0** - Modern React with hooks for state management
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework for styling
- **Recharts** - Advanced charting library for data visualization

### AI & Simulation
- **JavaScript-based AI**: Custom algorithms for technical analysis
- **Real-time Data Streaming**: setInterval-based market simulation
- **Rule-based Prediction System**: AI signals based on technical indicators
- **Local Storage**: Client-side data persistence

## 📁 Project Structure

```
QuantAI_Project/
├── src/
│   ├── Components/
│   │   ├── Dashboard.jsx          # Main trading dashboard
│   │   ├── TradingSimulation.jsx  # Virtual trading platform
│   │   ├── ModelAnalytics.jsx     # AI model analytics & metrics
│   │   ├── Settings.jsx           # Trading settings & configuration
│   │   ├── StockAnalysis.jsx      # Technical analysis charts
│   │   ├── SignalGenerator.jsx    # AI trading signals
│   │   ├── MarketOverview.jsx     # Market data overview
│   │   ├── PortfolioTracker.jsx   # Portfolio management
│   │   ├── NewsAndHeadlines.jsx   # Market news feed
│   │   ├── StockQuotes.jsx        # Stock price quotes
│   │   ├── Navigation.jsx         # Main navigation component
│   │   ├── AuthForm.jsx           # Authentication forms
│   │   ├── LandingPage.jsx        # Welcome/landing page
│   │   ├── Footer.jsx             # Application footer
│   │   └── useStockData.js        # Custom React hook for stock data
│   ├── Css/
│   │   ├── Dashboard.css
│   │   ├── TradingSimulation.css
│   │   ├── ModelAnalytics.css
│   │   ├── Settings.css
│   │   └── ... (other component styles)
│   ├── aiPredictions.js           # Core AI prediction algorithms
│   ├── App.jsx                    # Main application component
│   ├── App.css                    # Global styles with Tailwind
│   ├── main.jsx                   # Application entry point
│   └── index.css                  # Base styles
├── public/
│   └── ... (static assets)
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── README.md
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd QuantAI_Project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Navigate to `http://localhost:5173`
   - The application will automatically reload on code changes

### Build for Production

```bash
npm run build
npm run preview
```

## 🎮 How to Use

### 1. User Authentication
- **New Users**: Click "Sign Up" to create an account
- **Existing Users**: Click "Sign In" to access your account
- Authentication data is stored locally in your browser

### 2. Market Overview
- View real-time stock prices and market data
- Add stocks to your wishlist for quick access
- Monitor market trends and volatility

### 3. AI Dashboard
- Analyze individual stocks with technical indicators
- View AI-generated trading signals (BUY/SELL/HOLD)
- Monitor real-time price movements and predictions

### 4. Trading Simulation
- Start with virtual capital ($10,000 default)
- Execute trades based on AI signals
- Track portfolio performance and profit/loss
- View detailed trading history

### 5. Model Analytics
- Review AI model training performance
- Analyze prediction accuracy metrics
- View feature importance and model architecture
- Monitor confusion matrix and performance indicators

### 6. Settings Configuration
- **Stock Selection**: Choose from 15+ popular stocks
- **Volatility Control**: Adjust market volatility (Low/Medium/High/Extreme)
- **AI Sensitivity**: Configure prediction aggressiveness
- **Market Crash Simulation**: Enable/disable crash scenarios
- **Virtual Capital**: Set starting trading capital

## 🤖 AI Algorithms

### Technical Indicators
- **EMA (Exponential Moving Average)**: Trend identification
- **RSI (Relative Strength Index)**: Momentum analysis
- **Volatility**: Price fluctuation measurement

### Prediction Logic
- **Rule-based System**: Combines multiple indicators
- **Signal Generation**: BUY/SELL/HOLD recommendations
- **Confidence Scoring**: Prediction reliability metrics
- **Real-time Updates**: Continuous signal recalculation

### Trading Strategy
- **Risk Management**: Configurable risk per trade
- **Position Sizing**: Capital allocation based on risk tolerance
- **Stop-loss Logic**: Automatic loss prevention
- **Profit Taking**: Signal-based exit strategies

## 📊 Data Simulation

### Real-time Streaming
- **Update Frequency**: Configurable (500ms - 10s intervals)
- **Price Movements**: Realistic volatility-based changes
- **Volume Simulation**: Dynamic trading volume generation
- **Market Hours**: Simulated 9:30 AM - 4:00 PM EST

### Market Scenarios
- **Normal Market**: Standard volatility patterns
- **High Volatility**: Increased price swings
- **Market Crash**: Sudden price drops with recovery
- **Bull/Bear Markets**: Trend-based movements

## 🎨 UI/UX Design

### Design Principles
- **Dark Theme**: Professional trading platform aesthetic
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Intuitive Navigation**: Clear component hierarchy
- **Real-time Feedback**: Live data updates and status indicators

### Color Scheme
- **Primary**: Cyan (#00d4ff) for accents and highlights
- **Background**: Dark blue gradients (#0a0e27, #1a1f3a)
- **Text**: Light gray (#e0e0e0) for readability
- **Success**: Green for positive indicators
- **Warning**: Orange for caution signals
- **Error**: Red for negative indicators

## 🔧 Configuration Options

### Trading Settings
```javascript
{
  selectedStocks: ['AAPL', 'GOOGL', 'MSFT'], // Array of stock symbols
  volatilityLevel: 'medium', // 'low' | 'medium' | 'high' | 'extreme'
  marketCrashEnabled: false, // Enable crash simulation
  updateInterval: 2000, // Update frequency in milliseconds
  aiSensitivity: 'balanced', // 'conservative' | 'balanced' | 'aggressive'
  virtualCapital: 10000, // Starting capital amount
  riskTolerance: 'medium' // 'low' | 'medium' | 'high'
}
```

### AI Parameters
- **Sensitivity Multiplier**: Adjusts signal frequency
- **Confidence Threshold**: Minimum confidence for signals
- **Indicator Weights**: Relative importance of each indicator
- **Timeframe Analysis**: Historical data window size

## 📈 Performance Metrics

### Model Analytics
- **Training Loss**: Model learning progress
- **Prediction Accuracy**: Signal success rate
- **Feature Importance**: Indicator contribution weights
- **Confusion Matrix**: True/False positive/negative analysis

### Trading Performance
- **Win Rate**: Successful trade percentage
- **Profit/Loss Ratio**: Risk-adjusted returns
- **Sharpe Ratio**: Risk-adjusted performance measure
- **Maximum Drawdown**: Largest peak-to-trough decline

## 🚀 Deployment

### GitHub Pages Deployment
```bash
npm run deploy
```

### Manual Build
```bash
npm run build
# Deploy the 'dist' folder to your hosting service
```

## 🧪 Testing

### Manual Testing Checklist
- [ ] User authentication (signup/signin)
- [ ] Real-time data updates
- [ ] AI signal generation
- [ ] Trading simulation
- [ ] Settings persistence
- [ ] Responsive design
- [ ] Market crash simulation

### Performance Testing
- Memory usage with multiple stocks
- UI responsiveness during high-frequency updates
- Browser compatibility (Chrome, Firefox, Safari, Edge)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit changes (`git commit -am 'Add new feature'`)
4. Push to branch (`git push origin feature/new-feature`)
5. Create a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **React Team** for the excellent framework
- **Vite Team** for the fast build tool
- **Tailwind CSS** for the utility-first CSS framework
- **Recharts** for the charting library
- **Financial data concepts** from various trading platforms

## 📞 Support

For questions or issues, please create an issue in the repository or contact the development team.

---

**Note**: This is a frontend-only simulation for educational purposes. It does not connect to real financial APIs or execute actual trades. Always consult with financial professionals before making investment decisions.
   ```bash
   git clone https://github.com/yourusername/quantai-platform.git
   cd quantai-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:5173
   ```

### Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
QuantAI_Project/
├── public/
│   ├── logo.svg              # Application logo
│   ├── favicon.ico           # Favicon
│   ├── stock-chart.svg       # Sample chart image
│   └── background.svg        # Background pattern
├── src/
│   ├── Components/
│   │   ├── Dashboard.jsx     # Main dashboard with stock overview
│   │   ├── Dashboard.css     # Dashboard styling
│   │   ├── StockAnalysis.jsx # Technical analysis page
│   │   ├── StockAnalysis.css # Analysis styling
│   │   ├── TradingSimulation.jsx # Trading simulation engine
│   │   ├── TradingSimulation.css # Trading UI styling
│   │   ├── SignalGenerator.jsx # Trading signal generator
│   │   └── SignalGenerator.css # Signal styling
│   ├── App.jsx               # Main app component
│   ├── App.css               # App-wide styling
│   ├── index.css             # Global CSS variables
│   └── main.jsx              # React entry point
├── index.html                # HTML template
├── package.json              # Dependencies
├── vite.config.js            # Vite configuration
└── README.md                 # This file
```

## 🎮 Usage

### Dashboard
- View key stock metrics and popular stocks
- Search and add stocks to your watchlist
- Monitor real-time price changes

### Stock Analysis
- Comprehensive technical analysis
- Multiple indicators (RSI, MACD, Bollinger Bands)
- Model performance metrics

### Trading Simulation
- Simulate trading with virtual capital
- Test different strategies and risk levels
- View detailed trade history

### Signal Generator
- AI-generated trading signals
- Confidence scores and predictions
- Risk assessment

## 📊 Screenshots

### Main Dashboard
![Dashboard](public/stock-chart.svg)

### Trading Simulation
*Real-time trading simulation with portfolio tracking*

### Technical Analysis
*Advanced technical indicators and chart analysis*

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## ⚠️ Disclaimer

**Educational Purpose Only**

This platform is designed for educational and demonstration purposes only. It is not intended to provide financial advice, recommendations, or trading signals for real-world investment decisions.

- All data shown is simulated or for demonstration
- Not intended for actual trading or investment
- Always consult with qualified financial advisors
- Past performance does not guarantee future results

## 🙏 Acknowledgments

- Built with React and Vite
- Inspired by professional trading platforms
- Icons and design elements created with SVG

## 📞 Contact

**QuantAI Team**
- Project Link: [https://github.com/yourusername/quantai-platform](https://github.com/yourusername/quantai-platform)
- Email: quantai@example.com

---

⭐ **Star this repo** if you find it helpful!
