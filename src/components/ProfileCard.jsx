import React from "react";

export default function ProfileCard({ profile }) {
  if (!profile) return null;

  return (
    <div style={{ position: "relative" }}>
      <div className="profile-card">
        {/* PROFILE IMAGE */}
        <img
          src={profile.mainPhoto}
          alt={profile.name}
          className="profile-img"
        />

        {/* TEXT SECTION */}
        <div className="profile-info">
          <h2>
            {profile.name}, {profile.age}
          </h2>

          <p className="elo">~ {profile.elo} Elo</p>

          <p className="meta">
            {profile.city} • Looking for {profile.lookingFor}
          </p>

          <p className="bio">{profile.bio}</p>

          {/* TAGS */}
          <div className="tags">
            {profile.tags?.map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
