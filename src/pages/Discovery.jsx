// src/pages/Discovery.jsx
import React, { useState, useMemo, useRef } from "react";
import { dummyProfiles } from "../data/dummyProfiles.js";
import ProfileCard from "../components/ProfileCard.jsx";

export default function Discovery({ userProfile, onLike, onPass, onChallenge }) {
  const [index, setIndex] = useState(0);
  const [animClass, setAnimClass] = useState("");
  const [showLove, setShowLove] = useState(false);
  const [showMatchPopup, setShowMatchPopup] = useState(false);

  const [filterEthnicity, setFilterEthnicity] = useState("Any");
  const [filterReligion, setFilterReligion] = useState("Any");
  const [nearbyOnly, setNearbyOnly] = useState(false);

  const audioRef = useRef(null);

  const myCity =
    userProfile?.location?.split(",")[0].trim().toLowerCase() || null;
  const myEthnicity = userProfile?.ethnicity || null;
  const myReligion = userProfile?.religion || null;

  const ethnicities = useMemo(
    () => ["Any", ...Array.from(new Set(dummyProfiles.map((p) => p.ethnicity)))],
    []
  );
  const religions = useMemo(
    () => ["Any", ...Array.from(new Set(dummyProfiles.map((p) => p.religion)))],
    []
  );

  const filteredProfiles = useMemo(
    () =>
      dummyProfiles.filter((p) => {
        if (nearbyOnly && myCity) {
          if (p.city.toLowerCase() !== myCity) return false;
        }
        if (filterEthnicity !== "Any" && p.ethnicity !== filterEthnicity)
          return false;
        if (filterReligion !== "Any" && p.religion !== filterReligion)
          return false;
        return true;
      }),
    [nearbyOnly, myCity, filterEthnicity, filterReligion]
  );

  const profile = filteredProfiles[index];

  // drag state
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const nextCard = () => {
    setTimeout(() => {
      setAnimClass("");
      setDragX(0);
      setIsDragging(false);
      setIndex((prev) => prev + 1);
    }, 450);
  };

  const triggerMatchEffects = () => {
    setShowLove(true);
    setShowMatchPopup(true);
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
    }
    setTimeout(() => {
      setShowLove(false);
      setShowMatchPopup(false);
    }, 1500);
  };

  const handlePass = () => {
    setAnimClass("card-exit-left");
    onPass(profile);
    nextCard();
  };

  const handleLike = () => {
    onLike(profile);
    triggerMatchEffects();
    setAnimClass("card-exit-right");
    nextCard();
  };

  const handleChallenge = () => {
    onChallenge(profile);
  };

  // drag handlers
  const startDrag = (clientX) => {
    setIsDragging(true);
    setDragX(0);
    dragStartRef.current = clientX;
  };
  const dragStartRef = useRef(0);

  const moveDrag = (clientX) => {
    if (!isDragging) return;
    const dx = clientX - dragStartRef.current;
    setDragX(dx);
  };

  const endDrag = () => {
    if (!isDragging) return;
    const threshold = 120;
    if (dragX > threshold) {
      handleLike();
    } else if (dragX < -threshold) {
      handlePass();
    } else {
      setDragX(0);
    }
    setIsDragging(false);
  };

  if (!profile)
    return <h2 style={{ opacity: 0.7 }}>No more profiles with these filters.</h2>;

  const cardStyle = {
    transform: `translateX(${dragX}px) rotate(${dragX * 0.03}deg)`,
    transition: isDragging || animClass ? "none" : "transform 0.2s ease",
  };

  return (
    <div style={{ position: "relative" }}>
      <audio
        ref={audioRef}
        src="https://actions.google.com/sounds/v1/cartoon/clang_and_wobble.ogg"
      />

      <h2 className="discovery-heading">
        Hey King, we might have found your queen ♟
      </h2>

      {/* FILTER BAR */}
      <div
        style={{
          display: "flex",
          gap: 12,
          marginBottom: 20,
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <label style={{ fontSize: 13 }}>
          <input
            type="checkbox"
            checked={nearbyOnly}
            onChange={(e) => {
              setNearbyOnly(e.target.checked);
              setIndex(0);
            }}
            style={{ marginRight: 6 }}
          />
          Only show people near me
        </label>

        <select
          value={filterEthnicity}
          onChange={(e) => {
            setFilterEthnicity(e.target.value);
            setIndex(0);
          }}
          style={{ maxWidth: 200 }}
        >
          {ethnicities.map((eth) => (
            <option key={eth} value={eth}>
              Ethnicity: {eth}
            </option>
          ))}
        </select>

        <select
          value={filterReligion}
          onChange={(e) => {
            setFilterReligion(e.target.value);
            setIndex(0);
          }}
          style={{ maxWidth: 200 }}
        >
          {religions.map((rel) => (
            <option key={rel} value={rel}>
              Religion: {rel}
            </option>
          ))}
        </select>
      </div>

      {/* MATCH POPUP */}
      {showMatchPopup && (
        <div className="match-popup">
          <div className="match-popup-inner">
            <div className="match-popup-title">It’s a match! ♚ ♛</div>
            <div className="match-popup-text">
              You and {profile.name} could be a perfect pair on and off the board.
            </div>
          </div>
        </div>
      )}

      {/* King–Queen high-five overlay */}
      {showLove && <div className="love-animation">♚ ♛</div>}

      {/* Draggable & animated card */}
      <div
        className={animClass}
        style={cardStyle}
        onMouseDown={(e) => startDrag(e.clientX)}
        onMouseMove={(e) => moveDrag(e.clientX)}
        onMouseUp={endDrag}
        onMouseLeave={endDrag}
        onTouchStart={(e) => startDrag(e.touches[0].clientX)}
        onTouchMove={(e) => moveDrag(e.touches[0].clientX)}
        onTouchEnd={endDrag}
      >
        <ProfileCard profile={profile} />
      </div>

      <div className="action-row">
        <button className="btn-pass" onClick={handlePass}>
          Pass
        </button>

        <button className="btn-like" onClick={handleLike}>
          Like ❤️
        </button>

        <button className="btn-challenge" onClick={handleChallenge}>
          Challenge ⚔
        </button>
      </div>
    </div>
  );
}
