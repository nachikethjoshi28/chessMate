import React from "react";

export default function Profile({ initialProfile, isPremium, setIsPremium }) {
  if (!initialProfile) {
    // New loading state: Chess-themed, animated loading.
    return (
      <div className="profile-container loading-profile">
        <h1 className="onb-title">Calculating Strategy...</h1>
        <div className="loading-animation">
          <span style={{ fontSize: 40 }}>♚</span>
          <span style={{ fontSize: 40 }}> vs </span>
          <span style={{ fontSize: 40 }}>♛</span>
        </div>
      </div>
    );
  }

  const { firstName, dob, gender, lookingFor, ethnicity, religion, location, photos, estimatedElo } =
    initialProfile;

  // Function to render section headings with thematic icons
  const ThematicHeading = ({ title, icon }) => (
    <h2 className="profile-section-heading">
      <span className="profile-icon">{icon}</span> {title}
    </h2>
  );

  return (
    <div className="profile-container">
      <h1 className="profile-main-title">Your Royal Profile 👑</h1>

      {/* BASIC INFO */}
      <div className="profile-section">
        <ThematicHeading title="Basic Information" icon="♚" />
        <p><b>Name:</b> {firstName}</p>
        <p><b>Date of Birth:</b> {dob.d}-{dob.m}-{dob.y}</p>
        <p><b>Gender:</b> {gender}</p>
        <p><b>Seeking:</b> {lookingFor}</p>
      </div>

      {/* ETHNICITY & RELIGION */}
      <div className="profile-section">
        <ThematicHeading title="Background & Allegiance" icon="♙" />
        <p><b>Ethnicity:</b> {ethnicity}</p>
        <p><b>Religion:</b> {religion}</p>
      </div>

      {/* LOCATION */}
      <div className="profile-section">
        <ThematicHeading title="Location Fortress" icon="♜" />
        <p>{location}</p>
      </div>

      {/* PHOTOS */}
      <div className="profile-section">
        <ThematicHeading title="Your Royal Gallery" icon="🖼️" />

        <div className="photo-gallery">
          {photos.map((p, i) => (
            <img
              key={i}
              src={p}
              alt={`Profile Photo ${i + 1}`}
              className="gallery-photo"
            />
          ))}
        </div>
      </div>

      {/* RATING */}
      <div className="profile-section">
        <ThematicHeading title="Strategic Rating" icon="🏆" />
        <div className="elo-display">
          <span>{estimatedElo}</span> <span className="elo-unit">Elo</span>
        </div>
        <p className="elo-subtext">Your calculated strength on the board.</p>
      </div>

      {/* PREMIUM SECTION */}
      <div className="profile-premium-section">
        <ThematicHeading title="Membership Status" icon="💎" />

        {isPremium ? (
          <p className="premium-active-message">
            You hold the **Royal Title** – Premium Member 👑
          </p>
        ) : (
          <>
            <p className="premium-pitch-text">
              Unlock unlimited chat, unlimited challenges, and boosted visibility.
              Claim your rightful place on the board.
            </p>

            <div className="upgrade-options">
              <button
                className="upgrade-btn"
                onClick={() => setIsPremium(true)}
              >
                1 Month – $15.99
              </button>

              <button
                className="upgrade-btn"
                onClick={() => setIsPremium(true)}
              >
                3 Months – $33.99
              </button>

              <button
                className="upgrade-btn"
                onClick={() => setIsPremium(true)}
              >
                6 Months – $55.99
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}