import { useState } from 'react';
import { signup } from '../api/api';
import { useNavigate } from 'react-router-dom';

export default function Signup() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const handleSignup = async () => {
        const res = await signup({ username, password });
        setMessage(res);
        if(res === "Signup successful"){
            navigate('/login');
        }
    };

    return (
        <div className="auth-container">
            <h2>Signup</h2>
            <input placeholder="Username" value={username} onChange={(e)=>setUsername(e.target.value)}/>
            <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
            <button onClick={handleSignup}>Signup</button>
            <p>{message}</p>
        </div>
    )
}