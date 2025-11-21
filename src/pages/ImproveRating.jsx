import React, { useEffect, useState } from "react";

export default function ImproveRating() {
  const [puzzle, setPuzzle] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPuzzle = async () => {
      try {
        const res = await fetch("https://lichess.org/api/puzzle/daily");
        if (!res.ok) throw new Error("Network error");
        const data = await res.json();
        setPuzzle(data);
      } catch (err) {
        console.error(err);
        setError(
          "Could not load Lichess puzzle (maybe CORS or network). You can still train on Lichess.org."
        );
      }
    };
    fetchPuzzle();
  }, []);

  return (
    <div>
      <h1 style={{ fontSize: 32, marginBottom: 20 }}>Improve Your Rating</h1>

      {error && <p style={{ color: "#f97373", marginBottom: 16 }}>{error}</p>}

      {!puzzle && !error && <p>Loading Lichess daily puzzle…</p>}

      {puzzle && (
        <div className="matches-list">
          <h2 style={{ marginBottom: 10 }}>Lichess Daily Puzzle</h2>
          <p>
            <b>ID:</b> {puzzle.puzzle?.id}
          </p>
          <p>
            <b>Rating:</b> {puzzle.puzzle?.rating}
          </p>
          <p>
            <b>Themes:</b> {puzzle.puzzle?.themes?.join(", ")}
          </p>
          <p style={{ marginTop: 10, fontSize: 13, opacity: 0.8 }}>
            FEN: {puzzle.game?.fen}
          </p>
          <p style={{ marginTop: 4, fontSize: 13, opacity: 0.8 }}>
            Moves: {puzzle.puzzle?.plays} moves, solution starts with:{" "}
            {puzzle.puzzle?.solution?.join(" ")}
          </p>
          <p style={{ marginTop: 12, fontSize: 13 }}>
            For a full board & interactive solving, open this puzzle directly on
            Lichess.
          </p>
        </div>
      )}
    </div>
  );
}
