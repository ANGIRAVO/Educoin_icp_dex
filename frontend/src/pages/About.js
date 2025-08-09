import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="about-container">
        <div className="about-header">
          <h1>📚 About EduCoin</h1>
          <p>Learn about blockchain technology through our educational cryptocurrency platform</p>
        </div>

        <div className="about-content">
          <section className="mission-section">
            <h2>🎯 Our Mission</h2>
            <p>
              EduCoin is designed to provide hands-on learning experience with blockchain technology. 
              We believe the best way to understand cryptocurrency and decentralized systems is through 
              practical interaction with real blockchain features.
            </p>
          </section>

          <section className="features-section">
            <h2>✨ Key Features</h2>
            <div className="features-grid">
              <div className="feature">
                <h3>🎓 Educational Focus</h3>
                <p>Every feature is designed with learning in mind, providing clear explanations and guidance.</p>
              </div>
              <div className="feature">
                <h3>🔐 Internet Computer Integration</h3>
                <p>Built on the Internet Computer Protocol with secure Internet Identity authentication.</p>
              </div>
              <div className="feature">
                <h3>🎮 Demo Mode</h3>
                <p>Try all features without needing blockchain connection - perfect for beginners.</p>
              </div>
              <div className="feature">
                <h3>💸 Real Transactions</h3>
                <p>Experience actual token transfers and minting on the blockchain.</p>
              </div>
            </div>
          </section>

          <section className="technology-section">
            <h2>🛠️ Technology Stack</h2>
            <div className="tech-grid">
              <div className="tech-item">
                <h4>Frontend</h4>
                <ul>
                  <li>React.js</li>
                  <li>CSS3</li>
                  <li>React Router</li>
                </ul>
              </div>
              <div className="tech-item">
                <h4>Blockchain</h4>
                <ul>
                  <li>Internet Computer Protocol</li>
                  <li>Internet Identity</li>
                  <li>DFINITY Agent</li>
                </ul>
              </div>
              <div className="tech-item">
                <h4>Development</h4>
                <ul>
                  <li>DFX SDK</li>
                  <li>Candid Interface</li>
                  <li>Principal Authentication</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="learning-section">
            <h2>📖 What You'll Learn</h2>
            <div className="learning-topics">
              <div className="topic">
                <h4>Wallet Management</h4>
                <p>Understanding how cryptocurrency wallets work, including public/private keys and balance tracking.</p>
              </div>
              <div className="topic">
                <h4>Token Transfers</h4>
                <p>Learn how blockchain transactions work, including validation, fees, and confirmation processes.</p>
              </div>
              <div className="topic">
                <h4>Network Exploration</h4>
                <p>Discover blockchain transparency by exploring user balances and transaction history.</p>
              </div>
              <div className="topic">
                <h4>Decentralized Identity</h4>
                <p>Experience Internet Identity - a secure, passwordless authentication system.</p>
              </div>
            </div>
          </section>

          <section className="getting-started-section">
            <h2>🚀 Getting Started</h2>
            <ol>
              <li>Start in Demo Mode to explore all features safely</li>
              <li>Try transferring tokens between demo users</li>
              <li>Experiment with minting new tokens</li>
              <li>Connect Internet Identity for real blockchain interaction</li>
              <li>Explore the network to understand blockchain transparency</li>
            </ol>
          </section>
        </div>
      </div>
    </div>
  );
};

export default About;
