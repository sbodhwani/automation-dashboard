import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import DailyStandup from './pages/DailyStandup';
import RunsTracker from './pages/RunsTracker';
import AutomationActivities from './pages/AutomationActivities';
import BacklogItems from './pages/BacklogItems';
import SPRTracker from './pages/SPRTracker';
import ImpLinks from './pages/ImpLinks';

function AppContent() {
  return (
    <div className="App">
      <Header />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/daily-standup" element={<DailyStandup />} />
          <Route path="/runs-tracker" element={<RunsTracker />} />
          <Route path="/automation-activities" element={<AutomationActivities />} />
          <Route path="/backlog-items" element={<BacklogItems />} />
          <Route path="/spr-tracker" element={<SPRTracker />} />
          <Route path="/imp-links" element={<ImpLinks />} />
        </Routes>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;