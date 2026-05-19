"use client";
import { useState, useRef } from "react";
import { motion } from "framer-motion";

interface ProposalProps {
  onYes: () => void;
}

export default function Proposal({ onYes }: ProposalProps) {
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);

  const escapeNo = () => {
    const maxX = Math.min(300, window.innerWidth / 2 - 100);
    const maxY = 200;
    setNoPos({
      x: (Math.random() - 0.5) * maxX * 2,
      y: (Math.random() - 0.5) * maxY * 2,
    });
  };

  return (
    <section
      ref={sectionRef}
      id="proposal"
      style={{
        padding: "6rem 2rem",
        background: "#0d0d2b",
        textAlign: "center",
        minHeight: "100vh",
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        gap: "3rem", position: "relative", overflow: "hidden",
      }}
    >
      {/* Glow BG */}
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(178,36,239,0.12), transparent)",
        pointerEvents: "none",
      }} />

      <motion.div
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        style={{ fontSize: "5rem", position: "relative", zIndex: 1 }}
      >
        💍
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        viewport={{ once: true }}
        style={{ position: "relative", zIndex: 1 }}
      >
        <h2 style={{
          fontFamily: "'Cormorant Garamond',serif",
          fontSize: "clamp(3rem,8vw,6rem)",
          fontWeight: 300, lineHeight: 1.1,
        }}>
          Will You<br />
          <em className="neon-pink-text">Marry Me?</em>
        </h2>
        <p style={{ color: "rgba(255,255,255,0.5)", marginTop: "1rem", fontSize: "1rem" }}>
          The question that holds the rest of our story...
        </p>
      </motion.div>

      {/* Buttons */}
      <div style={{ position: "relative", display: "flex", gap: "2rem", justifyContent: "center", height: 100, alignItems: "center", zIndex: 1 }}>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={onYes}
          className="btn-primary"
          style={{ padding: "1rem 3rem", fontSize: "1.1rem", zIndex: 2 }}
        >
          Yes, Forever! ❤️
        </motion.button>

        <motion.button
          onHoverStart={escapeNo}
          onClick={escapeNo}
          animate={{ x: noPos.x, y: noPos.y }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          style={{
            position: "absolute",
            background: "transparent",
            border: "1px solid rgba(255,255,255,0.2)",
            color: "rgba(255,255,255,0.6)",
            padding: "1rem 3rem", borderRadius: "50px",
            fontSize: "1.1rem", cursor: "none",
          }}
        >
          No 😅
        </motion.button>
      </div>
    </section>
  );
}
