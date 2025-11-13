import React from 'react';
import { useLocation } from 'react-router-dom';

const Header = () => {
  const location = useLocation();
  
  const getPageInfo = () => {
    switch (location.pathname) {
      case '/':
        return {
          title: 'Automation Dashboard',
          subtitle: 'Track daily standups, runs, automation activities, and backlog items'
        };
      case '/daily-standup':
        return {
          title: '📋 Daily Standup',
          subtitle: 'Track daily team activities and progress'
        };
      case '/runs-tracker':
        return {
          title: '🚀 Runs Tracker',
          subtitle: 'Monitor test and deployment runs'
        };
      case '/automation-activities':
        return {
          title: '⚙️ Automation Activities',
          subtitle: 'Track automation tasks and development activities'
        };
      case '/backlog-items':
        return {
          title: '📝 Backlog Items',
          subtitle: 'Manage project backlog and user stories'
        };
      case '/spr-tracker':
        return {
          title: '🐛 SPR Tracker',
          subtitle: 'Track software problem reports and bugs'
        };
      case '/imp-links':
        return {
          title: '🔗 Imp links/Files',
          subtitle: 'Important links and file resources'
        };
      default:
        return {
          title: 'Automation Dashboard',
          subtitle: 'Track daily standups, runs, automation activities, and backlog items'
        };
    }
  };

  const pageInfo = getPageInfo();

  return (
    <header className="header">
      <div className="container">
        <h1>{pageInfo.title}</h1>
        <p>{pageInfo.subtitle}</p>
      </div>
    </header>
  );
};

export default Header;