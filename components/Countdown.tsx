"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useStory } from "@/context/StoryContext";

function getTimeLeft(dateStr: string) {
  const wedding = new Date(dateStr + "T00:00:00").getTime();
  const diff = Math.max(0, wedding - Date.now());
  return {
    days: String(Math.floor(diff / 86400000)).padStart(3, "0"),
    hours: String(Math.floor((diff % 86400000) / 3600000)).padStart(2, "0"),
    mins: String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0"),
    secs: String(Math.floor((diff % 60000) / 1000)).padStart(2, "0"),
  };
}

const UNITS = [
  { key: "days", label: "Days" }, { key: "hours", label: "Hours" },
  { key: "mins", label: "Minutes" }, { key: "secs", label: "Seconds" },
] as const;

export default function Countdown() {
  const { story } = useStory();
  const [time, setTime] = useState(getTimeLeft(story.weddingDate || "2025-06-21"));

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft(story.weddingDate || "2025-06-21")), 1000);
    return () => clearInterval(id);
  }, [story.weddingDate]);

  // Format date nicely
  const formattedDate = story.weddingDate
    ? new Date(story.weddingDate + "T00:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
    : "June 21, 2025";

  return (
    <section id="countdown" style={{ padding: "6rem 2rem", background: "linear-gradient(180deg,#080818,#0d0d2b)", textAlign: "center" }}>
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
        <div className="section-label">Save The Date</div>
        <h2 className="section-title" style={{ fontSize: "clamp(2rem,5vw,3.5rem)" }}>
          The Big Day <em className="neon-pink-text">Countdown</em>
        </h2>
        <p style={{ color: "rgba(255,255,255,0.5)", marginBottom: "3rem" }}>Every second is precious. Every moment brings us closer.</p>
      </motion.div>

      <div style={{ display: "flex", gap: "1.5rem", justifyContent: "center", flexWrap: "wrap" }}>
        {UNITS.map(({ key, label }, i) => (
          <motion.div key={key} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: i * 0.1 }} viewport={{ once: true }}
            className="countdown-unit"
            style={{ textAlign: "center", padding: "2rem 2.5rem", background: "rgba(255,255,255,0.04)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 20, minWidth: 130 }}>
            <div style={{ position: "relative", zIndex: 1, fontFamily: "'Rajdhani',sans-serif", fontSize: "3.5rem", fontWeight: 700, background: "linear-gradient(135deg,#ff2d78,#00d4ff)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", lineHeight: 1 }}>
              {time[key]}
            </div>
            <div style={{ position: "relative", zIndex: 1, fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.5)", marginTop: "0.5rem" }}>{label}</div>
          </motion.div>
        ))}
      </div>

      <p style={{ marginTop: "2rem", fontSize: "0.85rem", color: "rgba(255,255,255,0.35)" }}>
        {formattedDate} {story.weddingVenue ? `· ${story.weddingVenue}` : ""}
      </p>
    </section>
  );
}
