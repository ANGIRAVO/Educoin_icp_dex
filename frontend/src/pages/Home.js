import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = ({ isAuthenticated, balance, transactionHistory }) => {
  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Welcome to <span className="gradient-text">EduCoin</span>
          </h1>
          <p className="hero-subtitle">
            Learn blockchain technology through hands-on experience with our educational cryptocurrency
          </p>
          <div className="hero-stats">
            <div className="stat-card">
              <div className="stat-icon">💰</div>
              <div className="stat-info">
                <h3>{balance || '1000'}</h3>
                <p>EDU Tokens</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">📊</div>
              <div className="stat-info">
                <h3>{transactionHistory?.length || '0'}</h3>
                <p>Transactions</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🔐</div>
              <div className="stat-info">
                <h3>{isAuthenticated ? 'Connected' : 'Demo'}</h3>
                <p>Mode</p>
              </div>
            </div>
          </div>
          <div className="hero-actions">
            <Link to="/wallet" className="cta-button primary">
              <span className="btn-icon">💰</span>
              View Wallet
            </Link>
            <Link to="/transfer" className="cta-button secondary">
              <span className="btn-icon">💸</span>
              Send Tokens
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="floating-coins">
            <div className="floating-coin coin-1">₿</div>
            <div className="floating-coin coin-2">Ξ</div>
            <div className="floating-coin coin-3">₿</div>
            <div className="floating-coin coin-4">Ξ</div>
            <div className="floating-coin coin-5">₿</div>
          </div>
        </div>
      </div>

      <div className="features-section">
        <div className="section-header">
          <h2>Platform Features</h2>
          <p>Everything you need to learn about blockchain and cryptocurrency</p>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🎓</div>
            <h3>Educational Focus</h3>
            <p>Learn blockchain concepts through practical, hands-on experience with real transactions</p>
            <Link to="/about" className="feature-link">Learn More →</Link>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔐</div>
            <h3>ICP Integration</h3>
            <p>Connect with Internet Identity for secure, decentralized authentication on the IC blockchain</p>
            <div className="feature-link">Secure & Decentralized</div>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💸</div>
            <h3>Token Transfers</h3>
            <p>Send and receive EDU tokens with real-time updates and transaction history tracking</p>
            <Link to="/transfer" className="feature-link">Try Transfer →</Link>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🏭</div>
            <h3>Token Minting</h3>
            <p>Experience the token creation process with our educational minting functionality</p>
            <Link to="/wallet" className="feature-link">Mint Tokens →</Link>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🌐</div>
            <h3>User Explorer</h3>
            <p>Explore user balances and network activity to understand blockchain transparency</p>
            <Link to="/explorer" className="feature-link">Explore →</Link>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎮</div>
            <h3>Demo Mode</h3>
            <p>Try all features without blockchain connection - perfect for learning and testing</p>
            <div className="feature-link">Always Available</div>
          </div>
        </div>
      </div>

      <div className="getting-started-section">
        <div className="section-header">
          <h2>Getting Started</h2>
          <p>Follow these simple steps to begin your blockchain learning journey</p>
        </div>
        <div className="steps-container">
          <div className="step">
            <div className="step-number">1</div>
            <div className="step-content">
              <h3>Explore in Demo Mode</h3>
              <p>Start by exploring all features in demo mode to get familiar with the platform</p>
            </div>
          </div>
          <div className="step-arrow">→</div>
          <div className="step">
            <div className="step-number">2</div>
            <div className="step-content">
              <h3>Connect Internet Identity</h3>
              <p>Connect your Internet Identity to experience real blockchain interactions</p>
            </div>
          </div>
          <div className="step-arrow">→</div>
          <div className="step">
            <div className="step-number">3</div>
            <div className="step-content">
              <h3>Start Learning</h3>
              <p>Transfer tokens, explore the network, and understand blockchain fundamentals</p>
            </div>
          </div>
        </div>
      </div>

      {transactionHistory && transactionHistory.length > 0 && (
        <div className="recent-activity-section">
          <div className="section-header">
            <h2>Recent Activity</h2>
            <p>Your latest transactions</p>
          </div>
          <div className="activity-list">
            {transactionHistory.slice(0, 3).map(tx => (
              <div key={tx.id} className="activity-item">
                <div className="activity-icon">
                  {tx.type === 'transfer' ? '💸' : '🏭'}
                </div>
                <div className="activity-details">
                  <h4>
                    {tx.type === 'transfer' 
                      ? `Sent ${tx.amount} EDU to ${tx.to.slice(0, 8)}...`
                      : `Minted ${tx.amount} EDU tokens`
                    }
                  </h4>
                  <p>{tx.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
          <Link to="/wallet" className="view-all-link">
            View All Transactions →
          </Link>
        </div>
      )}
    </div>
  );
};

export default Home;
