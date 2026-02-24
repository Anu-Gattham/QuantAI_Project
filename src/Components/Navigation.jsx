import '../Css/Navigation.css'

function Navigation({ activeTab, onTabChange }) {
  const tabs = [
    { id: 'dashboard', label: '📊 Dashboard', icon: '📊' },
    { id: 'analysis', label: '📈 Analysis', icon: '📈' },
    { id: 'trading', label: '💹 Trading Sim', icon: '💹' },
    { id: 'signals', label: '⚡ Signals', icon: '⚡' }
  ]

  return (
    <nav className="navigation">
      <div className="nav-container">
        <ul className="nav-tabs">
          {tabs.map((tab) => (
            <li key={tab.id}>
              <button
                className={`nav-tab-button ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => onTabChange(tab.id)}
                title={tab.label}
              >
                {tab.icon} {tab.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export default Navigation
