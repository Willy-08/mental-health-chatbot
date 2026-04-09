import React, { useState } from "react";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Dashboard from "./components/Dashboard";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [showSignup, setShowSignup] = useState(false);

  const handleLogin = (username) => {
    setUser(username);
  };

  const handleLogout = () => {
    setUser(null);
    setShowSignup(false);
  };

  return (
    <div className="App">
      {!user && (
        <>
          {showSignup ? (
            <Signup onSignupSuccess={handleLogin} switchToLogin={() => setShowSignup(false)} />
          ) : (
            <Login onLoginSuccess={handleLogin} switchToSignup={() => setShowSignup(true)} />
          )}
        </>
      )}
      {user && <Dashboard username={user} onLogout={handleLogout} />}
    </div>
  );
}

export default App;