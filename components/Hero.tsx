"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useStory } from "@/context/StoryContext";

export default function Hero() {
  const { story } = useStory();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);
    const stars = Array.from({ length: 220 }, () => ({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3, a: Math.random() * Math.PI * 2, speed: Math.random() * 0.3 + 0.1,
    }));
    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      stars.forEach((s) => {
        s.a += s.speed * 0.02;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${0.4 + Math.sin(s.a) * 0.4})`; ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { window.removeEventListener("resize", resize); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section id="hero" style={{ position: "relative", height: "100vh", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", overflow: "hidden" }}>
      <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, zIndex: 0 }} />
      <div style={{
        position: "absolute", inset: 0,
        background: `radial-gradient(ellipse 80% 60% at 50% 50%,rgba(178,36,239,.15),transparent),
          radial-gradient(ellipse 60% 40% at 20% 80%,rgba(0,212,255,.10),transparent),
          radial-gradient(ellipse 50% 40% at 80% 20%,rgba(255,45,120,.10),transparent)`,
      }} />
      <div style={{ position: "relative", zIndex: 2, maxWidth: 800, padding: "2rem" }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
          style={{ display: "inline-block", border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.04)", backdropFilter: "blur(10px)", padding: "0.4rem 1.2rem", borderRadius: "50px", fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#00d4ff", marginBottom: "2rem" }}>
          ✦ The Future of Romance ✦
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2 }}
          style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(3.5rem,10vw,7rem)", fontWeight: 300, lineHeight: 1.05, marginBottom: "1.5rem" }}>
          {story.heroTitle || "You & Me"}
          <br />
          <span className="neon-pink-text" style={{ fontStyle: "italic", display: "block" }}>
            {story.coupleName1} & {story.coupleName2}
          </span>
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
          style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.8, marginBottom: "2.5rem", fontWeight: 300 }}>
          {story.heroSubtitle}
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }}
          style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={() => document.getElementById("proposal")?.scrollIntoView({ behavior: "smooth" })}
            className="btn-primary" style={{ padding: "0.9rem 2.5rem", fontSize: "1rem" }}>
            Create Your Love Story ♥
          </button>
          <button onClick={() => document.getElementById("templates")?.scrollIntoView({ behavior: "smooth" })}
            className="btn-secondary" style={{ padding: "0.9rem 2.5rem", fontSize: "1rem" }}>
            View Templates
          </button>
        </motion.div>
      </div>
      <div style={{ position: "absolute", bottom: "2rem", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem", animation: "bounce2 2s infinite" }}>
        <span style={{ fontSize: "0.7rem", letterSpacing: "0.2em", color: "rgba(255,255,255,0.4)", textTransform: "uppercase" }}>Scroll</span>
        <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom,#ff2d78,transparent)" }} />
      </div>
    </section>
  );
}
