import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const SPRTracker = () => {
  const [sprs, setSprs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchSPRs();
  }, []);

  const fetchSPRs = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/sprs');
      setSprs(response.data);
    } catch (err) {
      setError('Failed to fetch SPR data');
      console.error('Error fetching SPRs:', err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const statusClasses = {
      'Open': 'badge-warning',
      'In Progress': 'badge-info',
      'Fixed': 'badge-success',
      'Closed': 'badge-success',
      'Rejected': 'badge-error',
      'Duplicate': 'badge-secondary'
    };
    return `badge ${statusClasses[status] || 'badge-info'}`;
  };

  const getPriorityBadge = (priority) => {
    const priorityClasses = {
      'Critical': 'badge-error',
      'High': 'badge-warning',
      'Medium': 'badge-info',
      'Low': 'badge-success'
    };
    return `badge ${priorityClasses[priority] || 'badge-info'}`;
  };

  if (loading) return <div className="loading">Loading SPR data...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <>
      {/* Full page red background */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: '#fef2f2',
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
              backgroundColor: '#dc2626',
              color: 'white',
              border: '2px solid #b91c1c',
              borderRadius: '8px'
            }}
          >
            ← Home Page
          </Link>
        </div>
        <div className="flex justify-between items-center mb-6">
          <h1 className="page-title" style={{ 
            color: '#7f1d1d', 
            fontSize: '28px',
            fontWeight: '700',
            textShadow: '0 2px 4px rgba(220, 38, 38, 0.1)' 
          }}>🐛 SPR Tracker</h1>
          <div className="flex items-center gap-4">
            <button className="btn btn-primary" style={{
              backgroundColor: '#dc2626',
              borderColor: '#b91c1c'
            }}>
              + Add New SPR
            </button>
          </div>
        </div>

      <div className="card" style={{ 
        backgroundColor: 'rgba(255, 255, 255, 0.95)', 
        border: '2px solid #dc2626',
        boxShadow: '0 4px 6px rgba(220, 38, 38, 0.1)' 
      }}>
        <div className="flex justify-between items-center mb-6">
          <h2 style={{ fontSize: '24px', fontWeight: '600', color: '#7f1d1d' }}>
            Automation SPRs
          </h2>
          <div className="flex items-center gap-4">
            <select className="input" style={{ width: 'auto' }}>
              <option value="">All Releases</option>
              <option value="R1.0">R1.0</option>
              <option value="R2.0">R2.0</option>
              <option value="R3.0">R3.0</option>
            </select>
            <select className="input" style={{ width: 'auto' }}>
              <option value="">All Status</option>
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Fixed">Fixed</option>
              <option value="Closed">Closed</option>
            </select>
          </div>
        </div>

        {sprs.length === 0 ? (
          <div className="text-center" style={{ padding: '60px 20px', color: '#64748b' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>🐛</div>
            <h3 style={{ marginBottom: '8px' }}>No SPRs recorded yet</h3>
            <p>Start by adding your first automation SPR for tracking.</p>
          </div>
        ) : (
          <div className="table-container" style={{ 
            border: '2px solid #dc2626',
            borderRadius: '12px' 
          }}>
            <table className="table" style={{ 
              borderCollapse: 'collapse' 
            }}>
              <thead>
                <tr style={{ backgroundColor: '#fee2e2' }}>
                  <th style={{ 
                    backgroundColor: '#fee2e2', 
                    color: '#7f1d1d', 
                    fontWeight: '700',
                    borderBottom: '2px solid #dc2626' 
                  }}>SPR ID</th>
                  <th style={{ 
                    backgroundColor: '#fee2e2', 
                    color: '#7f1d1d', 
                    fontWeight: '700',
                    borderBottom: '2px solid #dc2626' 
                  }}>Title</th>
                  <th style={{ 
                    backgroundColor: '#fee2e2', 
                    color: '#7f1d1d', 
                    fontWeight: '700',
                    borderBottom: '2px solid #dc2626' 
                  }}>Release</th>
                  <th style={{ 
                    backgroundColor: '#fee2e2', 
                    color: '#7f1d1d', 
                    fontWeight: '700',
                    borderBottom: '2px solid #dc2626' 
                  }}>Priority</th>
                  <th style={{ 
                    backgroundColor: '#fee2e2', 
                    color: '#7f1d1d', 
                    fontWeight: '700',
                    borderBottom: '2px solid #dc2626' 
                  }}>Status</th>
                  <th style={{ 
                    backgroundColor: '#fee2e2', 
                    color: '#7f1d1d', 
                    fontWeight: '700',
                    borderBottom: '2px solid #dc2626' 
                  }}>Filed By</th>
                  <th style={{ 
                    backgroundColor: '#fee2e2', 
                    color: '#7f1d1d', 
                    fontWeight: '700',
                    borderBottom: '2px solid #dc2626' 
                  }}>Assigned To</th>
                  <th style={{ 
                    backgroundColor: '#fee2e2', 
                    color: '#7f1d1d', 
                    fontWeight: '700',
                    borderBottom: '2px solid #dc2626' 
                  }}>Filed Date</th>
                  <th style={{ 
                    backgroundColor: '#fee2e2', 
                    color: '#7f1d1d', 
                    fontWeight: '700',
                    borderBottom: '2px solid #dc2626' 
                  }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {sprs.map(spr => (
                  <tr key={spr.id}>
                    <td style={{ fontWeight: '600', color: '#3b82f6' }}>
                      {spr.spr_id}
                    </td>
                    <td style={{ maxWidth: '200px' }}>
                      <div title={spr.title} style={{ 
                        overflow: 'hidden', 
                        textOverflow: 'ellipsis', 
                        whiteSpace: 'nowrap' 
                      }}>
                        {spr.title}
                      </div>
                    </td>
                    <td>
                      <span className="badge badge-info">
                        {spr.release_version || 'N/A'}
                      </span>
                    </td>
                    <td>
                      <span className={getPriorityBadge(spr.priority)}>
                        {spr.priority || 'Medium'}
                      </span>
                    </td>
                    <td>
                      <span className={getStatusBadge(spr.status)}>
                        {spr.status || 'Open'}
                      </span>
                    </td>
                    <td>{spr.filed_by || '-'}</td>
                    <td>{spr.assigned_to || 'Unassigned'}</td>
                    <td>
                      {spr.filed_date 
                        ? new Date(spr.filed_date).toLocaleDateString()
                        : '-'
                      }
                    </td>
                    <td>
                      <div className="flex gap-2">
                        <button className="btn btn-outline" style={{ padding: '4px 8px', fontSize: '12px' }}>
                          View
                        </button>
                        <button className="btn btn-outline" style={{ padding: '4px 8px', fontSize: '12px' }}>
                          Edit
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {sprs.length > 0 && (
          <div className="mt-6 p-4" style={{ 
            backgroundColor: '#fee2e2', 
            borderRadius: '12px',
            border: '2px solid #dc2626' 
          }}>
            <h3 style={{ marginBottom: '12px', color: '#7f1d1d', fontWeight: '600' }}>📊 SPR Summary</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '16px' }}>
              <div style={{ 
                textAlign: 'center', 
                padding: '12px', 
                backgroundColor: 'rgba(255, 255, 255, 0.8)', 
                borderRadius: '8px',
                border: '1px solid #dc2626' 
              }}>
                <div style={{ fontSize: '20px', fontWeight: '700', color: '#7f1d1d' }}>
                  {sprs.length}
                </div>
                <div style={{ color: '#991b1b', fontSize: '12px', fontWeight: '600' }}>Total SPRs</div>
              </div>
              <div style={{ 
                textAlign: 'center', 
                padding: '12px', 
                backgroundColor: 'rgba(255, 255, 255, 0.8)', 
                borderRadius: '8px',
                border: '1px solid #dc2626' 
              }}>
                <div style={{ fontSize: '20px', fontWeight: '700', color: '#d97706' }}>
                  {sprs.filter(s => s.status === 'Open').length}
                </div>
                <div style={{ color: '#991b1b', fontSize: '12px', fontWeight: '600' }}>Open</div>
              </div>
              <div style={{ 
                textAlign: 'center', 
                padding: '12px', 
                backgroundColor: 'rgba(255, 255, 255, 0.8)', 
                borderRadius: '8px',
                border: '1px solid #dc2626' 
              }}>
                <div style={{ fontSize: '20px', fontWeight: '700', color: '#10b981' }}>
                  {sprs.filter(s => s.status === 'Fixed' || s.status === 'Closed').length}
                </div>
                <div style={{ color: '#991b1b', fontSize: '12px', fontWeight: '600' }}>Fixed</div>
              </div>
              <div style={{ 
                textAlign: 'center', 
                padding: '12px', 
                backgroundColor: 'rgba(255, 255, 255, 0.8)', 
                borderRadius: '8px',
                border: '1px solid #dc2626' 
              }}>
                <div style={{ fontSize: '20px', fontWeight: '700', color: '#dc2626' }}>
                  {sprs.filter(s => s.priority === 'Critical').length}
                </div>
                <div style={{ color: '#991b1b', fontSize: '12px', fontWeight: '600' }}>Critical</div>
              </div>
            </div>
          </div>
        )}
      </div>
      </div>
    </>
  );
};

export default SPRTracker;