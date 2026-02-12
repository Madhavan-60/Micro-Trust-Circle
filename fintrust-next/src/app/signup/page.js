"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";

export default function Signup() {
  const router = useRouter();
  const { signup } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(null);
  const [step, setStep] = useState(1); // 1 = details, 2 = password
  const [success, setSuccess] = useState(false);

  const update = (field, val) => setForm((p) => ({ ...p, [field]: val }));

  const validateStep1 = () => {
    if (!form.name.trim()) return "Please enter your full name";
    if (!form.email.trim()) return "Please enter your email address";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return "Please enter a valid email address";
    if (!form.phone.trim()) return "Please enter your phone number";
    if (!/^\+?\d{10,13}$/.test(form.phone.replace(/\s/g, ""))) return "Enter a valid phone number (10-13 digits)";
    return null;
  };

  const validateStep2 = () => {
    if (!form.password) return "Please create a password";
    if (form.password.length < 8) return "Password must be at least 8 characters";
    if (!/[A-Z]/.test(form.password)) return "Password needs at least one uppercase letter";
    if (!/[0-9]/.test(form.password)) return "Password needs at least one number";
    if (form.password !== form.confirm) return "Passwords do not match";
    return null;
  };

  const handleNext = () => {
    const err = validateStep1();
    if (err) { setError(err); return; }
    setError("");
    setStep(2);
  };

  const handleSignup = () => {
    const err = validateStep2();
    if (err) { setError(err); return; }
    setError("");
    setLoading(true);
    setTimeout(() => {
      const result = signup(form.name, form.email, form.phone, form.password);
      if (!result.success) {
        setLoading(false);
        setError(result.error);
        return;
      }
      setLoading(false);
      setSuccess(true);
      setTimeout(() => router.push("/login"), 2000);
    }, 1200);
  };

  const passwordStrength = () => {
    const p = form.password;
    if (!p) return { score: 0, label: "", color: "transparent" };
    let score = 0;
    if (p.length >= 8) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;
    if (p.length >= 12) score++;
    const levels = [
      { label: "Very Weak", color: "#ff4664" },
      { label: "Weak", color: "#ff8c42" },
      { label: "Fair", color: "#ffd166" },
      { label: "Strong", color: "#06d6a0" },
      { label: "Very Strong", color: "#00f2ff" },
    ];
    return { score, ...levels[Math.min(score, 4)] };
  };

  if (success) {
    return (
      <div style={styles.container}>
        <div style={styles.orb1} />
        <div style={styles.orb2} />
        <div style={styles.orb3} />
        <div style={styles.gridOverlay} />
        <div style={{ ...styles.card, textAlign: "center", padding: "60px 40px" }}>
          <div style={styles.topLine} />
          <div style={styles.successCheck}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#06d6a0" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
          <h2 style={{ color: "#eef0ff", fontSize: "22px", fontWeight: 700, margin: "20px 0 8px" }}>Account Created!</h2>
          <p style={{ color: "#4a5178", fontSize: "13px", margin: 0, lineHeight: 1.6 }}>
            Welcome to FINTRUST, <span style={{ color: "#00f2ff" }}>{form.name.split(" ")[0]}</span>.<br />
            Redirecting you to sign in...
          </p>
          <div style={{ marginTop: "24px" }}>
            <div style={styles.redirectBar} />
          </div>
        </div>
      </div>
    );
  }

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
          <p style={styles.tagline}>Create Your Account</p>
        </div>

        {/* Step indicator */}
        <div style={styles.stepIndicator}>
          <div style={styles.stepRow}>
            <div style={{ ...styles.stepDot, ...(step >= 1 ? styles.stepDotActive : {}) }}>1</div>
            <div style={{ ...styles.stepLine, ...(step >= 2 ? styles.stepLineActive : {}) }} />
            <div style={{ ...styles.stepDot, ...(step >= 2 ? styles.stepDotActive : {}) }}>2</div>
          </div>
          <div style={styles.stepLabels}>
            <span style={{ color: step === 1 ? "#eef0ff" : "#4a5178", fontSize: "11px", fontWeight: 600 }}>Your Details</span>
            <span style={{ color: step === 2 ? "#eef0ff" : "#4a5178", fontSize: "11px", fontWeight: 600 }}>Security</span>
          </div>
        </div>

        <div style={styles.form}>
          {step === 1 && (
            <>
              {/* Full Name */}
              <div style={{ ...styles.inputGroup, ...(focused === "name" ? styles.inputGroupFocused : {}) }}>
                <span style={styles.inputIcon}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4a5178" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </span>
                <input
                  placeholder="Full name"
                  type="text"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  onFocus={() => setFocused("name")}
                  onBlur={() => setFocused(null)}
                  style={styles.input}
                />
              </div>

              {/* Email */}
              <div style={{ ...styles.inputGroup, ...(focused === "email" ? styles.inputGroupFocused : {}) }}>
                <span style={styles.inputIcon}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4a5178" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="M22 7l-10 7L2 7" />
                  </svg>
                </span>
                <input
                  placeholder="Email address"
                  type="email"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  onFocus={() => setFocused("email")}
                  onBlur={() => setFocused(null)}
                  style={styles.input}
                />
              </div>

              {/* Phone */}
              <div style={{ ...styles.inputGroup, ...(focused === "phone" ? styles.inputGroupFocused : {}) }}>
                <span style={styles.inputIcon}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4a5178" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                    <line x1="12" y1="18" x2="12.01" y2="18" />
                  </svg>
                </span>
                <input
                  placeholder="Phone number (e.g. +91 98765 43210)"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  onFocus={() => setFocused("phone")}
                  onBlur={() => setFocused(null)}
                  style={styles.input}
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
                style={{ ...styles.button, opacity: 1 }}
                onClick={handleNext}
              >
                Continue →
              </button>
            </>
          )}

          {step === 2 && (
            <>
              {/* Password */}
              <div style={{ ...styles.inputGroup, ...(focused === "password" ? styles.inputGroupFocused : {}) }}>
                <span style={styles.inputIcon}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4a5178" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </span>
                <input
                  placeholder="Create password"
                  type="password"
                  value={form.password}
                  onChange={(e) => update("password", e.target.value)}
                  onFocus={() => setFocused("password")}
                  onBlur={() => setFocused(null)}
                  style={styles.input}
                />
              </div>

              {/* Password strength bar */}
              {form.password && (
                <div style={styles.strengthSection}>
                  <div style={styles.strengthBar}>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div
                        key={i}
                        style={{
                          flex: 1,
                          height: "3px",
                          borderRadius: "2px",
                          background: i <= passwordStrength().score ? passwordStrength().color : "rgba(255,255,255,0.06)",
                          transition: "all 0.3s ease",
                        }}
                      />
                    ))}
                  </div>
                  <span style={{ fontSize: "11px", color: passwordStrength().color, fontWeight: 600 }}>
                    {passwordStrength().label}
                  </span>
                </div>
              )}

              {/* Confirm Password */}
              <div style={{ ...styles.inputGroup, ...(focused === "confirm" ? styles.inputGroupFocused : {}) }}>
                <span style={styles.inputIcon}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4a5178" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </span>
                <input
                  placeholder="Confirm password"
                  type="password"
                  value={form.confirm}
                  onChange={(e) => update("confirm", e.target.value)}
                  onFocus={() => setFocused("confirm")}
                  onBlur={() => setFocused(null)}
                  style={styles.input}
                  onKeyDown={(e) => e.key === "Enter" && handleSignup()}
                />
              </div>

              {/* Password match indicator */}
              {form.confirm && (
                <div style={{ display: "flex", alignItems: "center", gap: "6px", padding: "0 2px" }}>
                  <div style={{
                    width: "14px",
                    height: "14px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: form.password === form.confirm ? "rgba(6,214,160,0.15)" : "rgba(255,70,100,0.15)",
                    fontSize: "9px",
                  }}>
                    {form.password === form.confirm ? "✓" : "✗"}
                  </div>
                  <span style={{
                    fontSize: "11px",
                    fontWeight: 500,
                    color: form.password === form.confirm ? "#06d6a0" : "#ff4664",
                  }}>
                    {form.password === form.confirm ? "Passwords match" : "Passwords don't match"}
                  </span>
                </div>
              )}

              {error && (
                <div style={styles.errorBox}>
                  <span style={styles.errorIcon}>!</span>
                  <p style={styles.error}>{error}</p>
                </div>
              )}

              <div style={{ display: "flex", gap: "10px", marginTop: "4px" }}>
                <button
                  style={styles.backBtn}
                  onClick={() => { setStep(1); setError(""); }}
                >
                  ← Back
                </button>
                <button
                  className="btn-primary"
                  style={{ ...styles.button, flex: 1, opacity: loading ? 0.7 : 1 }}
                  onClick={handleSignup}
                  disabled={loading}
                >
                  {loading ? (
                    <span style={styles.loadingContent}>
                      <span style={styles.spinner} />
                      Creating...
                    </span>
                  ) : (
                    "Create Account"
                  )}
                </button>
              </div>
            </>
          )}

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
          Already have an account?{" "}
          <span style={styles.signinLink} onClick={() => router.push("/login")}>Sign in</span>
        </p>

        {/* Terms */}
        <p style={styles.terms}>
          By creating an account, you agree to our{" "}
          <span style={styles.termsLink}>Terms of Service</span> and{" "}
          <span style={styles.termsLink}>Privacy Policy</span>.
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
    padding: "40px 40px 32px",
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
  logoSection: { textAlign: "center", marginBottom: "24px" },
  logoDiamond: {
    fontSize: "32px",
    marginBottom: "10px",
    background: "linear-gradient(135deg, #00f2ff, #7b2ff7)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    filter: "drop-shadow(0 0 12px rgba(0,242,255,0.3))",
    lineHeight: 1,
  },
  logoText: {
    fontSize: "24px",
    fontWeight: 800,
    background: "linear-gradient(135deg, #00f2ff, #7b2ff7)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    letterSpacing: "5px",
    margin: "0 0 6px",
  },
  tagline: { color: "#4a5178", fontSize: "12px", margin: 0, fontWeight: 500, letterSpacing: "2px", textTransform: "uppercase" },

  /* Step indicator */
  stepIndicator: { marginBottom: "20px" },
  stepRow: { display: "flex", alignItems: "center", justifyContent: "center", gap: "0", marginBottom: "8px" },
  stepDot: {
    width: "28px",
    height: "28px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "12px",
    fontWeight: 700,
    background: "rgba(255,255,255,0.04)",
    color: "#4a5178",
    border: "1px solid rgba(255,255,255,0.06)",
    transition: "all 0.3s ease",
  },
  stepDotActive: {
    background: "linear-gradient(135deg, #7b2ff7, #ff00cc)",
    color: "#fff",
    border: "1px solid transparent",
    boxShadow: "0 0 16px rgba(123,47,247,0.3)",
  },
  stepLine: {
    width: "60px",
    height: "2px",
    background: "rgba(255,255,255,0.06)",
    transition: "all 0.3s ease",
  },
  stepLineActive: {
    background: "linear-gradient(90deg, #7b2ff7, #ff00cc)",
  },
  stepLabels: {
    display: "flex",
    justifyContent: "space-between",
    padding: "0 24px",
  },

  /* Form */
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

  /* Strength */
  strengthSection: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "0 2px",
  },
  strengthBar: {
    flex: 1,
    display: "flex",
    gap: "4px",
  },

  /* Errors */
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

  /* Buttons */
  button: {
    width: "100%",
    padding: "15px",
    border: "none",
    borderRadius: "14px",
    color: "#fff",
    fontSize: "14px",
    fontWeight: 700,
    cursor: "pointer",
    letterSpacing: "0.3px",
  },
  backBtn: {
    padding: "15px 20px",
    borderRadius: "14px",
    border: "1px solid rgba(255,255,255,0.08)",
    background: "rgba(255,255,255,0.03)",
    color: "#8a8fb5",
    fontSize: "13px",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.2s ease",
    whiteSpace: "nowrap",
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
  divider: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    margin: "2px 0",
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
    marginTop: "20px",
    fontWeight: 500,
  },
  signinLink: {
    color: "#7b2ff7",
    cursor: "pointer",
    fontWeight: 700,
  },
  terms: {
    textAlign: "center",
    color: "#2a2f4c",
    fontSize: "10px",
    marginTop: "12px",
    lineHeight: 1.6,
  },
  termsLink: {
    color: "#4a5178",
    cursor: "pointer",
    textDecoration: "underline",
    textUnderlineOffset: "2px",
  },

  /* Success */
  successCheck: {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    background: "rgba(6,214,160,0.08)",
    border: "1px solid rgba(6,214,160,0.15)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 0",
    animation: "pulse 2s ease-in-out infinite",
  },
  redirectBar: {
    height: "3px",
    borderRadius: "2px",
    background: "linear-gradient(90deg, #7b2ff7, #00f2ff)",
    animation: "shrink 2s linear forwards",
  },
};
