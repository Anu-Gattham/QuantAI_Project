// AI Prediction and Technical Indicators Utilities

// Calculate Exponential Moving Average (EMA)
export const calculateEMA = (prices, period) => {
  if (prices.length < period) return prices[prices.length - 1] || 0;

  const multiplier = 2 / (period + 1);
  let ema = prices.slice(0, period).reduce((sum, price) => sum + price, 0) / period;

  for (let i = period; i < prices.length; i++) {
    ema = (prices[i] - ema) * multiplier + ema;
  }

  return ema;
};

// Calculate Relative Strength Index (RSI)
export const calculateRSI = (prices, period = 14) => {
  if (prices.length < period + 1) return 50;

  const gains = [];
  const losses = [];

  for (let i = 1; i < prices.length; i++) {
    const change = prices[i] - prices[i - 1];
    gains.push(change > 0 ? change : 0);
    losses.push(change < 0 ? Math.abs(change) : 0);
  }

  let avgGain = gains.slice(0, period).reduce((sum, gain) => sum + gain, 0) / period;
  let avgLoss = losses.slice(0, period).reduce((sum, loss) => sum + loss, 0) / period;

  for (let i = period; i < gains.length; i++) {
    avgGain = (avgGain * (period - 1) + gains[i]) / period;
    avgLoss = (avgLoss * (period - 1) + losses[i]) / period;
  }

  const rs = avgGain / avgLoss;
  const rsi = 100 - (100 / (1 + rs));

  return rsi;
};

// Calculate Volatility (Standard Deviation)
export const calculateVolatility = (prices, period = 20) => {
  if (prices.length < period) return 0;

  const recentPrices = prices.slice(-period);
  const mean = recentPrices.reduce((sum, price) => sum + price, 0) / period;

  const squaredDiffs = recentPrices.map(price => Math.pow(price - mean, 2));
  const variance = squaredDiffs.reduce((sum, diff) => sum + diff, 0) / period;

  return Math.sqrt(variance);
};

// Detect Market Trend
export const detectMarketTrend = (prices, shortPeriod = 10, longPeriod = 20) => {
  if (prices.length < longPeriod) return 'neutral';

  const shortEMA = calculateEMA(prices, shortPeriod);
  const longEMA = calculateEMA(prices, longPeriod);

  if (shortEMA > longEMA * 1.005) return 'bullish';
  if (shortEMA < longEMA * 0.995) return 'bearish';
  return 'neutral';
};

// AI Prediction Simulation (Rule-based)
export const generateAIPrediction = (currentPrice, rsi, ema, volatility, trend) => {
  let signal = 'HOLD';
  let confidence = 0.75;
  let predictedPrice = currentPrice;

  // RSI-based signals
  if (rsi < 30) {
    signal = 'BUY';
    confidence = 0.85 + Math.random() * 0.1; // 85-95%
    predictedPrice = currentPrice * (1 + (0.02 + Math.random() * 0.03)); // 2-5% up
  } else if (rsi > 70) {
    signal = 'SELL';
    confidence = 0.80 + Math.random() * 0.1; // 80-90%
    predictedPrice = currentPrice * (1 - (0.015 + Math.random() * 0.025)); // 1.5-4% down
  } else {
    // Trend and EMA based
    if (trend === 'bullish' && currentPrice > ema) {
      signal = 'BUY';
      confidence = 0.75 + Math.random() * 0.15; // 75-90%
      predictedPrice = currentPrice * (1 + (0.01 + Math.random() * 0.02));
    } else if (trend === 'bearish' && currentPrice < ema) {
      signal = 'SELL';
      confidence = 0.70 + Math.random() * 0.15; // 70-85%
      predictedPrice = currentPrice * (1 - (0.01 + Math.random() * 0.02));
    }
  }

  // Adjust confidence based on volatility
  if (volatility > 2) {
    confidence *= 0.9; // Reduce confidence in high volatility
  }

  return {
    signal,
    confidence: Math.round(confidence * 100) / 100,
    predictedPrice: Math.round(predictedPrice * 100) / 100,
    direction: predictedPrice > currentPrice ? 'UP' : predictedPrice < currentPrice ? 'DOWN' : 'NEUTRAL'
  };
};

