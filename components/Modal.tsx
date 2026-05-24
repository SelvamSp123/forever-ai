"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { signIn } from "next-auth/react";

interface ModalProps {
  onClose: () => void;
}

export default function Modal({ onClose }: ModalProps) {
  const [tab, setTab] = useState<"login" | "register">("login");

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regError, setRegError] = useState("");
  const [regLoading, setRegLoading] = useState(false);

  const [success, setSuccess] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const inputStyle: React.CSSProperties = {
    width: "100%", background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10,
    padding: "0.9rem 1.2rem", color: "#fff",
    fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.9rem",
    outline: "none", marginBottom: "1rem", display: "block", transition: "all 0.3s",
  };

  const errorStyle: React.CSSProperties = {
    background: "rgba(255,45,120,0.1)", border: "1px solid rgba(255,45,120,0.3)",
    borderRadius: 8, padding: "0.7rem 1rem", fontSize: "0.82rem",
    color: "#ff2d78", marginBottom: "1rem",
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoginLoading(true);
    const result = await signIn("credentials", {
      redirect: false,
      email: loginEmail,
      password: loginPassword,
    });
    setLoginLoading(false);
    if (result?.error) {
      setLoginError("Incorrect email or password.");
    } else {
      setSuccessMsg("Welcome back! 💕");
      setSuccess(true);
      setTimeout(() => { setSuccess(false); onClose(); }, 2000);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setRegError("");
    setRegLoading(true);

    if (!regName.trim() || !regEmail.trim() || !regPassword.trim()) {
      setRegError("All fields are required.");
      setRegLoading(false);
      return;
    }
    if (!/\S+@\S+\.\S+/.test(regEmail)) {
      setRegError("Please enter a valid email.");
      setRegLoading(false);
      return;
    }
    if (regPassword.length < 6) {
      setRegError("Password must be at least 6 characters.");
      setRegLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: regName, email: regEmail, password: regPassword }),
      });
      const data = await res.json();

      if (!res.ok) {
        setRegError(data.error || "Registration failed.");
        setRegLoading(false);
        return;
      }

      // Auto-login after registration
      const loginResult = await signIn("credentials", {
        redirect: false,
        email: regEmail,
        password: regPassword,
      });
      setRegLoading(false);

      if (loginResult?.error) {
        setSuccessMsg(`Account created! Please sign in.`);
        setSuccess(true);
        setTimeout(() => { setSuccess(false); setTab("login"); }, 2000);
      } else {
        setSuccessMsg(`Account created! Welcome, ${regName} ♥`);
        setSuccess(true);
        setTimeout(() => { setSuccess(false); onClose(); }, 2000);
      }
    } catch {
      setRegError("Something went wrong. Please try again.");
      setRegLoading(false);
    }
  };

  const focusStyle = (e: React.FocusEvent<HTMLInputElement>) => {
    e.target.style.borderColor = "#ff2d78";
    e.target.style.boxShadow = "0 0 20px rgba(255,45,120,0.2)";
  };
  const blurStyle = (e: React.FocusEvent<HTMLInputElement>) => {
    e.target.style.borderColor = "rgba(255,255,255,0.1)";
    e.target.style.boxShadow = "none";
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
        style={{
          position: "fixed", inset: 0, background: "rgba(2,2,8,0.9)",
          zIndex: 8000, display: "flex", alignItems: "center",
          justifyContent: "center", backdropFilter: "blur(10px)",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          style={{
            background: "rgba(13,13,43,0.97)", border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 24, padding: "2.5rem", width: "100%", maxWidth: 420,
            position: "relative", boxShadow: "0 40px 80px rgba(0,0,0,0.6)",
          }}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            style={{
              position: "absolute", top: "1rem", right: "1.2rem",
              background: "none", border: "none", color: "rgba(255,255,255,0.4)",
              fontSize: "1.6rem", cursor: "pointer", lineHeight: 1,
            }}
          >×</button>

          {/* Success overlay */}
          <AnimatePresence>
            {success && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{
                  position: "absolute", inset: 0, borderRadius: 24,
                  background: "rgba(13,13,43,0.98)",
                  display: "flex", flexDirection: "column",
                  alignItems: "center", justifyContent: "center",
                  gap: "1rem", zIndex: 10,
                }}
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  style={{ fontSize: "4rem" }}
                >💑</motion.div>
                <p style={{
                  fontFamily: "'Cormorant Garamond',serif", fontSize: "1.4rem",
                  fontStyle: "italic", textAlign: "center", padding: "0 1rem",
                  background: "linear-gradient(135deg,#ff2d78,#b224ef)",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                }}>{successMsg}</p>
                <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.4)" }}>Redirecting you...</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Header */}
          <div style={{ marginBottom: "0.4rem" }}>
            <span style={{ fontSize: "1.6rem" }}>💍</span>
          </div>
          <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.9rem", fontStyle: "italic", marginBottom: "0.4rem" }}>
            {tab === "login" ? "Welcome Back" : "Begin Your Story"}
          </h3>
          <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.4)", marginBottom: "1.5rem" }}>
            {tab === "login"
              ? "Sign in to continue your love story"
              : "Join thousands of couples creating magical moments"}
          </p>

          {/* Tabs */}
          <div style={{ display: "flex", gap: "1rem", marginBottom: "1.8rem", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "1rem" }}>
            {(["login", "register"] as const).map((t) => (
              <button key={t} onClick={() => { setTab(t); setLoginError(""); setRegError(""); }}
                style={{
                  background: "none", border: "none", cursor: "pointer",
                  fontFamily: "'Space Grotesk',sans-serif", fontWeight: 500,
                  fontSize: "0.9rem", padding: "0.4rem 0", transition: "all 0.3s",
                  color: tab === t ? "#fff" : "rgba(255,255,255,0.4)",
                  borderBottom: tab === t ? "2px solid #ff2d78" : "2px solid transparent",
                }}
              >
                {t === "login" ? "Sign In" : "Create Account"}
              </button>
            ))}
          </div>

          {/* LOGIN */}
          {tab === "login" && (
            <motion.form key="login" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }} onSubmit={handleLogin}>
              {loginError && <div style={errorStyle}>⚠ {loginError}</div>}
              <input style={inputStyle} type="email" placeholder="Email address" value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)} onFocus={focusStyle} onBlur={blurStyle} required />
              <input style={inputStyle} type="password" placeholder="Password" value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)} onFocus={focusStyle} onBlur={blurStyle} required />
              <button type="submit" disabled={loginLoading} className="btn-primary"
                style={{ width: "100%", padding: "0.95rem", borderRadius: "50px", cursor: "pointer", fontSize: "1rem", opacity: loginLoading ? 0.7 : 1 }}>
                {loginLoading ? "Signing in..." : "Sign In ♥"}
              </button>
              <p style={{ textAlign: "center", marginTop: "1rem", fontSize: "0.8rem", color: "rgba(255,255,255,0.4)" }}>
                No account?{" "}
                <span onClick={() => setTab("register")} style={{ color: "#ff2d78", cursor: "pointer" }}>Create one</span>
              </p>
            </motion.form>
          )}

          {/* REGISTER */}
          {tab === "register" && (
            <motion.form key="register" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }} onSubmit={handleRegister}>
              {regError && <div style={errorStyle}>⚠ {regError}</div>}
              <input style={inputStyle} type="text" placeholder="Your full name" value={regName}
                onChange={(e) => setRegName(e.target.value)} onFocus={focusStyle} onBlur={blurStyle} required />
              <input style={inputStyle} type="email" placeholder="Email address" value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)} onFocus={focusStyle} onBlur={blurStyle} required />
              <input style={inputStyle} type="password" placeholder="Create password (min 6 chars)" value={regPassword}
                onChange={(e) => setRegPassword(e.target.value)} onFocus={focusStyle} onBlur={blurStyle} required />
              <button type="submit" disabled={regLoading} className="btn-primary"
                style={{ width: "100%", padding: "0.95rem", borderRadius: "50px", cursor: "pointer", fontSize: "1rem", opacity: regLoading ? 0.7 : 1 }}>
                {regLoading ? "Creating account..." : "Create Account ♥"}
              </button>
              <p style={{ textAlign: "center", marginTop: "1rem", fontSize: "0.8rem", color: "rgba(255,255,255,0.4)" }}>
                Already have an account?{" "}
                <span onClick={() => setTab("login")} style={{ color: "#ff2d78", cursor: "pointer" }}>Sign in</span>
              </p>
            </motion.form>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
