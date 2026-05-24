"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";

interface NavbarProps { onOpenModal: () => void; }

const links = [
  { href: "#timeline", label: "Our Story" },
  { href: "#gallery", label: "Gallery" },
  { href: "#pricing", label: "Pricing" },
  { href: "#templates", label: "Templates" },
];

export default function Navbar({ onOpenModal }: NavbarProps) {
  const { data: session } = useSession();
  const user = session?.user;
  const router = useRouter();
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      document.querySelectorAll("section[id]").forEach((s) => {
        if (window.scrollY >= (s as HTMLElement).offsetTop - 200) setActive((s as HTMLElement).id);
      });
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <motion.nav initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, ease: "easeOut" }}
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        padding: "1rem 3rem", display: "flex", alignItems: "center", justifyContent: "space-between",
        background: scrolled ? "rgba(2,2,8,0.97)" : "rgba(2,2,8,0.8)",
        backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.1)",
        transition: "background 0.3s",
      }}>
      {/* Logo */}
      <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.6rem", fontStyle: "italic", background: "linear-gradient(135deg,#ff2d78,#b224ef)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", cursor: "none" }}>
        ForeverAI
      </div>

      {/* Links */}
      <ul style={{ display: "flex", gap: "2rem", listStyle: "none" }}>
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href} onClick={(e) => { e.preventDefault(); scrollTo(l.href); }}
              style={{ color: active === l.href.slice(1) ? "#ff2d78" : "rgba(255,255,255,0.7)", textDecoration: "none", fontSize: "0.85rem", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", transition: "all 0.3s", cursor: "none", textShadow: active === l.href.slice(1) ? "0 0 20px #ff2d78" : "none" }}>
              {l.label}
            </a>
          </li>
        ))}
        {user && (
          <li>
            <a href="/dashboard" onClick={(e) => { e.preventDefault(); router.push("/dashboard"); }}
              style={{ color: "#b224ef", textDecoration: "none", fontSize: "0.85rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", cursor: "none", textShadow: "0 0 20px #b224ef" }}>
              ✦ My Story
            </a>
          </li>
        )}
      </ul>

      {/* Auth */}
      {user ? (
        <div style={{ position: "relative" }}>
          <button onClick={() => setShowMenu(!showMenu)}
            style={{ display: "flex", alignItems: "center", gap: "0.6rem", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,45,120,0.35)", borderRadius: "50px", padding: "0.45rem 1.1rem", cursor: "none", color: "#fff", fontSize: "0.85rem", transition: "all 0.3s" }}>
            <span style={{ width: 28, height: 28, borderRadius: "50%", background: "linear-gradient(135deg,#ff2d78,#b224ef)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.75rem", fontWeight: 700, flexShrink: 0 }}>
              {user.name?.charAt(0).toUpperCase() || "?"}
            </span>
            <span style={{ maxWidth: 100, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{user.name || "User"}</span>
            <span style={{ fontSize: "0.6rem", color: "rgba(255,255,255,0.4)" }}>▾</span>
          </button>

          <AnimatePresence>
            {showMenu && (
              <motion.div initial={{ opacity: 0, y: 8, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.95 }} transition={{ duration: 0.2 }}
                style={{ position: "absolute", right: 0, top: "calc(100% + 0.75rem)", background: "rgba(13,13,43,0.98)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 14, overflow: "hidden", minWidth: 220, boxShadow: "0 20px 60px rgba(0,0,0,.5)" }}>
                {/* User info */}
                <div style={{ padding: "1rem 1.2rem", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                  <p style={{ fontSize: "0.85rem", fontWeight: 600 }}>{user.name}</p>
                  <p style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.4)", marginTop: "0.2rem" }}>{user.email}</p>
                </div>
                {/* Dashboard */}
                <button onClick={() => { router.push("/dashboard"); setShowMenu(false); }}
                  style={{ width: "100%", textAlign: "left", padding: "0.75rem 1.2rem", background: "none", border: "none", color: "#b224ef", fontSize: "0.85rem", cursor: "none", transition: "all 0.2s", display: "flex", alignItems: "center", gap: "0.6rem", fontFamily: "'Space Grotesk',sans-serif" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(178,36,239,0.08)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "none")}>
                  ✦ Edit My Love Story
                </button>
                {[{ icon: "⚙️", label: "Settings" }].map((item) => (
                  <button key={item.label}
                    style={{ width: "100%", textAlign: "left", padding: "0.75rem 1.2rem", background: "none", border: "none", color: "rgba(255,255,255,0.7)", fontSize: "0.85rem", cursor: "none", transition: "all 0.2s", display: "flex", alignItems: "center", gap: "0.6rem", fontFamily: "'Space Grotesk',sans-serif" }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,45,120,0.08)")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "none")}>
                    {item.icon} {item.label}
                  </button>
                ))}
                {/* Logout */}
                <button onClick={() => { signOut(); setShowMenu(false); router.push("/"); }}
                  style={{ width: "100%", textAlign: "left", padding: "0.75rem 1.2rem", background: "none", border: "none", borderTop: "1px solid rgba(255,255,255,0.07)", color: "#ff2d78", fontSize: "0.85rem", cursor: "none", transition: "all 0.2s", display: "flex", alignItems: "center", gap: "0.6rem", fontFamily: "'Space Grotesk',sans-serif" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,45,120,0.08)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "none")}>
                  🚪 Sign Out
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ) : (
        <button onClick={onOpenModal} className="btn-primary" style={{ padding: "0.6rem 1.5rem", fontSize: "0.85rem" }}>
          Get Started
        </button>
      )}
    </motion.nav>
  );
}
