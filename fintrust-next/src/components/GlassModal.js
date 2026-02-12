"use client";

import { useState } from "react";

export default function GlassModal({ open, onClose, onConfirm }) {
  const [amount, setAmount] = useState(5000);
  const [duration, setDuration] = useState(30);
  const [purpose, setPurpose] = useState("personal");

  if (!open) return null;

  const interest = (amount * 0.02 * (duration / 30)).toFixed(0);
  const total = amount + Number(interest);

  const handleConfirm = () => {
    onConfirm?.({ amount, duration, purpose, interest, total });
  };

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button style={styles.closeButton} onClick={onClose}>✕</button>

        {/* Header */}
        <div style={styles.headerSection}>
          <div style={styles.headerIcon}>💰</div>
          <h2 style={styles.heading}>Request a Loan</h2>
          <p style={styles.subtitle}>Get funds from your trust circle instantly</p>
        </div>

        {/* Amount Slider */}
        <div style={styles.fieldGroup}>
          <label style={styles.label}>Loan Amount</label>
          <div style={styles.amountDisplay}>₹{amount.toLocaleString()}</div>
          <input
            type="range"
            min={1000}
            max={25000}
            step={500}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
          />
          <div style={styles.rangeLabels}>
            <span>₹1,000</span>
            <span>₹25,000</span>
          </div>
        </div>

        {/* Duration */}
        <div style={styles.fieldGroup}>
          <label style={styles.label}>Duration</label>
          <div style={styles.durationRow}>
            {[15, 30, 60, 90].map((d) => (
              <button
                key={d}
                onClick={() => setDuration(d)}
                style={{
                  ...styles.durationBtn,
                  ...(duration === d ? styles.durationBtnActive : {}),
                }}
              >
                {d}d
              </button>
            ))}
          </div>
        </div>

        {/* Purpose */}
        <div style={styles.fieldGroup}>
          <label style={styles.label}>Purpose</label>
          <select
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
            style={styles.select}
          >
            <option value="personal">Personal Need</option>
            <option value="medical">Medical Emergency</option>
            <option value="education">Education</option>
            <option value="business">Business</option>
          </select>
        </div>

        {/* Summary */}
        <div style={styles.summary}>
          <div style={styles.summaryRow}>
            <span style={styles.summaryLabel}>Principal</span>
            <span style={styles.summaryVal}>₹{amount.toLocaleString()}</span>
          </div>
          <div style={styles.summaryRow}>
            <span style={styles.summaryLabel}>Interest (2%/mo)</span>
            <span style={{ ...styles.summaryVal, color: "#ffcc00" }}>₹{Number(interest).toLocaleString()}</span>
          </div>
          <div style={styles.summaryDivider} />
          <div style={styles.summaryRow}>
            <span style={{ ...styles.summaryLabel, color: "#eef0ff", fontWeight: 600 }}>Total Repayment</span>
            <span style={{ ...styles.summaryVal, color: "#00ff7f", fontSize: "18px", fontWeight: 800 }}>₹{total.toLocaleString()}</span>
          </div>
        </div>

        <button className="btn-primary" style={styles.confirmBtn} onClick={handleConfirm}>
          Confirm Request →
        </button>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.6)",
    backdropFilter: "blur(4px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
    animation: "fadeIn 0.2s ease",
  },
  modal: {
    position: "relative",
    background: "rgba(12,14,36,0.97)",
    backdropFilter: "blur(40px) saturate(1.5)",
    borderRadius: "var(--radius-xl)",
    padding: "36px",
    color: "#eef0ff",
    width: "440px",
    maxWidth: "92vw",
    border: "1px solid rgba(255,255,255,0.06)",
    boxShadow: "0 24px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.04)",
    animation: "slideUp 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
  },
  closeButton: {
    position: "absolute",
    top: "16px",
    right: "20px",
    background: "rgba(255,255,255,0.04)",
    border: "none",
    color: "#4a5178",
    fontSize: "16px",
    cursor: "pointer",
    width: "32px",
    height: "32px",
    borderRadius: "8px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "all 0.2s",
  },
  headerSection: {
    textAlign: "center",
    marginBottom: "28px",
  },
  headerIcon: {
    fontSize: "36px",
    marginBottom: "12px",
  },
  heading: {
    margin: "0 0 6px",
    fontSize: "22px",
    fontWeight: 800,
    letterSpacing: "-0.3px",
  },
  subtitle: {
    margin: 0,
    color: "#4a5178",
    fontSize: "13px",
    fontWeight: 500,
  },
  fieldGroup: { marginBottom: "22px" },
  label: {
    display: "block",
    color: "#7a82a6",
    fontSize: "11px",
    textTransform: "uppercase",
    letterSpacing: "1.5px",
    marginBottom: "10px",
    fontWeight: 600,
  },
  amountDisplay: {
    textAlign: "center",
    fontSize: "36px",
    fontWeight: 800,
    background: "linear-gradient(135deg, #ff00cc, #7b2ff7)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    marginBottom: "12px",
    letterSpacing: "-1px",
  },
  rangeLabels: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "10px",
    color: "#3a3f5c",
    marginTop: "6px",
    fontWeight: 500,
  },
  durationRow: {
    display: "flex",
    gap: "8px",
  },
  durationBtn: {
    flex: 1,
    padding: "10px",
    borderRadius: "10px",
    border: "1px solid rgba(255,255,255,0.06)",
    background: "rgba(255,255,255,0.02)",
    color: "#4a5178",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: 700,
    transition: "all 0.2s ease",
  },
  durationBtnActive: {
    background: "rgba(0,242,255,0.08)",
    color: "#00f2ff",
    border: "1px solid rgba(0,242,255,0.2)",
    boxShadow: "0 0 16px rgba(0,242,255,0.08)",
  },
  select: {
    width: "100%",
    padding: "12px 14px",
    borderRadius: "10px",
    border: "1px solid rgba(255,255,255,0.06)",
    background: "rgba(255,255,255,0.03)",
    color: "#eef0ff",
    fontSize: "13px",
    fontWeight: 500,
    outline: "none",
    cursor: "pointer",
    appearance: "none",
  },
  summary: {
    background: "rgba(255,255,255,0.02)",
    borderRadius: "var(--radius-md)",
    padding: "18px 20px",
    marginBottom: "22px",
    border: "1px solid rgba(255,255,255,0.04)",
  },
  summaryRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "6px 0",
  },
  summaryLabel: { color: "#4a5178", fontSize: "13px", fontWeight: 500 },
  summaryVal: { color: "#7a82a6", fontSize: "14px", fontWeight: 600 },
  summaryDivider: {
    height: "1px",
    background: "rgba(255,255,255,0.06)",
    margin: "8px 0",
  },
  confirmBtn: {
    width: "100%",
    padding: "14px",
    borderRadius: "14px",
    border: "none",
    color: "#fff",
    fontSize: "14px",
    fontWeight: 700,
    cursor: "pointer",
    letterSpacing: "0.3px",
  },
};
