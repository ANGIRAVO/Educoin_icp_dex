import React from 'react';
import './Transfer.css';

const Transfer = ({ 
  balance, 
  users, 
  onTransfer,
  loading,
  transferMessage,
  transferStatus,
  recipient,
  setRecipient,
  amount,
  setAmount
}) => {
  return (
    <div className="transfer-page">
      <div className="transfer-container">
        <div className="transfer-header">
          <h1>💸 Transfer Tokens</h1>
          <p>Send EDU tokens to other users on the network</p>
        </div>

        <div className="transfer-content">
          {/* Current Balance */}
          <div className="balance-info">
            <div className="balance-card-small">
              <span className="balance-label">Your Balance</span>
              <span className="balance-value">{balance || '1000'} EDU</span>
            </div>
          </div>

          {/* Transfer Form */}
          <div className="transfer-form">
            <h2>Send Tokens</h2>
            
            <div className="form-group">
              <label htmlFor="recipient">Recipient Address</label>
              <input
                id="recipient"
                type="text"
                placeholder="Enter recipient's Principal ID"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                className="input-field"
              />
            </div>

            <div className="form-group">
              <label htmlFor="amount">Amount</label>
              <div className="amount-input">
                <input
                  id="amount"
                  type="number"
                  placeholder="0"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="input-field"
                  min="1"
                  max={balance || '1000'}
                />
                <span className="currency-label">EDU</span>
              </div>
            </div>

            <button 
              onClick={onTransfer}
              disabled={loading || !recipient || !amount}
              className="transfer-button"
            >
              {loading ? (
                <>
                  <div className="loading-spinner"></div>
                  Transferring...
                </>
              ) : (
                <>
                  <span className="btn-icon">💸</span>
                  Send Tokens
                </>
              )}
            </button>

            {transferMessage && (
              <div className={`transfer-message ${transferStatus}`}>
                {transferMessage}
              </div>
            )}
          </div>

          {/* Quick Send to Users */}
          <div className="quick-send">
            <h2>Quick Send</h2>
            <p>Send tokens to these demo users</p>
            
            <div className="users-grid">
              {users?.map(user => (
                <div key={user.id} className="user-card">
                  <div className="user-info">
                    <h4>{user.name}</h4>
                    <p className="user-id">{user.id}</p>
                    <p className="user-balance">{user.balance} EDU</p>
                  </div>
                  <button
                    onClick={() => setRecipient(user.id)}
                    className="quick-send-btn"
                  >
                    Quick Send
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Transfer Guide */}
        <div className="transfer-guide">
          <h3>💡 Transfer Guide</h3>
          <div className="guide-steps">
            <div className="guide-step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h4>Enter Recipient</h4>
                <p>Add the Principal ID of the person you want to send tokens to</p>
              </div>
            </div>
            <div className="guide-step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h4>Specify Amount</h4>
                <p>Enter the number of EDU tokens you want to transfer</p>
              </div>
            </div>
            <div className="guide-step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h4>Confirm Transfer</h4>
                <p>Review the details and click send to complete the transaction</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Transfer;
