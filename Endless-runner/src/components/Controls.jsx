// src/components/Controls.js
import React from "react";

/*
  Controls shows large on-screen buttons for mobile and desktop.
  - Jump (tap) -> onJump
  - Duck (hold) -> onDuckStart / onDuckEnd
  - Pause / Restart
*/

export default function Controls({
  onJump,
  onDuckStart,
  onDuckEnd,
  onPause,
  onRestart,
  isPaused,
}) {
  return (
    <div
      style={{
        display: "flex",
        gap: 12,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <button
        onMouseDown={onDuckStart}
        onMouseUp={onDuckEnd}
        onTouchStart={onDuckStart}
        onTouchEnd={onDuckEnd}
        aria-label="Duck"
        style={{
          padding: "10px 14px",
          background: "#f59e0b",
          color: "#fff",
          borderRadius: 10,
          fontWeight: 700,
          border: "none",
          boxShadow: "0 3px 6px rgba(0,0,0,0.15)",
        }}
      >
        Duck
      </button>

      <button
        onClick={onJump}
        onTouchStart={(e) => {
          e.preventDefault();
          onJump();
        }}
        aria-label="Jump"
        style={{
          padding: "10px 18px",
          background: "#10b981",
          color: "#fff",
          borderRadius: 10,
          fontWeight: 700,
          border: "none",
          boxShadow: "0 3px 6px rgba(0,0,0,0.15)",
        }}
      >
        Jump
      </button>

      <button
        onClick={onPause}
        aria-label="Pause"
        style={{
          padding: "10px 12px",
          background: "#f59e0b",
          color: "#fff",
          borderRadius: 10,
          fontWeight: 700,
          border: "none",
          boxShadow: "0 3px 6px rgba(0,0,0,0.15)",
        }}
      >
        {isPaused ? "Resume" : "Pause"}
      </button>

      <button
        onClick={onRestart}
        aria-label="Restart"
        style={{
          padding: "10px 12px",
          background: "#ef4444",
          color: "#fff",
          borderRadius: 10,
          fontWeight: 700,
          border: "none",
          boxShadow: "0 3px 6px rgba(0,0,0,0.15)",
        }}
      >
        Restart
      </button>
    </div>
  );
}
