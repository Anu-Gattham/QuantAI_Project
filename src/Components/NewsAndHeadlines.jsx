import React, { useState } from 'react';
import '../Css/NewsAndHeadlines.css';

export default function NewsAndHeadlines() {
  const [news, setNews] = useState([
    {
      id: 1,
      title: 'Apple Reports Record Q1 Earnings, Beats Expectations',
      source: 'Reuters',
      time: '2 hours ago',
      category: 'Earnings',
      sentiment: 'positive',
      image: '📱',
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
      image: '💰',
      summary: 'Federal Reserve signals potential pause in rate hikes, citing inflation cooling measures.',
      ticker: 'DXY',
      relevantStocks: ['SPY', 'QQQ']
    },
    {
      id: 3,
      title: 'Tesla Faces Supply Chain Challenges',
      source: 'CNBC',
      time: '4 hours ago',
      category: 'Industry',
      sentiment: 'negative',
      image: '🚗',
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
      image: '🤖',
      summary: 'Microsoft announces major investment in AI infrastructure and research initiatives.',
      ticker: 'MSFT',
      relevantStocks: ['MSFT', 'NVDA']
    },
    {
      id: 5,
      title: 'Oil Prices Jump on OPEC Production Cuts',
      source: 'MarketWatch',
      time: '6 hours ago',
      category: 'Commodities',
      sentiment: 'neutral',
      image: '⛽',
      summary: 'OPEC announces extended production cuts, pushing crude oil prices higher.',
      ticker: 'CL=F',
      relevantStocks: ['XLE', 'CVX']
    },
    {
      id: 6,
      title: 'Amazon Launches New Cloud Services',
      source: 'TechCrunch',
      time: '7 hours ago',
      category: 'Technology',
      sentiment: 'positive',
      image: '☁️',
      summary: 'Amazon Web Services introduces new data analytics platform for enterprises.',
      ticker: 'AMZN',
      relevantStocks: ['AMZN', 'GOOGL']
    }
  ]);

  const [filters, setFilters] = useState({
    category: 'All',
    sentiment: 'All',
    ticker: ''
  });

  const [selectedNews, setSelectedNews] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState(null);

  const categories = ['All', 'Earnings', 'Economy', 'Industry', 'Technology', 'Commodities'];
  const sentiments = ['All', 'positive', 'negative', 'neutral'];

  const trendingTopics = [
    {
      id: 1,
      name: 'AI & Technology',
      description: 'Latest developments in artificial intelligence and tech innovations',
      articles: 24,
      trending: true,
      relatedStocks: ['NVDA', 'MSFT', 'GOOGL', 'AMZN'],
      news: [
        'Microsoft Invests $10B in AI Development',
        'NVIDIA Reports Record AI Chip Sales',
        'Google Unveils New AI Language Model'
      ]
    },
    {
      id: 2,
      name: 'Fed Policy',
      description: 'Federal Reserve monetary policy and interest rate decisions',
      articles: 18,
      trending: true,
      relatedStocks: ['SPY', 'QQQ', 'DXY'],
      news: [
        'Fed May Pause Interest Rate Hikes',
        'Fed Chair Comments on Inflation',
        'Interest Rate Decision Expected Next Week'
      ]
    },
    {
      id: 3,
      name: 'Earnings Season',
      description: 'Quarterly earnings reports and financial results',
      articles: 32,
      trending: true,
      relatedStocks: ['AAPL', 'TSLA', 'META'],
      news: [
        'Apple Reports Record Q1 Earnings',
        'Tesla Beats Earnings Expectations',
        'Meta Platforms Surpasses Revenue Forecasts'
      ]
    },
    {
      id: 4,
      name: 'Crypto Markets',
      description: 'Cryptocurrency trends and blockchain developments',
      articles: 15,
      trending: false,
      relatedStocks: ['COIN', 'MSTR', 'SQ'],
      news: [
        'Bitcoin Reaches New All-Time High',
        'Ethereum 2.0 Upgrade Progress',
        'Crypto Regulations Under Review'
      ]
    },
    {
      id: 5,
      name: 'Energy Crisis',
      description: 'Oil prices, energy markets, and supply chain issues',
      articles: 12,
      trending: false,
      relatedStocks: ['XLE', 'CVX', 'XOM'],
      news: [
        'Oil Prices Jump on OPEC Production Cuts',
        'Renewable Energy Investments Surge',
        'Energy Sector Faces Supply Challenges'
      ]
    },
    {
      id: 6,
      name: 'Healthcare',
      description: 'Healthcare industry news and pharmaceutical developments',
      articles: 9,
      trending: false,
      relatedStocks: ['JNJ', 'PFE', 'UNH'],
      news: [
        'New Drug Approvals Boost Pharma Stocks',
        'Healthcare Mergers and Acquisitions',
        'Biotech Innovation Pipeline Updates'
      ]
    }
  ];

  const filteredNews = news.filter(item => {
    const categoryMatch = filters.category === 'All' || item.category === filters.category;
    const sentimentMatch = filters.sentiment === 'All' || item.sentiment === filters.sentiment;
    const tickerMatch = filters.ticker === '' || item.relevantStocks.some(t => t.includes(filters.ticker.toUpperCase()));
    return categoryMatch && sentimentMatch && tickerMatch;
  });

  const getSentimentIcon = (sentiment) => {
    switch(sentiment) {
      case 'positive': return '📈';
      case 'negative': return '📉';
      case 'neutral': return '➡️';
      default: return '●';
    }
  };

  return (
    <div className="news-container">
      {/* Header */}
      <div className="news-header">
        <div className="header-content">
          <h1>📰 Market News & Headlines</h1>
          <p className="subtitle">Stay updated with latest market news and trends</p>
        </div>
        <div className="header-stats">
          <div className="stat-item">
            <span className="label">Stories Today</span>
            <span className="value">{news.length}</span>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-section">
        <div className="filter-group">
          <label>Category</label>
          <div className="filter-buttons">
            {categories.map(cat => (
              <button
                key={cat}
                className={`filter-btn ${filters.category === cat ? 'active' : ''}`}
                onClick={() => setFilters({ ...filters, category: cat })}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <label>Sentiment</label>
          <div className="filter-buttons">
            {sentiments.map(sent => (
              <button
                key={sent}
                className={`filter-btn ${filters.sentiment === sent ? 'active' : ''}`}
                onClick={() => setFilters({ ...filters, sentiment: sent })}
              >
                {getSentimentIcon(sent)} {sent}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <label>Filter by Ticker</label>
          <input
            type="text"
            placeholder="Enter stock ticker (e.g., AAPL)"
            value={filters.ticker}
            onChange={(e) => setFilters({ ...filters, ticker: e.target.value })}
            className="ticker-input"
          />
        </div>
      </div>

      {/* News Feed */}
      <div className="news-feed">
        {filteredNews.length === 0 ? (
          <div className="no-news">
            <p>No news matching your filters. Try adjusting your selection.</p>
          </div>
        ) : (
          filteredNews.map(item => (
            <div
              key={item.id}
              className={`news-card ${item.sentiment}`}
              onClick={() => setSelectedNews(item)}
            >
              <div className="news-image">{item.image}</div>

              <div className="news-content">
                <div className="news-meta">
                  <span className="category">{item.category}</span>
                  <span className="time">{item.time}</span>
                  <span className="source">{item.source}</span>
                </div>

                <h3 className="news-title">{item.title}</h3>

                <p className="news-summary">{item.summary}</p>

                <div className="news-footer">
                  <div className="relevant-tickers">
                    {item.relevantStocks.map(stock => (
                      <span key={stock} className="ticker-badge">{stock}</span>
                    ))}
                  </div>
                  <span className="sentiment-badge">{getSentimentIcon(item.sentiment)} {item.sentiment}</span>
                </div>
              </div>

              <div className="news-arrow">→</div>
            </div>
          ))
        )}
      </div>

      {/* News Detail Modal */}
      {selectedNews && (
        <div className="news-detail-modal">
          <div className="modal-overlay" onClick={() => setSelectedNews(null)}></div>
          <div className="modal-content">
            <button className="close-btn" onClick={() => setSelectedNews(null)}>✕</button>

            <div className="detail-header">
              <span className="detail-image">{selectedNews.image}</span>
              <div className="detail-meta">
                <span className="category">{selectedNews.category}</span>
                <span className="source">{selectedNews.source}</span>
                <span className="time">{selectedNews.time}</span>
              </div>
            </div>

            <h2 className="detail-title">{selectedNews.title}</h2>

            <p className="detail-summary">{selectedNews.summary}</p>

            <div className="detail-body">
              <p>
                This news story provides important market insights relevant to investors and traders. 
                The developments outlined may impact trading strategies and portfolio decisions.
              </p>
              <p>
                Consider how this news relates to your current holdings and investment goals. 
                For stocks mentioned ({selectedNews.relevantStocks.join(', ')}), review technical 
                analysis and market sentiment before making any investment decisions.
              </p>
            </div>

            <div className="detail-footer">
              <div className="stocks-section">
                <h4>Related Stocks</h4>
                <div className="related-stocks">
                  {selectedNews.relevantStocks.map(stock => (
                    <div key={stock} className="stock-item">
                      <span className="stock-symbol">{stock}</span>
                      <span className="stock-impact">
                        {selectedNews.sentiment === 'positive' ? '📈' : selectedNews.sentiment === 'negative' ? '📉' : '➡️'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="action-buttons">
                <button className="btn btn-primary">Add Alert</button>
                <button className="btn btn-secondary">View Related Stocks</button>
                <button className="btn btn-success">Share Story</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Trending Topics */}
      <div className="trending-section">
        <h2>🔥 Trending Topics</h2>
        <div className="trending-grid">
          {trendingTopics.map((topic) => (
            <div
              key={topic.id}
              className={`trending-topic ${topic.trending ? 'hot' : ''}`}
              onClick={() => setSelectedTopic(topic)}
            >
              <span className="topic-badge">{topic.id}</span>
              <p>{topic.name}</p>
              <span className="article-count">{topic.articles} articles</span>
              {topic.trending && <span className="trending-indicator">🔥</span>}
            </div>
          ))}
        </div>
      </div>

      {/* Topic Detail Modal */}
      {selectedTopic && (
        <div className="topic-detail-modal">
          <div className="modal-overlay" onClick={() => setSelectedTopic(null)}></div>
          <div className="modal-content topic-modal">
            <button className="close-btn" onClick={() => setSelectedTopic(null)}>✕</button>

            <div className="topic-header">
              <h2>{selectedTopic.name}</h2>
              <p className="topic-description">{selectedTopic.description}</p>
              <div className="topic-stats">
                <span className="stat-item">
                  <span className="label">Articles</span>
                  <span className="value">{selectedTopic.articles}</span>
                </span>
                {selectedTopic.trending && (
                  <span className="trending-badge">🔥 Trending</span>
                )}
              </div>
            </div>

            <div className="topic-content">
              <div className="related-stocks-section">
                <h3>Related Stocks</h3>
                <div className="related-stocks">
                  {selectedTopic.relatedStocks.map(stock => (
                    <span key={stock} className="stock-badge">{stock}</span>
                  ))}
                </div>
              </div>

              <div className="latest-news-section">
                <h3>Latest News in {selectedTopic.name}</h3>
                <div className="topic-news-list">
                  {selectedTopic.news.map((newsItem, idx) => (
                    <div key={idx} className="topic-news-item">
                      <span className="news-bullet">•</span>
                      <span className="news-text">{newsItem}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="topic-insights">
                <h3>Market Insights</h3>
                <div className="insights-grid">
                  <div className="insight-card">
                    <h4>📈 Market Sentiment</h4>
                    <p>Overall positive momentum in {selectedTopic.name.toLowerCase()} sector</p>
                  </div>
                  <div className="insight-card">
                    <h4>🎯 Key Drivers</h4>
                    <p>Technology adoption and regulatory developments shaping the market</p>
                  </div>
                  <div className="insight-card">
                    <h4>⚡ Trading Volume</h4>
                    <p>Above average trading activity observed in related securities</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="topic-actions">
              <button className="btn btn-primary">Follow Topic</button>
              <button className="btn btn-secondary">Set Alert</button>
              <button className="btn btn-success">View All Articles</button>
            </div>
          </div>
        </div>
      )}

      {/* Breaking News Alert */}
      <div className="breaking-news-banner">
        <span className="breaking-label">🚨 BREAKING</span>
        <p>Market hits all-time high as tech stocks surge on positive economic data</p>
      </div>
    </div>
  );
}
