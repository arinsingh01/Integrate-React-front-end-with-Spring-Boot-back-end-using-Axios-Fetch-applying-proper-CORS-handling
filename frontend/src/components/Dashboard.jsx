import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/protected/data')
      .then(response => {
        setData(response.data);
      })
      .catch(err => {
        // Interceptor should handle 401, but we can catch other errors here
        if (err.response && err.response.status !== 401) {
             setError('Failed to fetch protected data.');
        }
      });
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="card">
      <h2 className="title">Protected Dashboard</h2>
      
      {error && <div className="message error">{error}</div>}
      
      {data ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <p><strong>Message:</strong> {data.message}</p>
          <p><strong>Authenticated User:</strong> {data.user}</p>
          <p><strong>Secret Code:</strong> <span style={{ fontFamily: 'monospace', color: 'var(--primary)' }}>{data.secretCode}</span></p>
          <button onClick={handleLogout} style={{ marginTop: '1rem', background: 'var(--error)', width: 'max-content' }}>
            Logout
          </button>
        </div>
      ) : (
        <p>Loading secure data...</p>
      )}
    </div>
  );
};

export default Dashboard;
