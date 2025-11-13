import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const tabs = [
    { 
      path: '/daily-standup', 
      label: 'Daily Standup', 
      icon: '📋',
      description: 'Track daily team activities and progress',
      color: '#3b82f6'
    },
    { 
      path: '/runs-tracker', 
      label: 'Runs Tracker', 
      icon: '🚀',
      description: 'Selenium, Sikuli and Playwright runs tracker for all releases',
      color: '#10b981'
    },
    { 
      path: '/automation-activities', 
      label: 'Automation Activities', 
      icon: '⚙️',
      description: 'Manage automation tasks with time tracking and priorities',
      color: '#f59e0b'
    },
    { 
      path: '/backlog-items', 
      label: 'Backlog Items', 
      icon: '📝',
      description: 'Track backlog items',
      color: '#8b5cf6'
    },
    { 
      path: '/spr-tracker', 
      label: 'SPR Tracker', 
      icon: '🐛',
      description: 'Automation SPRs filed for the particular release',
      color: '#dc2626'
    },
    { 
      path: '/imp-links', 
      label: 'Imp links/Files', 
      icon: '🔗',
      description: 'Important links and file resources',
      color: '#6366f1'
    }
  ];

  return (
    <div className="home-page">
      <div className="home-tabs-grid">
        {tabs.map((tab) => (
          <Link
            key={tab.path}
            to={tab.path}
            className="home-tab-card"
            style={{ borderColor: tab.color }}
          >
            <div className="home-tab-icon" style={{ color: tab.color }}>
              {tab.icon}
            </div>
            <h3 className="home-tab-title" style={{ color: tab.color }}>
              {tab.label}
            </h3>
            <p className="home-tab-description">
              {tab.description}
            </p>
            <div className="home-tab-arrow" style={{ color: tab.color }}>
              →
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Home;