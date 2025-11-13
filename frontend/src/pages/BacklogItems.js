import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const BacklogItems = () => {
  const [backlogItems, setBacklogItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchBacklogItems();
  }, []);

  const fetchBacklogItems = async () => {
    try {
      const response = await axios.get('/api/backlog');
      setBacklogItems(response.data);
    } catch (err) {
      setError('Failed to fetch backlog items');
      console.error('Error fetching backlog items:', err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const statusClass = {
      'done': 'badge-success',
      'in-progress': 'badge-warning',
      'todo': 'badge-info',
      'blocked': 'badge-error'
    };
    return `badge ${statusClass[status?.toLowerCase()] || 'badge-info'}`;
  };

  const getPriorityBadge = (priority) => {
    const priorityClass = {
      'high': 'badge-error',
      'medium': 'badge-warning',
      'low': 'badge-info'
    };
    return `badge ${priorityClass[priority?.toLowerCase()] || 'badge-info'}`;
  };

  if (loading) {
    return <div className="loading">Loading backlog items...</div>;
  }

  return (
    <>
      {/* Full page purple background */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: '#faf5ff',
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
              backgroundColor: '#8b5cf6',
              color: 'white',
              border: '2px solid #7c3aed',
              borderRadius: '8px'
            }}
          >
            ← Home Page
          </Link>
        </div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="page-title" style={{ 
            color: '#581c87', 
            fontSize: '28px',
            fontWeight: '700',
            textShadow: '0 2px 4px rgba(139, 92, 246, 0.1)' 
          }}>📝 Backlog Items</h2>
          <div className="flex items-center gap-4">
            <Link to="/add-backlog-item" className="btn btn-primary" style={{
              backgroundColor: '#8b5cf6',
              borderColor: '#7c3aed'
            }}>
              ➕ Add New Item
            </Link>
          </div>
        </div>

      {error && <div className="error">{error}</div>}

      <div className="card" style={{ 
        backgroundColor: 'rgba(255, 255, 255, 0.95)', 
        border: '2px solid #8b5cf6',
        boxShadow: '0 4px 6px rgba(139, 92, 246, 0.1)' 
      }}>
        <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#581c87', marginBottom: '20px' }}>
          📝 Project Backlog
        </h3>
        
        {backlogItems.length > 0 ? (
          <div className="table-container" style={{ 
            border: '2px solid #8b5cf6',
            borderRadius: '12px' 
          }}>
            <table className="table" style={{ 
              borderCollapse: 'collapse' 
            }}>
              <thead>
                <tr style={{ backgroundColor: '#ede9fe' }}>
                  <th style={{ 
                    backgroundColor: '#ede9fe', 
                    color: '#581c87', 
                    fontWeight: '700',
                    borderBottom: '2px solid #8b5cf6' 
                  }}>Title</th>
                  <th style={{ 
                    backgroundColor: '#ede9fe', 
                    color: '#581c87', 
                    fontWeight: '700',
                    borderBottom: '2px solid #8b5cf6' 
                  }}>Description</th>
                  <th style={{ 
                    backgroundColor: '#ede9fe', 
                    color: '#581c87', 
                    fontWeight: '700',
                    borderBottom: '2px solid #8b5cf6' 
                  }}>Priority</th>
                  <th style={{ 
                    backgroundColor: '#ede9fe', 
                    color: '#581c87', 
                    fontWeight: '700',
                    borderBottom: '2px solid #8b5cf6' 
                  }}>Status</th>
                  <th style={{ 
                    backgroundColor: '#ede9fe', 
                    color: '#581c87', 
                    fontWeight: '700',
                    borderBottom: '2px solid #8b5cf6' 
                  }}>Story Points</th>
                  <th style={{ 
                    backgroundColor: '#ede9fe', 
                    color: '#581c87', 
                    fontWeight: '700',
                    borderBottom: '2px solid #8b5cf6' 
                  }}>Sprint</th>
                  <th style={{ 
                    backgroundColor: '#ede9fe', 
                    color: '#581c87', 
                    fontWeight: '700',
                    borderBottom: '2px solid #8b5cf6' 
                  }}>Labels</th>
                  <th style={{ 
                    backgroundColor: '#ede9fe', 
                    color: '#581c87', 
                    fontWeight: '700',
                    borderBottom: '2px solid #8b5cf6' 
                  }}>Created</th>
                </tr>
              </thead>
              <tbody>
                {backlogItems.map((item) => (
                  <tr key={item.id}>
                    <td style={{ fontWeight: '500' }}>{item.title}</td>
                    <td style={{ maxWidth: '300px' }}>
                      {item.description ? (
                        <div style={{ 
                          overflow: 'hidden', 
                          textOverflow: 'ellipsis', 
                          whiteSpace: 'nowrap' 
                        }}>
                          {item.description}
                        </div>
                      ) : '-'}
                    </td>
                    <td>
                      <span className={getPriorityBadge(item.priority)}>
                        {item.priority || 'Medium'}
                      </span>
                    </td>
                    <td>
                      <span className={getStatusBadge(item.status)}>
                        {item.status || 'Todo'}
                      </span>
                    </td>
                    <td>
                      {item.story_points ? (
                        <span style={{ 
                          backgroundColor: '#e0e7ff', 
                          color: '#3730a3', 
                          padding: '4px 8px', 
                          borderRadius: '12px',
                          fontSize: '12px',
                          fontWeight: '500'
                        }}>
                          {item.story_points} pts
                        </span>
                      ) : '-'}
                    </td>
                    <td>{item.sprint || '-'}</td>
                    <td>
                      {item.labels ? (
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                          {item.labels.split(',').slice(0, 2).map((label, idx) => (
                            <span 
                              key={idx}
                              style={{ 
                                backgroundColor: '#f1f5f9', 
                                color: '#475569', 
                                padding: '2px 6px', 
                                borderRadius: '4px',
                                fontSize: '11px'
                              }}
                            >
                              {label.trim()}
                            </span>
                          ))}
                          {item.labels.split(',').length > 2 && (
                            <span style={{ fontSize: '11px', color: '#6b7280' }}>
                              +{item.labels.split(',').length - 2} more
                            </span>
                          )}
                        </div>
                      ) : '-'}
                    </td>
                    <td>
                      {item.created_at ? 
                        new Date(item.created_at).toLocaleDateString() : 
                        '-'
                      }
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '40px', color: '#6b7280' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>📝</div>
            <h3 style={{ marginBottom: '8px' }}>No backlog items yet</h3>
            <p>Click "Add New Item" to start managing your project backlog.</p>
          </div>
        )}
      </div>

      {/* Backlog Statistics */}
      <div className="card" style={{ 
        backgroundColor: 'rgba(255, 255, 255, 0.95)', 
        border: '2px solid #8b5cf6',
        boxShadow: '0 4px 6px rgba(139, 92, 246, 0.1)' 
      }}>
        <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#581c87', marginBottom: '16px' }}>
          📊 Backlog Statistics
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
          <div style={{ 
            textAlign: 'center', 
            padding: '16px', 
            backgroundColor: '#dbeafe', 
            borderRadius: '8px',
            border: '2px solid #8b5cf6' 
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#1d4ed8' }}>
              {backlogItems.filter(item => item.status?.toLowerCase() === 'todo').length}
            </div>
            <div style={{ color: '#6b21a8', fontSize: '14px', fontWeight: '600' }}>To Do</div>
          </div>
          <div style={{ 
            textAlign: 'center', 
            padding: '16px', 
            backgroundColor: '#fef3c7', 
            borderRadius: '8px',
            border: '2px solid #8b5cf6' 
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#d97706' }}>
              {backlogItems.filter(item => item.status?.toLowerCase() === 'in-progress').length}
            </div>
            <div style={{ color: '#6b21a8', fontSize: '14px', fontWeight: '600' }}>In Progress</div>
          </div>
          <div style={{ 
            textAlign: 'center', 
            padding: '16px', 
            backgroundColor: '#f0fdf4', 
            borderRadius: '8px',
            border: '2px solid #8b5cf6' 
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#10b981' }}>
              {backlogItems.filter(item => item.status?.toLowerCase() === 'done').length}
            </div>
            <div style={{ color: '#6b21a8', fontSize: '14px', fontWeight: '600' }}>Done</div>
          </div>
          <div style={{ 
            textAlign: 'center', 
            padding: '16px', 
            backgroundColor: '#fee2e2', 
            borderRadius: '8px',
            border: '2px solid #8b5cf6' 
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#dc2626' }}>
              {backlogItems.filter(item => item.status?.toLowerCase() === 'blocked').length}
            </div>
            <div style={{ color: '#6b21a8', fontSize: '14px', fontWeight: '600' }}>Blocked</div>
          </div>
        </div>
      </div>

      {/* Story Points Summary */}
      {backlogItems.length > 0 && (
        <div className="card" style={{ 
          backgroundColor: 'rgba(255, 255, 255, 0.95)', 
          border: '2px solid #8b5cf6',
          boxShadow: '0 4px 6px rgba(139, 92, 246, 0.1)' 
        }}>
          <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#581c87', marginBottom: '16px' }}>
            🎯 Story Points Overview
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
            <div style={{ 
              textAlign: 'center', 
              padding: '16px', 
              backgroundColor: '#ede9fe', 
              borderRadius: '8px',
              border: '2px solid #8b5cf6' 
            }}>
              <div style={{ fontSize: '24px', fontWeight: '700', color: '#7c3aed' }}>
                {backlogItems.reduce((sum, item) => sum + (parseInt(item.story_points) || 0), 0)}
              </div>
              <div style={{ color: '#6b21a8', fontSize: '14px', fontWeight: '600' }}>Total Story Points</div>
            </div>
            <div style={{ 
              textAlign: 'center', 
              padding: '16px', 
              backgroundColor: '#ede9fe', 
              borderRadius: '8px',
              border: '2px solid #8b5cf6' 
            }}>
              <div style={{ fontSize: '24px', fontWeight: '700', color: '#581c87' }}>
                {backlogItems
                  .filter(item => item.status?.toLowerCase() === 'done')
                  .reduce((sum, item) => sum + (parseInt(item.story_points) || 0), 0)
                }
              </div>
              <div style={{ color: '#6b21a8', fontSize: '14px', fontWeight: '600' }}>Completed Points</div>
            </div>
          </div>
        </div>
      )}
      </div>
    </>
  );
};

export default BacklogItems;