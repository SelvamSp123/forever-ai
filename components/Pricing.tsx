"use client";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Spark", price: "Free", period: "Forever yours", featured: false,
    features: ["1 Love Story Page", "Basic Templates", "5 Gallery Photos", "Countdown Timer", "Guest Wishes"],
  },
  {
    name: "Eternal", price: "₹999", period: "per event", featured: true,
    features: ["Unlimited Pages", "Premium Templates", "100 Gallery Photos", "AI Love Letter Writer", "Custom Domain", "RSVP Management", "Music Integration"],
  },
  {
    name: "Infinity", price: "₹2499", period: "per event", featured: false,
    features: ["Everything in Eternal", "Live Streaming", "Virtual Venue", "AI Proposal Planner", "Priority Support", "White Label", "Analytics Dashboard"],
  },
];

interface PricingProps { onOpenModal: () => void; }

export default function Pricing({ onOpenModal }: PricingProps) {
  return (
    <section id="pricing" style={{ padding: "6rem 2rem", background: "#020208" }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }} viewport={{ once: true }}
        style={{ textAlign: "center", marginBottom: "3rem" }}
      >
        <div className="section-label">Plans</div>
        <h2 className="section-title" style={{ fontSize: "clamp(2rem,5vw,3.5rem)" }}>
          Choose Your <em className="neon-pink-text">Love Plan</em>
        </h2>
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "1.5rem", maxWidth: 1000, margin: "0 auto" }}>
        {plans.map((plan, i) => (
          <motion.div key={plan.name}
            initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.15 }} viewport={{ once: true }}
            whileHover={{ y: -8 }}
            style={{
              padding: "2rem", background: "rgba(255,255,255,0.04)", backdropFilter: "blur(20px)",
              border: plan.featured ? "1px solid rgba(255,45,120,0.5)" : "1px solid rgba(255,255,255,0.1)",
              borderRadius: 20, textAlign: "center", position: "relative",
              boxShadow: plan.featured ? "0 0 60px rgba(255,45,120,0.15)" : "none",
            }}
          >
            {plan.featured && (
              <div style={{
                position: "absolute", top: "1rem", right: "1rem",
                background: "linear-gradient(135deg,#ff2d78,#b224ef)",
                padding: "0.25rem 0.8rem", borderRadius: "50px", fontSize: "0.7rem", fontWeight: 600,
              }}>Most Popular</div>
            )}
            <div style={{ fontSize: "0.7rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(255,255,255,0.5)", marginBottom: "0.5rem" }}>{plan.name}</div>
            <div style={{
              fontFamily: "'Rajdhani',sans-serif", fontSize: "3rem", fontWeight: 700,
              background: "linear-gradient(135deg,#ff2d78,#00d4ff)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: "0.25rem",
            }}>{plan.price}</div>
            <div style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.4)", marginBottom: "1.5rem" }}>{plan.period}</div>
            <ul style={{ listStyle: "none", marginBottom: "2rem", textAlign: "left" }}>
              {plan.features.map((f) => (
                <li key={f} style={{ padding: "0.5rem 0", fontSize: "0.85rem", color: "rgba(255,255,255,0.7)", borderBottom: "1px solid rgba(255,255,255,0.06)", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <span style={{ color: "#ff2d78", fontSize: "0.7rem" }}>♥</span> {f}
                </li>
              ))}
            </ul>
            <button
              onClick={onOpenModal}
              className={plan.featured ? "btn-primary" : "btn-secondary"}
              style={{ width: "100%", padding: "0.8rem", borderRadius: "50px", cursor: "none", border: plan.featured ? "none" : "1px solid rgba(255,255,255,0.2)" }}
            >
              {plan.name === "Spark" ? "Start Free" : plan.name === "Eternal" ? "Get Eternal" : "Go Infinite"}
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
