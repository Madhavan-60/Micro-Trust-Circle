"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../../context/AuthContext";

export default function SettingsPage() {
  const router = useRouter();
  const { isAdmin } = useAuth();
  const [settings, setSettings] = useState({
    circleName: "Tech Professionals Circle",
    maxMembers: 15,
    minTrustScore: 40,
    interestRate: 2,
    maxLoanAmount: 25000,
    maxLoanDuration: 90,
    autoApproveLoans: false,
    autoApproveMembers: false,
    notifyLoanRequests: true,
    notifyRepayments: true,
    notifyJoinRequests: true,
    notifyOverdue: true,
    emailDigest: "daily",
  });

  const [saved, setSaved] = useState(false);

  const updateSetting = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  if (!isAdmin) {
    return (
      <div style={{ padding: "80px 40px", textAlign: "center" }}>
        <div style={{ fontSize: "48px", marginBottom: "16px" }}>🚫</div>
        <h2 style={{ color: "#eef0ff", fontSize: "22px", fontWeight: 700, marginBottom: "8px" }}>Access Denied</h2>
        <p style={{ color: "#4a5178", fontSize: "14px", marginBottom: "24px" }}>Only admins can change settings.</p>
        <button className="btn-primary" style={{ padding: "12px 28px", border: "none", borderRadius: "12px", color: "#fff", fontWeight: 600, cursor: "pointer" }} onClick={() => router.push("/dashboard")}>Back to Dashboard</button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Settings</h1>
          <p style={styles.subtitle}>Configure your trust circle preferences</p>
        </div>
        <button
          className="btn-primary"
          style={styles.saveBtn}
          onClick={handleSave}
        >
          {saved ? "✓ Saved" : "Save Changes"}
        </button>
      </div>

      <div style={styles.grid}>
        {/* Circle Settings */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>
            <span style={styles.sectionIcon}>◆</span>
            Circle Configuration
          </h3>

          <div style={styles.fieldGroup}>
            <label style={styles.label}>Circle Name</label>
            <input
              style={styles.input}
              value={settings.circleName}
              onChange={(e) => updateSetting("circleName", e.target.value)}
            />
          </div>

          <div style={styles.row}>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Max Members</label>
              <input
                style={styles.input}
                type="number"
                min={5}
                max={50}
                value={settings.maxMembers}
                onChange={(e) => updateSetting("maxMembers", Number(e.target.value))}
              />
            </div>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Min Trust Score</label>
              <input
                style={styles.input}
                type="number"
                min={0}
                max={100}
                value={settings.minTrustScore}
                onChange={(e) => updateSetting("minTrustScore", Number(e.target.value))}
              />
            </div>
          </div>
        </div>

        {/* Loan Settings */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>
            <span style={styles.sectionIcon}>₹</span>
            Loan Configuration
          </h3>

          <div style={styles.fieldGroup}>
            <label style={styles.label}>Interest Rate (%/month)</label>
            <div style={styles.sliderGroup}>
              <input
                type="range"
                min={0.5}
                max={5}
                step={0.5}
                value={settings.interestRate}
                onChange={(e) => updateSetting("interestRate", Number(e.target.value))}
              />
              <span style={styles.sliderVal}>{settings.interestRate}%</span>
            </div>
          </div>

          <div style={styles.row}>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Max Loan Amount (₹)</label>
              <input
                style={styles.input}
                type="number"
                min={1000}
                max={100000}
                step={1000}
                value={settings.maxLoanAmount}
                onChange={(e) => updateSetting("maxLoanAmount", Number(e.target.value))}
              />
            </div>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Max Duration (days)</label>
              <input
                style={styles.input}
                type="number"
                min={15}
                max={365}
                value={settings.maxLoanDuration}
                onChange={(e) => updateSetting("maxLoanDuration", Number(e.target.value))}
              />
            </div>
          </div>
        </div>

        {/* Automation */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>
            <span style={styles.sectionIcon}>⚙</span>
            Automation
          </h3>

          {[
            { key: "autoApproveLoans", label: "Auto-approve loans", desc: "Automatically approve loan requests below ₹2,000" },
            { key: "autoApproveMembers", label: "Auto-approve members", desc: "Automatically accept join requests with trust score ≥ 70" },
          ].map((toggle) => (
            <div key={toggle.key} style={styles.toggleRow}>
              <div>
                <p style={styles.toggleLabel}>{toggle.label}</p>
                <p style={styles.toggleDesc}>{toggle.desc}</p>
              </div>
              <button
                style={{
                  ...styles.toggleBtn,
                  ...(settings[toggle.key] ? styles.toggleBtnOn : {}),
                }}
                onClick={() => updateSetting(toggle.key, !settings[toggle.key])}
              >
                <div style={{
                  ...styles.toggleDot,
                  ...(settings[toggle.key] ? styles.toggleDotOn : {}),
                }} />
              </button>
            </div>
          ))}
        </div>

        {/* Notifications */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>
            <span style={styles.sectionIcon}>🔔</span>
            Notification Preferences
          </h3>

          {[
            { key: "notifyLoanRequests", label: "Loan Requests" },
            { key: "notifyRepayments", label: "Repayments" },
            { key: "notifyJoinRequests", label: "Join Requests" },
            { key: "notifyOverdue", label: "Overdue Alerts" },
          ].map((toggle) => (
            <div key={toggle.key} style={styles.notifToggle}>
              <span style={styles.notifLabel}>{toggle.label}</span>
              <button
                style={{
                  ...styles.toggleBtn,
                  ...styles.toggleBtnSmall,
                  ...(settings[toggle.key] ? styles.toggleBtnOn : {}),
                }}
                onClick={() => updateSetting(toggle.key, !settings[toggle.key])}
              >
                <div style={{
                  ...styles.toggleDot,
                  ...styles.toggleDotSmall,
                  ...(settings[toggle.key] ? styles.toggleDotOn : styles.toggleDotSmallOff),
                }} />
              </button>
            </div>
          ))}

          <div style={{ ...styles.fieldGroup, marginTop: "16px" }}>
            <label style={styles.label}>Email Digest</label>
            <select
              style={styles.select}
              value={settings.emailDigest}
              onChange={(e) => updateSetting("emailDigest", e.target.value)}
            >
              <option value="realtime">Real-time</option>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="off">Off</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "36px 40px",
    color: "var(--text-primary, #eef0ff)",
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "28px",
  },
  title: {
    fontSize: "26px",
    fontWeight: 800,
    margin: 0,
    letterSpacing: "-0.3px",
  },
  subtitle: {
    color: "#4a5178",
    fontSize: "13px",
    margin: "6px 0 0",
    fontWeight: 500,
  },
  saveBtn: {
    padding: "10px 24px",
    borderRadius: "12px",
    border: "none",
    color: "#fff",
    fontSize: "13px",
    fontWeight: 700,
    cursor: "pointer",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "18px",
  },
  section: {
    background: "var(--bg-card, rgba(255,255,255,0.02))",
    borderRadius: "var(--radius-lg, 16px)",
    padding: "28px",
    border: "1px solid var(--border-subtle, rgba(255,255,255,0.04))",
  },
  sectionTitle: {
    fontSize: "14px",
    fontWeight: 700,
    margin: "0 0 22px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    letterSpacing: "-0.2px",
    color: "#eef0ff",
  },
  sectionIcon: {
    width: "30px",
    height: "30px",
    borderRadius: "8px",
    background: "rgba(0,242,255,0.06)",
    color: "#00f2ff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "14px",
    fontWeight: 700,
  },
  fieldGroup: {
    marginBottom: "18px",
  },
  label: {
    display: "block",
    color: "#4a5178",
    fontSize: "10px",
    textTransform: "uppercase",
    letterSpacing: "1.2px",
    marginBottom: "8px",
    fontWeight: 600,
  },
  input: {
    width: "100%",
    padding: "11px 14px",
    borderRadius: "10px",
    border: "1px solid rgba(255,255,255,0.06)",
    background: "rgba(255,255,255,0.03)",
    color: "#eef0ff",
    fontSize: "13px",
    fontWeight: 500,
    outline: "none",
    boxSizing: "border-box",
    transition: "border 0.2s",
  },
  select: {
    width: "100%",
    padding: "11px 14px",
    borderRadius: "10px",
    border: "1px solid rgba(255,255,255,0.06)",
    background: "rgba(255,255,255,0.03)",
    color: "#eef0ff",
    fontSize: "13px",
    fontWeight: 500,
    outline: "none",
    cursor: "pointer",
    appearance: "none",
    boxSizing: "border-box",
  },
  row: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "14px",
  },
  sliderGroup: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
  },
  sliderVal: {
    fontSize: "18px",
    fontWeight: 800,
    color: "#ff00cc",
    minWidth: "40px",
  },
  toggleRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "14px 0",
    borderBottom: "1px solid rgba(255,255,255,0.03)",
  },
  toggleLabel: { margin: 0, fontSize: "13px", fontWeight: 600, color: "#c8cce5" },
  toggleDesc: { margin: "3px 0 0", fontSize: "11px", color: "#3a3f5c", fontWeight: 500 },
  toggleBtn: {
    width: "44px",
    height: "24px",
    borderRadius: "12px",
    border: "none",
    background: "rgba(255,255,255,0.06)",
    cursor: "pointer",
    position: "relative",
    transition: "all 0.25s ease",
    flexShrink: 0,
  },
  toggleBtnOn: {
    background: "rgba(0,242,255,0.2)",
  },
  toggleBtnSmall: {
    width: "36px",
    height: "20px",
    borderRadius: "10px",
  },
  toggleDot: {
    position: "absolute",
    top: "3px",
    left: "3px",
    width: "18px",
    height: "18px",
    borderRadius: "50%",
    background: "#4a5178",
    transition: "all 0.25s ease",
  },
  toggleDotOn: {
    left: "23px",
    background: "#00f2ff",
    boxShadow: "0 0 8px rgba(0,242,255,0.4)",
  },
  toggleDotSmall: {
    width: "14px",
    height: "14px",
  },
  toggleDotSmallOff: {
    left: "3px",
  },
  notifToggle: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 0",
  },
  notifLabel: { fontSize: "13px", fontWeight: 500, color: "#7a82a6" },
};
