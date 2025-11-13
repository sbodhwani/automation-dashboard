import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { format, subDays, parseISO } from 'date-fns';

const DailyStandup = () => {
  const [members, setMembers] = useState([]);
  const [todayEntries, setTodayEntries] = useState([]);
  const [yesterdayEntries, setYesterdayEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [showPastEntries, setShowPastEntries] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [pastEntries, setPastEntries] = useState([]);

  const today = format(new Date(), 'yyyy-MM-dd');
  const yesterday = format(subDays(new Date(), 1), 'yyyy-MM-dd');
  
  // Formatted date strings for display
  const todayFormatted = format(new Date(), 'dd MMM yyyy, EEEE');
  const yesterdayFormatted = format(subDays(new Date(), 1), 'dd MMM yyyy, EEEE');

  useEffect(() => {
    fetchMembers();
    fetchStandupEntries(today, 'today');
    fetchStandupEntries(yesterday, 'yesterday');
  }, []);

  const fetchMembers = async () => {
    try {
      const response = await axios.get('/api/members');
      setMembers(response.data);
    } catch (err) {
      setError('Failed to fetch team members');
      console.error('Error fetching members:', err);
    }
  };

  const fetchStandupEntries = async (date, type) => {
    try {
      const response = await axios.get(`/api/standup/${date}`);
      const entries = response.data;
      
      // Create a map for quick lookup and remove duplicates
      const entriesMap = {};
      entries.forEach(entry => {
        // Only keep the first entry for each member_id to avoid duplicates
        if (!entriesMap[entry.member_id]) {
          entriesMap[entry.member_id] = entry;
        }
      });

      // Ensure all members have entries (with empty values if not found)
      // Use Set to ensure unique members
      const uniqueMembers = members.filter((member, index, self) => 
        index === self.findIndex(m => m.id === member.id)
      );
      
      const allEntries = uniqueMembers.map(member => {
        const existingEntry = entriesMap[member.id];
        return existingEntry || {
          member_id: member.id,
          member_name: member.name,
          entry_date: date,
          planned_activity: '',
          actual_activity: '',
          planned_automation: '0',
          actual_automation: '0'
        };
      });

      if (type === 'today') {
        setTodayEntries(allEntries);
      } else if (type === 'yesterday') {
        setYesterdayEntries(allEntries);
      } else {
        setPastEntries(allEntries);
      }
    } catch (err) {
      console.error(`Error fetching ${type} standup entries:`, err);
      // Create empty entries for all members if fetch fails
      const uniqueMembers = members.filter((member, index, self) => 
        index === self.findIndex(m => m.id === member.id)
      );
      
      const emptyEntries = uniqueMembers.map(member => ({
        member_id: member.id,
        member_name: member.name,
        entry_date: date,
        planned_activity: '',
        actual_activity: '',
        planned_automation: '0',
        actual_automation: '0'
      }));
      
      if (type === 'today') {
        setTodayEntries(emptyEntries);
      } else if (type === 'yesterday') {
        setYesterdayEntries(emptyEntries);
      }
    } finally {
      setLoading(false);
    }
  };

  const updateEntry = (type, memberIndex, field, value) => {
    if (type === 'today') {
      const newEntries = [...todayEntries];
      newEntries[memberIndex] = { ...newEntries[memberIndex], [field]: value };
      setTodayEntries(newEntries);
    } else if (type === 'yesterday') {
      const newEntries = [...yesterdayEntries];
      newEntries[memberIndex] = { ...newEntries[memberIndex], [field]: value };
      setYesterdayEntries(newEntries);
    }
  };

  const saveEntry = async (entry) => {
    try {
      await axios.post('/api/standup', entry);
      setSuccess('Entry saved successfully!');
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError('Failed to save entry');
      console.error('Error saving entry:', err);
      setTimeout(() => setError(null), 3000);
    }
  };

  const handleCellBlur = (entry) => {
    saveEntry(entry);
  };

  const handlePastDateSearch = async () => {
    if (!selectedDate) {
      setError('Please select a date');
      return;
    }
    
    setLoading(true);
    await fetchStandupEntries(selectedDate, 'past');
    setLoading(false);
    setShowPastEntries(true);
  };

  // Update entries when members are loaded
  useEffect(() => {
    if (members.length > 0) {
      fetchStandupEntries(today, 'today');
      fetchStandupEntries(yesterday, 'yesterday');
    }
  }, [members]);

  const renderStandupTable = (entries, date, isEditable = false, title) => (
    <div className="card" style={{
      backgroundColor: 'white',
      border: '2px solid #3b82f6',
      borderRadius: '16px',
      boxShadow: '0 10px 30px rgba(59, 130, 246, 0.2)',
      marginBottom: '24px'
    }}>
      <div className="flex justify-between items-center mb-4">
        <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1e40af' }}>
          {title}
        </h3>
      </div>
      
      <div className="table-container">
        <table className="table" style={{ 
          border: '3px solid #2563eb', // Dark blue border
          borderCollapse: 'collapse',
          backgroundColor: 'white',
          borderRadius: '12px',
          overflow: 'hidden',
          boxShadow: '0 8px 25px rgba(59, 130, 246, 0.15)'
        }}>
          <thead>
            <tr style={{ 
              backgroundColor: '#3b82f6', 
              background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)'
            }}>
              <th style={{ 
                minWidth: '80px', 
                padding: '12px 16px',
                border: '1px solid #1e40af',
                fontSize: '14px',
                color: 'white',
                fontWeight: '700',
                textShadow: '0 1px 2px rgba(0,0,0,0.2)',
                background: 'transparent'
              }}>Member</th>
              <th style={{ 
                minWidth: '350px', 
                padding: '12px 16px',
                border: '1px solid #1e40af',
                fontSize: '14px',
                color: 'white',
                fontWeight: '700',
                textShadow: '0 1px 2px rgba(0,0,0,0.2)',
                background: 'transparent'
              }}>Planned Activity</th>
              <th style={{ 
                minWidth: '350px', 
                padding: '12px 16px',
                border: '1px solid #1e40af',
                fontSize: '14px',
                color: 'white',
                fontWeight: '700',
                textShadow: '0 1px 2px rgba(0,0,0,0.2)',
                background: 'transparent'
              }}>Actual Activity</th>
              <th style={{ 
                minWidth: '60px', 
                padding: '12px 16px',
                border: '1px solid #1e40af',
                fontSize: '14px',
                color: 'white',
                fontWeight: '700',
                textShadow: '0 1px 2px rgba(0,0,0,0.2)',
                background: 'transparent'
              }}>Planned Automation</th>
              <th style={{ 
                minWidth: '60px', 
                padding: '12px 16px',
                border: '1px solid #1e40af',
                fontSize: '14px',
                color: 'white',
                fontWeight: '700',
                textShadow: '0 1px 2px rgba(0,0,0,0.2)',
                background: 'transparent'
              }}>Actual Automation</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry, index) => {
              const isPTO = (entry.planned_activity && entry.planned_activity.toLowerCase().includes('pto')) || 
                           (entry.actual_activity && entry.actual_activity.toLowerCase().includes('pto'));
              const ptoStyle = isPTO ? { 
                backgroundColor: '#9ca3af', 
                color: '#374151',
                fontStyle: 'italic'
              } : {};
              const ptoInputStyle = isPTO ? {
                backgroundColor: '#9ca3af'
              } : {};
              
              return (
              <tr key={entry.member_id || index}>
                <td style={{ 
                  fontWeight: '500', 
                  padding: '8px 12px',
                  border: '1px solid #93c5fd',
                  fontSize: '13px',
                  backgroundColor: '#f8faff'
                }}>{entry.member_name}</td>
                <td style={{ 
                  padding: '8px 12px', 
                  border: '1px solid #93c5fd',
                  ...ptoStyle
                }}>
                  {isEditable ? (
                    <textarea
                      className="input textarea"
                      value={entry.planned_activity || ''}
                      onChange={(e) => updateEntry('today', index, 'planned_activity', e.target.value)}
                      onBlur={() => handleCellBlur(entry)}
                      placeholder="Enter planned activity..."
                      style={{ 
                        minHeight: '40px', 
                        resize: 'vertical',
                        fontSize: '12px',
                        padding: '6px',
                        ...ptoInputStyle
                      }}
                    />
                  ) : (
                    <div style={{ minHeight: '40px', padding: '6px', fontSize: '12px' }}>
                      {entry.planned_activity || '-'}
                    </div>
                  )}
                </td>
                <td style={{ 
                  padding: '8px 12px', 
                  border: '1px solid #93c5fd',
                  ...ptoStyle
                }}>
                  {/* Special handling for PTO entries in yesterday's data */}
                  {!isEditable && title.includes(yesterdayFormatted) && isPTO ? (
                    <div style={{ 
                      minHeight: '40px', 
                      padding: '6px', 
                      fontSize: '12px',
                      color: '#6b7280',
                      fontStyle: 'italic',
                      display: 'flex',
                      alignItems: 'center'
                    }}>
                      PTO
                    </div>
                  ) : (isEditable || (!isEditable && title.includes(yesterdayFormatted))) ? (
                    <textarea
                      className="input textarea"
                      value={entry.actual_activity || ''}
                      onChange={(e) => updateEntry(isEditable ? 'today' : 'yesterday', index, 'actual_activity', e.target.value)}
                      onBlur={() => handleCellBlur(entry)}
                      placeholder="Enter actual activity..."
                      style={{ 
                        minHeight: '40px', 
                        resize: 'vertical',
                        fontSize: '12px',
                        padding: '6px',
                        ...ptoInputStyle
                      }}
                    />
                  ) : (
                    <div style={{ minHeight: '40px', padding: '6px', fontSize: '12px' }}>
                      {entry.actual_activity || '-'}
                    </div>
                  )}
                </td>
                <td style={{ padding: '8px 12px', border: '1px solid #93c5fd' }}>
                  {isEditable ? (
                    <input
                      type="number"
                      min="0"
                      className="input"
                      value={entry.planned_automation || '0'}
                      onChange={(e) => {
                        const value = e.target.value.replace(/[^0-9]/g, '');
                        updateEntry('today', index, 'planned_automation', value);
                      }}
                      onBlur={() => handleCellBlur(entry)}
                      placeholder="0"
                      style={{ 
                        width: '80px',
                        textAlign: 'center',
                        fontSize: '12px',
                        padding: '6px'
                      }}
                    />
                  ) : (
                    <div style={{ textAlign: 'center', padding: '6px', fontSize: '12px' }}>
                      {entry.planned_automation || '0'}
                    </div>
                  )}
                </td>
                <td style={{ padding: '8px 12px', border: '1px solid #93c5fd' }}>
                  {(isEditable || (!isEditable && title.includes(yesterdayFormatted))) ? (
                    <input
                      type="number"
                      min="0"
                      className="input"
                      value={entry.actual_automation || '0'}
                      onChange={(e) => {
                        const value = e.target.value.replace(/[^0-9]/g, '');
                        updateEntry(isEditable ? 'today' : 'yesterday', index, 'actual_automation', value);
                      }}
                      onBlur={() => handleCellBlur(entry)}
                      placeholder="0"
                      style={{ 
                        width: '80px',
                        textAlign: 'center',
                        fontSize: '12px',
                        padding: '6px'
                      }}
                    />
                  ) : (
                    <div style={{ textAlign: 'center', padding: '6px', fontSize: '12px' }}>
                      {entry.actual_automation || '0'}
                    </div>
                  )}
                </td>
              </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );

  if (loading) {
    return <div className="loading">Loading daily standup...</div>;
  }

  return (
    <>
      {/* Full page background */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: '#eff6ff',
        zIndex: -1
      }}></div>
      
      {/* Main content with normal container */}
      <div className="container" style={{ 
        position: 'relative', 
        paddingTop: '3px' 
      }}>
        <div className="flex justify-between items-center mb-6">
          <Link 
            to="/" 
            className="btn btn-outline" 
            style={{ 
              padding: '8px 16px', 
              fontSize: '15px',
              minWidth: 'auto',
              backgroundColor: '#3b82f6',
              color: 'white',
              border: '2px solid #2563eb',
              borderRadius: '8px'
            }}
          >
            ← Home Page
          </Link>
          <div className="flex items-center gap-4">
            <input
              type="date"
              className="input"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              style={{ width: 'auto' }}
            />
            <button 
              className="btn btn-outline" 
              onClick={handlePastDateSearch}
              disabled={!selectedDate}
            >
              📅 View Past Entries
            </button>
          </div>
        </div>

      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}

      {showPastEntries && pastEntries.length > 0 && (
        <div>
          {renderStandupTable(pastEntries, selectedDate, false, 'Past Standup Entries')}
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <button 
              className="btn btn-secondary" 
              onClick={() => setShowPastEntries(false)}
            >
              ← Back to Current Entries
            </button>
          </div>
        </div>
      )}

      {!showPastEntries && (
        <>
          {/* Yesterday's Entries */}
          {yesterdayEntries.length > 0 && 
            renderStandupTable(yesterdayEntries, yesterday, false, yesterdayFormatted)
          }

          {/* Today's Entries */}
          {todayEntries.length > 0 && 
            renderStandupTable(todayEntries, today, true, todayFormatted)
          }
        </>
      )}

      </div>
    </>
  );
};

export default DailyStandup;