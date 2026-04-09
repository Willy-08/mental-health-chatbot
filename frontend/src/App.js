import React, { useState } from 'react';
import Login from './components/Login';
import Signup from './components/Signup';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  const [user, setUser] = useState(null); // Stores logged-in user
  const [isSigningUp, setIsSigningUp] = useState(false); // Toggle between login/signup

  return (
    <div className="App">
      {!user ? (
        <div className="auth-container">
          {isSigningUp ? (
            <Signup setUser={setUser} switchToLogin={() => setIsSigningUp(false)} />
          ) : (
            <Login setUser={setUser} switchToSignup={() => setIsSigningUp(true)} />
          )}
        </div>
      ) : (
        <Dashboard user={user} />
      )}
    </div>
  );
}

export default App;