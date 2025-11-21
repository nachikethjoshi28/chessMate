import React from "react";

export default function Profile({ initialProfile, isPremium, setIsPremium }) {
  if (!initialProfile) {
    return <div>Loading profile…</div>;
  }

  const { firstName, dob, gender, lookingFor, ethnicity, religion, location, photos, estimatedElo } =
    initialProfile;

  return (
    <div className="profile-container">
      <h1 style={{ fontSize: 32, marginBottom: 20 }}>Your Profile</h1>

      {/* BASIC INFO */}
      <div style={{ marginBottom: 25 }}>
        <h2 style={{ marginBottom: 10 }}>Basic Information</h2>
        <p><b>Name:</b> {firstName}</p>
        <p><b>Date of Birth:</b> {dob.d}-{dob.m}-{dob.y}</p>
        <p><b>Gender:</b> {gender}</p>
        <p><b>Looking For:</b> {lookingFor}</p>
      </div>

      {/* ETHNICITY & RELIGION */}
      <div style={{ marginBottom: 25 }}>
        <h2 style={{ marginBottom: 10 }}>Background</h2>
        <p><b>Ethnicity:</b> {ethnicity}</p>
        <p><b>Religion:</b> {religion}</p>
      </div>

      {/* LOCATION */}
      <div style={{ marginBottom: 25 }}>
        <h2 style={{ marginBottom: 10 }}>Location</h2>
        <p>{location}</p>
      </div>

      {/* PHOTOS */}
      <div style={{ marginBottom: 25 }}>
        <h2 style={{ marginBottom: 10 }}>Your Photos</h2>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          {photos.map((p, i) => (
            <img
              key={i}
              src={p}
              alt=""
              style={{
                width: 120,
                height: 120,
                borderRadius: 14,
                objectFit: "cover",
                border: "1px solid #1f2937",
              }}
            />
          ))}
        </div>
      </div>

      {/* RATING */}
      <div style={{ marginBottom: 25 }}>
        <h2 style={{ marginBottom: 10 }}>Estimated Chess Rating</h2>
        <p style={{ fontSize: 20 }}>
          <b>{estimatedElo}</b> Elo
        </p>
      </div>

      {/* PREMIUM SECTION */}
      <div style={{ marginTop: 35 }}>
        <h2 style={{ marginBottom: 10 }}>Membership</h2>

        {isPremium ? (
          <p style={{ color: "#22c55e", fontWeight: 600 }}>
            You are a Premium member ♛
          </p>
        ) : (
          <>
            <p style={{ marginBottom: 12 }}>
              Unlock unlimited chat, unlimited challenges, and boosted visibility.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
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
