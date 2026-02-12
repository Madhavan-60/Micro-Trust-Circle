"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function LandingPage() {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const features = [
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#00f2ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M8 14s1.5 2 4 2 4-2 4-2" />
          <line x1="9" y1="9" x2="9.01" y2="9" />
          <line x1="15" y1="9" x2="15.01" y2="9" />
        </svg>
      ),
      title: "Micro-Trust Circles",
      desc: "Form private lending groups of 5–20 people based on real relationships — family, coworkers, or community.",
      color: "#00f2ff",
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#7b2ff7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      ),
      title: "AI-Driven Trust Scoring",
      desc: "ML engine analyzes anonymized patterns to generate trust scores (0–100) — no traditional credit checks needed.",
      color: "#7b2ff7",
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ff00cc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
          <path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" />
        </svg>
      ),
      title: "Blockchain Transparency",
      desc: "All transactions recorded on Polygon — transparent, immutable pool management with minimal gas fees.",
      color: "#ff00cc",
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#00ff7f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <polyline points="9 12 11.5 14.5 16 9.5" />
        </svg>
      ),
      title: "Quantum-Resistant Security",
      desc: "Post-quantum cryptography (Dilithium2) protects all data and transactions against future quantum threats.",
      color: "#00ff7f",
    },
  ];

  const stats = [
    { value: "₹1K–₹8K", label: "Micro Loans" },
    { value: "5–20", label: "Circle Members" },
    { value: "< 5min", label: "Loan Approval" },
    { value: "2%", label: "Pool Interest" },
  ];

  const steps = [
    { num: "01", title: "Create or Join a Circle", desc: "Form a trusted group with family, friends, or coworkers. Each member contributes to a shared fund pool." },
    { num: "02", title: "Build Your Trust Score", desc: "Our AI analyzes anonymized data — transaction patterns, repayment history — to generate a fair trust score." },
    { num: "03", title: "Request a Micro-Loan", desc: "Need cash? Request ₹1,000–₹8,000 instantly. AI auto-approves if your score ≥70, or the group votes." },
    { num: "04", title: "Repay & Grow", desc: "Repay on time to boost your score. The pool grows, enabling bigger loans for everyone in the circle." },
  ];

  return (
    <div style={pg.page}>
      {/* === NAVBAR === */}
      <nav style={{ ...pg.navbar, ...(scrolled ? pg.navbarScrolled : {}) }}>
        <div style={pg.navInner}>
          <div style={pg.navBrand} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <span style={pg.navDiamond}>◆</span>
            <span style={pg.navLogo}>FINTRUST</span>
          </div>
          <div style={pg.navLinks}>
            <a href="#features" style={pg.navLink}>Features</a>
            <a href="#how" style={pg.navLink}>How It Works</a>
            <a href="#security" style={pg.navLink}>Security</a>
            <button style={pg.navSignIn} onClick={() => router.push("/login")}>Sign In</button>
            <button className="btn-primary" style={pg.navCta} onClick={() => router.push("/signup")}>Get Started</button>
          </div>
        </div>
      </nav>

      {/* === HERO === */}
      <section style={pg.hero}>
        <div style={pg.heroOrb1} />
        <div style={pg.heroOrb2} />
        <div style={pg.heroOrb3} />
        <div style={pg.heroGrid} />

        <div style={pg.heroContent}>
          <div style={pg.heroBadge}>
            <span style={pg.heroBadgeDot} />
            FINTRUST Track — Quantum-Resistant P2P Lending
          </div>
          <h1 style={pg.heroTitle}>
            Micro-Trust Circles for the{" "}
            <span style={pg.heroGradient}>Quantum Era</span>
          </h1>
          <p style={pg.heroSub}>
            Empowering unbanked communities with AI-trusted micro-loans,
            blockchain transparency, and post-quantum security that even future hackers can&apos;t break.
          </p>
          <div style={pg.heroCtas}>
            <button className="btn-primary" style={pg.heroBtn} onClick={() => router.push("/signup")}>
              Create Your Circle →
            </button>
            <button style={pg.heroSecondary} onClick={() => {
              document.getElementById("how")?.scrollIntoView({ behavior: "smooth" });
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 8 }}>
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
              See How It Works
            </button>
          </div>

          {/* Stats strip */}
          <div style={pg.statsStrip}>
            {stats.map((st, i) => (
              <div key={i} style={pg.statItem}>
                <span style={pg.statVal}>{st.value}</span>
                <span style={pg.statLabel}>{st.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Hero visual — shield */}
        <div style={pg.heroVisual}>
          <div style={pg.shieldOuter}>
            <div style={pg.shieldInner}>
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="url(#shieldGrad)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <defs>
                  <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00f2ff" />
                    <stop offset="100%" stopColor="#7b2ff7" />
                  </linearGradient>
                </defs>
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              <span style={pg.shieldText}>QR</span>
            </div>
          </div>
          {[0, 1, 2, 3, 4, 5].map(i => (
            <div key={i} style={{
              position: "absolute",
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: "rgba(0,242,255,0.5)",
              top: "50%",
              left: "50%",
              animation: `orbit ${12 + i * 0.5}s linear infinite`,
              animationDelay: `${i * -2}s`,
              transformOrigin: "-160px 0",
              boxShadow: "0 0 12px rgba(0,242,255,0.4)",
            }} />
          ))}
        </div>
      </section>

      {/* === FEATURES === */}
      <section id="features" style={pg.section}>
        <div style={pg.sectionInner}>
          <p style={pg.sectionTag}>Core Features</p>
          <h2 style={pg.sectionTitle}>Why Micro-Trust Circles?</h2>
          <p style={pg.sectionSub}>
            A unique blend of AI fairness, blockchain transparency, and quantum-proof security for micro-scale trust.
          </p>
          <div style={pg.featGrid}>
            {features.map((f, i) => (
              <div key={i} className="card-hover" style={pg.featCard}>
                <div style={{ ...pg.featIcon, borderColor: `${f.color}22`, background: `${f.color}08` }}>
                  {f.icon}
                </div>
                <h3 style={pg.featTitle}>{f.title}</h3>
                <p style={pg.featDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === HOW IT WORKS === */}
      <section id="how" style={{ ...pg.section, background: "rgba(255,255,255,0.01)" }}>
        <div style={pg.sectionInner}>
          <p style={pg.sectionTag}>User Flow</p>
          <h2 style={pg.sectionTitle}>How It Works</h2>
          <p style={pg.sectionSub}>
            From sign-up to repayment in under 5 minutes. Intuitive like a banking app meets group chat.
          </p>
          <div style={pg.stepsGrid}>
            {steps.map((step, i) => (
              <div key={i} style={pg.stepCard}>
                <span style={pg.stepNum}>{step.num}</span>
                <h3 style={pg.stepTitle}>{step.title}</h3>
                <p style={pg.stepDesc}>{step.desc}</p>
                {i < steps.length - 1 && <div style={pg.stepConnector} />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === SECURITY === */}
      <section id="security" style={pg.section}>
        <div style={pg.sectionInner}>
          <p style={pg.sectionTag}>Quantum-Resistant</p>
          <h2 style={pg.sectionTitle}>Security That Outlasts Tomorrow</h2>
          <div style={pg.secGrid}>
            <div>
              <p style={pg.secDesc}>
                By 2030–2040, quantum computers could break standard encryption used in apps and crypto.
                Micro-Trust Circles uses <strong style={{ color: "#00f2ff" }}>post-quantum cryptography (CRYSTALS-Dilithium)</strong> to
                sign all transactions and data — making them immune to both classical and quantum attacks.
              </p>
              <div style={pg.secFeatures}>
                {[
                  "Dilithium2 digital signatures on all transactions",
                  "Kyber key encapsulation for data exchange",
                  "Zero-knowledge proofs for privacy",
                  "Polygon blockchain for immutable audit trail",
                ].map((f, i) => (
                  <div key={i} style={pg.secItem}>
                    <span style={pg.secCheck}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#00ff7f" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    <span style={pg.secText}>{f}</span>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <div style={pg.secVisual}>
                <div style={pg.secShield}>
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#00ff7f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                  <div style={pg.secLabel}>QUANTUM SAFE</div>
                </div>
                <div style={pg.secRing1} />
                <div style={pg.secRing2} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === CTA === */}
      <section style={pg.ctaSection}>
        <div style={pg.ctaInner}>
          <h2 style={pg.ctaTitle}>Ready to Build Trust?</h2>
          <p style={pg.ctaSub}>Create your first Micro-Trust Circle in under 2 minutes. No credit score required.</p>
          <div style={pg.ctaBtns}>
            <button className="btn-primary" style={pg.ctaBtn} onClick={() => router.push("/signup")}>Get Started Free →</button>
            <button style={pg.ctaSecondary} onClick={() => router.push("/login")}>Sign In</button>
          </div>
        </div>
      </section>

      {/* === FOOTER === */}
      <footer style={pg.footer}>
        <div style={pg.footerInner}>
          <div style={pg.footerBrand}>
            <span style={{ fontSize: "18px", background: "linear-gradient(135deg, #00f2ff, #7b2ff7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>◆</span>
            <span style={{ fontSize: "14px", fontWeight: 800, color: "#eef0ff", letterSpacing: "3px" }}>FINTRUST</span>
          </div>
          <p style={pg.footerText}>Micro-Trust Circles — Quantum-Resistant P2P Lending for Emerging Markets</p>
          <p style={pg.footerCopy}>© 2026 FINTRUST. Built for FINTRUST Hackathon Track.</p>
        </div>
      </footer>
    </div>
  );
}

const pg = {
  page: { background: "#0a0b1e", color: "#eef0ff", fontFamily: "'Inter', 'Segoe UI', sans-serif", minHeight: "100vh", overflowX: "hidden" },

  navbar: { position: "fixed", top: 0, left: 0, right: 0, zIndex: 200, padding: "16px 0", transition: "all 0.3s ease" },
  navbarScrolled: { background: "rgba(10,11,30,0.92)", backdropFilter: "blur(30px) saturate(1.5)", borderBottom: "1px solid rgba(255,255,255,0.04)", padding: "10px 0" },
  navInner: { maxWidth: "1200px", margin: "0 auto", padding: "0 40px", display: "flex", justifyContent: "space-between", alignItems: "center" },
  navBrand: { display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" },
  navDiamond: { fontSize: "22px", background: "linear-gradient(135deg, #00f2ff, #7b2ff7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" },
  navLogo: { fontSize: "18px", fontWeight: 800, letterSpacing: "4px", color: "#eef0ff" },
  navLinks: { display: "flex", alignItems: "center", gap: "28px" },
  navLink: { color: "#7a82a6", textDecoration: "none", fontSize: "13px", fontWeight: 500, transition: "color 0.2s", cursor: "pointer" },
  navSignIn: { background: "none", border: "1px solid rgba(255,255,255,0.08)", color: "#eef0ff", padding: "8px 20px", borderRadius: "10px", fontSize: "13px", fontWeight: 600, cursor: "pointer", transition: "all 0.2s" },
  navCta: { padding: "9px 22px", borderRadius: "10px", border: "none", color: "#fff", fontSize: "13px", fontWeight: 700, cursor: "pointer" },

  hero: { minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "space-between", maxWidth: "1200px", margin: "0 auto", padding: "120px 40px 80px", position: "relative", gap: "60px" },
  heroOrb1: { position: "absolute", width: "600px", height: "600px", borderRadius: "50%", background: "radial-gradient(circle, rgba(123,47,247,0.1), transparent 70%)", top: "-100px", right: "-200px", pointerEvents: "none", animation: "float 8s ease-in-out infinite" },
  heroOrb2: { position: "absolute", width: "400px", height: "400px", borderRadius: "50%", background: "radial-gradient(circle, rgba(0,242,255,0.06), transparent 70%)", bottom: "0", left: "-100px", pointerEvents: "none", animation: "float 10s ease-in-out infinite reverse" },
  heroOrb3: { position: "absolute", width: "300px", height: "300px", borderRadius: "50%", background: "radial-gradient(circle, rgba(255,0,204,0.05), transparent 70%)", top: "50%", left: "40%", pointerEvents: "none", animation: "float 12s ease-in-out infinite" },
  heroGrid: { position: "absolute", inset: 0, pointerEvents: "none", backgroundImage: "linear-gradient(rgba(255,255,255,0.012) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.012) 1px, transparent 1px)", backgroundSize: "80px 80px" },
  heroContent: { flex: 1, position: "relative", zIndex: 2, animation: "slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1)" },
  heroBadge: { display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(0,242,255,0.06)", border: "1px solid rgba(0,242,255,0.12)", borderRadius: "20px", padding: "6px 16px", fontSize: "11px", fontWeight: 600, color: "#00f2ff", letterSpacing: "0.5px", marginBottom: "28px", textTransform: "uppercase" },
  heroBadgeDot: { width: "6px", height: "6px", borderRadius: "50%", background: "#00f2ff", animation: "pulse 2s ease-in-out infinite" },
  heroTitle: { fontSize: "52px", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-1px", margin: "0 0 20px", color: "#eef0ff" },
  heroGradient: { background: "linear-gradient(135deg, #00f2ff, #7b2ff7, #ff00cc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundSize: "200% 200%", animation: "gradientMove 4s ease infinite" },
  heroSub: { fontSize: "16px", color: "#7a82a6", lineHeight: 1.7, margin: "0 0 32px", maxWidth: "520px" },
  heroCtas: { display: "flex", gap: "14px", alignItems: "center", marginBottom: "48px" },
  heroBtn: { padding: "14px 32px", borderRadius: "14px", border: "none", color: "#fff", fontSize: "14px", fontWeight: 700, cursor: "pointer", letterSpacing: "0.3px" },
  heroSecondary: { padding: "14px 24px", borderRadius: "14px", border: "1px solid rgba(255,255,255,0.08)", background: "transparent", color: "#eef0ff", fontSize: "13px", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", transition: "all 0.2s" },
  statsStrip: { display: "flex", gap: "32px" },
  statItem: { display: "flex", flexDirection: "column", gap: "4px" },
  statVal: { fontSize: "20px", fontWeight: 800, color: "#eef0ff" },
  statLabel: { fontSize: "11px", color: "#4a5178", textTransform: "uppercase", letterSpacing: "1px", fontWeight: 500 },

  heroVisual: { position: "relative", width: "340px", height: "340px", flexShrink: 0, zIndex: 2, animation: "fadeIn 1s ease 0.3s both" },
  shieldOuter: { position: "absolute", inset: "40px", borderRadius: "50%", border: "1px solid rgba(0,242,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", animation: "glow 4s ease-in-out infinite" },
  shieldInner: { display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" },
  shieldText: { fontSize: "14px", fontWeight: 800, letterSpacing: "4px", background: "linear-gradient(135deg, #00f2ff, #7b2ff7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginTop: "4px" },

  section: { padding: "100px 0", position: "relative" },
  sectionInner: { maxWidth: "1200px", margin: "0 auto", padding: "0 40px" },
  sectionTag: { fontSize: "11px", textTransform: "uppercase", letterSpacing: "3px", fontWeight: 700, color: "#7b2ff7", margin: "0 0 12px", textAlign: "center" },
  sectionTitle: { fontSize: "36px", fontWeight: 800, textAlign: "center", margin: "0 0 16px", letterSpacing: "-0.5px" },
  sectionSub: { textAlign: "center", color: "#7a82a6", fontSize: "15px", maxWidth: "600px", margin: "0 auto 56px", lineHeight: 1.7 },

  featGrid: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px" },
  featCard: { background: "rgba(12,14,36,0.8)", border: "1px solid rgba(255,255,255,0.04)", borderRadius: "20px", padding: "32px 24px", textAlign: "center" },
  featIcon: { width: "56px", height: "56px", borderRadius: "16px", border: "1px solid", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" },
  featTitle: { fontSize: "16px", fontWeight: 700, margin: "0 0 10px" },
  featDesc: { fontSize: "13px", color: "#7a82a6", lineHeight: 1.6, margin: 0 },

  stepsGrid: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px", position: "relative" },
  stepCard: { position: "relative", textAlign: "center", padding: "0 12px" },
  stepNum: { fontSize: "48px", fontWeight: 800, background: "linear-gradient(135deg, rgba(0,242,255,0.15), rgba(123,47,247,0.15))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", display: "block", marginBottom: "16px", lineHeight: 1 },
  stepTitle: { fontSize: "15px", fontWeight: 700, margin: "0 0 10px" },
  stepDesc: { fontSize: "13px", color: "#7a82a6", lineHeight: 1.6, margin: 0 },
  stepConnector: { position: "absolute", top: "32px", right: "-10px", width: "20px", height: "2px", background: "linear-gradient(90deg, rgba(0,242,255,0.2), rgba(123,47,247,0.2))" },

  secGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "center" },
  secDesc: { fontSize: "15px", color: "#7a82a6", lineHeight: 1.8, margin: "0 0 32px" },
  secFeatures: { display: "flex", flexDirection: "column", gap: "14px" },
  secItem: { display: "flex", alignItems: "center", gap: "12px" },
  secCheck: { width: "24px", height: "24px", borderRadius: "8px", background: "rgba(0,255,127,0.08)", border: "1px solid rgba(0,255,127,0.15)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  secText: { fontSize: "13px", color: "#b0b5cc", fontWeight: 500 },
  secVisual: { position: "relative", width: "240px", height: "240px", display: "flex", alignItems: "center", justifyContent: "center" },
  secShield: { textAlign: "center", position: "relative", zIndex: 2 },
  secLabel: { fontSize: "10px", fontWeight: 800, letterSpacing: "3px", color: "#00ff7f", marginTop: "8px" },
  secRing1: { position: "absolute", inset: "0", borderRadius: "50%", border: "1px solid rgba(0,255,127,0.1)", animation: "pulse 3s ease-in-out infinite" },
  secRing2: { position: "absolute", inset: "-20px", borderRadius: "50%", border: "1px solid rgba(0,255,127,0.05)", animation: "pulse 3s ease-in-out infinite 1s" },

  ctaSection: { padding: "80px 0", textAlign: "center" },
  ctaInner: { maxWidth: "600px", margin: "0 auto", padding: "0 40px" },
  ctaTitle: { fontSize: "32px", fontWeight: 800, margin: "0 0 14px", letterSpacing: "-0.5px" },
  ctaSub: { color: "#7a82a6", fontSize: "15px", margin: "0 0 32px", lineHeight: 1.7 },
  ctaBtns: { display: "flex", justifyContent: "center", gap: "14px" },
  ctaBtn: { padding: "14px 36px", borderRadius: "14px", border: "none", color: "#fff", fontSize: "14px", fontWeight: 700, cursor: "pointer" },
  ctaSecondary: { padding: "14px 28px", borderRadius: "14px", border: "1px solid rgba(255,255,255,0.08)", background: "transparent", color: "#eef0ff", fontSize: "14px", fontWeight: 600, cursor: "pointer", transition: "all 0.2s" },

  footer: { borderTop: "1px solid rgba(255,255,255,0.04)", padding: "40px 0" },
  footerInner: { maxWidth: "1200px", margin: "0 auto", padding: "0 40px", textAlign: "center" },
  footerBrand: { display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", marginBottom: "12px" },
  footerText: { color: "#4a5178", fontSize: "13px", margin: "0 0 8px" },
  footerCopy: { color: "#2a2f4c", fontSize: "11px", margin: 0 },
};
