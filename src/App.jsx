// src/App.jsx
import React, { useState } from "react";

import Auth from "./pages/Auth.jsx";
import Onboarding from "./pages/Onboarding.jsx";

import Discovery from "./pages/Discovery.jsx";
import Profile from "./pages/Profile.jsx";
import Matches from "./pages/Matches.jsx";
import Play from "./pages/Play.jsx";
import ChatWindow from "./components/ChatWindow.jsx";

const TABS = {
  DISCOVERY: "DISCOVERY",
  MATCHES: "MATCHES",
  PLAY: "PLAY",
  PROFILE: "PROFILE",
};

// --- NEW HELPER FUNCTION ---
const getPremiumIcon = (gender) => {
  switch (gender?.toLowerCase()) {
    case 'male':
      return '♚'; // King for men
    case 'female':
      return '♛'; // Queen for women
    default:
      return '♞'; // Knight for other/non-binary
  }
};
// -------------------------

export default function App() {
  // ---- AUTH + ONBOARDING ----
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [userProfile, setUserProfile] = useState(null);

  // ---- MAIN APP STATE ----
  const [activeTab, setActiveTab] = useState(TABS.DISCOVERY);
  const [isPremium, setIsPremium] = useState(false);
  const [likedProfiles, setLikedProfiles] = useState([]);
  const [challengedProfiles, setChallengedProfiles] = useState([]);

  // chat: messages per profile.id
  const [messagesByProfile, setMessagesByProfile] = useState({});
  const [activeChatProfile, setActiveChatProfile] = useState(null);

  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
  };

  const handleOnboardingComplete = (profileData) => {
    setUserProfile(profileData);
    setIsOnboarded(true);
  };

  const handleLike = (profile) => {
    setLikedProfiles((prev) =>
      prev.find((p) => p.id === profile.id) ? prev : [...prev, profile]
    );
  };

  const handlePass = (profile) => {
    console.log("Skipped:", profile.name);
  };

  const handleChallenge = (profile) => {
    setChallengedProfiles((prev) =>
      prev.find((p) => p.id === profile.id) ? prev : [...prev, profile]
    );
    if (!isPremium) {
      console.log("Challenge sent! Requires Premium to chat on match.");
    } else {
      console.log("Challenge sent! Chat will open once accepted.");
    }
  };

  const openChat = (profile) => {
    if (!isPremium) {
      console.log("Chat is a Premium feature. Upgrade to unlock messaging.");
      return;
    }
    setActiveChatProfile(profile);
  };

  const closeChat = () => setActiveChatProfile(null);

  const sendMessage = (profileId, text, from = "you") => {
    if (!text.trim()) return;
    setMessagesByProfile((prev) => {
      const existing = prev[profileId] || [];
      return {
        ...prev,
        [profileId]: [...existing, { from, text, ts: Date.now() }],
      };
    });
  };

  // GATES
  if (!isAuthenticated) {
    return <Auth onAuthSuccess={handleAuthSuccess} />;
  }

  if (!isOnboarded) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  // --- THEME LOGIC ---
  const themeClass = isPremium ? 'premium-gold' : '';
  const premiumIcon = isPremium ? getPremiumIcon(userProfile?.gender) : '';
  // -------------------


  return (
    <div className={`app-root ${themeClass}`}>
      <header className="app-header">
        <div className="header-content">
          <div className="app-title">
            <span className="app-logo">♔♕</span> ChessMATE
          </div>
          <div className="app-tagline">A dating app for strategic minds.</div>

          <div className="nav-tabs">
            <button
              className={`nav-tab ${activeTab === TABS.DISCOVERY ? "active" : ""
                }`}
              onClick={() => setActiveTab(TABS.DISCOVERY)}
            >
              <span className="tab-icon">♜</span> Discovery
            </button>
            <button
              className={`nav-tab ${activeTab === TABS.MATCHES ? "active" : ""
                }`}
              onClick={() => setActiveTab(TABS.MATCHES)}
            >
              <span className="tab-icon">❤️</span> Matches
            </button>
            <button
              className={`nav-tab ${activeTab === TABS.PLAY ? "active" : ""}`}
              onClick={() => setActiveTab(TABS.PLAY)}
            >
              <span className="tab-icon">⚔</span> Play
            </button>

            <button
              className={`nav-tab ${activeTab === TABS.PROFILE ? "active" : ""
                }`}
              onClick={() => setActiveTab(TABS.PROFILE)}
            >
              <span className="tab-icon">♚</span> Profile
            </button>
          </div>
        </div>

        {isPremium && <span className="premium-badge">{premiumIcon} Royal Member</span>}
      </header>

      <main className="app-main">
        {activeTab === TABS.DISCOVERY && (
          <Discovery
            userProfile={userProfile}
            onLike={handleLike}
            onPass={handlePass}
            onChallenge={handleChallenge}
          />
        )}

        {activeTab === TABS.MATCHES && (
          <Matches
            likedProfiles={likedProfiles}
            challengedProfiles={challengedProfiles}
            onOpenChat={openChat}
          />
        )}

        {activeTab === TABS.PLAY && (
          <Play
            userProfile={userProfile}
            onInvite={(p) => console.log("Invite sent:", p)}
          />
        )}


        {activeTab === TABS.PROFILE && (
          <Profile
            initialProfile={userProfile}
            isPremium={isPremium}
            setIsPremium={setIsPremium}
          />
        )}
      </main>

      {activeChatProfile && (
        <ChatWindow
          profile={activeChatProfile}
          messages={messagesByProfile[activeChatProfile.id] || []}
          onClose={closeChat}
          onSend={(text) => sendMessage(activeChatProfile.id, text)}
        />
      )}
    </div>
  );
}