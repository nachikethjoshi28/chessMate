// src/App.jsx
import React, { useState } from "react";

import Auth from "./pages/Auth.jsx";
import Onboarding from "./pages/Onboarding.jsx";

import Discovery from "./pages/Discovery.jsx";
import Profile from "./pages/Profile.jsx";
import Matches from "./pages/Matches.jsx";
import ImproveRating from "./pages/ImproveRating.jsx";
import ChatWindow from "./components/ChatWindow.jsx";

const TABS = {
  DISCOVERY: "DISCOVERY",
  MATCHES: "MATCHES",
  IMPROVE: "IMPROVE",
  PROFILE: "PROFILE",
};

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
    console.log("Passed:", profile.name);
  };

  const handleChallenge = (profile) => {
    setChallengedProfiles((prev) =>
      prev.find((p) => p.id === profile.id) ? prev : [...prev, profile]
    );
    if (!isPremium) {
      alert("Challenge sent! Chat unlocks with Premium once you both match.");
    } else {
      alert("Challenge sent! You can chat once they accept.");
    }
  };

  const openChat = (profile) => {
    if (!isPremium) {
      alert("Chat is a Premium feature. Upgrade to unlock messaging.");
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

  return (
    <div className="app-root">
      <header className="app-header">
        <div>
          <div className="app-title">ChessMATE</div>
          <div className="app-tagline">A dating app for chess lovers.</div>

          <div className="nav-tabs">
            <button
              className={`nav-tab ${
                activeTab === TABS.DISCOVERY ? "active" : ""
              }`}
              onClick={() => setActiveTab(TABS.DISCOVERY)}
            >
              Discovery
            </button>
            <button
              className={`nav-tab ${
                activeTab === TABS.MATCHES ? "active" : ""
              }`}
              onClick={() => setActiveTab(TABS.MATCHES)}
            >
              Matches
            </button>
            <button
              className={`nav-tab ${
                activeTab === TABS.IMPROVE ? "active" : ""
              }`}
              onClick={() => setActiveTab(TABS.IMPROVE)}
            >
              Improve Rating
            </button>
            <button
              className={`nav-tab ${
                activeTab === TABS.PROFILE ? "active" : ""
              }`}
              onClick={() => setActiveTab(TABS.PROFILE)}
            >
              Profile
            </button>
          </div>
        </div>

        {isPremium && <span className="premium-badge">Premium</span>}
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

        {activeTab === TABS.IMPROVE && <ImproveRating />}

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
