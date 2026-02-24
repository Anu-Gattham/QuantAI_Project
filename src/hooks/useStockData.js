import { useState, useEffect, useCallback } from 'react';
import {
  calculateEMA,
  calculateRSI,
  calculateVolatility,
  detectMarketTrend,
  generateAIPrediction,
  generatePriceMovement,
  executeTrade,
  calculatePortfolioMetrics
} from '../utils/aiPredictions';

export const useStockData = (initialPrice = 185.42, volatilityLevel = 'medium') => {
  const [stockData, setStockData] = useState({
    currentPrice: initialPrice,
    ema: initialPrice,
    rsi: 50,
    volatility: 1,
    trend: 'neutral',
    prediction: {
      signal: 'HOLD',
      confidence: 0.75,
      predictedPrice: initialPrice,
      direction: 'NEUTRAL'
    },
    priceHistory: [initialPrice],
    ohlcData: [],
    isLoading: false
  });

  const [settings, setSettings] = useState({
    volatilityLevel,
    updateInterval: 2000,
    predictionSensitivity: 'medium'
  });

  // Update stock data
  const updateStockData = useCallback(() => {
    setStockData(prevData => {
      const volatilityMultiplier = {
        low: 0.5,
        medium: 1,
        high: 2
      }[settings.volatilityLevel] || 1;

      // Generate new price data
      const newOHLC = generatePriceMovement(
        prevData.currentPrice,
        volatilityMultiplier,
        prevData.trend
      );

      const newPriceHistory = [...prevData.priceHistory, newOHLC.close].slice(-100); // Keep last 100 points

      // Calculate indicators
      const newEMA = calculateEMA(newPriceHistory, 20);
      const newRSI = calculateRSI(newPriceHistory, 14);
      const newVolatility = calculateVolatility(newPriceHistory, 20);
      const newTrend = detectMarketTrend(newPriceHistory, 10, 20);

      // Generate AI prediction
      const newPrediction = generateAIPrediction(
        newOHLC.close,
        newRSI,
        newEMA,
        newVolatility,
        newTrend
      );

      return {
        ...prevData,
        currentPrice: newOHLC.close,
        ema: newEMA,
        rsi: newRSI,
        volatility: newVolatility,
        trend: newTrend,
        prediction: newPrediction,
        priceHistory: newPriceHistory,
        ohlcData: [...prevData.ohlcData, newOHLC].slice(-50) // Keep last 50 OHLC points
      };
    });
  }, [settings]);

  // Start real-time updates
  useEffect(() => {
    const interval = setInterval(updateStockData, settings.updateInterval);
    return () => clearInterval(interval);
  }, [updateStockData, settings.updateInterval]);

  // Update settings
  const updateSettings = useCallback((newSettings) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  }, []);

  return {
    stockData,
    settings,
    updateSettings,
    updateStockData
  };
};

export const useTradingSimulation = (initialCapital = 100000) => {
  const [portfolio, setPortfolio] = useState({
    capital: initialCapital,
    position: { quantity: 0, avgPrice: 0 },
    trades: [],
    isAutoTrading: false
  });

  // Load trades from localStorage on mount
  useEffect(() => {
    const savedTrades = localStorage.getItem('quantai_trades');
    if (savedTrades) {
      try {
        const trades = JSON.parse(savedTrades);
        setPortfolio(prev => ({ ...prev, trades }));
      } catch (error) {
        console.error('Error loading trades from localStorage:', error);
      }
    }
  }, []);

  // Save trades to localStorage whenever trades change
  useEffect(() => {
    localStorage.setItem('quantai_trades', JSON.stringify(portfolio.trades));
  }, [portfolio.trades]);

  const executeManualTrade = useCallback((type, price, quantity = null) => {
    setPortfolio(prev => {
      const trade = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        type,
        price,
        quantity: quantity || Math.floor(prev.capital * 0.1 / price),
        value: 0,
        pnl: 0
      };

      if (type === 'BUY' && prev.capital >= trade.quantity * price) {
        trade.value = trade.quantity * price;
        return {
          ...prev,
          capital: prev.capital - trade.value,
          position: {
            quantity: prev.position.quantity + trade.quantity,
            avgPrice: ((prev.position.avgPrice * prev.position.quantity) + (price * trade.quantity)) /
                      (prev.position.quantity + trade.quantity)
          },
          trades: [...prev.trades, trade]
        };
      } else if (type === 'SELL' && prev.position.quantity >= (quantity || prev.position.quantity)) {
        const sellQuantity = quantity || prev.position.quantity;
        trade.quantity = sellQuantity;
        trade.value = sellQuantity * price;
        trade.pnl = (price - prev.position.avgPrice) * sellQuantity;

        return {
          ...prev,
          capital: prev.capital + trade.value,
          position: sellQuantity === prev.position.quantity
            ? { quantity: 0, avgPrice: 0 }
            : {
                quantity: prev.position.quantity - sellQuantity,
                avgPrice: prev.position.avgPrice
              },
          trades: [...prev.trades, trade]
        };
      }

      return prev;
    });
  }, []);

  const executeAutoTrade = useCallback((signal, currentPrice) => {
    if (!portfolio.isAutoTrading) return;

    setPortfolio(prev => {
      const trade = executeTrade(
        signal,
        currentPrice,
        prev.position,
        prev.capital,
        0.02, // 2% stop loss
        0.05  // 5% take profit
      );

      if (!trade.type) return prev;

      let newCapital = prev.capital;
      let newPosition = { ...prev.position };

      if (trade.type === 'BUY') {
        newCapital -= trade.value;
        newPosition = {
          quantity: prev.position.quantity + trade.quantity,
          avgPrice: ((prev.position.avgPrice * prev.position.quantity) + (currentPrice * trade.quantity)) /
                    (prev.position.quantity + trade.quantity)
        };
      } else if (trade.type === 'SELL') {
        newCapital += trade.value;
        newPosition = trade.quantity === prev.position.quantity
          ? { quantity: 0, avgPrice: 0 }
          : {
              quantity: prev.position.quantity - trade.quantity,
              avgPrice: prev.position.avgPrice
            };
      }

      return {
        ...prev,
        capital: newCapital,
        position: newPosition,
        trades: [...prev.trades, { ...trade, id: Date.now() }]
      };
    });
  }, [portfolio.isAutoTrading]);

  const toggleAutoTrading = useCallback(() => {
    setPortfolio(prev => ({ ...prev, isAutoTrading: !prev.isAutoTrading }));
  }, []);

  const resetPortfolio = useCallback(() => {
    setPortfolio({
      capital: initialCapital,
      position: { quantity: 0, avgPrice: 0 },
      trades: [],
      isAutoTrading: false
    });
    localStorage.removeItem('quantai_trades');
  }, [initialCapital]);

  const metrics = calculatePortfolioMetrics(portfolio.trades, initialCapital);

  return {
    portfolio,
    metrics,
    executeManualTrade,
    executeAutoTrade,
    toggleAutoTrading,
    resetPortfolio
  };
};