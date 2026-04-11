import React, { useState, useEffect } from "react";
import { sendMessage, getHistory } from "../services/api";

function Dashboard() {

  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  const email = localStorage.getItem("userEmail");

  useEffect(() => {

    loadHistory();

  }, []);

  const loadHistory = async () => {

    try {

      const res = await getHistory(email);

      setChat(res.data);

    } catch {

      console.log("No history yet");

    }

  };

  const handleSend = async () => {

    if (!message) return;

    const res = await sendMessage(message, email);

    const newChat = {

      userMessage: message,
      botResponse: res.data

    };

    setChat([...chat, newChat]);

    setMessage("");

  };

  return (

    <div className="dashboard">

      <h2>Mental Health Chatbot</h2>

      <div className="chat-window">

        {chat.map((c, i) => (

          <div key={i}>

            <p className="user">
              <b>You:</b> {c.userMessage}
            </p>

            <p className="bot">
              <b>Bot:</b> {c.botResponse}
            </p>

          </div>

        ))}

      </div>

      <div className="chat-input">

        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message"
        />

        <button onClick={handleSend}>Send</button>

      </div>

    </div>
  );
}

export default Dashboard;