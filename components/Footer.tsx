"use client";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer style={{ background: "#020208", borderTop: "1px solid rgba(255,255,255,0.1)", padding: "3rem 2rem", textAlign: "center" }}>
      <div className="footer-gradient-line" />

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "1.3rem", fontStyle: "italic",
          color: "rgba(255,255,255,0.5)",
          maxWidth: 500, margin: "0 auto 2rem", lineHeight: 1.8,
        }}
      >
        "Two souls, one heart — written in the stars and sealed with forever."
      </motion.p>

      <div style={{ display: "flex", gap: "1.5rem", justifyContent: "center", marginBottom: "2rem" }}>
        {["♥", "✦", "◈", "⊕"].map((icon, i) => (
          <motion.a
            key={i}
            href="#"
            whileHover={{ y: -3, boxShadow: "0 0 20px #ff2d78", borderColor: "#ff2d78" }}
            style={{
              width: 40, height: 40, borderRadius: "50%",
              border: "1px solid rgba(255,255,255,0.1)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "1rem", cursor: "none", transition: "all 0.3s",
              textDecoration: "none", color: "#fff",
            }}
          >
            {icon}
          </motion.a>
        ))}
      </div>

      <p style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.3)" }}>
        © 2025 ForeverAI · Crafted with infinite love · All rights reserved
      </p>
    </footer>
  );
}
