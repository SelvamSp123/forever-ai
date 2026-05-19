"use client";
import { motion } from "framer-motion";

const navItems = [
  { icon: "♥", label: "Overview", active: true },
  { icon: "📸", label: "Gallery", active: false },
  { icon: "💌", label: "Wishes", active: false },
  { icon: "👥", label: "RSVPs", active: false },
  { icon: "🎵", label: "Music", active: false },
  { icon: "✉️", label: "Invites", active: false },
  { icon: "⚙️", label: "Settings", active: false },
];

const activity = [
  { initials: "SM", name: "Sunita M.", action: "left a wish ♥", time: "2m ago", color: "linear-gradient(135deg,#ff2d78,#b224ef)" },
  { initials: "RK", name: "Rahul K.", action: "RSVP'd ✓", time: "15m ago", color: "linear-gradient(135deg,#00d4ff,#0066ff)" },
  { initials: "AP", name: "Anjali P.", action: "viewed gallery", time: "1h ago", color: "linear-gradient(135deg,#ffd700,#ff8c00)" },
  { initials: "MV", name: "Maya V.", action: "left a wish ♥", time: "3h ago", color: "linear-gradient(135deg,#00ff88,#00cc66)" },
];

export default function Dashboard() {
  return (
    <section id="dashboard" style={{ padding: "6rem 2rem", background: "#0d0d2b" }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }} viewport={{ once: true }}
        style={{ textAlign: "center", marginBottom: "3rem" }}
      >
        <div className="section-label">Platform</div>
        <h2 className="section-title" style={{ fontSize: "clamp(2rem,5vw,3.5rem)" }}>
          Your Love <em className="neon-pink-text">Dashboard</em>
        </h2>
        <p style={{ color: "rgba(255,255,255,0.5)", maxWidth: 500, margin: "0 auto" }}>
          Manage every detail of your special day in one place
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }} viewport={{ once: true }}
        style={{
          maxWidth: 900, margin: "0 auto",
          background: "rgba(8,8,24,0.8)", border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: 20, overflow: "hidden", boxShadow: "0 40px 80px rgba(0,0,0,0.5)",
        }}
      >
        {/* Title bar */}
        <div style={{ padding: "1rem 1.5rem", background: "rgba(255,255,255,0.03)", borderBottom: "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", gap: "1rem" }}>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            {["#ff5f57","#febc2e","#28c840"].map((c) => (
              <div key={c} style={{ width: 12, height: 12, borderRadius: "50%", background: c }} />
            ))}
          </div>
          <span style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.5)" }}>ForeverAI Dashboard · Priya & Arjun's Wedding</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", minHeight: 420 }}>
          {/* Sidebar */}
          <div style={{ borderRight: "1px solid rgba(255,255,255,0.1)", padding: "1.5rem 1rem" }}>
            <div style={{ fontSize: "0.65rem", letterSpacing: "0.15em", color: "rgba(255,255,255,0.3)", textTransform: "uppercase", marginBottom: "1rem", padding: "0 0.5rem" }}>Menu</div>
            {navItems.map((item) => (
              <div key={item.label} style={{
                padding: "0.6rem 1rem", borderRadius: 8, fontSize: "0.8rem",
                color: item.active ? "#ff2d78" : "rgba(255,255,255,0.5)",
                background: item.active ? "rgba(255,45,120,0.1)" : "transparent",
                marginBottom: "0.25rem", display: "flex", alignItems: "center", gap: "0.5rem",
                cursor: "none",
              }}>
                <span>{item.icon}</span> {item.label}
              </div>
            ))}
          </div>

          {/* Main */}
          <div style={{ padding: "1.5rem" }}>
            <div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.4)", marginBottom: "1rem" }}>
              Welcome back, Priya ♥ · 39 days to go
            </div>

            {/* Stats */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1rem", marginBottom: "1.5rem" }}>
              {[{ num: "247", label: "Guests" }, { num: "183", label: "RSVPs" }, { num: "64", label: "Wishes" }].map((s) => (
                <div key={s.label} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, padding: "1rem", textAlign: "center" }}>
                  <div style={{ fontFamily: "'Rajdhani',sans-serif", fontSize: "1.8rem", fontWeight: 700, background: "linear-gradient(135deg,#ff2d78,#00d4ff)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{s.num}</div>
                  <div style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: "0.1em" }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* Activity */}
            <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, padding: "1rem" }}>
              <div style={{ fontSize: "0.75rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: "0.75rem" }}>Recent Activity</div>
              {activity.map((a) => (
                <div key={a.name} style={{ display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.6rem 0", borderBottom: "1px solid rgba(255,255,255,0.04)", fontSize: "0.8rem" }}>
                  <div style={{ width: 28, height: 28, borderRadius: "50%", background: a.color, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.6rem", fontWeight: 700 }}>{a.initials}</div>
                  <span style={{ flex: 1 }}>{a.name} <span style={{ color: "rgba(255,255,255,0.5)" }}>{a.action}</span></span>
                  <span style={{ color: "rgba(255,255,255,0.3)" }}>{a.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
