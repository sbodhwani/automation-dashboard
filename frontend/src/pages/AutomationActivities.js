import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const AutomationActivities = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchActivities();
  }, []);

  const fetchActivities = async () => {
    try {
      const response = await axios.get('/api/automation-activities');
      setActivities(response.data);
    } catch (err) {
      setError('Failed to fetch automation activities');
      console.error('Error fetching activities:', err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const statusClass = {
      'completed': 'badge-success',
      'in-progress': 'badge-warning',
      'pending': 'badge-info',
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
    return <div className="loading">Loading automation activities...</div>;
  }

  return (
    <>
      {/* Full page orange background */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: '#fefbf3',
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
              backgroundColor: '#f59e0b',
              color: 'white',
              border: '2px solid #d97706',
              borderRadius: '8px'
            }}
          >
            ← Home Page
          </Link>
        </div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="page-title" style={{ 
            color: '#92400e', 
            fontSize: '28px',
            fontWeight: '700',
            textShadow: '0 2px 4px rgba(245, 158, 11, 0.1)' 
          }}>⚙️ Automation Activities Tracker</h2>
          <div className="flex items-center gap-4">
            <button className="btn btn-primary" style={{
              backgroundColor: '#f59e0b',
              borderColor: '#d97706'
            }}>
              ➕ Add New Activity
            </button>
          </div>
        </div>

      {error && <div className="error">{error}</div>}

      <div className="card" style={{ 
        backgroundColor: 'rgba(255, 255, 255, 0.95)', 
        border: '2px solid #f59e0b',
        boxShadow: '0 4px 6px rgba(245, 158, 11, 0.1)' 
      }}>
        <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#92400e', marginBottom: '20px' }}>
          ⚙️ Automation Tasks & Activities
        </h3>
        
        {activities.length > 0 ? (
          <div className="table-container" style={{ 
            border: '2px solid #f59e0b',
            borderRadius: '12px' 
          }}>
            <table className="table" style={{ 
              borderCollapse: 'collapse' 
            }}>
              <thead>
                <tr style={{ backgroundColor: '#fef3c7' }}>
                  <th style={{ 
                    backgroundColor: '#fef3c7', 
                    color: '#92400e', 
                    fontWeight: '700',
                    borderBottom: '2px solid #f59e0b' 
                  }}>Activity Name</th>
                  <th style={{ 
                    backgroundColor: '#fef3c7', 
                    color: '#92400e', 
                    fontWeight: '700',
                    borderBottom: '2px solid #f59e0b' 
                  }}>Description</th>
                  <th style={{ 
                    backgroundColor: '#fef3c7', 
                    color: '#92400e', 
                    fontWeight: '700',
                    borderBottom: '2px solid #f59e0b' 
                  }}>Status</th>
                  <th style={{ 
                    backgroundColor: '#fef3c7', 
                    color: '#92400e', 
                    fontWeight: '700',
                    borderBottom: '2px solid #f59e0b' 
                  }}>Priority</th>
                  <th style={{ 
                    backgroundColor: '#fef3c7', 
                    color: '#92400e', 
                    fontWeight: '700',
                    borderBottom: '2px solid #f59e0b' 
                  }}>Estimated Hours</th>
                  <th style={{ 
                    backgroundColor: '#fef3c7', 
                    color: '#92400e', 
                    fontWeight: '700',
                    borderBottom: '2px solid #f59e0b' 
                  }}>Actual Hours</th>
                  <th style={{ 
                    backgroundColor: '#fef3c7', 
                    color: '#92400e', 
                    fontWeight: '700',
                    borderBottom: '2px solid #f59e0b' 
                  }}>Start Date</th>
                  <th style={{ 
                    backgroundColor: '#fef3c7', 
                    color: '#92400e', 
                    fontWeight: '700',
                    borderBottom: '2px solid #f59e0b' 
                  }}>End Date</th>
                </tr>
              </thead>
              <tbody>
                {activities.map((activity) => (
                  <tr key={activity.id}>
                    <td style={{ fontWeight: '500' }}>{activity.activity_name}</td>
                    <td style={{ maxWidth: '250px' }}>
                      {activity.description ? (
                        <div style={{ 
                          overflow: 'hidden', 
                          textOverflow: 'ellipsis', 
                          whiteSpace: 'nowrap' 
                        }}>
                          {activity.description}
                        </div>
                      ) : '-'}
                    </td>
                    <td>
                      <span className={getStatusBadge(activity.status)}>
                        {activity.status || 'Pending'}
                      </span>
                    </td>
                    <td>
                      <span className={getPriorityBadge(activity.priority)}>
                        {activity.priority || 'Medium'}
                      </span>
                    </td>
                    <td>{activity.estimated_hours || '-'}</td>
                    <td>{activity.actual_hours || '-'}</td>
                    <td>
                      {activity.start_date ? 
                        new Date(activity.start_date).toLocaleDateString() : 
                        '-'
                      }
                    </td>
                    <td>
                      {activity.end_date ? 
                        new Date(activity.end_date).toLocaleDateString() : 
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
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>⚙️</div>
            <h3 style={{ marginBottom: '8px' }}>No automation activities yet</h3>
            <p>Click "Add New Activity" to start tracking your automation tasks.</p>
          </div>
        )}
      </div>

      {/* Progress Overview */}
      <div className="card" style={{ 
        backgroundColor: 'rgba(255, 255, 255, 0.95)', 
        border: '2px solid #f59e0b',
        boxShadow: '0 4px 6px rgba(245, 158, 11, 0.1)' 
      }}>
        <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#92400e', marginBottom: '16px' }}>
          📈 Progress Overview
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
          <div style={{ 
            textAlign: 'center', 
            padding: '16px', 
            backgroundColor: '#f0fdf4', 
            borderRadius: '8px',
            border: '2px solid #f59e0b' 
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#10b981' }}>
              {activities.filter(a => a.status?.toLowerCase() === 'completed').length}
            </div>
            <div style={{ color: '#b45309', fontSize: '14px', fontWeight: '600' }}>Completed</div>
          </div>
          <div style={{ 
            textAlign: 'center', 
            padding: '16px', 
            backgroundColor: '#fef3c7', 
            borderRadius: '8px',
            border: '2px solid #f59e0b' 
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#d97706' }}>
              {activities.filter(a => a.status?.toLowerCase() === 'in-progress').length}
            </div>
            <div style={{ color: '#b45309', fontSize: '14px', fontWeight: '600' }}>In Progress</div>
          </div>
          <div style={{ 
            textAlign: 'center', 
            padding: '16px', 
            backgroundColor: '#dbeafe', 
            borderRadius: '8px',
            border: '2px solid #f59e0b' 
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#1d4ed8' }}>
              {activities.filter(a => a.status?.toLowerCase() === 'pending').length}
            </div>
            <div style={{ color: '#b45309', fontSize: '14px', fontWeight: '600' }}>Pending</div>
          </div>
          <div style={{ 
            textAlign: 'center', 
            padding: '16px', 
            backgroundColor: '#fee2e2', 
            borderRadius: '8px',
            border: '2px solid #f59e0b' 
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#dc2626' }}>
              {activities.filter(a => a.status?.toLowerCase() === 'blocked').length}
            </div>
            <div style={{ color: '#b45309', fontSize: '14px', fontWeight: '600' }}>Blocked</div>
          </div>
        </div>
      </div>

      {/* Time Tracking Summary */}
      {activities.length > 0 && (
        <div className="card" style={{ 
          backgroundColor: 'rgba(255, 255, 255, 0.95)', 
          border: '2px solid #f59e0b',
          boxShadow: '0 4px 6px rgba(245, 158, 11, 0.1)' 
        }}>
          <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#92400e', marginBottom: '16px' }}>
            ⏱️ Time Tracking Summary
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
            <div style={{ 
              textAlign: 'center', 
              padding: '16px', 
              backgroundColor: '#fef3c7', 
              borderRadius: '8px',
              border: '2px solid #f59e0b' 
            }}>
              <div style={{ fontSize: '24px', fontWeight: '700', color: '#d97706' }}>
                {activities.reduce((sum, a) => sum + (parseFloat(a.estimated_hours) || 0), 0).toFixed(1)}h
              </div>
              <div style={{ color: '#b45309', fontSize: '14px', fontWeight: '600' }}>Total Estimated</div>
            </div>
            <div style={{ 
              textAlign: 'center', 
              padding: '16px', 
              backgroundColor: '#fef3c7', 
              borderRadius: '8px',
              border: '2px solid #f59e0b' 
            }}>
              <div style={{ fontSize: '24px', fontWeight: '700', color: '#92400e' }}>
                {activities.reduce((sum, a) => sum + (parseFloat(a.actual_hours) || 0), 0).toFixed(1)}h
              </div>
              <div style={{ color: '#b45309', fontSize: '14px', fontWeight: '600' }}>Total Actual</div>
            </div>
          </div>
        </div>
      )}
      </div>
    </>
  );
};

export default AutomationActivities;