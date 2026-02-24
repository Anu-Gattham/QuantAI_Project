// AI Prediction Algorithms for QuantAI Trading Platform

/**
 * Calculate Exponential Moving Average (EMA)
 * @param {number[]} prices - Array of price data
 * @param {number} period - Period for EMA calculation
 * @returns {number[]} Array of EMA values
 */
export const calculateEMA = (prices, period) => {
  if (prices.length < period) return [];

  const multiplier = 2 / (period + 1);
  const ema = [prices[0]]; // Start with first price

  for (let i = 1; i < prices.length; i++) {
    const currentEMA = (prices[i] * multiplier) + (ema[i - 1] * (1 - multiplier));
    ema.push(currentEMA);
  }

  return ema;
};

/**
 * Calculate Relative Strength Index (RSI)
 * @param {number[]} prices - Array of price data
 * @param {number} period - Period for RSI calculation (default 14)
 * @returns {number[]} Array of RSI values
 */
export const calculateRSI = (prices, period = 14) => {
  if (prices.length < period + 1) return [];

  const gains = [];
  const losses = [];

  // Calculate price changes
  for (let i = 1; i < prices.length; i++) {
    const change = prices[i] - prices[i - 1];
    gains.push(change > 0 ? change : 0);
    losses.push(change < 0 ? Math.abs(change) : 0);
  }

  const rsi = [];
  let avgGain = gains.slice(0, period).reduce((sum, gain) => sum + gain, 0) / period;
  let avgLoss = losses.slice(0, period).reduce((sum, loss) => sum + loss, 0) / period;

  // Calculate RSI for first period
  const rs = avgGain / avgLoss;
  rsi.push(100 - (100 / (1 + rs)));

  // Calculate RSI for remaining periods using Wilder's smoothing
  for (let i = period; i < gains.length; i++) {
    avgGain = (avgGain * (period - 1) + gains[i]) / period;
    avgLoss = (avgLoss * (period - 1) + losses[i]) / period;

    const rs = avgGain / avgLoss;
    rsi.push(100 - (100 / (1 + rs)));
  }

  return rsi;
};

/**
 * Calculate Volatility (Standard Deviation)
 * @param {number[]} prices - Array of price data
 * @param {number} period - Period for volatility calculation
 * @returns {number[]} Array of volatility values
 */
export const calculateVolatility = (prices, period) => {
  if (prices.length < period) return [];

  const volatility = [];

  for (let i = period - 1; i < prices.length; i++) {
    const slice = prices.slice(i - period + 1, i + 1);
    const mean = slice.reduce((sum, price) => sum + price, 0) / period;
    const variance = slice.reduce((sum, price) => sum + Math.pow(price - mean, 2), 0) / period;
    volatility.push(Math.sqrt(variance));
  }

  return volatility;
};

/**
 * Detect Market Trend
 * @param {number[]} prices - Array of price data
 * @returns {string} 'bullish', 'bearish', or 'sideways'
 */
export const detectMarketTrend = (prices) => {
  if (prices.length < 20) return 'sideways';

  const recent = prices.slice(-20);
  const older = prices.slice(-40, -20);

  if (!older.length) return 'sideways';

  const recentAvg = recent.reduce((sum, price) => sum + price, 0) / recent.length;
  const olderAvg = older.reduce((sum, price) => sum + price, 0) / older.length;

  const changePercent = ((recentAvg - olderAvg) / olderAvg) * 100;

  if (changePercent > 2) return 'bullish';
  if (changePercent < -2) return 'bearish';
  return 'sideways';
};

/**
 * Generate AI Prediction based on technical indicators
 * @param {object} stockData - Current stock data
 * @param {object} indicators - Technical indicators
 * @param {number} sensitivity - AI sensitivity multiplier (default 1)
 * @returns {object} Prediction result with signal, confidence, and reasoning
 */
