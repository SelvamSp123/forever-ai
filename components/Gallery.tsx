"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { useStory } from "@/context/StoryContext";

const FALLBACK_EMOJIS = ["💑","🌅","💍","🌹","✈️","🎉","🌙","💫","🦋","🥂","🌸","💕"];
const FALLBACK_COLORS = [
  "linear-gradient(135deg,#1a0533,#660099)","linear-gradient(135deg,#001a3d,#0066ff)",
  "linear-gradient(135deg,#3d1a00,#cc2900)","linear-gradient(135deg,#003d1a,#009966)",
  "linear-gradient(135deg,#2d0533,#990066)","linear-gradient(135deg,#0d0d40,#3333cc)",
  "linear-gradient(135deg,#400d0d,#cc0000)","linear-gradient(135deg,#1a1a00,#999900)",
  "linear-gradient(135deg,#0d2d40,#0099cc)",
];
const HEIGHTS = [220,300,180,250,200,280,180,240,200,220,260,200];

export default function Gallery() {
  const { story } = useStory();
  const [lightbox, setLightbox] = useState<number | null>(null);

  const current = lightbox !== null ? story.gallery[lightbox] : null;

  return (
    <section id="gallery" style={{ padding: "6rem 2rem", background: "#080818" }}>
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}
        style={{ textAlign: "center", marginBottom: "3rem" }}>
        <div className="section-label">Memories</div>
        <h2 className="section-title" style={{ fontSize: "clamp(2rem,5vw,3.5rem)" }}>
          Our <em className="neon-pink-text">Gallery</em>
        </h2>
        <p style={{ color: "rgba(255,255,255,0.5)", maxWidth: 500, margin: "0 auto" }}>
          Photos &amp; videos from our beautiful journey together
        </p>
      </motion.div>

      <div className="gallery-grid" style={{ maxWidth: 1200, margin: "0 auto" }}>
        {story.gallery.map((item, i) => {
          const h = HEIGHTS[i % HEIGHTS.length];
          const hasMedia = !!item.src;
          return (
            <div key={item.id} onClick={() => setLightbox(i)}
              style={{ breakInside: "avoid", marginBottom: "1rem", borderRadius: 16, overflow: "hidden", position: "relative", cursor: "none" }}>
              <motion.div whileHover={{ scale: 1.03 }} transition={{ duration: 0.4 }}
                style={{ height: h, background: hasMedia ? "#000" : FALLBACK_COLORS[i % FALLBACK_COLORS.length], display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 16, overflow: "hidden", position: "relative" }}>
                {hasMedia ? (
                  item.type === "video" ? (
                    <>
                      <video src={item.src} style={{ width: "100%", height: "100%", objectFit: "cover" }} muted playsInline />
                      {/* Play icon overlay */}
                      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.3)" }}>
                        <div style={{ width: 48, height: 48, borderRadius: "50%", background: "rgba(255,45,120,0.8)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem" }}>▶</div>
                      </div>
                      {/* Video badge */}
                      <div style={{ position: "absolute", top: 8, right: 8, background: "rgba(255,45,120,0.9)", borderRadius: 6, padding: "2px 8px", fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.1em" }}>VIDEO</div>
                    </>
                  ) : (
                    <img src={item.src} alt={item.label} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  )
                ) : (
                  <div style={{ textAlign: "center" }}>
                    <span style={{ fontSize: "3rem", opacity: 0.5 }}>{FALLBACK_EMOJIS[i % FALLBACK_EMOJIS.length]}</span>
                  </div>
                )}
              </motion.div>
              <motion.div initial={{ opacity: 0 }} whileHover={{ opacity: 1 }}
                style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(255,45,120,.6),transparent)", display: "flex", alignItems: "flex-end", padding: "1rem", borderRadius: 16 }}>
                <span style={{ fontSize: "0.85rem", fontWeight: 500 }}>{item.label}</span>
              </motion.div>
            </div>
          );
        })}
      </div>

      {/* Lightbox */}
      {lightbox !== null && current && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={() => setLightbox(null)}
          style={{ position: "fixed", inset: 0, background: "rgba(2,2,8,.96)", zIndex: 9000, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", cursor: "none", padding: "2rem" }}>

          {/* Navigation arrows */}
          {lightbox > 0 && (
            <button onClick={(e) => { e.stopPropagation(); setLightbox(lightbox - 1); }}
              style={{ position: "absolute", left: "2rem", top: "50%", transform: "translateY(-50%)", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: "50%", width: 48, height: 48, color: "#fff", fontSize: "1.2rem", cursor: "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
              ‹
            </button>
          )}
          {lightbox < story.gallery.length - 1 && (
            <button onClick={(e) => { e.stopPropagation(); setLightbox(lightbox + 1); }}
              style={{ position: "absolute", right: "2rem", top: "50%", transform: "translateY(-50%)", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: "50%", width: 48, height: 48, color: "#fff", fontSize: "1.2rem", cursor: "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
              ›
            </button>
          )}

          <motion.div initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: "80vw", maxHeight: "80vh", borderRadius: 20, overflow: "hidden", border: "1px solid rgba(255,45,120,.4)", boxShadow: "0 0 80px rgba(255,45,120,.25)", position: "relative" }}>
            {current.src ? (
              current.type === "video" ? (
                <video src={current.src} controls autoPlay style={{ maxWidth: "80vw", maxHeight: "75vh", display: "block" }} onClick={(e) => e.stopPropagation()} />
              ) : (
                <img src={current.src} alt={current.label} style={{ maxWidth: "80vw", maxHeight: "75vh", objectFit: "contain", display: "block" }} />
              )
            ) : (
              <div style={{ width: 400, height: 320, background: FALLBACK_COLORS[lightbox % FALLBACK_COLORS.length], display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "1rem" }}>
                <span style={{ fontSize: "5rem" }}>{FALLBACK_EMOJIS[lightbox % FALLBACK_EMOJIS.length]}</span>
                <p style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.4rem", fontStyle: "italic" }}>{current.label}</p>
              </div>
            )}
          </motion.div>

          {/* Label + close */}
          <div style={{ marginTop: "1rem", textAlign: "center" }}>
            <p style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.1rem", fontStyle: "italic", color: "rgba(255,255,255,0.7)" }}>{current.label}</p>
            <p style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.3)", marginTop: "0.3rem" }}>{lightbox + 1} / {story.gallery.length}</p>
          </div>
          <button onClick={() => setLightbox(null)}
            style={{ position: "absolute", top: "1.5rem", right: "1.5rem", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: "50%", width: 40, height: 40, color: "#fff", fontSize: "1.2rem", cursor: "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
            ×
          </button>
        </motion.div>
      )}
    </section>
  );
}
