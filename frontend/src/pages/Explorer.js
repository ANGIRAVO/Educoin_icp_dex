import React from 'react';
import './Explorer.css';

const Explorer = ({ users, setRecipient }) => {
  const totalSupply = users?.reduce((sum, user) => sum + user.balance, 0) || 0;

  return (
    <div className="explorer-page">
      <div className="explorer-container">
        <div className="explorer-header">
          <h1>🌐 Network Explorer</h1>
          <p>Explore users and token distribution on the EduCoin network</p>
        </div>

        <div className="network-stats">
          <div className="stat-item">
            <h3>{users?.length || 0}</h3>
            <p>Active Users</p>
          </div>
          <div className="stat-item">
            <h3>{totalSupply.toLocaleString()}</h3>
            <p>Total Supply</p>
          </div>
          <div className="stat-item">
            <h3>{Math.round(totalSupply / (users?.length || 1))}</h3>
            <p>Avg Balance</p>
          </div>
        </div>

        <div className="users-section">
          <h2>👥 All Users</h2>
          <div className="users-list">
            {users?.map((user, index) => (
              <div key={user.id} className="user-card">
                <div className="user-rank">#{index + 1}</div>
                <div className="user-details">
                  <h4>{user.name}</h4>
                  <p className="user-id">{user.id}</p>
                  <div className="user-balance">{user.balance} EDU</div>
                </div>
                <button
                  onClick={() => setRecipient(user.id)}
                  className="send-button"
                >
                  Send Tokens
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Explorer;