export const generateAIPrediction = (stockData, indicators, sensitivity = 1) => {
  let score = 0;
  const reasons = [];

  // RSI Analysis (30-70 range is neutral)
  if (indicators.rsi !== undefined) {
    if (indicators.rsi < 30) {
      score += 2 * sensitivity; // Oversold - bullish signal
      reasons.push('RSI indicates oversold conditions');
    } else if (indicators.rsi > 70) {
      score -= 2 * sensitivity; // Overbought - bearish signal
      reasons.push('RSI indicates overbought conditions');
    } else {
      reasons.push('RSI in neutral range');
    }
  }

  // EMA Analysis (Golden Cross/Death Cross)
  if (indicators.ema12 !== undefined && indicators.ema26 !== undefined) {
    if (indicators.ema12 > indicators.ema26) {
      score += 1.5 * sensitivity; // Bullish trend
      reasons.push('EMA12 above EMA26 indicates bullish trend');
    } else {
      score -= 1.5 * sensitivity; // Bearish trend
      reasons.push('EMA12 below EMA26 indicates bearish trend');
    }
  }

  // Volatility Analysis
  if (indicators.volatility !== undefined) {
    const avgVolatility = 0.02; // Assume 2% average volatility
    if (indicators.volatility > avgVolatility * 1.5) {
      score -= 0.5 * sensitivity; // High volatility - caution
      reasons.push('High volatility detected');
    } else if (indicators.volatility < avgVolatility * 0.5) {
      score += 0.5 * sensitivity; // Low volatility - confidence
      reasons.push('Low volatility indicates stability');
    }
  }

  // MACD Analysis
  if (indicators.macd !== undefined) {
    if (indicators.macd > 0) {
      score += 1 * sensitivity;
      reasons.push('MACD positive indicates bullish momentum');
    } else {
      score -= 1 * sensitivity;
      reasons.push('MACD negative indicates bearish momentum');
    }
  }

  // Market Trend Analysis
  const trend = detectMarketTrend(stockData.history?.map(h => h.price) || []);
  if (trend === 'bullish') {
    score += 1 * sensitivity;
    reasons.push('Market trend is bullish');
  } else if (trend === 'bearish') {
    score -= 1 * sensitivity;
    reasons.push('Market trend is bearish');
  }

  // Determine signal based on score
  let signal, confidence;

  if (score >= 2 * sensitivity) {
    signal = 'BUY';
    confidence = Math.min(95, 50 + Math.abs(score) * 10);
  } else if (score <= -2 * sensitivity) {
    signal = 'SELL';
    confidence = Math.min(95, 50 + Math.abs(score) * 10);
  } else {
    signal = 'HOLD';
    confidence = Math.max(20, 50 - Math.abs(score) * 5);
  }

  return {
    signal,
    confidence: Math.round(confidence),
    score: Math.round(score * 100) / 100,
    reasons,
    timestamp: new Date().toISOString()
  };
};

/**
 * Execute a trade based on AI prediction
 * @param {object} stockData - Current stock data
 * @param {object} prediction - AI prediction result
 * @param {object} portfolio - Current portfolio state
 * @param {object} settings - Trading settings
 * @returns {object} Trade execution result
 */
export const executeTrade = (stockData, prediction, portfolio, settings) => {
  const { riskTolerance = 'medium', virtualCapital = 10000 } = settings;
  const riskMultiplier = { low: 0.5, medium: 1, high: 2 }[riskTolerance] || 1;

  let tradeAmount = 0;
  let shares = 0;
  let tradeType = 'HOLD';

  if (prediction.signal === 'BUY' && prediction.confidence > 60) {
    // Calculate position size based on risk
    const riskAmount = virtualCapital * 0.02 * riskMultiplier; // 2% risk per trade
    shares = Math.floor(riskAmount / stockData.price);
    tradeAmount = shares * stockData.price;
    tradeType = 'BUY';
  } else if (prediction.signal === 'SELL' && prediction.confidence > 60 && portfolio.shares > 0) {
    // Sell all shares if strong sell signal
    shares = portfolio.shares;
    tradeAmount = shares * stockData.price;
    tradeType = 'SELL';
  }

  return {
    type: tradeType,
    shares,
    price: stockData.price,
    amount: tradeAmount,
    timestamp: new Date().toISOString(),
    prediction: prediction.signal,
    confidence: prediction.confidence
  };
};

/**
 * Calculate technical indicators for a stock
 * @param {object} stockData - Stock data with history
 * @returns {object} Technical indicators
 */
export const calculateTechnicalIndicators = (stockData) => {
  if (!stockData.history || stockData.history.length < 20) {
    return {};
  }

  const prices = stockData.history.map(h => h.price);

  const ema12 = calculateEMA(prices, 12);
  const ema26 = calculateEMA(prices, 26);
  const rsi = calculateRSI(prices, 14);
  const volatility = calculateVolatility(prices, 20);

  return {
    ema12: ema12[ema12.length - 1],
    ema26: ema26[ema26.length - 1],
    rsi: rsi[rsi.length - 1],
    volatility: volatility[volatility.length - 1],
    macd: ema12[ema12.length - 1] - ema26[ema26.length - 1]
  };
};