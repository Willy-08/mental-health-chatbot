import { useState } from 'react';
import { login } from '../api/api';
import { useNavigate } from 'react-router-dom';

export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const handleLogin = async () => {
        const res = await login({ username, password });
        setMessage(res);
        if(res === "Login successful"){
            navigate('/chat');
        }
    };

    return (
        <div className="auth-container">
            <h2>Login</h2>
            <input placeholder="Username" value={username} onChange={(e)=>setUsername(e.target.value)}/>
            <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
            <button onClick={handleLogin}>Login</button>
            <p>{message}</p>
        </div>
    )
}