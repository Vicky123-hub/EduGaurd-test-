import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Search, Bell, Settings } from 'lucide-react';
import './Header.css';

const Header = () => {
  const { user } = useAuth();

  return (
    <header className="header">
      <div className="header-left">
        <h1>Welcome back, {user?.email?.split('@')[0] || 'User'}!</h1>
        <p>{new Date().toLocaleDateString('en-US', { 
          weekday: 'long', 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        })}</p>
      </div>

      <div className="header-right">
        <div className="search-bar">
          <Search size={20} />
          <input type="text" placeholder="Search..." />
        </div>

        <button className="header-icon-btn">
          <Bell size={20} />
          <span className="header-badge">3</span>
        </button>

        <button className="header-icon-btn">
          <Settings size={20} />
        </button>
      </div>
    </header>
  );
};

export default Header;