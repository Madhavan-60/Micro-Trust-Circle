"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";

export default function Login() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(null);

  const handleLogin = () => {
    setError("");
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const result = login(email, password);
      if (!result.success) {
        setLoading(false);
        setError(result.error);
        return;
      }
      router.push("/dashboard");
    }, 800);
  };

  return (
    <div style={styles.container}>
      {/* Ambient orbs */}
      <div style={styles.orb1} />
      <div style={styles.orb2} />
      <div style={styles.orb3} />

      {/* Grid pattern overlay */}
      <div style={styles.gridOverlay} />

      <div style={styles.card}>
        {/* Decorative top line */}
        <div style={styles.topLine} />

        <div style={styles.logoSection}>
          <div style={styles.logoDiamond}>◆</div>
          <h1 style={styles.logoText}>FINTRUST</h1>
          <p style={styles.tagline}>Micro-Trust Circles</p>
        </div>

        <div style={styles.form}>
          <div
            style={{
              ...styles.inputGroup,
              ...(focused === "email" ? styles.inputGroupFocused : {}),
            }}
          >
            <span style={styles.inputIcon}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4a5178" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M22 7l-10 7L2 7" />
              </svg>
            </span>
            <input
              placeholder="Email address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setFocused("email")}
              onBlur={() => setFocused(null)}
              style={styles.input}
            />
          </div>

          <div
            style={{
              ...styles.inputGroup,
              ...(focused === "password" ? styles.inputGroupFocused : {}),
            }}
          >
            <span style={styles.inputIcon}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4a5178" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </span>
            <input
              placeholder="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => setFocused("password")}
              onBlur={() => setFocused(null)}
              style={styles.input}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            />
          </div>

          {error && (
            <div style={styles.errorBox}>
              <span style={styles.errorIcon}>!</span>
              <p style={styles.error}>{error}</p>
            </div>
          )}

          <button
            className="btn-primary"
            style={{
              ...styles.button,
              opacity: loading ? 0.7 : 1,
            }}
            onClick={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <span style={styles.loadingContent}>
                <span style={styles.spinner} />
                Signing in...
              </span>
            ) : (
              "Sign In →"
            )}
          </button>

          <p style={styles.forgotLink}>Forgot password?</p>

          <div style={styles.divider}>
            <span style={styles.dividerLine} />
            <span style={styles.dividerText}>or</span>
            <span style={styles.dividerLine} />
          </div>

          <button style={styles.secondaryBtn}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00f2ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "8px" }}>
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
              <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
            </svg>
            Connect with UPI
          </button>
        </div>

        <p style={styles.footer}>
          Don&apos;t have an account?{" "}
          <span style={styles.signupLink} onClick={() => router.push("/signup")}>Create one</span>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#0a0b1e",
    overflow: "hidden",
    position: "relative",
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
  },
  gridOverlay: {
    position: "absolute",
    inset: 0,
    backgroundImage:
      "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)",
    backgroundSize: "60px 60px",
    pointerEvents: "none",
  },
  orb1: {
    position: "absolute",
    width: "500px",
    height: "500px",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(123,47,247,0.12), transparent 70%)",
    top: "-150px",
    right: "-100px",
    animation: "float 8s ease-in-out infinite",
    pointerEvents: "none",
  },
  orb2: {
    position: "absolute",
    width: "350px",
    height: "350px",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(0,242,255,0.08), transparent 70%)",
    bottom: "-100px",
    left: "-80px",
    animation: "float 10s ease-in-out infinite reverse",
    pointerEvents: "none",
  },
  orb3: {
    position: "absolute",
    width: "250px",
    height: "250px",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(255,0,204,0.06), transparent 70%)",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    animation: "float 12s ease-in-out infinite",
    pointerEvents: "none",
  },
  card: {
    position: "relative",
    background: "rgba(12,14,36,0.9)",
    backdropFilter: "blur(40px) saturate(1.5)",
    padding: "44px 40px 36px",
    borderRadius: "var(--radius-xl, 24px)",
    color: "#eef0ff",
    width: "420px",
    maxWidth: "92vw",
    border: "1px solid rgba(255,255,255,0.05)",
    boxShadow: "0 24px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.03)",
    animation: "slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
    zIndex: 1,
    overflow: "hidden",
  },
  topLine: {
    position: "absolute",
    top: 0,
    left: "10%",
    right: "10%",
    height: "2px",
    background: "linear-gradient(90deg, transparent, #7b2ff7, #ff00cc, transparent)",
    borderRadius: "0 0 2px 2px",
  },
  logoSection: { textAlign: "center", marginBottom: "32px" },
  logoDiamond: {
    fontSize: "36px",
    marginBottom: "12px",
    background: "linear-gradient(135deg, #00f2ff, #7b2ff7)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    filter: "drop-shadow(0 0 12px rgba(0,242,255,0.3))",
    lineHeight: 1,
  },
  logoText: {
    fontSize: "26px",
    fontWeight: 800,
    background: "linear-gradient(135deg, #00f2ff, #7b2ff7)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    letterSpacing: "5px",
    margin: "0 0 6px",
  },
  tagline: { color: "#4a5178", fontSize: "12px", margin: 0, fontWeight: 500, letterSpacing: "2px", textTransform: "uppercase" },
  form: { display: "flex", flexDirection: "column", gap: "14px" },
  inputGroup: {
    display: "flex",
    alignItems: "center",
    background: "rgba(255,255,255,0.03)",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.05)",
    padding: "0 16px",
    transition: "all 0.25s ease",
  },
  inputGroupFocused: {
    border: "1px solid rgba(123,47,247,0.3)",
    boxShadow: "0 0 0 3px rgba(123,47,247,0.06)",
    background: "rgba(255,255,255,0.04)",
  },
  inputIcon: { display: "flex", marginRight: "12px", opacity: 0.7 },
  input: {
    flex: 1,
    padding: "15px 0",
    background: "transparent",
    border: "none",
    color: "#eef0ff",
    fontSize: "13px",
    fontWeight: 500,
    outline: "none",
    letterSpacing: "0.2px",
  },
  errorBox: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    background: "rgba(255,70,100,0.06)",
    borderRadius: "10px",
    padding: "10px 14px",
    border: "1px solid rgba(255,70,100,0.1)",
  },
  errorIcon: {
    width: "20px",
    height: "20px",
    borderRadius: "6px",
    background: "rgba(255,70,100,0.15)",
    color: "#ff4664",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "11px",
    fontWeight: 800,
    flexShrink: 0,
  },
  error: {
    color: "#ff6488",
    fontSize: "12px",
    margin: 0,
    fontWeight: 500,
  },
  button: {
    width: "100%",
    padding: "15px",
    border: "none",
    borderRadius: "14px",
    color: "#fff",
    fontSize: "14px",
    fontWeight: 700,
    cursor: "pointer",
    marginTop: "4px",
    letterSpacing: "0.3px",
  },
  loadingContent: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
  },
  spinner: {
    display: "inline-block",
    width: "16px",
    height: "16px",
    border: "2px solid rgba(255,255,255,0.2)",
    borderTop: "2px solid #fff",
    borderRadius: "50%",
    animation: "spin 0.6s linear infinite",
  },
  forgotLink: {
    textAlign: "center",
    color: "#4a5178",
    fontSize: "12px",
    cursor: "pointer",
    margin: 0,
    fontWeight: 500,
    transition: "color 0.2s",
  },
  divider: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    margin: "4px 0",
  },
  dividerLine: {
    flex: 1,
    height: "1px",
    background: "rgba(255,255,255,0.05)",
  },
  dividerText: { color: "#3a3f5c", fontSize: "11px", fontWeight: 500 },
  secondaryBtn: {
    width: "100%",
    padding: "13px",
    borderRadius: "12px",
    border: "1px solid rgba(0,242,255,0.12)",
    background: "rgba(0,242,255,0.04)",
    color: "#00f2ff",
    fontSize: "13px",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.2s ease",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  footer: {
    textAlign: "center",
    color: "#3a3f5c",
    fontSize: "12px",
    marginTop: "24px",
    fontWeight: 500,
  },
  signupLink: {
    color: "#7b2ff7",
    cursor: "pointer",
    fontWeight: 700,
  },
};