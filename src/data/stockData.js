// Stock data and market information for QuantAI
export const STOCK_DATA = {
  AAPL: {
    name: 'Apple Inc.',
    sector: 'Technology',
    price: 185.42,
    change: 2.45,
    changePercent: 1.34,
    volume: '52.3M',
    marketCap: '$2.8T',
    pe: 28.5,
    dividend: '0.24',
    high52Week: 199.62,
    low52Week: 126.45,
    description: 'Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and accessories worldwide.'
  },
  MSFT: {
    name: 'Microsoft Corporation',
    sector: 'Technology',
    price: 428.65,
    change: -1.23,
    changePercent: -0.29,
    volume: '23.1M',
    marketCap: '$3.2T',
    pe: 32.1,
    dividend: '3.00',
    high52Week: 468.35,
    low52Week: 309.45,
    description: 'Microsoft Corporation develops, licenses, and supports software, services, devices, and solutions worldwide.'
  },
  GOOGL: {
    name: 'Alphabet Inc.',
    sector: 'Technology',
    price: 142.80,
    change: 3.15,
    changePercent: 2.25,
    volume: '18.7M',
    marketCap: '$1.8T',
    pe: 25.8,
    dividend: '0.80',
    high52Week: 175.42,
    low52Week: 83.34,
    description: 'Alphabet Inc. provides online advertising services in the United States, Europe, the Middle East, Africa, the Asia-Pacific, Canada, and Latin America.'
  },
  AMZN: {
    name: 'Amazon.com Inc.',
    sector: 'Consumer Discretionary',
    price: 178.90,
    change: 0.85,
    changePercent: 0.48,
    volume: '31.2M',
    marketCap: '$1.9T',
    pe: 45.2,
    dividend: '0.00',
    high52Week: 201.20,
    low52Week: 118.35,
    description: 'Amazon.com, Inc. engages in the retail sale of consumer products and subscriptions in North America and internationally.'
  },
  NVDA: {
    name: 'NVIDIA Corporation',
    sector: 'Technology',
    price: 875.43,
    change: 5.67,
    changePercent: 0.65,
    volume: '45.8M',
    marketCap: '$2.2T',
    pe: 62.3,
    dividend: '0.16',
    high52Week: 974.21,
    low52Week: 108.13,
    description: 'NVIDIA Corporation operates as a computing company in the United States, Taiwan, China, Hong Kong, and internationally.'
  },
  TSLA: {
    name: 'Tesla Inc.',
    sector: 'Consumer Discretionary',
    price: 238.45,
    change: -2.34,
    changePercent: -0.97,
    volume: '67.4M',
    marketCap: '$756B',
    pe: 58.7,
    dividend: '0.00',
    high52Week: 299.29,
    low52Week: 138.80,
    description: 'Tesla, Inc. designs, develops, manufactures, leases, and sells electric vehicles, and energy generation and storage systems.'
  }
};

export const MARKET_INDICES = [
  {
    symbol: '^GSPC',
    name: 'S&P 500',
    price: 5089.21,
    change: 156.45,
    changePercent: 3.17,
    volume: '2.3B',
    type: 'Index',
    description: 'U.S. Large-Cap Equities Index'
  },
  {
    symbol: '^DJI',
    name: 'Dow Jones',
    price: 41012.84,
    change: 285.32,
    changePercent: 0.70,
    volume: '156M',
    type: 'Index',
    description: 'U.S. Blue Chip Index'
  },
  {
    symbol: '^NDX',
    name: 'Nasdaq-100',
    price: 21432.55,
    change: 856.21,
    changePercent: 4.16,
    volume: '890M',
    type: 'Index',
    description: 'Tech-Heavy Index'
  },
  {
    symbol: '^RUT',
    name: 'Russell 2000',
    price: 2156.34,
    change: -45.67,
    changePercent: -2.07,
    volume: '234M',
    type: 'Index',
    description: 'U.S. Small-Cap Index'
  }
];

export const NEWS_DATA = [
  {
    id: 1,
    title: 'Apple Reports Record Q1 Earnings, Beats Expectations',
    source: 'Reuters',
    time: '2 hours ago',
    category: 'Earnings',
    sentiment: 'positive',
    summary: 'Apple exceeded Wall Street estimates with strong iPhone sales and services revenue growth.',
    ticker: 'AAPL',
    relevantStocks: ['AAPL', 'MSFT']
  },
  {
    id: 2,
    title: 'Fed May Pause Interest Rate Hikes',
    source: 'Bloomberg',
    time: '3 hours ago',
    category: 'Economy',
    sentiment: 'positive',
    summary: 'Federal Reserve signals potential pause in rate hikes, citing inflation cooling measures.',
    relevantStocks: ['SPY', 'QQQ']
  },
  {
    id: 3,
    title: 'Tesla Faces Supply Chain Challenges',
    source: 'CNBC',
    time: '4 hours ago',
    category: 'Industry',
    sentiment: 'negative',
    summary: 'Tesla warns of potential production delays due to ongoing supply chain issues.',
    ticker: 'TSLA',
    relevantStocks: ['TSLA', 'F']
  },
  {
    id: 4,
    title: 'Microsoft Invests $10B in AI Development',
    source: 'Yahoo Finance',
    time: '5 hours ago',
    category: 'Technology',
    sentiment: 'positive',
    summary: 'Microsoft announces major investment in AI infrastructure and research initiatives.',
    ticker: 'MSFT',
    relevantStocks: ['MSFT', 'GOOGL']
  },
  {
    id: 5,
    title: 'NVIDIA Surpasses Market Expectations',
    source: 'MarketWatch',
    time: '6 hours ago',
    category: 'Earnings',
    sentiment: 'positive',
    summary: 'NVIDIA reports stronger-than-expected revenue driven by AI chip demand.',
    ticker: 'NVDA',
    relevantStocks: ['NVDA', 'AMD']
  }
];

export const TECHNICAL_INDICATORS = [
  { name: 'RSI', value: 62.5, status: 'Neutral', range: '0-100', description: 'Relative Strength Index' },
  { name: 'MACD', value: 2.34, status: 'Bullish', range: '...', description: 'Moving Average Convergence Divergence' },
  { name: 'Stochastic', value: 58.2, status: 'Overbought', range: '0-100', description: 'Stochastic Oscillator' },
  { name: 'CCI', value: 85.3, status: 'Strong', range: '...', description: 'Commodity Channel Index' },
  { name: 'Williams %R', value: -25.4, status: 'Neutral', range: '-100-0', description: 'Williams Percent Range' },
  { name: 'MFI', value: 71.2, status: 'Strong', range: '0-100', description: 'Money Flow Index' }
];

export const TRADING_SIGNALS = [
  {
    id: 1,
    type: 'BUY',
    ticker: 'AAPL',
    confidence: 87,
    price: 185.42,
    target: 195.00,
    stopLoss: 178.50,
    reason: 'Strong technical setup with RSI divergence'
  },
  {
    id: 2,
    type: 'SELL',
    ticker: 'TSLA',
    confidence: 72,
    price: 238.45,
    target: 220.00,
    stopLoss: 250.00,
    reason: 'Overbought conditions with bearish MACD crossover'
  },
  {
    id: 3,
    type: 'HOLD',
    ticker: 'NVDA',
    confidence: 65,
    price: 875.43,
    target: 920.00,
    stopLoss: 820.00,
    reason: 'Consolidation phase, waiting for breakout'
  }
];