import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = ({ isAuthenticated, principal, onSignIn, onSignOut, authClient }) => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <header className="main-header">
      <div className="header-container">
        {/* Logo Section */}
        <div className="logo-section">
          <Link to="/" className="logo-link">
            <div className="logo">
              <div className="logo-icon">
                <span className="edu-text">EDU</span>
                <div className="coin-wrapper">
                  <div className="coin">
                    <span className="coin-symbol">₿</span>
                  </div>
                </div>
              </div>
              <div className="logo-text">
                <h1>EduCoin</h1>
                <p>Educational Blockchain Platform</p>
              </div>
            </div>
          </Link>
        </div>

        {/* Navigation Menu */}
        <nav className="nav-menu">
          <ul className="nav-links">
            <li>
              <Link to="/" className={`nav-link ${isActive('/')}`}>
                <span className="nav-icon">🏠</span>
                Home
              </Link>
            </li>
            <li>
              <Link to="/wallet" className={`nav-link ${isActive('/wallet')}`}>
                <span className="nav-icon">💰</span>
                Wallet
              </Link>
            </li>
            <li>
              <Link to="/transfer" className={`nav-link ${isActive('/transfer')}`}>
                <span className="nav-icon">💸</span>
                Transfer
              </Link>
            </li>
            <li>
              <Link to="/explorer" className={`nav-link ${isActive('/explorer')}`}>
                <span className="nav-icon">🌐</span>
                Explorer
              </Link>
            </li>
            <li>
              <Link to="/about" className={`nav-link ${isActive('/about')}`}>
                <span className="nav-icon">📚</span>
                About
              </Link>
            </li>
          </ul>
        </nav>

        {/* Connection Status */}
        <div className="connection-section">
          <div className="status-indicator">
            {!authClient ? (
              <div className="loading-status">
                <div className="status-dot loading"></div>
                <span>Loading...</span>
              </div>
            ) : !isAuthenticated ? (
              <div className="demo-status">
                <div className="status-dot demo"></div>
                <span>Demo Mode</span>
              </div>
            ) : (
              <div className="connected-status">
                <div className="status-dot connected"></div>
                <span>ICP Connected</span>
              </div>
            )}
          </div>

          {/* Auth Buttons */}
          <div className="auth-buttons">
            {authClient && !isAuthenticated ? (
              <button onClick={onSignIn} className="btn-connect">
                <span className="btn-icon">🔐</span>
                Connect Identity
              </button>
            ) : isAuthenticated ? (
              <div className="connected-user">
                <div className="user-info">
                  <span className="user-label">Principal</span>
                  <span className="user-id">{principal.slice(0, 8)}...</span>
                </div>
                <button onClick={onSignOut} className="btn-disconnect">
                  <span className="btn-icon">🚪</span>
                  Disconnect
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
