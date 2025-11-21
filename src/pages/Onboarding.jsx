import React, { useState } from "react";

// Simple placeholder puzzles until real chess puzzles added
const puzzles = [
  { id: 1, question: "White to move and win. (Easy)", difficulty: 800 },
  { id: 2, question: "Black to play and fork. (Medium)", difficulty: 1200 },
  { id: 3, question: "Find the mate in 2. (Hard)", difficulty: 1600 },
  { id: 4, question: "Advanced tactic. (Expert)", difficulty: 2000 },
  { id: 5, question: "GM-level puzzle.", difficulty: 2400 },
];

export default function Onboarding({ onComplete }) {
  const [step, setStep] = useState(1);

  // FORM STATE
  const [firstName, setFirstName] = useState("");
  const [dob, setDob] = useState({ d: "", m: "", y: "" });
  const [gender, setGender] = useState("");
  const [lookingFor, setLookingFor] = useState("");

  // Ethnicity + Religion
  const ethnicities = [
    "Asian",
    "South Asian",
    "Middle Eastern",
    "Black / African",
    "Latino / Hispanic",
    "White / Caucasian",
    "Mixed",
    "Other",
  ];

  const religions = [
    "Christian",
    "Muslim",
    "Hindu",
    "Buddhist",
    "Jewish",
    "Sikh",
    "Atheist",
    "Agnostic",
    "Spiritual",
    "Other",
  ];

  const [ethnicity, setEthnicity] = useState("");
  const [religion, setReligion] = useState("");

  // Location + Photos
  const [location, setLocation] = useState("");
  const [photos, setPhotos] = useState([]);

  // Chess puzzle rating estimation
  const [currentPuzzle, setCurrentPuzzle] = useState(0);
  const [score, setScore] = useState(0);

  // Next step logic
  const goNext = () => setStep((s) => s + 1);
  const goBack = () => setStep((s) => s - 1);

  // Handle puzzle answer (right/wrong)
  const answerPuzzle = (isCorrect) => {
    if (isCorrect) {
      setScore(score + puzzles[currentPuzzle].difficulty);
    }

    if (currentPuzzle < puzzles.length - 1) {
      setCurrentPuzzle(currentPuzzle + 1);
    } else {
      // Finished puzzle ladder
      goNext();
    }
  };

  const handlePhotoUpload = (e) => {
    const files = Array.from(e.target.files);
    const urls = files.map((f) => URL.createObjectURL(f));

    if (photos.length + urls.length > 5) {
      alert("You can upload maximum 5 photos.");
      return;
    }

    setPhotos([...photos, ...urls]);
  };

  const submitProfile = () => {
    const profileData = {
      firstName,
      dob,
      gender,
      lookingFor,
      ethnicity,
      religion,
      location,
      photos,
      estimatedElo: Math.floor(score / puzzles.length),
    };

    onComplete(profileData);
  };

  return (
    <div className="onb-root">
      <div className="onb-card">
        {/* Progress dots */}
        <div className="onb-progress">
          {[1,2,3,4,5,6,7,8,9].map((i) => (
            <div
              key={i}
              className={`onb-dot ${
                i < step ? "done" : i === step ? "active" : ""
              }`}
            />
          ))}
        </div>

        {/* STEP 1 — NAME */}
        {step === 1 && (
          <>
            <h2 className="onb-title">Your first name?</h2>
            <div className="onb-field">
              <input
                placeholder="John"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
            </div>

            <div className="onb-footer">
              <button className="onb-next-btn"
                disabled={!firstName}
                onClick={goNext}
              >
                Next →
              </button>
            </div>
          </>
        )}

        {/* STEP 2 — DOB */}
        {step === 2 && (
          <>
            <h2 className="onb-title">Date of birth?</h2>

            <div className="onb-dob-row">
              <input
                className="onb-dob-input"
                placeholder="DD"
                value={dob.d}
                onChange={(e) => setDob({ ...dob, d: e.target.value })}
              />
              <input
                className="onb-dob-input"
                placeholder="MM"
                value={dob.m}
                onChange={(e) => setDob({ ...dob, m: e.target.value })}
              />
              <input
                className="onb-dob-input"
                placeholder="YYYY"
                value={dob.y}
                onChange={(e) => setDob({ ...dob, y: e.target.value })}
              />
            </div>

            <div className="onb-footer">
              <button className="onb-back-btn" onClick={goBack}>
                ← Back
              </button>

              <button className="onb-next-btn"
                disabled={!dob.d || !dob.m || !dob.y}
                onClick={goNext}
              >
                Next →
              </button>
            </div>
          </>
        )}

        {/* STEP 3 — GENDER */}
        {step === 3 && (
          <>
            <h2 className="onb-title">Your gender?</h2>

            <div className="onb-options">
              {["Male", "Female", "Other"].map((g) => (
                <div
                  key={g}
                  className={`onb-option-row ${gender === g ? "selected" : ""}`}
                  onClick={() => setGender(g)}
                >
                  <span>{g}</span>
                </div>
              ))}
            </div>

            <div className="onb-footer">
              <button className="onb-back-btn" onClick={goBack}>← Back</button>
              <button className="onb-next-btn"
                disabled={!gender}
                onClick={goNext}
              >
                Next →
              </button>
            </div>
          </>
        )}

        {/* STEP 4 — LOOKING FOR */}
        {step === 4 && (
          <>
            <h2 className="onb-title">What are you looking for?</h2>

            <div className="onb-options">
              {["Casual", "Long-term", "Short-term", "Friendship"].map((o) => (
                <div
                  key={o}
                  className={`onb-option-row ${
                    lookingFor === o ? "selected" : ""
                  }`}
                  onClick={() => setLookingFor(o)}
                >
                  <span>{o}</span>
                </div>
              ))}
            </div>

            <div className="onb-footer">
              <button className="onb-back-btn" onClick={goBack}>← Back</button>
              <button className="onb-next-btn"
                disabled={!lookingFor}
                onClick={goNext}
              >
                Next →
              </button>
            </div>
          </>
        )}

        {/* STEP 5 — ETHNICITY */}
        {step === 5 && (
          <>
            <h2 className="onb-title">Your ethnicity?</h2>

            <div className="onb-options">
              {ethnicities.map((e) => (
                <div
                  key={e}
                  className={`onb-option-row ${
                    ethnicity === e ? "selected" : ""
                  }`}
                  onClick={() => setEthnicity(e)}
                >
                  <span>{e}</span>
                </div>
              ))}
            </div>

            <div className="onb-footer">
              <button className="onb-back-btn" onClick={goBack}>← Back</button>
              <button className="onb-next-btn"
                disabled={!ethnicity}
                onClick={goNext}
              >
                Next →
              </button>
            </div>
          </>
        )}

        {/* STEP 6 — RELIGION */}
        {step === 6 && (
          <>
            <h2 className="onb-title">Your religion?</h2>

            <div className="onb-options">
              {religions.map((r) => (
                <div
                  key={r}
                  className={`onb-option-row ${
                    religion === r ? "selected" : ""
                  }`}
                  onClick={() => setReligion(r)}
                >
                  <span>{r}</span>
                </div>
              ))}
            </div>

            <div className="onb-footer">
              <button className="onb-back-btn" onClick={goBack}>← Back</button>
              <button className="onb-next-btn"
                disabled={!religion}
                onClick={goNext}
              >
                Next →
              </button>
            </div>
          </>
        )}

        {/* STEP 7 — LOCATION */}
        {step === 7 && (
          <>
            <h2 className="onb-title">Where are you located?</h2>

            <div className="onb-field">
              <input
                placeholder="City, Country"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>

            <div className="onb-footer">
              <button className="onb-back-btn" onClick={goBack}>← Back</button>
              <button className="onb-next-btn"
                disabled={!location}
                onClick={goNext}
              >
                Next →
              </button>
            </div>
          </>
        )}

        {/* STEP 8 — PHOTOS */}
        {step === 8 && (
          <>
            <h2 className="onb-title">Upload 2–5 photos</h2>

            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handlePhotoUpload}
            />

            <div style={{ marginTop: 12, display: "flex", gap: 10, flexWrap: "wrap" }}>
              {photos.map((url) => (
                <img
                  key={url}
                  src={url}
                  alt=""
                  style={{ width: 80, height: 80, borderRadius: 10, objectFit: "cover" }}
                />
              ))}
            </div>

            <div className="onb-footer">
              <button className="onb-back-btn" onClick={goBack}>← Back</button>
              <button
                className={`onb-next-btn ${photos.length < 2 ? "disabled" : ""}`}
                disabled={photos.length < 2}
                onClick={goNext}
              >
                Next →
              </button>
            </div>
          </>
        )}

        {/* STEP 9 — PUZZLE RATING */}
        {step === 9 && (
          <>
            <h2 className="onb-title">Chess skill estimate</h2>
            <p style={{ marginBottom: 16 }}>
              Solve a few puzzles so we can estimate your rating.
            </p>

            <div className="onb-card" style={{ padding: 16 }}>
              <h3>{puzzles[currentPuzzle].question}</h3>
              <p style={{ marginTop: 10, fontSize: 14, opacity: 0.7 }}>
                Difficulty: {puzzles[currentPuzzle].difficulty} Elo
              </p>

              <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
                <button
                  className="onb-next-btn"
                  onClick={() => answerPuzzle(true)}
                >
                  I solved it ✔
                </button>
                <button
                  className="onb-back-btn"
                  style={{ color: "#f87171" }}
                  onClick={() => answerPuzzle(false)}
                >
                  I failed ✖
                </button>
              </div>
            </div>

            {currentPuzzle === puzzles.length - 1 && (
              <button
                className="onb-next-btn"
                style={{ marginTop: 22 }}
                onClick={submitProfile}
              >
                Finish →
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
