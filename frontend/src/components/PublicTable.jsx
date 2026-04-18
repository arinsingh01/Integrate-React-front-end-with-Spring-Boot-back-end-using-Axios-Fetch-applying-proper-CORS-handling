import React, { useState, useEffect } from 'react';
import api from '../api/axios';

const PublicTable = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/public/data')
      .then(response => {
        setData(response.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError('Failed to load public data.');
        setLoading(false);
      });
  }, []);

  return (
    <div className="card">
      <h2 className="title">Public Projects Data</h2>
      {loading && <p>Loading data...</p>}
      {error && <div className="message error">{error}</div>}
      
      {!loading && !error && (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Project Name</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>
                  <span style={{
                    color: item.status === 'Active' ? 'var(--success)' : (item.status === 'Pending' ? '#f59e0b' : '#3b82f6')
                  }}>
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default PublicTable;
