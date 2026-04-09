import React, { useState } from 'react';
import './styles/App.css';
import Login from './Login';
import Dashboard from './Dashboard';
import Navbar from './Navbar';

function App() {
  const [user, setUser] = useState(null);

  return (
    <div className="App">
      <Navbar />
      {user ? <Dashboard user={user} /> : <Login setUser={setUser} />}
    </div>
  );
}

export default App;