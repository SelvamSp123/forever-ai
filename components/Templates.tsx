"use client";
import { motion } from "framer-motion";

const templates = [
  { name: "Cosmic Love", tag: "Futuristic · Dark", emoji: "💜", bg: "linear-gradient(135deg,#1a0533,#3d0066,#660099)" },
  { name: "Ocean Dreams", tag: "Serene · Blue", emoji: "💙", bg: "linear-gradient(135deg,#001a3d,#003380,#0066ff)" },
  { name: "Crimson Vow", tag: "Passionate · Bold", emoji: "❤️", bg: "linear-gradient(135deg,#3d1a00,#801a00,#cc2900)" },
  { name: "Garden Eternal", tag: "Natural · Elegant", emoji: "💚", bg: "linear-gradient(135deg,#003d1a,#006633,#009966)" },
];

export default function Templates() {
  return (
    <section id="templates" style={{ padding: "6rem 2rem", background: "#080818" }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }} viewport={{ once: true }}
        style={{ textAlign: "center", marginBottom: "3rem" }}
      >
        <div className="section-label">Designs</div>
        <h2 className="section-title" style={{ fontSize: "clamp(2rem,5vw,3.5rem)" }}>
          Stunning <em className="neon-pink-text">Templates</em>
        </h2>
        <p style={{ color: "rgba(255,255,255,0.5)", maxWidth: 500, margin: "0 auto" }}>
          Professionally designed for every love story
        </p>
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: "1.5rem", maxWidth: 1100, margin: "0 auto" }}>
        {templates.map((t, i) => (
          <motion.div key={t.name}
            initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.1 }} viewport={{ once: true }}
            whileHover={{ y: -8, scale: 1.02 }}
            style={{ borderRadius: 16, overflow: "hidden", position: "relative", aspectRatio: "3/4", cursor: "none" }}
          >
            <div style={{
              position: "absolute", inset: 0, background: t.bg,
              display: "flex", flexDirection: "column", alignItems: "center",
              justifyContent: "center", gap: "1rem",
            }}>
              <div style={{ fontSize: "3rem", opacity: 0.5 }}>{t.emoji}</div>
              <p style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.2rem", fontStyle: "italic", opacity: 0.6 }}>{t.name}</p>
            </div>
            <motion.div
              initial={{ opacity: 0 }} whileHover={{ opacity: 1 }}
              style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)",
                display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "1.5rem",
              }}
            >
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.3rem", fontStyle: "italic" }}>{t.name}</div>
              <div style={{ fontSize: "0.7rem", letterSpacing: "0.15em", color: "rgba(255,255,255,0.6)", textTransform: "uppercase" }}>{t.tag}</div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
