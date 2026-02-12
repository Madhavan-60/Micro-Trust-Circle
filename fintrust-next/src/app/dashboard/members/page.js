"use client";

import { useState } from "react";
import TrustScore from "../../../components/TrustScore";
import { useMemberContext } from "../../../context/MemberContext";

const scoreColor = (s) => s >= 70 ? "#00f2ff" : s >= 40 ? "#ffcc00" : "#ff4664";

export default function MembersPage() {
  const { members } = useMemberContext();
  const [selected, setSelected] = useState(null);

  const avgScore = Math.round(members.reduce((s, m) => s + m.score, 0) / members.length);
  const totalPool = members.reduce((s, m) => s + m.contributed, 0);
  const activeLoans = members.reduce((s, m) => s + m.loans, 0);

  return (
    <div style={styles.container}>
      <div style={styles.headerRow}>
        <div>
          <h1 style={styles.title}>Circle Members</h1>
          <p style={styles.subtitle}>{members.length} members in your trust circle</p>
        </div>
        <button className="btn-primary" style={styles.inviteBtn}>+ Invite</button>
      </div>

      {/* Stats */}
      <div style={styles.statsRow}>
        {[
          { label: "Avg Trust Score", value: avgScore, icon: "◆", color: "#00f2ff" },
          { label: "Total Pool", value: `₹${totalPool.toLocaleString()}`, icon: "◈", color: "#00ff7f" },
          { label: "Active Loans", value: activeLoans, icon: "↗", color: "#ff00cc" },
        ].map((stat, i) => (
          <div key={i} className="card-hover" style={styles.statBox}>
            <div style={{ ...styles.statIcon, background: `${stat.color}10`, color: stat.color }}>
              {stat.icon}
            </div>
            <p style={styles.statLabel}>{stat.label}</p>
            <h3 style={{ ...styles.statVal, color: stat.color }}>{stat.value}</h3>
          </div>
        ))}
      </div>

      {/* Members Grid */}
      <div style={styles.grid}>
        {members.map((m, idx) => (
          <div
            key={m.id}
            className="card-hover"
            style={{
              ...styles.card,
              ...(selected === m.id ? styles.cardActive : {}),
              animation: `fadeInScale 0.35s ease ${idx * 0.05}s both`,
            }}
            onClick={() => setSelected(selected === m.id ? null : m.id)}
          >
            <div style={styles.cardHeader}>
              <div style={styles.avatarWrap}>
                <div
                  style={{
                    ...styles.avatar,
                    background:
                      m.status === "warning"
                        ? "linear-gradient(135deg, #ff6600, #ff4664)"
                        : "linear-gradient(135deg, #7b2ff7, #00f2ff)",
                  }}
                >
                  {m.avatar}
                </div>
                {m.status === "active" && <div style={styles.onlineDot} />}
              </div>
              <div>
                <p style={styles.memberName}>{m.name}</p>
                <p style={styles.memberRole}>
                  {m.role === "Admin" && (
                    <span style={styles.adminBadge}>Admin</span>
                  )}
                  {m.role !== "Admin" && m.role}
                </p>
              </div>
              <span style={{ ...styles.scoreNum, color: scoreColor(m.score) }}>
                {m.score}
              </span>
            </div>

            <div style={styles.scoreRow}>
              <div style={styles.scoreMini}>
                <div
                  style={{
                    ...styles.scoreBar,
                    width: `${m.score}%`,
                    background: `linear-gradient(90deg, ${scoreColor(m.score)}60, ${scoreColor(m.score)})`,
                  }}
                />
              </div>
            </div>

            <div style={styles.cardFooter}>
              <div style={styles.footerItem}>
                <span style={styles.footerIcon}>₹</span>
                <span style={styles.footerText}>{m.contributed.toLocaleString()}</span>
              </div>
              <div style={styles.footerItem}>
                <span style={styles.footerIcon}>↗</span>
                <span style={styles.footerText}>{m.loans} loan{m.loans !== 1 ? "s" : ""}</span>
              </div>
            </div>

            {selected === m.id && (
              <div style={styles.expandedSection}>
                <TrustScore score={m.score} size={110} />
              </div>
            )}
          </div>
        ))}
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
  headerRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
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
  inviteBtn: {
    padding: "10px 22px",
    borderRadius: "12px",
    border: "none",
    color: "#fff",
    cursor: "pointer",
    fontSize: "12px",
    fontWeight: 700,
  },
  statsRow: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "16px",
    marginBottom: "28px",
  },
  statBox: {
    background: "var(--bg-card, rgba(255,255,255,0.02))",
    borderRadius: "var(--radius-lg, 16px)",
    padding: "22px",
    textAlign: "center",
    border: "1px solid var(--border-subtle, rgba(255,255,255,0.04))",
  },
  statIcon: {
    width: "36px",
    height: "36px",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "16px",
    fontWeight: 700,
    margin: "0 auto 10px",
  },
  statLabel: {
    color: "#4a5178",
    fontSize: "10px",
    textTransform: "uppercase",
    letterSpacing: "1.2px",
    margin: "0 0 6px",
    fontWeight: 600,
  },
  statVal: { fontSize: "22px", margin: 0, fontWeight: 800, letterSpacing: "-0.5px" },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))",
    gap: "14px",
  },
  card: {
    background: "var(--bg-card, rgba(255,255,255,0.02))",
    borderRadius: "var(--radius-lg, 16px)",
    padding: "22px",
    cursor: "pointer",
    border: "1px solid var(--border-subtle, rgba(255,255,255,0.04))",
    transition: "all 0.25s ease",
  },
  cardActive: {
    border: "1px solid rgba(0,242,255,0.2)",
    boxShadow: "0 0 30px rgba(0,242,255,0.06)",
  },
  cardHeader: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "16px",
  },
  avatarWrap: {
    position: "relative",
    flexShrink: 0,
  },
  avatar: {
    width: "42px",
    height: "42px",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontWeight: 700,
    fontSize: "15px",
  },
  onlineDot: {
    position: "absolute",
    bottom: "-1px",
    right: "-1px",
    width: "10px",
    height: "10px",
    borderRadius: "50%",
    background: "#00ff7f",
    border: "2px solid #0a0b1e",
  },
  memberName: { margin: 0, fontSize: "14px", fontWeight: 700, flex: 1 },
  memberRole: { margin: "2px 0 0", fontSize: "11px", color: "#4a5178", fontWeight: 500 },
  adminBadge: {
    background: "rgba(123,47,247,0.12)",
    color: "#7b2ff7",
    padding: "2px 8px",
    borderRadius: "4px",
    fontSize: "9px",
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.8px",
  },
  scoreNum: {
    fontSize: "18px",
    fontWeight: 800,
    marginLeft: "auto",
    letterSpacing: "-0.5px",
  },
  scoreRow: {
    marginBottom: "14px",
  },
  scoreMini: {
    height: "4px",
    borderRadius: "10px",
    background: "rgba(255,255,255,0.04)",
    overflow: "hidden",
  },
  scoreBar: {
    height: "100%",
    borderRadius: "10px",
    transition: "width 0.6s ease",
  },
  cardFooter: {
    display: "flex",
    justifyContent: "space-between",
  },
  footerItem: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },
  footerIcon: {
    fontSize: "11px",
    color: "#3a3f5c",
    fontWeight: 700,
  },
  footerText: { fontSize: "12px", color: "#4a5178", fontWeight: 500 },
  expandedSection: {
    marginTop: "18px",
    paddingTop: "18px",
    borderTop: "1px solid rgba(255,255,255,0.04)",
    display: "flex",
    justifyContent: "center",
    animation: "fadeIn 0.3s ease",
  },
};
