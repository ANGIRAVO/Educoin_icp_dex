import React from 'react';
import './Wallet.css';

const Wallet = ({ 
  balance, 
  transactionHistory, 
  isAuthenticated, 
  principal, 
  onMintTokens 
}) => {
  return (
    <div className="wallet-page">
      <div className="wallet-container">
        <div className="wallet-header">
          <h1>💰 Your Wallet</h1>
          <p>Manage your EDU tokens and view transaction history</p>
        </div>

        <div className="wallet-content">
          {/* Balance Card */}
          <div className="balance-section">
            <div className="balance-card">
              <div className="balance-header">
                <h2>Current Balance</h2>
                {isAuthenticated && (
                  <div className="wallet-status">
                    <div className="status-dot connected"></div>
                    <span>ICP Connected</span>
                  </div>
                )}
                {!isAuthenticated && (
                  <div className="wallet-status">
                    <div className="status-dot demo"></div>
                    <span>Demo Mode</span>
                  </div>
                )}
              </div>
              
              <div className="balance-display">
                <div className="balance-amount">
                  <span className="amount-number">{balance || '1000'}</span>
                  <span className="amount-currency">EDU</span>
                </div>
                <div className="balance-usd">
                  ≈ ${((parseFloat(balance || '1000') * 0.001).toFixed(2))} USD
                </div>
              </div>

              {isAuthenticated && (
                <div className="wallet-info">
                  <div className="info-item">
                    <span className="info-label">Principal ID:</span>
                    <span className="info-value">{principal}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Mint Tokens Section */}
            <div className="mint-section">
              <h3>🏭 Mint New Tokens</h3>
              <p>Create new EDU tokens for learning purposes</p>
              <button 
                onClick={onMintTokens}
                className="mint-button"
              >
                <span className="btn-icon">🏭</span>
                Mint 500 EDU Tokens
              </button>
              <div className="mint-info">
                <small>
                  ℹ️ In a real blockchain, minting would require special permissions. 
                  This is for educational purposes only.
                </small>
              </div>
            </div>
          </div>

          {/* Transaction History */}
          <div className="transactions-section">
            <div className="transactions-header">
              <h2>📊 Transaction History</h2>
              <span className="transaction-count">
                {transactionHistory?.length || 0} transactions
              </span>
            </div>

            {transactionHistory && transactionHistory.length > 0 ? (
              <div className="transactions-list">
                {transactionHistory.map(tx => (
                  <div key={tx.id} className="transaction-item">
                    <div className="transaction-icon">
                      {tx.type === 'transfer' ? '💸' : '🏭'}
                    </div>
                    <div className="transaction-details">
                      <div className="transaction-type">
                        {tx.type === 'transfer' ? (
                          <>
                            <h4>Token Transfer</h4>
                            <p>Sent {tx.amount} EDU to {tx.to}</p>
                          </>
                        ) : (
                          <>
                            <h4>Token Mint</h4>
                            <p>Minted {tx.amount} EDU tokens</p>
                          </>
                        )}
                      </div>
                      <div className="transaction-meta">
                        <span className="transaction-amount">
                          {tx.type === 'transfer' ? '-' : '+'}
                          {tx.amount} EDU
                        </span>
                        <span className="transaction-time">{tx.timestamp}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-transactions">
                <div className="no-transactions-icon">📈</div>
                <h3>No Transactions Yet</h3>
                <p>Your transaction history will appear here once you start using EDU tokens.</p>
                <div className="transaction-actions">
                  <button 
                    onClick={onMintTokens}
                    className="action-button primary"
                  >
                    🏭 Mint Your First Tokens
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Wallet Features */}
        <div className="wallet-features">
          <div className="feature-item">
            <div className="feature-icon">🔒</div>
            <div className="feature-content">
              <h4>Secure Storage</h4>
              <p>Your tokens are stored securely on the Internet Computer blockchain</p>
            </div>
          </div>
          <div className="feature-item">
            <div className="feature-icon">⚡</div>
            <div className="feature-content">
              <h4>Fast Transactions</h4>
              <p>Experience near-instant transfers with minimal fees</p>
            </div>
          </div>
          <div className="feature-item">
            <div className="feature-icon">🌍</div>
            <div className="feature-content">
              <h4>Global Access</h4>
              <p>Access your wallet from anywhere in the world</p>
            </div>
          </div>
          <div className="feature-item">
            <div className="feature-icon">📱</div>
            <div className="feature-content">
              <h4>Responsive Design</h4>
              <p>Manage your tokens on desktop, tablet, or mobile</p>
            </div>
          </div>
        </div>

        {/* Educational Info */}
        <div className="educational-info">
          <h3>💡 Learning About Wallets</h3>
          <div className="info-grid">
            <div className="info-card">
              <h4>What is a Wallet?</h4>
              <p>A cryptocurrency wallet is a digital tool that stores your private keys and allows you to interact with blockchain networks.</p>
            </div>
            <div className="info-card">
              <h4>Public vs Private Keys</h4>
              <p>Your public key (Principal ID) is like your address - others can see it. Your private key is secret and proves ownership.</p>
            </div>
            <div className="info-card">
              <h4>Balance Tracking</h4>
              <p>Your balance is stored on the blockchain, not in your wallet. The wallet just provides an interface to view and manage it.</p>
            </div>
            <div className="info-card">
              <h4>Transaction History</h4>
              <p>All transactions are permanently recorded on the blockchain, providing complete transparency and auditability.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Wallet;
