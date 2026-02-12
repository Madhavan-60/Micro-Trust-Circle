"use client";

import { useState } from "react";
import TrustScore from "../../../components/TrustScore";

export default function ProfilePage() {
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "Madhavan",
    email: "madhavan@fintrust.io",
    phone: "+91 98765 43210",
    upi: "madhavan@upi",
    circle: "Tech Professionals Circle",
    joined: "Jan 2026",
  });

  const fields = [
    { label: "Full Name", key: "name", icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4a5178" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
    )},
    { label: "Email", key: "email", icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4a5178" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-10 7L2 7"/></svg>
    )},
    { label: "Phone", key: "phone", icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4a5178" strokeWidth="2"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>
    )},
    { label: "UPI ID", key: "upi", icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4a5178" strokeWidth="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
    )},
    { label: "Trust Circle", key: "circle", icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4a5178" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M8 12l2 2 4-4"/></svg>
    )},
  ];

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Profile</h1>

      <div style={styles.mainGrid}>
        {/* Profile Card */}
        <div className="card-hover" style={styles.profileCard}>
          <div style={styles.avatarLarge}>M</div>
          <h2 style={styles.name}>{profile.name}</h2>
          <p style={styles.role}>Circle Admin</p>
          <div style={styles.badge}>
            <span style={styles.badgeStar}>★</span> Trusted Member
          </div>

          <div style={styles.trustSection}>
            <TrustScore score={95} size={120} />
          </div>

          <div style={styles.joinInfo}>
            <p style={styles.joinLabel}>Member since</p>
            <p style={styles.joinDate}>{profile.joined}</p>
          </div>
        </div>

        {/* Details Card */}
        <div style={styles.detailsCard}>
          <div style={styles.detailsHeader}>
            <h3 style={styles.sectionTitle}>Personal Information</h3>
            <button
              style={{
                ...styles.editBtn,
                ...(editing ? styles.editBtnActive : {}),
              }}
              onClick={() => setEditing(!editing)}
            >
              {editing ? "Save Changes" : "Edit Profile"}
            </button>
          </div>

          <div style={styles.fieldGrid}>
            {fields.map((field) => (
              <div key={field.key} style={styles.field}>
                <label style={styles.fieldLabel}>
                  <span style={styles.fieldIcon}>{field.icon}</span>
                  {field.label}
                </label>
                {editing && field.key !== "circle" ? (
                  <input
                    style={styles.input}
                    value={profile[field.key]}
                    onChange={(e) =>
                      setProfile({ ...profile, [field.key]: e.target.value })
                    }
                  />
                ) : (
                  <p style={styles.fieldValue}>{profile[field.key]}</p>
                )}
              </div>
            ))}
          </div>

          {/* Stats */}
          <h3 style={{ ...styles.sectionTitle, marginTop: "32px" }}>
            Your Statistics
          </h3>
          <div style={styles.profileStatsGrid}>
            {[
              { label: "Loans Given", value: "12", color: "#00f2ff", icon: "↗" },
              { label: "Loans Taken", value: "3", color: "#ff00cc", icon: "↙" },
              { label: "Contributed", value: "₹48K", color: "#00ff7f", icon: "◆" },
              { label: "On-Time", value: "100%", color: "#ffcc00", icon: "★" },
            ].map((stat, i) => (
              <div key={i} className="card-hover" style={styles.profileStat}>
                <div style={{ ...styles.pStatIcon, background: `${stat.color}10`, color: stat.color }}>
                  {stat.icon}
                </div>
                <h3 style={{ ...styles.profileStatValue, color: stat.color }}>
                  {stat.value}
                </h3>
                <p style={styles.profileStatLabel}>{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Danger Zone */}
          <div style={styles.dangerZone}>
            <div style={styles.dangerHeader}>
              <div style={styles.dangerIcon}>!</div>
              <div>
                <h3 style={styles.dangerTitle}>Danger Zone</h3>
                <p style={styles.dangerText}>
                  Leaving will affect your trust score and active loans.
                </p>
              </div>
            </div>
            <button style={styles.dangerBtn}>Leave Circle</button>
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
  title: {
    fontSize: "26px",
    fontWeight: 800,
    marginBottom: "28px",
    letterSpacing: "-0.3px",
  },
  mainGrid: {
    display: "grid",
    gridTemplateColumns: "300px 1fr",
    gap: "20px",
    alignItems: "start",
  },
  profileCard: {
    background: "var(--bg-card, rgba(255,255,255,0.02))",
    borderRadius: "var(--radius-xl, 20px)",
    padding: "32px 24px",
    textAlign: "center",
    border: "1px solid var(--border-subtle, rgba(255,255,255,0.04))",
  },
  avatarLarge: {
    width: "72px",
    height: "72px",
    borderRadius: "18px",
    background: "linear-gradient(135deg, #7b2ff7, #00f2ff)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontWeight: 800,
    fontSize: "28px",
    margin: "0 auto 16px",
    boxShadow: "0 8px 24px rgba(123,47,247,0.2)",
  },
  name: { fontSize: "20px", margin: "0 0 4px", fontWeight: 800, letterSpacing: "-0.3px" },
  role: { color: "#4a5178", fontSize: "12px", margin: "0 0 16px", fontWeight: 500 },
  badge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    padding: "6px 16px",
    borderRadius: "8px",
    background: "rgba(255,204,0,0.06)",
    color: "#ffcc00",
    fontSize: "11px",
    fontWeight: 700,
    border: "1px solid rgba(255,204,0,0.1)",
    letterSpacing: "0.3px",
  },
  badgeStar: { fontSize: "13px" },
  trustSection: { margin: "24px 0 20px" },
  joinInfo: {
    padding: "16px 0 0",
    borderTop: "1px solid rgba(255,255,255,0.04)",
  },
  joinLabel: { color: "#3a3f5c", fontSize: "10px", margin: "0 0 4px", textTransform: "uppercase", letterSpacing: "1px", fontWeight: 600 },
  joinDate: { color: "#7a82a6", fontSize: "13px", margin: 0, fontWeight: 600 },
  detailsCard: {
    background: "var(--bg-card, rgba(255,255,255,0.02))",
    borderRadius: "var(--radius-xl, 20px)",
    padding: "32px",
    border: "1px solid var(--border-subtle, rgba(255,255,255,0.04))",
  },
  detailsHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "24px",
  },
  sectionTitle: {
    color: "var(--text-primary, #eef0ff)",
    fontSize: "15px",
    margin: 0,
    fontWeight: 700,
    letterSpacing: "-0.2px",
  },
  editBtn: {
    padding: "8px 18px",
    borderRadius: "10px",
    border: "1px solid rgba(255,255,255,0.06)",
    background: "rgba(255,255,255,0.03)",
    color: "#7a82a6",
    cursor: "pointer",
    fontSize: "12px",
    fontWeight: 600,
    transition: "all 0.2s ease",
  },
  editBtnActive: {
    background: "rgba(0,242,255,0.06)",
    color: "#00f2ff",
    border: "1px solid rgba(0,242,255,0.15)",
  },
  fieldGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "18px",
  },
  field: {},
  fieldLabel: {
    color: "#3a3f5c",
    fontSize: "10px",
    textTransform: "uppercase",
    letterSpacing: "1.2px",
    marginBottom: "8px",
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontWeight: 600,
  },
  fieldIcon: { display: "flex" },
  fieldValue: {
    color: "#c8cce5",
    fontSize: "14px",
    margin: 0,
    padding: "10px 0",
    fontWeight: 500,
  },
  input: {
    width: "100%",
    padding: "10px 14px",
    borderRadius: "10px",
    border: "1px solid rgba(123,47,247,0.2)",
    background: "rgba(255,255,255,0.03)",
    color: "#eef0ff",
    fontSize: "13px",
    fontWeight: 500,
    outline: "none",
    boxSizing: "border-box",
    transition: "border 0.2s ease",
  },
  profileStatsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "12px",
    marginTop: "16px",
  },
  profileStat: {
    background: "rgba(255,255,255,0.015)",
    borderRadius: "var(--radius-md, 12px)",
    padding: "18px 14px",
    textAlign: "center",
    border: "1px solid var(--border-subtle, rgba(255,255,255,0.03))",
  },
  pStatIcon: {
    width: "30px",
    height: "30px",
    borderRadius: "8px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "13px",
    fontWeight: 700,
    margin: "0 auto 10px",
  },
  profileStatValue: { fontSize: "20px", margin: "0 0 4px", fontWeight: 800, letterSpacing: "-0.5px" },
  profileStatLabel: {
    color: "#4a5178",
    fontSize: "9px",
    textTransform: "uppercase",
    letterSpacing: "1px",
    margin: 0,
    fontWeight: 600,
  },
  dangerZone: {
    marginTop: "32px",
    padding: "20px 22px",
    borderRadius: "var(--radius-md, 12px)",
    border: "1px solid rgba(255,70,100,0.1)",
    background: "rgba(255,70,100,0.03)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  dangerHeader: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
  },
  dangerIcon: {
    width: "36px",
    height: "36px",
    borderRadius: "10px",
    background: "rgba(255,70,100,0.1)",
    color: "#ff4664",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "14px",
    fontWeight: 800,
    flexShrink: 0,
  },
  dangerTitle: { color: "#ff6488", fontSize: "14px", margin: "0 0 3px", fontWeight: 700 },
  dangerText: { color: "#4a5178", fontSize: "12px", margin: 0, fontWeight: 500 },
  dangerBtn: {
    padding: "9px 20px",
    borderRadius: "10px",
    border: "1px solid rgba(255,70,100,0.2)",
    background: "rgba(255,70,100,0.08)",
    color: "#ff6488",
    cursor: "pointer",
    fontSize: "12px",
    fontWeight: 700,
    transition: "all 0.2s ease",
    flexShrink: 0,
  },
};
