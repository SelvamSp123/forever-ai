"use client";
import { useEffect } from "react";

const EMOJIS = ["❤️", "💫", "✨", "💕", "🌸", "💎", "⭐"];

export default function Particles() {
  useEffect(() => {
    const container = document.getElementById("particles-container");
    if (!container) return;

    const create = () => {
      const p = document.createElement("div");
      p.className = "particle";
      p.style.left = Math.random() * 100 + "vw";
      p.style.bottom = "-20px";
      p.style.fontSize = Math.random() * 16 + 8 + "px";
      p.style.animationDuration = Math.random() * 10 + 8 + "s";
      p.style.animationDelay = Math.random() * 2 + "s";
      p.innerHTML = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
      container.appendChild(p);
      setTimeout(() => p.remove(), 18000);
    };

    const interval = setInterval(create, 800);
    return () => clearInterval(interval);
  }, []);

  return <div id="particles-container" style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 1, overflow: "hidden" }} />;
}
