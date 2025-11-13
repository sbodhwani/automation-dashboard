import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navigation = () => {
  const location = useLocation();
  
  const tabs = [
    { path: '/daily-standup', label: 'Daily Standup', icon: '📋' },
    { path: '/runs-tracker', label: 'Runs Tracker', icon: '🚀' },
    { path: '/automation-activities', label: 'Automation Activities', icon: '⚙️' },
    { path: '/backlog-items', label: 'Backlog Items', icon: '📝' },
    { path: '/spr-tracker', label: 'SPR Tracker', icon: '🐛' }
  ];

  return (
    <nav className="nav-tabs">
      {tabs.map((tab) => (
        <Link
          key={tab.path}
          to={tab.path}
          className={`nav-tab ${location.pathname === tab.path ? 'active' : ''}`}
        >
          <span style={{ marginRight: '8px' }}>{tab.icon}</span>
          {tab.label}
        </Link>
      ))}
    </nav>
  );
};

export default Navigation;