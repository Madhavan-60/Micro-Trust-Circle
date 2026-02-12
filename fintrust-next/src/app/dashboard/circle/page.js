"use client";

import { useState } from "react";
import { useMemberContext } from "../../../context/MemberContext";
import { useAuth } from "../../../context/AuthContext";

export default function CirclePage() {
  const { members } = useMemberContext();
  const { currentUser, isAdmin } = useAuth();
  const [tab, setTab] = useState("overview");
  const [showCreate, setShowCreate] = useState(false);
  const [showJoin, setShowJoin] = useState(false);
  const [inviteCode] = useState("FT-" + Math.random().toString(36).substring(2, 8).toUpperCase());
  const [joinCode, setJoinCode] = useState("");
  const [newCircle, setNewCircle] = useState({ name: "", desc: "", maxMembers: 15 });
  const [copied, setCopied] = useState(false);

  const poolBalance = members.reduce((s, m) => s + m.contributed, 0);
  const activeMembers = members.filter(m => m.status === "active").length;

  const handleCopy = () => {
    navigator.clipboard?.writeText(inviteCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={st.container}>
      {/* Header */}
      <div style={st.header}>
        <div style={{ animation: "slideUp 0.4s ease both" }}>
          <p style={st.label}>Trust Circle</p>
          <h1 style={st.title}>Tech Professionals Circle</h1>
        </div>
        <div style={st.headerActions}>
          {isAdmin && (
            <button className="btn-primary" style={st.actionBtn} onClick={() => setShowCreate(true)}>
              + Create Circle
            </button>
          )}
          <button style={st.secondaryBtn} onClick={() => setShowJoin(true)}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 6 }}>
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
              <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
            </svg>
            Join Circle
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div style={st.tabs}>
        {["overview", "pool", "invite"].map(t => (
          <button key={t} style={{ ...st.tab, ...(tab === t ? st.tabActive : {}) }} onClick={() => setTab(t)}>
            {t === "overview" ? "Overview" : t === "pool" ? "Fund Pool" : "Invite Members"}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {tab === "overview" && (
        <div style={{ animation: "fadeIn 0.3s ease" }}>
          {/* Stats */}
          <div style={st.statsGrid}>
            <div className="card-hover" style={st.statCard}>
              <div style={{ ...st.statIcon, background: "rgba(0,242,255,0.08)", borderColor: "rgba(0,242,255,0.15)" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00f2ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <div>
                <span style={st.statValue}>{members.length}</span>
                <span style={st.statLabel}>Members</span>
              </div>
            </div>
            <div className="card-hover" style={st.statCard}>
              <div style={{ ...st.statIcon, background: "rgba(0,255,127,0.08)", borderColor: "rgba(0,255,127,0.15)" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00ff7f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </div>
              <div>
                <span style={st.statValue}>₹{poolBalance.toLocaleString()}</span>
                <span style={st.statLabel}>Pool Balance</span>
              </div>
            </div>
            <div className="card-hover" style={st.statCard}>
              <div style={{ ...st.statIcon, background: "rgba(123,47,247,0.08)", borderColor: "rgba(123,47,247,0.15)" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7b2ff7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <div>
                <span style={st.statValue}>{activeMembers}</span>
                <span style={st.statLabel}>Active</span>
              </div>
            </div>
            <div className="card-hover" style={st.statCard}>
              <div style={{ ...st.statIcon, background: "rgba(255,204,0,0.08)", borderColor: "rgba(255,204,0,0.15)" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffcc00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </div>
              <div>
                <span style={st.statValue}>85</span>
                <span style={st.statLabel}>Avg Trust</span>
              </div>
            </div>
          </div>

          {/* Circle Info + Members */}
          <div style={st.twoCol}>
            <div className="card-hover" style={st.card}>
              <h3 style={st.cardTitle}>Circle Details</h3>
              <div style={st.infoGrid}>
                <div style={st.infoRow}><span style={st.infoLabel}>Name</span><span style={st.infoValue}>Tech Professionals Circle</span></div>
                <div style={st.infoRow}><span style={st.infoLabel}>Created</span><span style={st.infoValue}>Jan 5, 2026</span></div>
                <div style={st.infoRow}><span style={st.infoLabel}>Max Members</span><span style={st.infoValue}>15</span></div>
                <div style={st.infoRow}><span style={st.infoLabel}>Interest Rate</span><span style={st.infoValue}>2% per month</span></div>
                <div style={st.infoRow}><span style={st.infoLabel}>Blockchain</span><span style={{ ...st.infoValue, color: "#7b2ff7" }}>Polygon Mumbai</span></div>
                <div style={st.infoRow}><span style={st.infoLabel}>Security</span><span style={{ ...st.infoValue, color: "#00ff7f" }}>Quantum-Resistant ✓</span></div>
              </div>
            </div>
            <div className="card-hover" style={st.card}>
              <h3 style={st.cardTitle}>Members ({members.length})</h3>
              <div style={st.memberList}>
                {members.map((m, i) => (
                  <div key={m.id} style={{ ...st.memberRow, animationDelay: `${i * 0.05}s` }}>
                    <div style={{ ...st.memberAvatar, background: m.role === "Admin" ? "linear-gradient(135deg, #ff00cc, #7b2ff7)" : "linear-gradient(135deg, #00f2ff22, #7b2ff722)", color: m.role === "Admin" ? "#fff" : "#00f2ff", border: m.role === "Admin" ? "none" : "1px solid rgba(0,242,255,0.15)" }}>
                      {m.avatar}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={st.memberName}>{m.name}</p>
                      <p style={st.memberMeta}>{m.email}</p>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <span style={{ fontSize: "14px", fontWeight: 700, color: m.score >= 70 ? "#00f2ff" : m.score >= 40 ? "#ffcc00" : "#ff4664" }}>{m.score}</span>
                      <p style={{ fontSize: "10px", color: "#4a5178", margin: 0 }}>trust</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Pool Tab */}
      {tab === "pool" && (
        <div style={{ animation: "fadeIn 0.3s ease" }}>
          <div className="card-hover" style={{ ...st.card, padding: "36px" }}>
            <div style={{ textAlign: "center", marginBottom: "32px" }}>
              <p style={{ color: "#4a5178", fontSize: "12px", margin: "0 0 8px", textTransform: "uppercase", letterSpacing: "2px", fontWeight: 600 }}>Total Pool Balance</p>
              <h2 style={{ fontSize: "48px", fontWeight: 800, margin: "0 0 8px", background: "linear-gradient(135deg, #00f2ff, #7b2ff7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>₹{poolBalance.toLocaleString()}</h2>
              <p style={{ color: "#4a5178", fontSize: "12px", margin: 0 }}>Managed on Polygon Mumbai Testnet</p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "28px" }}>
              {[
                { label: "Total Contributed", value: `₹${poolBalance.toLocaleString()}`, color: "#00ff7f" },
                { label: "Active Loans", value: "₹0", color: "#ffcc00" },
                { label: "Available", value: `₹${poolBalance.toLocaleString()}`, color: "#00f2ff" },
              ].map((item, i) => (
                <div key={i} style={{ background: "rgba(255,255,255,0.02)", borderRadius: "14px", padding: "18px", textAlign: "center", border: "1px solid rgba(255,255,255,0.04)" }}>
                  <p style={{ fontSize: "11px", color: "#4a5178", margin: "0 0 6px", textTransform: "uppercase", letterSpacing: "1px" }}>{item.label}</p>
                  <p style={{ fontSize: "20px", fontWeight: 700, margin: 0, color: item.color }}>{item.value}</p>
                </div>
              ))}
            </div>

            <div style={{ background: "rgba(0,242,255,0.04)", borderRadius: "14px", padding: "18px", border: "1px solid rgba(0,242,255,0.08)", display: "flex", alignItems: "center", gap: "12px" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00f2ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2" /><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" />
              </svg>
              <div>
                <p style={{ fontSize: "13px", fontWeight: 600, color: "#eef0ff", margin: 0 }}>Blockchain Secured</p>
                <p style={{ fontSize: "11px", color: "#4a5178", margin: 0 }}>All contributions and loans recorded on Polygon with quantum-resistant signatures</p>
              </div>
            </div>
          </div>

          {/* Contribution history */}
          <div className="card-hover" style={{ ...st.card, marginTop: "20px" }}>
            <h3 style={st.cardTitle}>Contributions</h3>
            {members.map((m, i) => (
              <div key={m.id} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 0", borderBottom: i < members.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none" }}>
                <div style={{ ...st.memberAvatar, width: "32px", height: "32px", fontSize: "12px", background: "linear-gradient(135deg, #00f2ff22, #7b2ff722)", color: "#00f2ff", border: "1px solid rgba(0,242,255,0.15)" }}>{m.avatar}</div>
                <span style={{ flex: 1, fontSize: "13px", fontWeight: 500, color: "#eef0ff" }}>{m.name}</span>
                <span style={{ fontSize: "14px", fontWeight: 700, color: "#00ff7f" }}>₹{m.contributed.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Invite Tab */}
      {tab === "invite" && (
        <div style={{ animation: "fadeIn 0.3s ease" }}>
          <div className="card-hover" style={{ ...st.card, padding: "36px", textAlign: "center" }}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#7b2ff7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: "16px" }}>
              <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="8.5" cy="7" r="4" /><line x1="20" y1="8" x2="20" y2="14" /><line x1="23" y1="11" x2="17" y2="11" />
            </svg>
            <h3 style={{ fontSize: "20px", fontWeight: 700, margin: "0 0 8px" }}>Invite Members</h3>
            <p style={{ color: "#4a5178", fontSize: "13px", margin: "0 0 28px", lineHeight: 1.6 }}>
              Share this invite code with friends, family, or coworkers to join your trust circle.
            </p>

            <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: "14px", padding: "20px", border: "1px solid rgba(255,255,255,0.06)", marginBottom: "20px" }}>
              <p style={{ fontSize: "11px", color: "#4a5178", margin: "0 0 8px", textTransform: "uppercase", letterSpacing: "2px" }}>Your Invite Code</p>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px" }}>
                <span style={{ fontSize: "28px", fontWeight: 800, letterSpacing: "6px", color: "#00f2ff", fontFamily: "monospace" }}>{inviteCode}</span>
                <button onClick={handleCopy} style={{ padding: "8px 16px", borderRadius: "8px", border: "1px solid rgba(0,242,255,0.15)", background: copied ? "rgba(0,255,127,0.1)" : "rgba(0,242,255,0.06)", color: copied ? "#00ff7f" : "#00f2ff", fontSize: "12px", fontWeight: 600, cursor: "pointer", transition: "all 0.2s" }}>
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>
            </div>

            <p style={{ fontSize: "12px", color: "#3a3f5c", margin: 0 }}>
              Or share via WhatsApp, SMS, or any messaging app. Members need this code to join.
            </p>
          </div>
        </div>
      )}

      {/* Create Circle Modal */}
      {showCreate && (
        <div style={st.overlay} onClick={() => setShowCreate(false)}>
          <div style={st.modal} onClick={e => e.stopPropagation()}>
            <h3 style={{ fontSize: "18px", fontWeight: 700, margin: "0 0 20px" }}>Create a New Circle</h3>
            <div style={st.field}>
              <label style={st.fieldLabel}>Circle Name</label>
              <input style={st.fieldInput} placeholder="e.g. Family Fund" value={newCircle.name} onChange={e => setNewCircle(p => ({ ...p, name: e.target.value }))} />
            </div>
            <div style={st.field}>
              <label style={st.fieldLabel}>Description</label>
              <input style={st.fieldInput} placeholder="Brief description..." value={newCircle.desc} onChange={e => setNewCircle(p => ({ ...p, desc: e.target.value }))} />
            </div>
            <div style={st.field}>
              <label style={st.fieldLabel}>Max Members (5–20)</label>
              <input style={st.fieldInput} type="number" min={5} max={20} value={newCircle.maxMembers} onChange={e => setNewCircle(p => ({ ...p, maxMembers: parseInt(e.target.value) || 5 }))} />
            </div>
            <div style={{ display: "flex", gap: "10px", marginTop: "8px" }}>
              <button style={st.cancelBtn} onClick={() => setShowCreate(false)}>Cancel</button>
              <button className="btn-primary" style={st.submitBtn} onClick={() => setShowCreate(false)}>Create Circle</button>
            </div>
          </div>
        </div>
      )}

      {/* Join Circle Modal */}
      {showJoin && (
        <div style={st.overlay} onClick={() => setShowJoin(false)}>
          <div style={st.modal} onClick={e => e.stopPropagation()}>
            <h3 style={{ fontSize: "18px", fontWeight: 700, margin: "0 0 20px" }}>Join a Trust Circle</h3>
            <p style={{ color: "#4a5178", fontSize: "13px", margin: "0 0 20px" }}>
              Enter the invite code shared by the circle admin.
            </p>
            <div style={st.field}>
              <label style={st.fieldLabel}>Invite Code</label>
              <input style={{ ...st.fieldInput, letterSpacing: "4px", fontFamily: "monospace", fontSize: "16px", textAlign: "center" }} placeholder="FT-XXXXXX" value={joinCode} onChange={e => setJoinCode(e.target.value.toUpperCase())} maxLength={9} />
            </div>
            <div style={{ display: "flex", gap: "10px", marginTop: "8px" }}>
              <button style={st.cancelBtn} onClick={() => setShowJoin(false)}>Cancel</button>
              <button className="btn-primary" style={st.submitBtn} onClick={() => setShowJoin(false)}>Join Circle</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const st = {
  container: { padding: "32px 36px", color: "#eef0ff", fontFamily: "'Inter', 'Segoe UI', sans-serif", animation: "fadeIn 0.3s ease" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "28px" },
  label: { color: "#4a5178", fontSize: "12px", fontWeight: 600, margin: "0 0 4px", textTransform: "uppercase", letterSpacing: "2px" },
  title: { fontSize: "26px", margin: 0, fontWeight: 800, letterSpacing: "-0.5px", background: "linear-gradient(135deg, #eef0ff, #7a82a6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" },
  headerActions: { display: "flex", gap: "10px" },
  actionBtn: { padding: "10px 22px", borderRadius: "12px", border: "none", color: "#fff", fontSize: "13px", fontWeight: 700, cursor: "pointer" },
  secondaryBtn: { padding: "10px 18px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.03)", color: "#eef0ff", fontSize: "13px", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", transition: "all 0.2s" },

  tabs: { display: "flex", gap: "8px", marginBottom: "24px" },
  tab: { padding: "9px 20px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.04)", background: "transparent", color: "#6b7194", fontSize: "13px", fontWeight: 500, cursor: "pointer", transition: "all 0.2s" },
  tabActive: { background: "rgba(0,242,255,0.06)", color: "#00f2ff", border: "1px solid rgba(0,242,255,0.12)" },

  statsGrid: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "24px" },
  statCard: { background: "var(--bg-card)", backdropFilter: "blur(24px)", border: "1px solid var(--border-subtle)", borderRadius: "16px", padding: "20px", display: "flex", alignItems: "center", gap: "14px" },
  statIcon: { width: "44px", height: "44px", borderRadius: "12px", border: "1px solid", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  statValue: { fontSize: "22px", fontWeight: 800, color: "#eef0ff", display: "block" },
  statLabel: { fontSize: "11px", color: "#4a5178", textTransform: "uppercase", letterSpacing: "1px", fontWeight: 500, display: "block" },

  twoCol: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" },
  card: { background: "var(--bg-card)", backdropFilter: "blur(24px) saturate(1.2)", border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-lg)", padding: "24px" },
  cardTitle: { fontSize: "15px", fontWeight: 700, margin: "0 0 18px", letteSpacing: "-0.3px" },

  infoGrid: { display: "flex", flexDirection: "column", gap: "0" },
  infoRow: { display: "flex", justifyContent: "space-between", padding: "11px 0", borderBottom: "1px solid rgba(255,255,255,0.03)" },
  infoLabel: { fontSize: "13px", color: "#4a5178", fontWeight: 500 },
  infoValue: { fontSize: "13px", color: "#eef0ff", fontWeight: 600 },

  memberList: { display: "flex", flexDirection: "column", gap: "4px" },
  memberRow: { display: "flex", alignItems: "center", gap: "12px", padding: "10px", borderRadius: "10px", background: "rgba(255,255,255,0.01)", animation: "slideUp 0.3s ease both" },
  memberAvatar: { width: "36px", height: "36px", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: "14px", flexShrink: 0 },
  memberName: { fontSize: "13px", fontWeight: 600, color: "#eef0ff", margin: 0 },
  memberMeta: { fontSize: "11px", color: "#4a5178", margin: 0 },

  overlay: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 300, animation: "fadeIn 0.2s ease" },
  modal: { background: "rgba(12,14,36,0.95)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "20px", padding: "32px", width: "420px", maxWidth: "92vw", animation: "slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)" },
  field: { marginBottom: "16px" },
  fieldLabel: { display: "block", fontSize: "12px", color: "#7a82a6", fontWeight: 600, marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.5px" },
  fieldInput: { width: "100%", padding: "12px 14px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.03)", color: "#eef0ff", fontSize: "14px", outline: "none", boxSizing: "border-box" },
  cancelBtn: { flex: 1, padding: "12px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.03)", color: "#6b7194", fontSize: "13px", fontWeight: 600, cursor: "pointer" },
  submitBtn: { flex: 1, padding: "12px", borderRadius: "10px", border: "none", color: "#fff", fontSize: "13px", fontWeight: 700, cursor: "pointer" },
};
