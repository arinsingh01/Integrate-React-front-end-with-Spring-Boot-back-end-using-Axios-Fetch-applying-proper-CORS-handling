import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import RegisterForm from './components/RegisterForm';
import LoginForm from './components/LoginForm';
import PublicTable from './components/PublicTable';
import Dashboard from './components/Dashboard';

function App() {

  return (
    <Router>
      <div className="app-container">
        <nav>
          <Link to="/">Home (Public)</Link>
          <Link to="/register">Register</Link>
          <Link to="/login">Login</Link>
          <Link to="/dashboard">Dashboard (Protected)</Link>
        </nav>

        <Routes>
          <Route path="/" element={<PublicTable />} />
          <Route path="/register" element={<RegisterForm />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
