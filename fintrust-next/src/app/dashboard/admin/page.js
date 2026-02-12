"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMemberContext } from "../../../context/MemberContext";
import { useAuth } from "../../../context/AuthContext";
import TrustScore from "../../../components/TrustScore";

const roleColors = {
  Admin: { color: "#7b2ff7", bg: "rgba(123,47,247,0.1)" },
  Moderator: { color: "#00f2ff", bg: "rgba(0,242,255,0.1)" },
  Member: { color: "#4a5178", bg: "rgba(74,81,120,0.1)" },
};

const scoreColor = (s) => (s >= 70 ? "#00f2ff" : s >= 40 ? "#ffcc00" : "#ff4664");

export default function AdminPage() {
  const router = useRouter();
  const { isAdmin } = useAuth();
  const {
    members, pendingRequests, activityLog,
    approveMember, rejectMember, removeMember, changeRole,
  } = useMemberContext();

  const [tab, setTab] = useState("members");
  const [confirmRemove, setConfirmRemove] = useState(null);
  const [roleDropdown, setRoleDropdown] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  if (!isAdmin) {
    return (
      <div style={{ padding: "80px 40px", textAlign: "center" }}>
        <div style={{ fontSize: "48px", marginBottom: "16px" }}>🚫</div>
        <h2 style={{ color: "#eef0ff", fontSize: "22px", fontWeight: 700, marginBottom: "8px" }}>Access Denied</h2>
        <p style={{ color: "#4a5178", fontSize: "14px", marginBottom: "24px" }}>Only admins can access this page.</p>
        <button className="btn-primary" style={{ padding: "12px 28px", border: "none", borderRadius: "12px", color: "#fff", fontWeight: 600, cursor: "pointer" }} onClick={() => router.push("/dashboard")}>Back to Dashboard</button>
      </div>
    );
  }

  const filteredMembers = members.filter((m) =>
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const tabs = [
    { key: "members", label: "Members", count: members.length },
    { key: "pending", label: "Pending Requests", count: pendingRequests.length },
    { key: "activity", label: "Activity Log", count: null },
  ];

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Admin Panel</h1>
          <p style={styles.subtitle}>Manage your trust circle members and requests</p>
        </div>
        <div style={styles.adminBadge}>
          <span style={styles.adminDot} />
          Admin Access
        </div>
      </div>

      {/* Stats Bar */}
      <div style={styles.statsBar}>
        {[
          { label: "Total Members", value: members.length, color: "#00f2ff", icon: "◆" },
          { label: "Pending Requests", value: pendingRequests.length, color: "#ffcc00", icon: "◈" },
          { label: "Active Members", value: members.filter(m => m.status === "active").length, color: "#00ff7f", icon: "●" },
          { label: "Flagged", value: members.filter(m => m.status === "warning").length, color: "#ff4664", icon: "!" },
        ].map((s, i) => (
          <div key={i} className="card-hover" style={styles.statPill}>
            <span style={{ color: s.color, fontWeight: 800, fontSize: "14px" }}>{s.icon}</span>
            <span style={styles.statPillVal}>{s.value}</span>
            <span style={styles.statPillLabel}>{s.label}</span>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={styles.tabRow}>
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            style={{
              ...styles.tabBtn,
              ...(tab === t.key ? styles.tabBtnActive : {}),
            }}
          >
            {t.label}
            {t.count !== null && (
              <span style={{
                ...styles.tabCount,
                background: tab === t.key ? "rgba(0,242,255,0.15)" : "rgba(255,255,255,0.06)",
              }}>
                {t.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Members Tab */}
      {tab === "members" && (
        <div style={{ animation: "fadeIn 0.3s ease" }}>
          {/* Search */}
          <div style={styles.searchBar}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4a5178" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            <input
              style={styles.searchInput}
              placeholder="Search members by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Members Table */}
          <div style={styles.tableWrap}>
            <div style={styles.tableHeader}>
              <span style={{ ...styles.th, flex: 2 }}>Member</span>
              <span style={styles.th}>Trust Score</span>
              <span style={styles.th}>Contributed</span>
              <span style={styles.th}>Role</span>
              <span style={styles.th}>Status</span>
              <span style={{ ...styles.th, textAlign: "right" }}>Actions</span>
            </div>
            {filteredMembers.map((m, idx) => {
              const rc = roleColors[m.role] || roleColors.Member;
              return (
                <div
                  key={m.id}
                  style={{
                    ...styles.tableRow,
                    animation: `fadeIn 0.25s ease ${idx * 0.03}s both`,
                  }}
                >
                  {/* Member Info */}
                  <div style={{ ...styles.td, flex: 2, display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{
                      ...styles.memberAvatar,
                      background: m.status === "warning"
                        ? "linear-gradient(135deg, #ff6600, #ff4664)"
                        : "linear-gradient(135deg, #7b2ff7, #00f2ff)",
                    }}>
                      {m.avatar}
                    </div>
                    <div>
                      <p style={styles.memberName}>{m.name}</p>
                      <p style={styles.memberEmail}>{m.email}</p>
                    </div>
                  </div>

                  {/* Score */}
                  <div style={styles.td}>
                    <div style={styles.scoreBadge}>
                      <span style={{ color: scoreColor(m.score), fontWeight: 800 }}>{m.score}</span>
                      <div style={styles.scoreBarWrap}>
                        <div style={{ ...styles.scoreBarFill, width: `${m.score}%`, background: scoreColor(m.score) }} />
                      </div>
                    </div>
                  </div>

                  {/* Contributed */}
                  <div style={styles.td}>
                    <span style={styles.amount}>₹{m.contributed.toLocaleString()}</span>
                  </div>

                  {/* Role */}
                  <div style={{ ...styles.td, position: "relative" }}>
                    <button
                      style={{ ...styles.rolePill, color: rc.color, background: rc.bg }}
                      onClick={() => setRoleDropdown(roleDropdown === m.id ? null : m.id)}
                      disabled={m.role === "Admin"}
                    >
                      {m.role}
                      {m.role !== "Admin" && <span style={{ fontSize: "8px", marginLeft: "4px" }}>▼</span>}
                    </button>
                    {roleDropdown === m.id && m.role !== "Admin" && (
                      <div style={styles.dropdown}>
                        {["Member", "Moderator"].map((r) => (
                          <button
                            key={r}
                            style={styles.dropdownItem}
                            onClick={() => { changeRole(m.id, r); setRoleDropdown(null); }}
                          >
                            {r}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Status */}
                  <div style={styles.td}>
                    <span style={{
                      ...styles.statusPill,
                      color: m.status === "active" ? "#00ff7f" : "#ff4664",
                      background: m.status === "active" ? "rgba(0,255,127,0.06)" : "rgba(255,70,100,0.06)",
                    }}>
                      {m.status === "active" ? "Active" : "Flagged"}
                    </span>
                  </div>

                  {/* Actions */}
                  <div style={{ ...styles.td, justifyContent: "flex-end", display: "flex", gap: "6px" }}>
                    {m.role !== "Admin" && (
                      <>
                        {confirmRemove === m.id ? (
                          <div style={styles.confirmRow}>
                            <button
                              style={styles.confirmYes}
                              onClick={() => { removeMember(m.id); setConfirmRemove(null); }}
                            >
                              Yes, Remove
                            </button>
                            <button style={styles.confirmNo} onClick={() => setConfirmRemove(null)}>
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            style={styles.removeBtn}
                            onClick={() => setConfirmRemove(m.id)}
                            title="Remove member"
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Pending Requests Tab */}
      {tab === "pending" && (
        <div style={{ animation: "fadeIn 0.3s ease" }}>
          {pendingRequests.length === 0 ? (
            <div style={styles.emptyState}>
              <div style={styles.emptyIcon}>✓</div>
              <h3 style={styles.emptyTitle}>All Caught Up</h3>
              <p style={styles.emptyText}>No pending join requests at the moment</p>
            </div>
          ) : (
            <div style={styles.requestsList}>
              {pendingRequests.map((req, idx) => (
                <div
                  key={req.id}
                  className="card-hover"
                  style={{
                    ...styles.requestCard,
                    animation: `fadeInScale 0.3s ease ${idx * 0.05}s both`,
                  }}
                >
                  <div style={styles.requestTop}>
                    <div style={styles.requestAvatar}>{req.avatar}</div>
                    <div style={{ flex: 1 }}>
                      <p style={styles.requestName}>{req.name}</p>
                      <p style={styles.requestEmail}>{req.email}</p>
                    </div>
                    <span style={styles.requestDate}>{req.requestDate}</span>
                  </div>
                  <p style={styles.requestMessage}>"{req.message}"</p>
                  <div style={styles.requestActions}>
                    <button
                      className="btn-primary"
                      style={styles.approveBtn}
                      onClick={() => approveMember(req.id)}
                    >
                      ✓ Approve
                    </button>
                    <button
                      style={styles.rejectBtn}
                      onClick={() => rejectMember(req.id)}
                    >
                      ✕ Decline
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Activity Log Tab */}
      {tab === "activity" && (
        <div style={{ animation: "fadeIn 0.3s ease" }}>
          <div style={styles.activityList}>
            {activityLog.map((a, idx) => {
              const actionColor = a.action.includes("Approved") ? "#00ff7f"
                : a.action.includes("Rejected") || a.action.includes("Removed") || a.action.includes("Declined") ? "#ff4664"
                : "#00f2ff";
              return (
                <div
                  key={a.id}
                  style={{
                    ...styles.activityRow,
                    animation: `fadeIn 0.25s ease ${idx * 0.04}s both`,
                  }}
                >
                  <div style={{ ...styles.activityDot, background: actionColor }} />
                  <div style={{ flex: 1 }}>
                    <p style={styles.activityAction}>
                      <span style={{ color: actionColor }}>{a.action}</span>
                    </p>
                    <p style={styles.activityDetail}>{a.detail}</p>
                  </div>
                  <div style={styles.activityMeta}>
                    <p style={styles.activityTime}>{a.time}</p>
                    <p style={styles.activityActor}>by {a.actor}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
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
  adminBadge: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "8px 18px",
    borderRadius: "10px",
    background: "rgba(123,47,247,0.08)",
    color: "#7b2ff7",
    fontSize: "12px",
    fontWeight: 700,
    border: "1px solid rgba(123,47,247,0.15)",
  },
  adminDot: {
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    background: "#7b2ff7",
    animation: "pulse 2s infinite",
  },
  statsBar: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "14px",
    marginBottom: "24px",
  },
  statPill: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "16px 18px",
    borderRadius: "var(--radius-md, 14px)",
    background: "var(--bg-card, rgba(255,255,255,0.02))",
    border: "1px solid var(--border-subtle, rgba(255,255,255,0.04))",
  },
  statPillVal: { fontSize: "20px", fontWeight: 800, color: "#eef0ff", letterSpacing: "-0.5px" },
  statPillLabel: { fontSize: "11px", color: "#4a5178", fontWeight: 500 },
  tabRow: {
    display: "flex",
    gap: "6px",
    marginBottom: "24px",
    borderBottom: "1px solid rgba(255,255,255,0.04)",
    paddingBottom: "0",
  },
  tabBtn: {
    padding: "12px 20px",
    border: "none",
    borderBottom: "2px solid transparent",
    background: "transparent",
    color: "#4a5178",
    fontSize: "13px",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.2s ease",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  tabBtnActive: {
    color: "#00f2ff",
    borderBottom: "2px solid #00f2ff",
  },
  tabCount: {
    padding: "2px 8px",
    borderRadius: "6px",
    fontSize: "10px",
    fontWeight: 700,
  },
  searchBar: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "12px 16px",
    borderRadius: "12px",
    background: "var(--bg-card, rgba(255,255,255,0.02))",
    border: "1px solid var(--border-subtle, rgba(255,255,255,0.04))",
    marginBottom: "18px",
  },
  searchInput: {
    flex: 1,
    background: "transparent",
    border: "none",
    color: "#eef0ff",
    fontSize: "13px",
    fontWeight: 500,
    outline: "none",
  },
  tableWrap: {
    borderRadius: "var(--radius-lg, 16px)",
    overflow: "hidden",
    border: "1px solid var(--border-subtle, rgba(255,255,255,0.04))",
  },
  tableHeader: {
    display: "flex",
    padding: "14px 22px",
    background: "rgba(255,255,255,0.02)",
    borderBottom: "1px solid rgba(255,255,255,0.04)",
  },
  th: {
    flex: 1,
    fontSize: "10px",
    textTransform: "uppercase",
    letterSpacing: "1.2px",
    color: "#3a3f5c",
    fontWeight: 700,
  },
  tableRow: {
    display: "flex",
    padding: "16px 22px",
    alignItems: "center",
    borderBottom: "1px solid rgba(255,255,255,0.02)",
    transition: "background 0.15s",
  },
  td: {
    flex: 1,
  },
  memberAvatar: {
    width: "36px",
    height: "36px",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontWeight: 700,
    fontSize: "14px",
    flexShrink: 0,
  },
  memberName: { margin: 0, fontSize: "13px", fontWeight: 600, color: "#eef0ff" },
  memberEmail: { margin: "2px 0 0", fontSize: "11px", color: "#3a3f5c", fontWeight: 500 },
  scoreBadge: { display: "flex", alignItems: "center", gap: "10px" },
  scoreBarWrap: {
    width: "50px",
    height: "3px",
    borderRadius: "10px",
    background: "rgba(255,255,255,0.06)",
    overflow: "hidden",
  },
  scoreBarFill: {
    height: "100%",
    borderRadius: "10px",
    transition: "width 0.5s ease",
  },
  amount: { fontSize: "13px", fontWeight: 600, color: "#7a82a6" },
  rolePill: {
    padding: "5px 12px",
    borderRadius: "6px",
    border: "none",
    fontSize: "11px",
    fontWeight: 700,
    cursor: "pointer",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
    display: "flex",
    alignItems: "center",
  },
  dropdown: {
    position: "absolute",
    top: "100%",
    left: 0,
    zIndex: 50,
    background: "rgba(12,14,36,0.98)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "10px",
    padding: "4px",
    marginTop: "4px",
    minWidth: "120px",
    boxShadow: "0 12px 40px rgba(0,0,0,0.4)",
    animation: "fadeInScale 0.15s ease",
  },
  dropdownItem: {
    display: "block",
    width: "100%",
    padding: "8px 14px",
    border: "none",
    background: "transparent",
    color: "#c8cce5",
    fontSize: "12px",
    fontWeight: 500,
    cursor: "pointer",
    borderRadius: "6px",
    textAlign: "left",
    transition: "background 0.15s",
  },
  statusPill: {
    fontSize: "10px",
    textTransform: "uppercase",
    letterSpacing: "0.8px",
    fontWeight: 700,
    padding: "4px 10px",
    borderRadius: "6px",
  },
  removeBtn: {
    width: "32px",
    height: "32px",
    borderRadius: "8px",
    border: "1px solid rgba(255,70,100,0.1)",
    background: "rgba(255,70,100,0.04)",
    color: "#ff4664",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "all 0.2s",
  },
  confirmRow: {
    display: "flex",
    gap: "6px",
    animation: "fadeIn 0.2s ease",
  },
  confirmYes: {
    padding: "6px 14px",
    borderRadius: "8px",
    border: "none",
    background: "rgba(255,70,100,0.15)",
    color: "#ff4664",
    fontSize: "11px",
    fontWeight: 700,
    cursor: "pointer",
  },
  confirmNo: {
    padding: "6px 14px",
    borderRadius: "8px",
    border: "1px solid rgba(255,255,255,0.06)",
    background: "transparent",
    color: "#4a5178",
    fontSize: "11px",
    fontWeight: 600,
    cursor: "pointer",
  },

  // Pending Requests
  requestsList: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
    gap: "16px",
  },
  requestCard: {
    background: "var(--bg-card, rgba(255,255,255,0.02))",
    borderRadius: "var(--radius-lg, 16px)",
    padding: "24px",
    border: "1px solid var(--border-subtle, rgba(255,255,255,0.04))",
  },
  requestTop: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "14px",
  },
  requestAvatar: {
    width: "42px",
    height: "42px",
    borderRadius: "12px",
    background: "linear-gradient(135deg, #ffcc00, #ff8800)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontWeight: 700,
    fontSize: "16px",
    flexShrink: 0,
  },
  requestName: { margin: 0, fontSize: "14px", fontWeight: 700, color: "#eef0ff" },
  requestEmail: { margin: "2px 0 0", fontSize: "11px", color: "#4a5178", fontWeight: 500 },
  requestDate: { fontSize: "11px", color: "#3a3f5c", fontWeight: 500, flexShrink: 0 },
  requestMessage: {
    color: "#7a82a6",
    fontSize: "13px",
    fontWeight: 500,
    fontStyle: "italic",
    margin: "0 0 18px",
    padding: "12px 16px",
    background: "rgba(255,255,255,0.02)",
    borderRadius: "10px",
    borderLeft: "3px solid rgba(255,204,0,0.3)",
  },
  requestActions: {
    display: "flex",
    gap: "10px",
  },
  approveBtn: {
    flex: 1,
    padding: "10px",
    borderRadius: "10px",
    border: "none",
    color: "#fff",
    fontSize: "12px",
    fontWeight: 700,
    cursor: "pointer",
  },
  rejectBtn: {
    flex: 1,
    padding: "10px",
    borderRadius: "10px",
    border: "1px solid rgba(255,70,100,0.15)",
    background: "rgba(255,70,100,0.04)",
    color: "#ff6488",
    fontSize: "12px",
    fontWeight: 700,
    cursor: "pointer",
    transition: "all 0.2s",
  },
  emptyState: {
    textAlign: "center",
    padding: "60px 20px",
  },
  emptyIcon: {
    width: "56px",
    height: "56px",
    borderRadius: "16px",
    background: "rgba(0,255,127,0.08)",
    color: "#00ff7f",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "24px",
    fontWeight: 800,
    margin: "0 auto 16px",
  },
  emptyTitle: { fontSize: "18px", fontWeight: 700, margin: "0 0 6px", color: "#eef0ff" },
  emptyText: { color: "#4a5178", fontSize: "13px", margin: 0, fontWeight: 500 },

  // Activity Log
  activityList: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  activityRow: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    padding: "16px 20px",
    borderRadius: "var(--radius-md, 12px)",
    background: "var(--bg-card, rgba(255,255,255,0.02))",
    border: "1px solid var(--border-subtle, rgba(255,255,255,0.03))",
  },
  activityDot: {
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    flexShrink: 0,
  },
  activityAction: { margin: 0, fontSize: "13px", fontWeight: 600 },
  activityDetail: { margin: "3px 0 0", fontSize: "12px", color: "#4a5178", fontWeight: 500 },
  activityMeta: { textAlign: "right", flexShrink: 0 },
  activityTime: { margin: 0, fontSize: "11px", color: "#4a5178", fontWeight: 500 },
  activityActor: { margin: "2px 0 0", fontSize: "10px", color: "#3a3f5c", fontWeight: 500 },
};
