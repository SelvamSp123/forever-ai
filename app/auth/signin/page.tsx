"use client";
import { signIn } from "next-auth/react";
import { useEffect } from "react";

export default function SignInPage() {
  useEffect(() => {
    // Redirect to callback if already authenticated
    // This is handled by next-auth, but we can add a check if needed
  }, []);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#020208",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }}>
      <div style={{
        background: "rgba(8,8,24,0.6)",
        borderRadius: 16,
        padding: "2.5rem",
        width: "100%",
        maxWidth: 400
      }}>
        <div style={{
          textAlign: "center",
          marginBottom: "2rem"
        }}>
          <h1 style={{
            fontFamily: "'Cormorant Garamond',serif",
            fontSize: "1.8rem",
            fontWeight: 300,
            marginBottom: "0.5rem",
            background: "linear-gradient(135deg,#ff2d78,#b224ef)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          }}>
            ForeverAI
          </h1>
          <p style={{
            color: "rgba(255,255,255,0.45)",
            fontSize: "0.9rem"
          }}>
            Sign in to access your love stories
          </p>
        </div>
        <button onClick={() => signIn('google')} style={{background: 'linear-gradient(135deg,#ff2d78,#b224ef)',border: 'none',color: '#fff',padding: '0.6rem 1.2rem',borderRadius: '8px',cursor: 'pointer'}}>Sign in with Google</button>
      </div>
    </div>
  );
}