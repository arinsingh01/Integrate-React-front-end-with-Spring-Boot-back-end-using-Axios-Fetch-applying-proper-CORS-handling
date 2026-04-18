import React, { useState } from 'react';
import api from '../api/axios';

const RegisterForm = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });
    
    try {
      const response = await api.post('/auth/register', { username, password });
      if (response.status === 201) {
        setStatus({ type: 'success', message: 'User registered successfully!' });
      }
    } catch (error) {
      if (error.response && error.response.status === 400) {
        setStatus({ type: 'error', message: error.response.data.message || 'Username already taken.' });
      } else {
        setStatus({ type: 'error', message: 'An unexpected error occurred.' });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2 className="title">Register</h2>
      {status.message && (
        <div className={`message ${status.type}`}>
          {status.message}
        </div>
      )}
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          placeholder="Username" 
          value={username} 
          onChange={(e) => setUsername(e.target.value)} 
          required 
        />
        <input 
          type="password" 
          placeholder="Password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          required 
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Registering...' : 'Register'}
        </button>
      </form>
    </div>
  );
};

export default RegisterForm;
