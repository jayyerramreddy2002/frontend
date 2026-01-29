import React, { useState } from "react";
import ChatMessage from "./chatMessage";

function ChatWindow({ onClose }) {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hi 👋 I can help plan your trip!" }
  ]);

  const [input, setInput] = useState("");

  function sendMessage() {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    const botMessage = {
      sender: "bot",
      text: getBotReply(input)
    };

    setMessages([...messages, userMessage, botMessage]);
    setInput("");
  }

  function getBotReply(text) {
    const msg = text.toLowerCase();

    if (msg.includes("budget")) return "Tell me your budget 💰";
    if (msg.includes("days")) return "How many days are you planning?";
    if (msg.includes("hello")) return "Hello 😊 How can I help?";
    if (msg.includes("plan")) return "Sure! Enter destination & days above 👆";

    return "I’m here to help with your travel plan ✈️";
  }

  return (
    <div
      className="card position-fixed bottom-0 end-0 m-3 shadow d-flex flex-column"
      style={{
        width: "100%",
        maxWidth: "360px",
        height: "70vh",
        zIndex: 1050
      }}
    >
      {/* Header */}
      <div className="card-header d-flex justify-content-between align-items-center bg-primary text-white">
        <strong>Travel Assistant</strong>
        <button className="btn btn-sm btn-light" onClick={onClose}>
          ✖
        </button>
      </div>

      {/* Messages */}
      <div className="card-body overflow-auto flex-grow-1">
        {messages.map((msg, index) => (
          <ChatMessage key={index} message={msg} />
        ))}
      </div>

      {/* Input */}
      <div className="card-footer">
        <div className="d-flex gap-2">
          <input
            className="form-control"
            placeholder="Type a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button className="btn btn-primary" onClick={sendMessage}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default ChatWindow;
