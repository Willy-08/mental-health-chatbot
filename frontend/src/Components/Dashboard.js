import React from 'react';
import './Dashboard.css';

function Dashboard({ user }) {
  return (
    <div className="dashboard">
      <h1>Welcome, {user.name}</h1>
      <p>You are now logged in.</p>
    </div>
  );
}

export default Dashboard;