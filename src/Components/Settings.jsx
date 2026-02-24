import React, { useState, useEffect } from 'react';
import '../Css/Settings.css';

const Settings = ({ onSettingsChange }) => {
  const [settings, setSettings] = useState({
    selectedStocks: ['AAPL', 'GOOGL', 'MSFT', 'TSLA', 'NVDA'],
    volatilityLevel: 'medium',
    marketCrashEnabled: false,
    updateInterval: 2000,
    aiSensitivity: 'balanced',
    virtualCapital: 10000,
    riskTolerance: 'medium'
  });

  const availableStocks = [
    { symbol: 'AAPL', name: 'Apple Inc.', sector: 'Technology' },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', sector: 'Technology' },
    { symbol: 'MSFT', name: 'Microsoft Corporation', sector: 'Technology' },
    { symbol: 'TSLA', name: 'Tesla Inc.', sector: 'Automotive' },
    { symbol: 'NVDA', name: 'NVIDIA Corporation', sector: 'Technology' },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', sector: 'E-commerce' },
    { symbol: 'META', name: 'Meta Platforms Inc.', sector: 'Technology' },
    { symbol: 'NFLX', name: 'Netflix Inc.', sector: 'Entertainment' },
    { symbol: 'AMD', name: 'Advanced Micro Devices', sector: 'Technology' },
    { symbol: 'INTC', name: 'Intel Corporation', sector: 'Technology' },
    { symbol: 'CRM', name: 'Salesforce Inc.', sector: 'Technology' },
    { symbol: 'ORCL', name: 'Oracle Corporation', sector: 'Technology' },
    { symbol: 'IBM', name: 'IBM Corporation', sector: 'Technology' },
    { symbol: 'UBER', name: 'Uber Technologies', sector: 'Transportation' },
    { symbol: 'LYFT', name: 'Lyft Inc.', sector: 'Transportation' }
  ];

  const handleStockToggle = (symbol) => {
    const newSelectedStocks = settings.selectedStocks.includes(symbol)
      ? settings.selectedStocks.filter(s => s !== symbol)
      : [...settings.selectedStocks, symbol];

    // Ensure at least one stock is selected
    if (newSelectedStocks.length > 0) {
      const newSettings = { ...settings, selectedStocks: newSelectedStocks };
      setSettings(newSettings);
      onSettingsChange(newSettings);
    }
  };

  const handleSettingChange = (key, value) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    onSettingsChange(newSettings);
  };

  const triggerMarketCrash = () => {
    // This will be handled by the parent component
    onSettingsChange({ ...settings, triggerCrash: true });
    // Reset the trigger after a short delay
    setTimeout(() => {
      onSettingsChange({ ...settings, triggerCrash: false });
    }, 100);
  };

  const resetToDefaults = () => {
    const defaultSettings = {
      selectedStocks: ['AAPL', 'GOOGL', 'MSFT', 'TSLA', 'NVDA'],
      volatilityLevel: 'medium',
      marketCrashEnabled: false,
      updateInterval: 2000,
      aiSensitivity: 'balanced',
      virtualCapital: 10000,
      riskTolerance: 'medium'
    };
    setSettings(defaultSettings);
    onSettingsChange(defaultSettings);
  };

  return (
    <div className="settings-container">
      <div className="settings-header">
        <h1>Trading Settings</h1>
        <p>Customize your QuantAI trading experience</p>
      </div>

      <div className="settings-grid">
        {/* Stock Selection */}
        <div className="settings-section">
          <h2>Stock Selection</h2>
          <p>Select the stocks you want to track and trade</p>
          <div className="stock-grid">
            {availableStocks.map(stock => (
              <div
                key={stock.symbol}
                className={`stock-card ${settings.selectedStocks.includes(stock.symbol) ? 'selected' : ''}`}
                onClick={() => handleStockToggle(stock.symbol)}
              >
                <div className="stock-symbol">{stock.symbol}</div>
                <div className="stock-name">{stock.name}</div>
                <div className="stock-sector">{stock.sector}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Market Simulation */}
        <div className="settings-section">
          <h2>Market Simulation</h2>
          <div className="setting-group">
            <label>Volatility Level</label>
            <select
              value={settings.volatilityLevel}
              onChange={(e) => handleSettingChange('volatilityLevel', e.target.value)}
            >
              <option value="low">Low (Stable Market)</option>
              <option value="medium">Medium (Normal Market)</option>
              <option value="high">High (Volatile Market)</option>
              <option value="extreme">Extreme (High Risk)</option>
            </select>
          </div>

          <div className="setting-group">
            <label>Update Interval (ms)</label>
            <input
              type="number"
              min="500"
              max="10000"
              step="500"
              value={settings.updateInterval}
              onChange={(e) => handleSettingChange('updateInterval', parseInt(e.target.value))}
            />
          </div>

          <div className="setting-group">
            <button
              className="crash-button"
              onClick={triggerMarketCrash}
              disabled={!settings.marketCrashEnabled}
            >
              Trigger Market Crash
            </button>
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={settings.marketCrashEnabled}
                onChange={(e) => handleSettingChange('marketCrashEnabled', e.target.checked)}
              />
              Enable Market Crash Simulation
            </label>
          </div>
        </div>

        {/* AI Configuration */}
        <div className="settings-section">
          <h2>AI Configuration</h2>
          <div className="setting-group">
            <label>AI Prediction Sensitivity</label>
            <select
              value={settings.aiSensitivity}
              onChange={(e) => handleSettingChange('aiSensitivity', e.target.value)}
            >
              <option value="conservative">Conservative (Fewer Signals)</option>
              <option value="balanced">Balanced (Standard)</option>
              <option value="aggressive">Aggressive (More Signals)</option>
            </select>
          </div>

          <div className="setting-group">
            <label>Risk Tolerance</label>
            <select
              value={settings.riskTolerance}
              onChange={(e) => handleSettingChange('riskTolerance', e.target.value)}
            >
              <option value="low">Low Risk</option>
              <option value="medium">Medium Risk</option>
              <option value="high">High Risk</option>
            </select>
          </div>
        </div>

        {/* Trading Configuration */}
        <div className="settings-section">
          <h2>Trading Configuration</h2>
          <div className="setting-group">
            <label>Virtual Capital ($)</label>
            <input
              type="number"
              min="1000"
              max="100000"
              step="1000"
              value={settings.virtualCapital}
              onChange={(e) => handleSettingChange('virtualCapital', parseInt(e.target.value))}
            />
          </div>

          <div className="reset-section">
            <button className="reset-button" onClick={resetToDefaults}>
              Reset to Defaults
            </button>
          </div>
        </div>
      </div>

      {/* Settings Summary */}
      <div className="settings-summary">
        <h3>Current Configuration</h3>
        <div className="summary-grid">
          <div className="summary-item">
            <span className="summary-label">Selected Stocks:</span>
            <span className="summary-value">{settings.selectedStocks.length}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Volatility:</span>
            <span className="summary-value">{settings.volatilityLevel}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Update Interval:</span>
            <span className="summary-value">{settings.updateInterval}ms</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">AI Sensitivity:</span>
            <span className="summary-value">{settings.aiSensitivity}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Virtual Capital:</span>
            <span className="summary-value">${settings.virtualCapital.toLocaleString()}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Risk Tolerance:</span>
            <span className="summary-value">{settings.riskTolerance}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;