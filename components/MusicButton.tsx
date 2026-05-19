"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function MusicButton() {
  const [playing, setPlaying] = useState(false);

  return (
    <motion.button
      whileHover={{ scale: 1.1, boxShadow: "0 0 20px #ff2d78", borderColor: "#ff2d78" }}
      whileTap={{ scale: 0.95 }}
      onClick={() => setPlaying(!playing)}
      title="Toggle Music"
      style={{
        position: "fixed", bottom: "2rem", right: "2rem", zIndex: 900,
        background: "rgba(255,255,255,0.04)", backdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,0.1)", borderRadius: "50%",
        width: 50, height: 50, display: "flex", alignItems: "center",
        justifyContent: "center", cursor: "none", fontSize: "1.2rem",
        transition: "all 0.3s",
      }}
    >
      {playing ? "🔇" : "🎵"}
    </motion.button>
  );
}
