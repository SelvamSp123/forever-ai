"use client";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { useStory } from "@/context/StoryContext";
import { useRouter } from "next/navigation";

type Tab = "overview" | "couple" | "timeline" | "gallery" | "settings";

export default function UserDashboard() {
  const { user, logout } = useAuth();
  const { story, updateStory, updateTimelineEvent, addTimelineEvent, deleteTimelineEvent, updateGalleryMedia, addGalleryMedia, deleteGalleryMedia, resetStory } = useStory();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("overview");
  const [saved, setSaved] = useState(false);

  const showSaved = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  const navItems: { icon: string; label: string; tab: Tab }[] = [
    { icon: "♥", label: "Overview", tab: "overview" },
    { icon: "👫", label: "Couple Info", tab: "couple" },
    { icon: "📅", label: "Our Timeline", tab: "timeline" },
    { icon: "🎬", label: "Gallery & Videos", tab: "gallery" },
    { icon: "⚙️", label: "Settings", tab: "settings" },
  ];

  const inputStyle: React.CSSProperties = {
    width: "100%", background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10,
    padding: "0.75rem 1rem", color: "#fff",
    fontFamily: "'Space Grotesk',sans-serif", fontSize: "0.88rem",
    outline: "none", transition: "all 0.3s",
  };
  const labelStyle: React.CSSProperties = {
    fontSize: "0.72rem", letterSpacing: "0.15em", textTransform: "uppercase",
    color: "rgba(255,255,255,0.4)", marginBottom: "0.4rem", display: "block",
  };
  const focusInput = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.target.style.borderColor = "#ff2d78"; e.target.style.boxShadow = "0 0 16px rgba(255,45,120,0.2)";
  };
  const blurInput = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.target.style.borderColor = "rgba(255,255,255,0.1)"; e.target.style.boxShadow = "none";
  };

  return (
    <div style={{ minHeight: "100vh", background: "#020208", paddingTop: "5rem" }}>
      {/* Top bar */}
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000, padding: "0.9rem 2rem", display: "flex", alignItems: "center", justifyContent: "space-between", background: "rgba(2,2,8,0.97)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <button onClick={() => router.push("/")} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.5)", cursor: "pointer", fontSize: "0.85rem" }}>← Back to site</button>
          <div style={{ width: 1, height: 20, background: "rgba(255,255,255,0.1)" }} />
          <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.4rem", fontStyle: "italic", background: "linear-gradient(135deg,#ff2d78,#b224ef)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>ForeverAI</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <AnimatePresence>
            {saved && (
              <motion.span initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} style={{ fontSize: "0.8rem", color: "#00d4ff" }}>✓ Saved!</motion.span>
            )}
          </AnimatePresence>
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg,#ff2d78,#b224ef)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.8rem", fontWeight: 700 }}>{user?.name.charAt(0).toUpperCase()}</div>
            <span style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.8)" }}>{user?.name}</span>
          </div>
          <button onClick={() => { logout(); router.push("/"); }} style={{ background: "rgba(255,45,120,0.1)", border: "1px solid rgba(255,45,120,0.3)", color: "#ff2d78", borderRadius: "50px", padding: "0.4rem 1rem", fontSize: "0.8rem", cursor: "pointer" }}>Sign Out</button>
        </div>
      </div>

      <div style={{ display: "flex", minHeight: "calc(100vh - 5rem)" }}>
        {/* Sidebar */}
        <div style={{ width: 230, flexShrink: 0, padding: "2rem 1rem", borderRight: "1px solid rgba(255,255,255,0.07)", background: "rgba(8,8,24,0.6)", position: "sticky", top: "5rem", alignSelf: "flex-start", height: "calc(100vh - 5rem)" }}>
          <p style={{ fontSize: "0.65rem", letterSpacing: "0.2em", color: "rgba(255,255,255,0.25)", textTransform: "uppercase", marginBottom: "1rem", paddingLeft: "0.5rem" }}>My Story</p>
          {navItems.map((item) => (
            <button key={item.tab} onClick={() => setTab(item.tab)}
              style={{ width: "100%", textAlign: "left", padding: "0.65rem 1rem", borderRadius: 10, border: "none", cursor: "pointer", background: tab === item.tab ? "rgba(255,45,120,0.12)" : "none", color: tab === item.tab ? "#ff2d78" : "rgba(255,255,255,0.55)", fontSize: "0.85rem", display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "0.2rem", transition: "all 0.2s", fontFamily: "'Space Grotesk',sans-serif" }}
              onMouseEnter={(e) => { if (tab !== item.tab) e.currentTarget.style.background = "rgba(255,255,255,0.04)"; }}
              onMouseLeave={(e) => { if (tab !== item.tab) e.currentTarget.style.background = "none"; }}>
              <span>{item.icon}</span> {item.label}
            </button>
          ))}
          <div style={{ marginTop: "2rem", padding: "1rem", background: "rgba(255,45,120,0.06)", borderRadius: 12, border: "1px solid rgba(255,45,120,0.15)" }}>
            <p style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.4)", marginBottom: "0.5rem" }}>Preview your story</p>
            <button onClick={() => router.push("/")} style={{ width: "100%", background: "linear-gradient(135deg,#ff2d78,#b224ef)", border: "none", color: "#fff", borderRadius: 8, padding: "0.6rem", fontSize: "0.8rem", cursor: "pointer", fontWeight: 600 }}>View Live Site →</button>
          </div>
        </div>

        {/* Main */}
        <div style={{ flex: 1, padding: "2rem 2.5rem", overflowY: "auto" }}>

          {/* OVERVIEW */}
          {tab === "overview" && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "2rem", fontWeight: 300, marginBottom: "0.5rem" }}>
                Welcome back, <em style={{ background: "linear-gradient(135deg,#ff2d78,#b224ef)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{user?.name}</em> 💕
              </h1>
              <p style={{ color: "rgba(255,255,255,0.45)", marginBottom: "2rem", fontSize: "0.9rem" }}>Manage your love story. Everything saves automatically to your browser.</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: "1rem", marginBottom: "2rem" }}>
                {[
                  { label: "Timeline Events", value: story.timeline.length, icon: "📅" },
                  { label: "Photos Uploaded", value: story.gallery.filter(g => g.src && g.type === "image").length, icon: "📸" },
                  { label: "Videos Uploaded", value: story.gallery.filter(g => g.src && g.type === "video").length, icon: "🎬" },
                  { label: "Total Media", value: story.gallery.filter(g => g.src).length, icon: "🖼️" },
                ].map((s) => (
                  <div key={s.label} style={{ padding: "1.2rem", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, textAlign: "center" }}>
                    <div style={{ fontSize: "1.8rem", marginBottom: "0.4rem" }}>{s.icon}</div>
                    <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: "2rem", fontWeight: 700, background: "linear-gradient(135deg,#ff2d78,#00d4ff)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{s.value}</div>
                    <div style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: "0.1em" }}>{s.label}</div>
                  </div>
                ))}
              </div>
              <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: "1.5rem" }}>
                <h3 style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.5)", marginBottom: "1rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>Your Story At a Glance</h3>
                {[
                  { label: "Couple", value: `${story.coupleName1} & ${story.coupleName2}` },
                  { label: "Wedding Date", value: story.weddingDate || "Not set" },
                  { label: "Venue", value: story.weddingVenue || "Not set" },
                  { label: "Hero Title", value: story.heroTitle },
                ].map((item) => (
                  <div key={item.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.6rem 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                    <span style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.4)" }}>{item.label}</span>
                    <span style={{ fontSize: "0.85rem", color: "#fff", fontWeight: 500 }}>{item.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* COUPLE INFO */}
          {tab === "couple" && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.8rem", fontWeight: 300, marginBottom: "0.4rem" }}>Couple <em style={{ color: "#ff2d78" }}>Information</em></h2>
              <p style={{ color: "rgba(255,255,255,0.4)", marginBottom: "2rem", fontSize: "0.85rem" }}>This updates your live website instantly.</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", maxWidth: 700 }}>
                {[
                  { label: "Partner 1 Name", key: "coupleName1", value: story.coupleName1 },
                  { label: "Partner 2 Name", key: "coupleName2", value: story.coupleName2 },
                ].map((f) => (
                  <div key={f.key}>
                    <label style={labelStyle}>{f.label}</label>
                    <input style={inputStyle} value={f.value} onFocus={focusInput} onBlur={blurInput}
                      onChange={(e) => { updateStory({ [f.key]: e.target.value }); showSaved(); }} />
                  </div>
                ))}
                <div>
                  <label style={labelStyle}>Wedding Date</label>
                  <input type="date" style={inputStyle} value={story.weddingDate} onFocus={focusInput} onBlur={blurInput}
                    onChange={(e) => { updateStory({ weddingDate: e.target.value }); showSaved(); }} />
                </div>
                <div>
                  <label style={labelStyle}>Wedding Venue</label>
                  <input style={inputStyle} value={story.weddingVenue} placeholder="e.g. Santorini, Greece" onFocus={focusInput} onBlur={blurInput}
                    onChange={(e) => { updateStory({ weddingVenue: e.target.value }); showSaved(); }} />
                </div>
                <div style={{ gridColumn: "1/-1" }}>
                  <label style={labelStyle}>Hero Title</label>
                  <input style={inputStyle} value={story.heroTitle} onFocus={focusInput} onBlur={blurInput}
                    onChange={(e) => { updateStory({ heroTitle: e.target.value }); showSaved(); }} />
                </div>
                <div style={{ gridColumn: "1/-1" }}>
                  <label style={labelStyle}>Hero Subtitle</label>
                  <textarea rows={3} style={{ ...inputStyle, resize: "none" }} value={story.heroSubtitle} onFocus={focusInput} onBlur={blurInput}
                    onChange={(e) => { updateStory({ heroSubtitle: e.target.value }); showSaved(); }} />
                </div>
              </div>
              <div style={{ marginTop: "2rem", padding: "2rem", background: "rgba(255,45,120,0.05)", border: "1px solid rgba(255,45,120,0.15)", borderRadius: 16 }}>
                <p style={{ fontSize: "0.72rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.3)", marginBottom: "1rem" }}>Live Preview</p>
                <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "2.5rem", fontWeight: 300, lineHeight: 1.1 }}>{story.heroTitle}</h1>
                <p style={{ color: "rgba(255,255,255,0.5)", marginTop: "0.5rem", fontSize: "0.9rem" }}>{story.heroSubtitle}</p>
                <p style={{ marginTop: "1rem", color: "#ff2d78", fontSize: "0.85rem", fontStyle: "italic" }}>{story.coupleName1} & {story.coupleName2} · {story.weddingVenue} · {story.weddingDate}</p>
              </div>
            </motion.div>
          )}

          {/* TIMELINE */}
          {tab === "timeline" && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem" }}>
                <div>
                  <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.8rem", fontWeight: 300 }}>Love Story <em style={{ color: "#ff2d78" }}>Timeline</em></h2>
                  <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.85rem", marginTop: "0.3rem" }}>Add, edit or remove your love story moments.</p>
                </div>
                <button onClick={() => { addTimelineEvent(); showSaved(); }}
                  style={{ background: "linear-gradient(135deg,#ff2d78,#b224ef)", border: "none", color: "#fff", borderRadius: 10, padding: "0.65rem 1.3rem", fontSize: "0.85rem", cursor: "pointer", fontWeight: 600 }}>
                  + Add Moment
                </button>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
                {story.timeline.map((event, idx) => (
                  <TimelineEventEditor key={event.id} event={event} index={idx}
                    onUpdate={(data) => { updateTimelineEvent(event.id, data); showSaved(); }}
                    onDelete={() => { deleteTimelineEvent(event.id); showSaved(); }}
                    inputStyle={inputStyle} labelStyle={labelStyle} focusInput={focusInput} blurInput={blurInput} />
                ))}
              </div>
            </motion.div>
          )}

          {/* GALLERY & VIDEOS */}
          {tab === "gallery" && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
                <div>
                  <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.8rem", fontWeight: 300 }}>Gallery <em style={{ color: "#ff2d78" }}>&amp; Videos</em></h2>
                  <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.85rem", marginTop: "0.3rem" }}>Upload photos (JPG, PNG, WEBP) and videos (MP4, MOV, WEBM).</p>
                </div>
                <div style={{ display: "flex", gap: "0.75rem" }}>
                  <button onClick={() => { addGalleryMedia("image"); showSaved(); }}
                    style={{ background: "rgba(255,45,120,0.15)", border: "1px solid rgba(255,45,120,0.3)", color: "#ff2d78", borderRadius: 10, padding: "0.65rem 1.1rem", fontSize: "0.82rem", cursor: "pointer", fontWeight: 600 }}>
                    📸 Add Photo
                  </button>
                  <button onClick={() => { addGalleryMedia("video"); showSaved(); }}
                    style={{ background: "rgba(178,36,239,0.15)", border: "1px solid rgba(178,36,239,0.3)", color: "#b224ef", borderRadius: 10, padding: "0.65rem 1.1rem", fontSize: "0.82rem", cursor: "pointer", fontWeight: 600 }}>
                    🎬 Add Video
                  </button>
                </div>
              </div>

              {/* Info banner */}
              <div style={{ padding: "0.75rem 1rem", background: "rgba(0,212,255,0.06)", border: "1px solid rgba(0,212,255,0.15)", borderRadius: 10, marginBottom: "1.5rem", fontSize: "0.8rem", color: "rgba(0,212,255,0.8)" }}>
                💡 <strong>Tip:</strong> Images and videos are stored in your browser. For large videos, use &quot;Add Video&quot; and upload — they play directly on your gallery page with controls.
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(230px,1fr))", gap: "1.2rem" }}>
                {story.gallery.map((item) => (
                  <GalleryMediaEditor key={item.id} item={item}
                    onUpdate={(src, label, type, isBase64) => { updateGalleryMedia(item.id, src, label, type, isBase64); showSaved(); }}
                    onDelete={() => { deleteGalleryMedia(item.id); showSaved(); }}
                    inputStyle={inputStyle} labelStyle={labelStyle} />
                ))}
              </div>
            </motion.div>
          )}

          {/* SETTINGS */}
          {tab === "settings" && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.8rem", fontWeight: 300, marginBottom: "2rem" }}>Account <em style={{ color: "#ff2d78" }}>Settings</em></h2>
              <div style={{ maxWidth: 500 }}>
                <div style={{ padding: "1.5rem", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, marginBottom: "1rem" }}>
                  <h3 style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.6)", marginBottom: "1rem" }}>Account Info</h3>
                  <p style={{ fontSize: "0.9rem", marginBottom: "0.4rem" }}><span style={{ color: "rgba(255,255,255,0.4)" }}>Name: </span>{user?.name}</p>
                  <p style={{ fontSize: "0.9rem" }}><span style={{ color: "rgba(255,255,255,0.4)" }}>Email: </span>{user?.email}</p>
                </div>
                <div style={{ padding: "1.5rem", background: "rgba(255,45,120,0.05)", border: "1px solid rgba(255,45,120,0.15)", borderRadius: 14 }}>
                  <h3 style={{ fontSize: "0.85rem", color: "#ff2d78", marginBottom: "0.5rem" }}>Danger Zone</h3>
                  <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.4)", marginBottom: "1rem" }}>Reset your story back to default demo content.</p>
                  <button onClick={() => { if (window.confirm("Reset all story data to defaults?")) { resetStory(); showSaved(); } }}
                    style={{ background: "rgba(255,45,120,0.15)", border: "1px solid rgba(255,45,120,0.3)", color: "#ff2d78", borderRadius: 8, padding: "0.6rem 1.2rem", fontSize: "0.85rem", cursor: "pointer" }}>
                    Reset Story to Default
                  </button>
                </div>
              </div>
            </motion.div>
          )}

        </div>
      </div>
    </div>
  );
}

