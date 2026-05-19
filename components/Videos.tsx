"use client";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useStory } from "@/context/StoryContext";

export default function Videos() {
  const { story } = useStory();
  const videos = story.gallery.filter((g) => g.type === "video" && g.src);
  const [playing, setPlaying] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<string | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  const togglePlay = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = videoRefs.current[id];
    if (!vid) return;
    if (playing === id) { vid.pause(); setPlaying(null); }
    else {
      Object.entries(videoRefs.current).forEach(([k, v]) => { if (k !== id && v) { v.pause(); } });
      vid.play();
      setPlaying(id);
    }
  };

  if (videos.length === 0) return null; // Hide section if no videos uploaded

  return (
    <section id="videos" style={{ padding: "6rem 2rem", background: "linear-gradient(180deg,#080818,#0d0d2b)" }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }} viewport={{ once: true }}
        style={{ textAlign: "center", marginBottom: "3rem" }}
      >
        <div className="section-label">Moving Memories</div>
        <h2 className="section-title" style={{ fontSize: "clamp(2rem,5vw,3.5rem)" }}>
          Our <em className="neon-pink-text">Videos</em>
        </h2>
        <p style={{ color: "rgba(255,255,255,0.5)", maxWidth: 500, margin: "0 auto" }}>
          Relive our most beautiful moments, frame by frame
        </p>
      </motion.div>

      {/* Video Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: videos.length === 1 ? "1fr" : videos.length === 2 ? "1fr 1fr" : "repeat(auto-fill,minmax(320px,1fr))",
        gap: "1.5rem", maxWidth: 1100, margin: "0 auto",
      }}>
        {videos.map((vid, i) => (
          <motion.div
            key={vid.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            viewport={{ once: true }}
            onClick={() => setLightbox(vid.id)}
            style={{
              borderRadius: 20, overflow: "hidden", position: "relative",
              border: "1px solid rgba(178,36,239,0.25)",
              boxShadow: "0 0 40px rgba(178,36,239,0.1)",
              cursor: "none", background: "#000",
              aspectRatio: "16/9",
            }}
          >
            {/* Video element */}
            <video
              ref={(el) => { videoRefs.current[vid.id] = el; }}
              src={vid.src}
              loop
              playsInline
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              onEnded={() => setPlaying(null)}
            />

            {/* Overlay */}
            <motion.div
              initial={{ opacity: 1 }}
              animate={{ opacity: playing === vid.id ? 0 : 1 }}
              transition={{ duration: 0.3 }}
              style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(to top, rgba(13,13,43,0.9) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)",
                display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center",
                pointerEvents: playing === vid.id ? "none" : "auto",
              }}
            >
              {/* Big play button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => togglePlay(vid.id, e)}
                style={{
                  width: 72, height: 72, borderRadius: "50%",
                  background: "linear-gradient(135deg,#ff2d78,#b224ef)",
                  border: "none", cursor: "none",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "1.6rem",
                  boxShadow: "0 0 40px rgba(255,45,120,0.5)",
                  marginBottom: "1rem",
                }}
              >
                ▶
              </motion.button>

              {/* Label */}
              <div style={{ position: "absolute", bottom: "1.2rem", left: "1.2rem", right: "1.2rem" }}>
                <p style={{
                  fontFamily: "'Cormorant Garamond',serif",
                  fontSize: "1.2rem", fontStyle: "italic", fontWeight: 400,
                  color: "#fff", textShadow: "0 2px 10px rgba(0,0,0,0.8)",
                }}>
                  {vid.label}
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", marginTop: "0.3rem" }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#ff2d78", animation: "heartbeat 1.5s ease-in-out infinite" }} />
                  <span style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.5)", letterSpacing: "0.15em", textTransform: "uppercase" }}>Tap to play</span>
                </div>
              </div>
            </motion.div>

            {/* Playing controls overlay */}
            {playing === vid.id && (
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                style={{
                  position: "absolute", bottom: 0, left: 0, right: 0,
                  padding: "0.8rem 1rem",
                  background: "linear-gradient(to top,rgba(0,0,0,0.7),transparent)",
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                }}
              >
                <button
                  onClick={(e) => togglePlay(vid.id, e)}
                  style={{ background: "none", border: "none", color: "#fff", fontSize: "1rem", cursor: "none" }}
                >⏸</button>
                <span style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.6)", fontStyle: "italic" }}>{vid.label}</span>
                <button
                  onClick={(e) => { e.stopPropagation(); setLightbox(vid.id); }}
                  style={{ background: "none", border: "none", color: "rgba(255,255,255,0.6)", fontSize: "0.75rem", cursor: "none", letterSpacing: "0.1em" }}
                >⛶ FULLSCREEN</button>
              </motion.div>
            )}

            {/* Video badge */}
            <div style={{
              position: "absolute", top: "0.8rem", right: "0.8rem",
              background: "rgba(178,36,239,0.85)", backdropFilter: "blur(10px)",
              borderRadius: 6, padding: "3px 8px",
              fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.1em", color: "#fff",
            }}>
              🎬 VIDEO
            </div>
          </motion.div>
        ))}
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            style={{
              position: "fixed", inset: 0, background: "rgba(2,2,8,0.97)",
              zIndex: 9500, display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center",
              padding: "2rem", cursor: "none",
            }}
          >
            {(() => {
              const currentVid = videos.find((v) => v.id === lightbox);
              if (!currentVid) return null;
              return (
                <motion.div
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.85, opacity: 0 }}
                  onClick={(e) => e.stopPropagation()}
                  style={{ width: "min(90vw, 900px)", borderRadius: 20, overflow: "hidden", border: "1px solid rgba(178,36,239,0.4)", boxShadow: "0 0 100px rgba(178,36,239,0.3)" }}
                >
                  <video
                    src={currentVid.src}
                    controls autoPlay
                    style={{ width: "100%", display: "block", maxHeight: "80vh" }}
                    onClick={(e) => e.stopPropagation()}
                  />
                  <div style={{ padding: "1rem 1.5rem", background: "rgba(13,13,43,0.9)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <p style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.1rem", fontStyle: "italic" }}>{currentVid.label}</p>
                    <button onClick={() => setLightbox(null)}
                      style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 8, padding: "0.4rem 1rem", color: "rgba(255,255,255,0.6)", fontSize: "0.8rem", cursor: "none" }}>
                      Close ×
                    </button>
                  </div>
                </motion.div>
              );
            })()}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
