import React from "react";

function ChatMessage({ message }) {
  const isUser = message.sender === "user";

  return (
    <div className={`d-flex mb-2 ${isUser ? "justify-content-end" : "justify-content-start"}`}>
      <div
        className={`p-2 rounded ${
          isUser ? "bg-success text-white" : "bg-light"
        }`}
        style={{ maxWidth: "85%", wordBreak: "break-word" }}
      >
        {message.text}
      </div>
    </div>
  );
}

export default ChatMessage;
