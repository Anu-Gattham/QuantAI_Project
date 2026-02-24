import { useState, useEffect, useCallback } from 'react';
import { generateAIPrediction, calculateEMA, calculateRSI, calculateVolatility } from '../aiPredictions';

const useStockData = (settings = {}) => {
  const [stockData, setStockData] = useState({});
  const [indicators, setIndicators] = useState({});
  const [predictions, setPredictions] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  const defaultSettings = {
    selectedStocks: settings?.selectedStocks || ['AAPL', 'GOOGL', 'MSFT', 'TSLA', 'NVDA'],
    volatilityLevel: settings?.volatilityLevel || 'medium',
    updateInterval: settings?.updateInterval || 2000,
    aiSensitivity: settings?.aiSensitivity || 'balanced'
  };

  const generateInitialData = useCallback((symbol) => {
    const basePrice = {
      'AAPL': 150,
      'GOOGL': 2800,
      'MSFT': 300,
      'TSLA': 250,
      'NVDA': 400,
      'AMZN': 3200,
      'META': 300,
      'NFLX': 400,
      'AMD': 120,
      'INTC': 45,
      'CRM': 250,
      'ORCL': 100,
      'IBM': 140,
      'UBER': 60,
      'LYFT': 15
    };

    const currentPrice = basePrice[symbol] || 100;
    const change = (Math.random() - 0.5) * 10;
    const changePercent = (change / currentPrice) * 100;

    return {
      symbol,
      price: currentPrice + change,
      change,
      changePercent,
      volume: Math.floor(Math.random() * 10000000) + 1000000,
      marketCap: currentPrice * 1000000000,
      pe: Math.random() * 50 + 10,
      dividend: (Math.random() * 5).toFixed(2),
      high52Week: currentPrice * 1.2,
      low52Week: currentPrice * 0.8,
      history: Array.from({ length: 50 }, (_, i) => ({
        time: i,
        price: currentPrice + (Math.random() - 0.5) * 50
      }))
    };
  }, []);

  const calculateIndicatorsFunc = useCallback((history) => {
    if (!history || history.length < 20) {
      return { ema12: 0, ema26: 0, rsi: 50, volatility: 0, macd: 0 };
    }

    const prices = history.map(h => h.price);
    const ema12 = calculateEMA(prices, 12);
    const ema26 = calculateEMA(prices, 26);
    const rsi = calculateRSI(prices, 14);
    const volatility = calculateVolatility(prices, 20);

    return {
      ema12: ema12?.[ema12.length - 1] || 0,
      ema26: ema26?.[ema26.length - 1] || 0,
      rsi: rsi?.[rsi.length - 1] || 50,
      volatility: volatility?.[volatility.length - 1] || 0,
      macd: (ema12?.[ema12.length - 1] || 0) - (ema26?.[ema26.length - 1] || 0)
    };
  }, []);

  const generatePredictionsFunc = useCallback((data, indics, sensitivity = 'balanced') => {
    const sensitivityMultiplier = {
      'conservative': 0.5,
      'balanced': 1,
      'aggressive': 1.5
    };

    const multiplier = sensitivityMultiplier[sensitivity] || 1;
    return generateAIPrediction(data, indics, multiplier);
  }, []);

  useEffect(() => {
    const newStockData = {};
    const newIndicators = {};
    const newPredictions = {};

    defaultSettings.selectedStocks.forEach(symbol => {
      const data = generateInitialData(symbol);
      newStockData[symbol] = data;
      const indics = calculateIndicatorsFunc(data.history);
      newIndicators[symbol] = indics;
      newPredictions[symbol] = generatePredictionsFunc(data, indics, defaultSettings.aiSensitivity);
    });

    setStockData(newStockData);
    setIndicators(newIndicators);
    setPredictions(newPredictions);
    setIsLoading(false);
  }, [generateInitialData, calculateIndicatorsFunc, generatePredictionsFunc, defaultSettings.aiSensitivity, defaultSettings.selectedStocks]);

  return { stockData, indicators, predictions, isLoading };
};

export default useStockData;
