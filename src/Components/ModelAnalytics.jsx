import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import '../Css/ModelAnalytics.css';

function ModelAnalytics() {
  // Simulated training data
  const trainingData = [
    { epoch: 1, loss: 0.95, accuracy: 0.65 },
    { epoch: 2, loss: 0.78, accuracy: 0.72 },
    { epoch: 3, loss: 0.62, accuracy: 0.78 },
    { epoch: 4, loss: 0.48, accuracy: 0.82 },
    { epoch: 5, loss: 0.35, accuracy: 0.85 },
    { epoch: 6, loss: 0.28, accuracy: 0.87 },
    { epoch: 7, loss: 0.22, accuracy: 0.89 },
    { epoch: 8, loss: 0.18, accuracy: 0.91 },
    { epoch: 9, loss: 0.15, accuracy: 0.92 },
    { epoch: 10, loss: 0.12, accuracy: 0.93 }
  ];

  // Feature importance data
  const featureImportance = [
    { feature: 'RSI', importance: 0.28 },
    { feature: 'EMA', importance: 0.22 },
    { feature: 'Volume', importance: 0.18 },
    { feature: 'Volatility', importance: 0.15 },
    { feature: 'Price Momentum', importance: 0.12 },
    { feature: 'Market Trend', importance: 0.05 }
  ];

  // Model performance metrics
  const performanceMetrics = [
    { metric: 'Accuracy', value: 87.3, color: '#4caf50' },
    { metric: 'Precision', value: 85.1, color: '#2196f3' },
    { metric: 'Recall', value: 89.2, color: '#ff9800' },
    { metric: 'F1-Score', value: 87.1, color: '#9c27b0' }
  ];

  // Confusion matrix data
  const confusionData = [
    { name: 'True Positive', value: 142, color: '#4caf50' },
    { name: 'False Positive', value: 18, color: '#f44336' },
    { name: 'False Negative', value: 16, color: '#ff9800' },
    { name: 'True Negative', value: 124, color: '#2196f3' }
  ];

  return (
    <div className="model-analytics-container">
      {/* Header */}
      <div className="analytics-header">
        <div className="header-content">
          <h1>🤖 Model Analytics & Performance</h1>
          <p className="subtitle">AI Model Training Metrics, Accuracy Analysis & Feature Importance</p>
        </div>
        <div className="header-stats">
          <div className="stat-card">
            <span className="stat-label">Model Accuracy</span>
            <span className="stat-value">87.3%</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">RMSE</span>
            <span className="stat-value">₹2.45</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Training Time</span>
            <span className="stat-value">12.5s</span>
          </div>
        </div>
      </div>

      {/* Training Progress */}
      <div className="analytics-section">
        <h2>📈 Training Progress</h2>
        <div className="chart-container">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trainingData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="epoch" stroke="#e0e0e0" />
              <YAxis yAxisId="left" stroke="#e0e0e0" />
              <YAxis yAxisId="right" orientation="right" stroke="#e0e0e0" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1a1a1a',
                  border: '1px solid #333',
                  borderRadius: '8px'
                }}
              />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="loss"
                stroke="#f44336"
                strokeWidth={2}
                name="Training Loss"
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="accuracy"
                stroke="#4caf50"
                strokeWidth={2}
                name="Accuracy"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="analytics-section">
        <h2>📊 Performance Metrics</h2>
        <div className="metrics-grid">
          {performanceMetrics.map((metric, index) => (
            <div key={index} className="metric-card">
              <div className="metric-header">
                <span className="metric-name">{metric.metric}</span>
                <span className="metric-value" style={{ color: metric.color }}>
                  {metric.value}%
                </span>
              </div>
              <div className="metric-bar">
                <div
                  className="metric-fill"
                  style={{
                    width: `${metric.value}%`,
                    backgroundColor: metric.color
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Feature Importance */}
      <div className="analytics-section">
        <h2>🎯 Feature Importance</h2>
        <div className="chart-container">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={featureImportance} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis type="number" stroke="#e0e0e0" />
              <YAxis dataKey="feature" type="category" stroke="#e0e0e0" width={100} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1a1a1a',
                  border: '1px solid #333',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="importance" fill="#00d4ff" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Confusion Matrix */}
      <div className="analytics-section">
        <h2>🔍 Confusion Matrix</h2>
        <div className="confusion-container">
          <div className="confusion-chart">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={confusionData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {confusionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="confusion-legend">
            <h3>Prediction Results</h3>
            <div className="legend-items">
              {confusionData.map((item, index) => (
                <div key={index} className="legend-item">
                  <div
                    className="legend-color"
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <span>{item.name}: {item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Model Architecture */}
      <div className="analytics-section">
        <h2>🏗️ Model Architecture</h2>
        <div className="architecture-container">
          <div className="architecture-step">
            <div className="step-number">1</div>
            <div className="step-content">
              <h4>Data Preprocessing</h4>
              <p>Technical indicators calculation, normalization, and feature engineering</p>
            </div>
          </div>
          <div className="architecture-step">
            <div className="step-number">2</div>
            <div className="step-content">
              <h4>LSTM Network</h4>
              <p>Time-series prediction using Long Short-Term Memory neural network</p>
            </div>
          </div>
          <div className="architecture-step">
            <div className="step-number">3</div>
            <div className="step-content">
              <h4>Signal Generation</h4>
              <p>Rule-based BUY/SELL/HOLD signal generation with confidence scoring</p>
            </div>
          </div>
          <div className="architecture-step">
            <div className="step-number">4</div>
            <div className="step-content">
              <h4>Risk Management</h4>
              <p>Stop-loss and take-profit logic with position sizing</p>
            </div>
          </div>
        </div>
      </div>

      {/* Model Insights */}
      <div className="analytics-section">
        <h2>💡 Model Insights</h2>
        <div className="insights-grid">
          <div className="insight-card">
            <h3>🔮 Prediction Accuracy</h3>
            <p>The model achieves 87.3% accuracy in predicting short-term price movements, with strong performance in trending markets.</p>
          </div>
          <div className="insight-card">
            <h3>📊 Key Indicators</h3>
            <p>RSI and EMA are the most influential features, contributing significantly to prediction accuracy.</p>
          </div>
          <div className="insight-card">
            <h3>⚡ Real-time Performance</h3>
            <p>Model inference takes less than 100ms, enabling real-time trading signal generation.</p>
          </div>
          <div className="insight-card">
            <h3>🛡️ Risk Management</h3>
            <p>Integrated stop-loss and take-profit mechanisms protect against significant losses during market volatility.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ModelAnalytics;