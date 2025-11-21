// src/pages/Matches.jsx
import React from "react";

export default function Matches({ likedProfiles, challengedProfiles, onOpenChat }) {
  return (
    <div>
      <h1 style={{ fontSize: 32, marginBottom: 20 }}>Your Matches</h1>

      <div className="matches-list">
        <h2 style={{ marginBottom: 10 }}>Profiles You Liked ❤️</h2>

        {likedProfiles.length === 0 ? (
          <p style={{ opacity: 0.7 }}>You haven't liked anyone yet.</p>
        ) : (
          <ul style={{ listStyle: "none" }}>
            {likedProfiles.map((p) => (
              <li key={p.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span>
                  <strong>{p.name}</strong> • {p.elo} Elo
                </span>
                <button
                  className="btn-challenge"
                  style={{ padding: "6px 10px", fontSize: 13 }}
                  onClick={() => onOpenChat(p)}
                >
                  Chat
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="matches-list" style={{ marginTop: 30 }}>
        <h2 style={{ marginBottom: 10 }}>Profiles You Challenged ⚔</h2>

        {challengedProfiles.length === 0 ? (
          <p style={{ opacity: 0.7 }}>No challenges sent yet.</p>
        ) : (
          <ul style={{ listStyle: "none" }}>
            {challengedProfiles.map((p) => (
              <li key={p.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span>
                  <strong>{p.name}</strong> • {p.elo} Elo
                </span>
                <button
                  className="btn-challenge"
                  style={{ padding: "6px 10px", fontSize: 13 }}
                  onClick={() => onOpenChat(p)}
                >
                  Chat
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