/* ── Timeline Event Editor ── */
function TimelineEventEditor({ event, index, onUpdate, onDelete, inputStyle, labelStyle, focusInput, blurInput }: {
  event: import("@/context/StoryContext").TimelineEvent; index: number;
  onUpdate: (data: Partial<import("@/context/StoryContext").TimelineEvent>) => void; onDelete: () => void;
  inputStyle: React.CSSProperties; labelStyle: React.CSSProperties;
  focusInput: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  blurInput: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}) {
  return (
    <div style={{ padding: "1.5rem", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
        <span style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.3)", letterSpacing: "0.1em", textTransform: "uppercase" }}>Moment #{index + 1}</span>
        <button onClick={onDelete} style={{ background: "rgba(255,45,120,0.1)", border: "1px solid rgba(255,45,120,0.2)", color: "#ff2d78", borderRadius: 8, padding: "0.3rem 0.8rem", fontSize: "0.78rem", cursor: "pointer" }}>Delete</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "80px 1fr 1fr", gap: "1rem", marginBottom: "0.75rem" }}>
        <div>
          <label style={labelStyle}>Emoji</label>
          <input style={{ ...inputStyle, textAlign: "center", fontSize: "1.3rem" }} value={event.emoji} onFocus={focusInput} onBlur={blurInput} onChange={(e) => onUpdate({ emoji: e.target.value })} maxLength={4} />
        </div>
        <div>
          <label style={labelStyle}>Date</label>
          <input style={inputStyle} value={event.date} placeholder="e.g. March 2021" onFocus={focusInput} onBlur={blurInput} onChange={(e) => onUpdate({ date: e.target.value })} />
        </div>
        <div>
          <label style={labelStyle}>Event Title</label>
          <input style={inputStyle} value={event.event} placeholder="e.g. First Meet" onFocus={focusInput} onBlur={blurInput} onChange={(e) => onUpdate({ event: e.target.value })} />
        </div>
      </div>
      <div>
        <label style={labelStyle}>Description</label>
        <textarea rows={2} style={{ ...inputStyle, resize: "none" }} value={event.desc} onFocus={focusInput} onBlur={blurInput} onChange={(e) => onUpdate({ desc: e.target.value })} placeholder="Describe this beautiful moment..." />
      </div>
      <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginTop: "0.5rem", cursor: "pointer" }}>
        <input type="checkbox" checked={!!event.gold} onChange={(e) => onUpdate({ gold: e.target.checked })} />
        <span style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.4)" }}>Highlight as golden moment</span>
      </label>
    </div>
  );
}

