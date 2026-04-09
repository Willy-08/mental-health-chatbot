import React from 'react';
import './styles/Dashboard.css';

function Dashboard({ user }) {
  return (
    <div className="dashboard-container">
      <h2>Welcome, {user.name}!</h2>
      <p>This is your mental health dashboard.</p>
    </div>
  );
}

export default Dashboard;