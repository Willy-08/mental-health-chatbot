import { useState } from 'react';
import { sendMessage } from '../api/api';

export default function ChatDashboard() {
    const [message, setMessage] = useState('');
    const [chatHistory, setChatHistory] = useState([]);

    const handleSend = async () => {
        const res = await sendMessage(message);
        setChatHistory([...chatHistory, { user: message, bot: res }]);
        setMessage('');
    };

    return (
        <div className="chat-container">
            <h2>Mental Health Chatbot</h2>
            <div className="chat-box">
                {chatHistory.map((chat, idx) => (
                    <div key={idx}>
                        <p><b>You:</b> {chat.user}</p>
                        <p><b>Bot:</b> {chat.bot}</p>
                    </div>
                ))}
            </div>
            <input value={message} onChange={(e)=>setMessage(e.target.value)} placeholder="Type your message"/>
            <button onClick={handleSend}>Send</button>
        </div>
    )
}