// Generate simulated stock price movement
export const generatePriceMovement = (currentPrice, volatility = 1, trend = 'neutral') => {
  const baseChange = (Math.random() - 0.5) * 0.02 * volatility; // ±2% base movement
  let trendModifier = 0;

  switch (trend) {
    case 'bullish':
      trendModifier = 0.005; // Slight upward bias
      break;
    case 'bearish':
      trendModifier = -0.005; // Slight downward bias
      break;
    default:
      trendModifier = 0;
  }

  const totalChange = baseChange + trendModifier;
  const newPrice = currentPrice * (1 + totalChange);

  // Generate OHLC data
  const open = currentPrice;
  const close = newPrice;
  const high = Math.max(open, close) * (1 + Math.random() * 0.01);
  const low = Math.min(open, close) * (1 - Math.random() * 0.01);
  const volume = Math.floor(100000 + Math.random() * 900000);

  return {
    open: Math.round(open * 100) / 100,
    high: Math.round(high * 100) / 100,
    low: Math.round(low * 100) / 100,
    close: Math.round(close * 100) / 100,
    volume,
    timestamp: new Date().toISOString()
  };
};

// Trading Logic
export const executeTrade = (signal, currentPrice, position, capital, stopLoss = 0.02, takeProfit = 0.05) => {
  const trade = {
    timestamp: new Date().toISOString(),
    type: null,
    price: currentPrice,
    quantity: 0,
    value: 0,
    pnl: 0
  };

  if (signal === 'BUY' && position.quantity === 0) {
    // Buy signal and no position
    const maxQuantity = Math.floor(capital * 0.1 / currentPrice); // Use 10% of capital
    trade.type = 'BUY';
    trade.quantity = maxQuantity;
    trade.value = maxQuantity * currentPrice;
  } else if (signal === 'SELL' && position.quantity > 0) {
    // Sell signal and have position
    trade.type = 'SELL';
    trade.quantity = position.quantity;
    trade.value = position.quantity * currentPrice;
    trade.pnl = (currentPrice - position.avgPrice) * position.quantity;
  } else if (position.quantity > 0) {
    // Check stop loss and take profit
    const pnlPercent = (currentPrice - position.avgPrice) / position.avgPrice;

    if (pnlPercent <= -stopLoss) {
      // Stop loss triggered
      trade.type = 'SELL';
      trade.quantity = position.quantity;
      trade.value = position.quantity * currentPrice;
      trade.pnl = (currentPrice - position.avgPrice) * position.quantity;
      trade.reason = 'STOP_LOSS';
    } else if (pnlPercent >= takeProfit) {
      // Take profit triggered
      trade.type = 'SELL';
      trade.quantity = position.quantity;
      trade.value = position.quantity * currentPrice;
      trade.pnl = (currentPrice - position.avgPrice) * position.quantity;
      trade.reason = 'TAKE_PROFIT';
    }
  }

  return trade;
};

// Calculate portfolio metrics
export const calculatePortfolioMetrics = (trades, initialCapital) => {
  let capital = initialCapital;
  let winningTrades = 0;
  let totalTrades = 0;
  let totalPnL = 0;

  trades.forEach(trade => {
    if (trade.type === 'BUY') {
      capital -= trade.value;
    } else if (trade.type === 'SELL') {
      capital += trade.value;
      totalPnL += trade.pnl;
      totalTrades++;
      if (trade.pnl > 0) winningTrades++;
    }
  });

  const winRate = totalTrades > 0 ? (winningTrades / totalTrades) * 100 : 0;
  const totalReturn = ((capital - initialCapital) / initialCapital) * 100;

  return {
    currentCapital: Math.round(capital * 100) / 100,
    totalPnL: Math.round(totalPnL * 100) / 100,
    winRate: Math.round(winRate * 100) / 100,
    totalReturn: Math.round(totalReturn * 100) / 100,
    totalTrades
  };
};