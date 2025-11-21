// src/components/ChatWindow.jsx
import React, { useState } from "react";

export default function ChatWindow({ profile, messages, onClose, onSend }) {
  const [draft, setDraft] = useState("");

  const handleSend = () => {
    onSend(draft);
    setDraft("");
  };

  return (
    <div className="chat-overlay">
      <div className="chat-panel">
        <div className="chat-header">
          <div>
            <div className="chat-title">Chat with {profile.name}</div>
            <div className="chat-subtitle">~ {profile.elo} Elo</div>
          </div>
          <button className="chat-close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="chat-messages">
          {messages.length === 0 && (
            <div className="chat-empty">No messages yet. Say hi! ♟</div>
          )}
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`chat-bubble ${m.from === "you" ? "me" : "them"}`}
            >
              {m.text}
            </div>
          ))}
        </div>

        <div className="chat-input-row">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Type your message…"
          />
          <button onClick={handleSend}>Send</button>
        </div>
      </div>
    </div>
  );
}
