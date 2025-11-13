import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const ImpLinks = () => {
  const [links] = useState([
    {
      id: 1,
      name: 'Test Environment',
      url: 'https://test.example.com',
      category: 'Environments',
      description: 'Main testing environment'
    },
    {
      id: 2,
      name: 'Documentation',
      url: 'https://docs.example.com',
      category: 'Documentation',
      description: 'Project documentation and guides'
    },
    {
      id: 3,
      name: 'Jenkins',
      url: 'https://jenkins.example.com',
      category: 'CI/CD',
      description: 'Build and deployment pipeline'
    }
  ]);



  return (
    <>
      {/* Full page indigo background */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: '#f0f9ff',
        zIndex: -1
      }}></div>
      
      {/* Main content with normal container */}
      <div className="container" style={{ 
        position: 'relative', 
        paddingTop: '5px' 
      }}>
        <div className="flex justify-between items-center mb-8" style={{ marginTop: '-10px' }}>
          <Link 
            to="/" 
            className="btn btn-outline" 
            style={{ 
              padding: '8px 16px', 
              fontSize: '15px',
              minWidth: 'auto',
              backgroundColor: '#6366f1',
              color: 'white',
              border: '2px solid #4f46e5',
              borderRadius: '8px'
            }}
          >
            ← Home Page
          </Link>
        </div>

        {/* Links Section */}
        <div className="card" style={{ 
          backgroundColor: 'rgba(255, 255, 255, 0.95)', 
          border: '2px solid #6366f1',
          boxShadow: '0 4px 6px rgba(99, 102, 241, 0.1)' 
        }}>
          <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#312e81', marginBottom: '20px' }}>
            🔗 Important Links & Resources
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {links.map((link) => (
              <div key={link.id} style={{
                padding: '16px',
                backgroundColor: '#e0e7ff',
                borderRadius: '8px',
                border: '2px solid #6366f1'
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: '8px'
                }}>
                  <h4 style={{
                    fontSize: '16px',
                    fontWeight: '600',
                    color: '#312e81',
                    margin: 0
                  }}>{link.name}</h4>
                  <span style={{
                    fontSize: '12px',
                    backgroundColor: '#6366f1',
                    color: 'white',
                    padding: '2px 8px',
                    borderRadius: '12px',
                    fontWeight: '500'
                  }}>{link.category}</span>
                </div>
                <p style={{
                  fontSize: '14px',
                  color: '#4338ca',
                  margin: '8px 0',
                  lineHeight: '1.4'
                }}>{link.description}</p>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-block',
                    padding: '8px 12px',
                    backgroundColor: '#6366f1',
                    color: 'white',
                    textDecoration: 'none',
                    borderRadius: '6px',
                    fontSize: '14px',
                    fontWeight: '500',
                    transition: 'background-color 0.2s'
                  }}
                  onMouseOver={(e) => e.target.style.backgroundColor = '#4f46e5'}
                  onMouseOut={(e) => e.target.style.backgroundColor = '#6366f1'}
                >
                  Open Link →
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Files Section */}
        <div className="card" style={{ 
          backgroundColor: 'rgba(255, 255, 255, 0.95)', 
          border: '2px solid #6366f1',
          boxShadow: '0 4px 6px rgba(99, 102, 241, 0.1)' 
        }}>
          <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#312e81', marginBottom: '20px' }}>
            📁 Important Files & Documents
          </h3>
          
          <div style={{ textAlign: 'center', padding: '40px', color: '#6b7280' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>📁</div>
            <h3 style={{ marginBottom: '8px' }}>No files uploaded yet</h3>
            <p>File upload functionality can be added here.</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default ImpLinks;