"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useStory } from "@/context/StoryContext";

export default function Timeline() {
  const { story } = useStory();
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.15 }
    );
    itemRefs.current.forEach((r) => r && observer.observe(r));
    return () => observer.disconnect();
  }, [story.timeline]);

  return (
    <section id="timeline" style={{ padding: "6rem 2rem", background: "linear-gradient(180deg,#020208,#080818)" }}>
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}
        style={{ textAlign: "center", marginBottom: "4rem" }}>
        <div className="section-label">Our Journey</div>
        <h2 className="section-title" style={{ fontSize: "clamp(2rem,5vw,3.5rem)" }}>
          The Love Story <em className="neon-pink-text">Timeline</em>
        </h2>
        <p style={{ color: "rgba(255,255,255,0.5)", maxWidth: 500, margin: "0 auto", lineHeight: 1.8 }}>
          Every great love story has defining moments. Here's ours.
        </p>
      </motion.div>

      <div style={{ maxWidth: 800, margin: "0 auto", position: "relative" }}>
        <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 1, background: "linear-gradient(to bottom,#ff2d78,#b224ef,#00d4ff)", transform: "translateX(-50%)" }} />

        {story.timeline.map((ev, i) => (
          <div key={ev.id} ref={(el) => { itemRefs.current[i] = el; }} className="timeline-item"
            style={{ display: "flex", flexDirection: i % 2 === 0 ? "row" : "row-reverse", alignItems: "center", marginBottom: "4rem", position: "relative" }}>
            <div style={{ width: "calc(50% - 3rem)", padding: "1.5rem", background: "rgba(255,255,255,0.04)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 16, position: "relative" }}>
              <div style={{ position: "absolute", top: "50%", width: "3rem", height: 1, background: `linear-gradient(${i % 2 === 0 ? "to right" : "to left"},#ff2d78,transparent)`, [i % 2 === 0 ? "right" : "left"]: "-3rem" }} />
              <div style={{ fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#00d4ff", marginBottom: "0.5rem" }}>{ev.date}</div>
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.4rem", fontWeight: 600, marginBottom: "0.5rem" }}>{ev.emoji} {ev.event}</div>
              <p style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.7 }}>{ev.desc}</p>
            </div>
            <div style={{
              position: "absolute", left: "50%", transform: "translateX(-50%)",
              width: 16, height: 16, borderRadius: "50%", zIndex: 2,
              background: ev.gold ? "#ffd700" : "#ff2d78",
              boxShadow: ev.gold ? "0 0 20px #ffd700,0 0 40px rgba(255,215,0,.5)" : "0 0 20px #ff2d78,0 0 40px rgba(255,45,120,.5)",
            }} />
          </div>
        ))}
      </div>
    </section>
  );
}
