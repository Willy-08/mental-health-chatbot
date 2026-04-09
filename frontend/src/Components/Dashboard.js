import React from "react";
import "./Dashboard.css";

function Dashboard({ username, onLogout }) {
  return (
    <div className="dashboard">
      <h2>Welcome, {username}!</h2>
      <p>This is your mental health chatbot dashboard.</p>
      <button onClick={onLogout}>Logout</button>
    </div>
  );
}

export default Dashboard;