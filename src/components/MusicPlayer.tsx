import { useState, useEffect } from "react";

export default function MusicPlayer() {
  const [audio] = useState(new Audio("/music/bubblebass.mp3"));
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    audio.loop = true;
    audio.volume = 0.3;
    audio.play().catch(() => {});
  }, [audio]);

  const toggleMute = () => {
    if (muted) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
    setMuted(!muted);
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 20,
        right: 20,
        zIndex: 1000,
        background: muted
          ? "linear-gradient(45deg, #ff0080, #ff0000)"
          : "linear-gradient(45deg, #00ff88, #00ffff)",
        color: "#000",
        padding: "10px 16px",
        borderRadius: "12px",
        boxShadow: "0 0 15px rgba(255,255,255,0.4)",
        cursor: "pointer",
        fontFamily: "Orbitron, sans-serif",
        fontWeight: "bold",
        letterSpacing: "1px",
        textAlign: "center",
      }}
      onClick={toggleMute}
    >
      {muted ? "🔇 MUTED" : "🎶 PLAYING"}
    </div>
  );
}