/* ── Gallery Media Editor (Photo + Video) ── */
function GalleryMediaEditor({ item, onUpdate, onDelete, inputStyle, labelStyle }: {
  item: import("@/context/StoryContext").GalleryMedia;
  onUpdate: (src: string, label: string, type: "image" | "video", isBase64: boolean) => void;
  onDelete: () => void;
  inputStyle: React.CSSProperties; labelStyle: React.CSSProperties;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const reader = new FileReader();
    const isVideo = file.type.startsWith("video/");
    reader.onload = () => {
      onUpdate(reader.result as string, item.label || file.name.replace(/\.[^/.]+$/, ""), isVideo ? "video" : "image", true);
      setUploading(false);
    };
    reader.readAsDataURL(file);
  };

  const isVideo = item.type === "video";
  const COLORS = ["linear-gradient(135deg,#1a0533,#660099)","linear-gradient(135deg,#001a3d,#0066ff)","linear-gradient(135deg,#3d1a00,#cc2900)","linear-gradient(135deg,#003d1a,#009966)"];
  const colorIdx = parseInt(item.id.slice(-2) || "0") % COLORS.length;

  const accept = isVideo ? "video/mp4,video/mov,video/webm,video/quicktime" : "image/jpeg,image/png,image/webp,image/gif";

  return (
    <div style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${isVideo ? "rgba(178,36,239,0.2)" : "rgba(255,255,255,0.08)"}`, borderRadius: 16, overflow: "hidden" }}>
      {/* Type badge */}
      <div style={{ padding: "0.4rem 0.8rem", background: isVideo ? "rgba(178,36,239,0.15)" : "rgba(255,45,120,0.1)", display: "flex", alignItems: "center", gap: "0.4rem" }}>
        <span style={{ fontSize: "0.75rem", fontWeight: 600, color: isVideo ? "#b224ef" : "#ff2d78" }}>{isVideo ? "🎬 VIDEO" : "📸 PHOTO"}</span>
      </div>

      {/* Preview */}
      <div onClick={() => fileRef.current?.click()}
        style={{ height: 150, position: "relative", cursor: "pointer", background: item.src ? "#000" : COLORS[colorIdx], display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        {uploading ? (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>⏳</div>
            <p style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.6)" }}>Uploading...</p>
          </div>
        ) : item.src ? (
          isVideo ? (
            <div style={{ position: "relative", width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#000" }}>
              <video src={item.src} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "cover" }} muted />
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.4)" }}>
                <div style={{ width: 44, height: 44, borderRadius: "50%", background: "rgba(178,36,239,0.8)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem" }}>▶</div>
              </div>
            </div>
          ) : (
            <img src={item.src} alt={item.label} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          )
        ) : (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "2rem", opacity: 0.4, marginBottom: "0.4rem" }}>{isVideo ? "🎬" : "📷"}</div>
            <p style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.4)" }}>Click to upload {isVideo ? "video" : "photo"}</p>
            <p style={{ fontSize: "0.65rem", color: "rgba(255,255,255,0.25)", marginTop: "0.2rem" }}>{isVideo ? "MP4, MOV, WEBM" : "JPG, PNG, WEBP"}</p>
          </div>
        )}
        {/* Hover overlay */}
        {item.src && !uploading && (
          <div style={{ position: "absolute", inset: 0, background: isVideo ? "rgba(178,36,239,0.5)" : "rgba(255,45,120,0.5)", display: "flex", alignItems: "center", justifyContent: "center", opacity: 0, transition: "0.3s" }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")} onMouseLeave={(e) => (e.currentTarget.style.opacity = "0")}>
            <span style={{ fontSize: "0.8rem", fontWeight: 600 }}>🔄 Change {isVideo ? "Video" : "Photo"}</span>
          </div>
        )}
      </div>

      <input ref={fileRef} type="file" accept={accept} style={{ display: "none" }} onChange={handleFile} />

      {/* Controls */}
      <div style={{ padding: "0.8rem" }}>
        <label style={labelStyle}>Label</label>
        <input style={{ ...inputStyle, marginBottom: "0.6rem" }} value={item.label} placeholder="e.g. Our First Dance"
          onChange={(e) => onUpdate(item.src, e.target.value, item.type, item.isBase64)} />
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <button onClick={() => fileRef.current?.click()}
            style={{ flex: 1, background: isVideo ? "rgba(178,36,239,0.12)" : "rgba(255,45,120,0.1)", border: `1px solid ${isVideo ? "rgba(178,36,239,0.25)" : "rgba(255,45,120,0.2)"}`, color: isVideo ? "#b224ef" : "#ff2d78", borderRadius: 8, padding: "0.45rem", fontSize: "0.78rem", cursor: "pointer" }}>
            {isVideo ? "🎬 Upload" : "📷 Upload"}
          </button>
          <button onClick={onDelete}
            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.4)", borderRadius: 8, padding: "0.45rem 0.7rem", fontSize: "0.78rem", cursor: "pointer" }}>
            🗑
          </button>
        </div>
      </div>
    </div>
  );
}
