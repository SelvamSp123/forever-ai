"use client";
import { useState } from "react";
import { motion } from "framer-motion";

interface Wish { name: string; text: string; }

const initialWishes: Wish[] = [
  { name: "Shreya & Vikram", text: "May your love be as endless as the cosmos and as warm as the morning sun. Wishing you eternity together! 🌟" },
  { name: "Meera Aunty", text: "From the first time I saw you both together, I knew this was something magical. So much love! 💕" },
  { name: "The Sharma Family", text: "Two of our favorite people, beginning the most beautiful chapter. We love you both endlessly! ✨" },
];

export default function Wishes() {
  const [wishes, setWishes] = useState<Wish[]>(initialWishes);
  const [name, setName] = useState("");
  const [text, setText] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && text.trim()) {
      setWishes([{ name: name.trim(), text: text.trim() }, ...wishes]);
      setName(""); setText("");
    }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%", background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12,
    padding: "1rem 1.5rem", color: "#fff",
    fontFamily: "'Space Grotesk',sans-serif", fontSize: "0.9rem",
    outline: "none", transition: "all 0.3s",
  };

  return (
    <section id="wishes" style={{ padding: "6rem 2rem", background: "linear-gradient(180deg,#0d0d2b,#020208)" }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        style={{ textAlign: "center", marginBottom: "3rem" }}
      >
        <div className="section-label">Love Notes</div>
        <h2 className="section-title" style={{ fontSize: "clamp(2rem,5vw,3.5rem)" }}>
          Guest <em className="neon-pink-text">Wishes</em>
        </h2>
        <p style={{ color: "rgba(255,255,255,0.5)", maxWidth: 500, margin: "0 auto" }}>
          Leave your love and blessings for the happy couple
        </p>
      </motion.div>

      <form onSubmit={submit} style={{ maxWidth: 600, margin: "0 auto 3rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
        <input
          value={name} onChange={(e) => setName(e.target.value)}
          placeholder="Your name ♥" required style={inputStyle}
          onFocus={(e) => { e.target.style.borderColor = "#ff2d78"; e.target.style.boxShadow = "0 0 20px rgba(255,45,120,0.2)"; }}
          onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.1)"; e.target.style.boxShadow = "none"; }}
        />
        <textarea
          value={text} onChange={(e) => setText(e.target.value)}
          placeholder="Write your beautiful wish..." rows={3}
          style={{ ...inputStyle, resize: "none" }}
          onFocus={(e) => { e.target.style.borderColor = "#ff2d78"; e.target.style.boxShadow = "0 0 20px rgba(255,45,120,0.2)"; }}
          onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.1)"; e.target.style.boxShadow = "none"; }}
        />
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <button type="submit" className="btn-primary" style={{ padding: "0.7rem 2rem", cursor: "none" }}>
            Send Wish 💌
          </button>
        </div>
      </form>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px,1fr))", gap: "1.5rem", maxWidth: 1000, margin: "0 auto" }}>
        {wishes.map((w, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="glass-card"
            style={{ padding: "1.5rem" }}
          >
            <div style={{ fontWeight: 600, fontSize: "0.9rem", color: "#00d4ff", marginBottom: "0.5rem" }}>
              ♥ {w.name}
            </div>
            <p style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.7)", lineHeight: 1.7, fontStyle: "italic" }}>
              "{w.text}"
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
