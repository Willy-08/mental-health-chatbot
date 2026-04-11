import { useState } from "react";
import api from "../api/api";

export default function Dashboard() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  const sendMessage = async () => {
    const userMsg = { sender: "user", text: message };
    setChat([...chat, userMsg]);

    try {
      const res = await api.post("/chat", {
        message,
      });

      const botMsg = { sender: "bot", text: res.data.reply };
      setChat((prev) => [...prev, botMsg]);

    } catch (err) {
      console.log(err);
    }

    setMessage("");
  };

  return (
    <div>
      <h2>AI Mental Health Chatbot</h2>

      <div>
        {chat.map((c, i) => (
          <p key={i}>
            <b>{c.sender}:</b> {c.text}
          </p>
        ))}
      </div>

      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type message..."
      />

      <button onClick={sendMessage}>Send</button>
    </div>
  );
}