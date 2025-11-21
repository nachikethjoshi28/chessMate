// src/pages/Play.jsx
import React, { useState } from "react";

export default function Play({ userProfile, onInvite }) {
  const [mode, setMode] = useState("none");

  return (
    <div>
      <h1 style={{ fontSize: 32, marginBottom: 20 }}>Play Chess ♟</h1>

      {/* MODE SELECTOR */}
      <div className="matches-list" style={{ marginBottom: 20 }}>
        <h2>Select Mode</h2>

        <button className="btn-like" onClick={() => setMode("bot")}>
          Play vs Bot 🤖
        </button>

        <button className="btn-challenge" onClick={() => setMode("random")}>
          Random Matchmaking 🎲
        </button>

        <button className="btn-like" onClick={() => setMode("datechallenge")}>
          Challenge to Date ❤️
        </button>

        <button className="btn-pass" onClick={() => setMode("invite")}>
          Invite a User 📩
        </button>
      </div>

      {/* BOT MODE */}
      {mode === "bot" && <BotPlay />}

      {/* RANDOM MATCHMAKING */}
      {mode === "random" && <RandomMatchmaking />}

      {/* CHALLENGE TO DATE */}
      {mode === "datechallenge" && (
        <DateChallenge userProfile={userProfile} />
      )}

      {/* INVITE USER */}
      {mode === "invite" && <InvitePlayer onInvite={onInvite} />}
    </div>
  );
}

/* --------------------------------------------------------------------- */
/* 🎮 BOT PLAY – User selects difficulty */
/* --------------------------------------------------------------------- */
function BotPlay() {
  const levels = [1, 2, 3, 4, 5, 6, 7, 8];

  return (
    <div className="matches-list">
      <h2>Play vs Bot</h2>
      <p>Select bot strength:</p>

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        {levels.map((lvl) => (
          <button
            key={lvl}
            className="btn-like"
            style={{ width: 80 }}
            onClick={() => alert(`Starting bot game level ${lvl}`)}
          >
            Lvl {lvl}
          </button>
        ))}
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------- */
/* 🎲 RANDOM MATCHMAKING – Any opponent */
/* --------------------------------------------------------------------- */
function RandomMatchmaking() {
  return (
    <div className="matches-list">
      <h2>Random Matchmaking 🎲</h2>
      <p>We'll pair you with the next available player online.</p>
      <button
        className="btn-like"
        onClick={() => alert("Searching for opponent…")}
      >
        Find Opponent
      </button>
    </div>
  );
}

/* --------------------------------------------------------------------- */
/* ❤️ CHALLENGE TO DATE MATCHMAKING */
/* --------------------------------------------------------------------- */
function DateChallenge({ userProfile }) {
  const [genderPref, setGenderPref] = useState("Any");

  return (
    <div className="matches-list">
      <h2>Challenge to Date ❤️</h2>

      <p>We'll match you with someone who fits your dating preferences.</p>

      <label style={{ display: "block", marginTop: 10 }}>
        Preferred Opponent Gender:
      </label>
      <select
        value={genderPref}
        onChange={(e) => setGenderPref(e.target.value)}
        style={{ marginTop: 6 }}
      >
        <option value="Any">Doesn’t Matter</option>
        <option value="Male">Men</option>
        <option value="Female">Women</option>
      </select>

      {/* <p style={{ fontSize: 14, opacity: 0.7, marginTop: 10 }}>
        Matching by:
        <br />• Your dating preferences
        <br />• Elo ±100
        <br />• Ethnicity & religion  
        <br />• What you're looking for
      </p> */}

      <button
        className="btn-like"
        style={{ marginTop: 10 }}
        onClick={() => alert("Finding a date-compatible match…")}
      >
        Find Match ❤️⚔
      </button>
    </div>
  );
}

/* --------------------------------------------------------------------- */
/* 📩 INVITE A PLAYER */
/* --------------------------------------------------------------------- */
function InvitePlayer({ onInvite }) {
  const [username, setUsername] = useState("");

  const invite = () => {
    if (!username.trim()) return;
    alert(`Invite sent to ${username}!`);
    onInvite(username);
  };

  return (
    <div className="matches-list">
      <h2>Invite Player 📩</h2>
      <input
        style={{ width: "100%", marginBottom: 10 }}
        placeholder="Enter username…"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <button className="btn-like" onClick={invite}>
        Send Invite
      </button>
    </div>
  );
}
