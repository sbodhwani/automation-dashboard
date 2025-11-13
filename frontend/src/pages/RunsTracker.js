import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const RunsTracker = () => {
  const [runs, setRuns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchRuns();
  }, []);

  const fetchRuns = async () => {
    try {
      const response = await axios.get('/api/runs');
      setRuns(response.data);
    } catch (err) {
      setError('Failed to fetch runs data');
      console.error('Error fetching runs:', err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const statusClass = {
      'success': 'badge-success',
      'failed': 'badge-error',
      'running': 'badge-warning',
      'pending': 'badge-info'
    };
    return `badge ${statusClass[status?.toLowerCase()] || 'badge-info'}`;
  };

  if (loading) {
    return <div className="loading">Loading runs data...</div>;
  }

  return (
    <>
      {/* Full page green background */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: '#ecfdf5',
        zIndex: -1
      }}></div>
      
      {/* Main content with normal container */}
      <div className="container" style={{ 
        position: 'relative', 
        paddingTop: '20px' 
      }}>
        <div style={{ 
          position: 'absolute', 
          left: '-130px', 
          top: '2px',
          zIndex: 10
        }}>
          <Link 
            to="/" 
            className="btn btn-outline" 
            style={{ 
              padding: '8px 16px', 
              fontSize: '15px',
              minWidth: 'auto',
              backgroundColor: '#10b981',
              color: 'white',
              border: '2px solid #059669',
              borderRadius: '8px'
            }}
          >
            ← Home Page
          </Link>
        </div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="page-title" style={{ 
            color: '#065f46', 
            fontSize: '28px',
            fontWeight: '700',
            textShadow: '0 2px 4px rgba(16, 185, 129, 0.1)' 
          }}>🚀 Runs Tracker</h2>
          <div className="flex items-center gap-4">
            <button className="btn btn-primary" style={{
              backgroundColor: '#10b981',
              borderColor: '#059669'
            }}>
              ➕ Add New Run
            </button>
          </div>
        </div>

      {error && <div className="error">{error}</div>}

      <div className="card" style={{ 
        backgroundColor: 'rgba(255, 255, 255, 0.95)', 
        border: '2px solid #10b981',
        boxShadow: '0 4px 6px rgba(16, 185, 129, 0.1)' 
      }}>
        <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#065f46', marginBottom: '20px' }}>
          🚀 Test & Deployment Runs
        </h3>
        
        {runs.length > 0 ? (
          <div className="table-container" style={{ 
            border: '2px solid #10b981',
            borderRadius: '12px' 
          }}>
            <table className="table" style={{ 
              borderCollapse: 'collapse' 
            }}>
              <thead>
                <tr style={{ backgroundColor: '#d1fae5' }}>
                  <th style={{ 
                    backgroundColor: '#d1fae5', 
                    color: '#065f46', 
                    fontWeight: '700',
                    borderBottom: '2px solid #10b981' 
                  }}>Run Name</th>
                  <th style={{ 
                    backgroundColor: '#d1fae5', 
                    color: '#065f46', 
                    fontWeight: '700',
                    borderBottom: '2px solid #10b981' 
                  }}>Type</th>
                  <th style={{ 
                    backgroundColor: '#d1fae5', 
                    color: '#065f46', 
                    fontWeight: '700',
                    borderBottom: '2px solid #10b981' 
                  }}>Status</th>
                  <th style={{ 
                    backgroundColor: '#d1fae5', 
                    color: '#065f46', 
                    fontWeight: '700',
                    borderBottom: '2px solid #10b981' 
                  }}>Duration</th>
                  <th style={{ 
                    backgroundColor: '#d1fae5', 
                    color: '#065f46', 
                    fontWeight: '700',
                    borderBottom: '2px solid #10b981' 
                  }}>Success/Failure</th>
                  <th style={{ 
                    backgroundColor: '#d1fae5', 
                    color: '#065f46', 
                    fontWeight: '700',
                    borderBottom: '2px solid #10b981' 
                  }}>Start Time</th>
                  <th style={{ 
                    backgroundColor: '#d1fae5', 
                    color: '#065f46', 
                    fontWeight: '700',
                    borderBottom: '2px solid #10b981' 
                  }}>Notes</th>
                </tr>
              </thead>
              <tbody>
                {runs.map((run) => (
                  <tr key={run.id}>
                    <td style={{ fontWeight: '500' }}>{run.run_name}</td>
                    <td>{run.run_type || '-'}</td>
                    <td>
                      <span className={getStatusBadge(run.status)}>
                        {run.status || 'Unknown'}
                      </span>
                    </td>
                    <td>{run.duration_minutes ? `${run.duration_minutes} min` : '-'}</td>
                    <td>
                      <div>
                        <span style={{ color: '#10b981' }}>✓ {run.success_count || 0}</span>
                        {' / '}
                        <span style={{ color: '#dc2626' }}>✗ {run.failure_count || 0}</span>
                      </div>
                    </td>
                    <td>
                      {run.start_time ? 
                        new Date(run.start_time).toLocaleString() : 
                        '-'
                      }
                    </td>
                    <td style={{ maxWidth: '200px' }}>
                      {run.notes ? (
                        <div style={{ 
                          overflow: 'hidden', 
                          textOverflow: 'ellipsis', 
                          whiteSpace: 'nowrap' 
                        }}>
                          {run.notes}
                        </div>
                      ) : '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '40px', color: '#6b7280' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>🚀</div>
            <h3 style={{ marginBottom: '8px' }}>No runs recorded yet</h3>
            <p>Click "Add New Run" to start tracking your test and deployment runs.</p>
          </div>
        )}
      </div>

      {/* Statistics Card */}
      <div className="card" style={{ 
        backgroundColor: 'rgba(255, 255, 255, 0.95)', 
        border: '2px solid #10b981',
        boxShadow: '0 4px 6px rgba(16, 185, 129, 0.1)' 
      }}>
        <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#065f46', marginBottom: '16px' }}>
          📊 Quick Statistics
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
          <div style={{ 
            textAlign: 'center', 
            padding: '16px', 
            backgroundColor: '#d1fae5', 
            borderRadius: '8px',
            border: '2px solid #10b981' 
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#065f46' }}>
              {runs.length}
            </div>
            <div style={{ color: '#047857', fontSize: '14px', fontWeight: '600' }}>Total Runs</div>
          </div>
          <div style={{ 
            textAlign: 'center', 
            padding: '16px', 
            backgroundColor: '#ecfdf5', 
            borderRadius: '8px',
            border: '2px solid #10b981' 
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#059669' }}>
              {runs.filter(r => r.status?.toLowerCase() === 'success').length}
            </div>
            <div style={{ color: '#047857', fontSize: '14px', fontWeight: '600' }}>Successful</div>
          </div>
          <div style={{ 
            textAlign: 'center', 
            padding: '16px', 
            backgroundColor: '#fee2e2', 
            borderRadius: '8px',
            border: '2px solid #10b981' 
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#dc2626' }}>
              {runs.filter(r => r.status?.toLowerCase() === 'failed').length}
            </div>
            <div style={{ color: '#047857', fontSize: '14px', fontWeight: '600' }}>Failed</div>
          </div>
          <div style={{ 
            textAlign: 'center', 
            padding: '16px', 
            backgroundColor: '#fef3c7', 
            borderRadius: '8px',
            border: '2px solid #10b981' 
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#d97706' }}>
              {runs.filter(r => r.status?.toLowerCase() === 'running').length}
            </div>
            <div style={{ color: '#047857', fontSize: '14px', fontWeight: '600' }}>Running</div>
          </div>
        </div>
      </div>
      </div>
    </>
  );
};

export default RunsTracker;