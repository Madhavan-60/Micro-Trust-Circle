"use client";

import TrustScore from "../../components/TrustScore";
import GlassModal from "../../components/GlassModal";
import AnalyticsChart from "../../components/AnalyticsChart";
import StatCard from "../../components/StatCard";
import ActivityFeed from "../../components/ActivityFeed";
import NotificationToast from "../../components/NotificationToast";
import QuantumBadge from "../../components/QuantumBadge";
import WalletConnect from "../../components/WalletConnect";
import { useMemberContext } from "../../context/MemberContext";
import { useAuth } from "../../context/AuthContext";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const { members, loanRequests, unreadCount } = useMemberContext();
  const { currentUser, isAdmin } = useAuth();
  const router = useRouter();
  const pendingLoans = loanRequests.filter(l => l.status === "pending").length;
  const userName = currentUser?.name?.split(" ")[0] || "User";
  const poolBalance = members.reduce((s, m) => s + m.contributed, 0);

  const handleLoanConfirm = (loanData) => {
    setOpen(false);
    setToast({
      message: `Loan of ₹${loanData.amount.toLocaleString()} requested successfully!`,
      type: "success",
    });
  };

  return (
    <div style={styles.container}>
      {toast && (
        <NotificationToast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Header */}
      <div style={styles.headerRow}>
        <div style={{ animation: "slideUp 0.4s ease both" }}>
          <p style={styles.greeting}>Good evening,</p>
          <h1 style={styles.title}>{userName}</h1>
        </div>
        <div style={styles.headerActions}>
          <QuantumBadge size="small" />
          <button
            style={styles.notifBtn}
            onClick={() => setToast({ message: "No new notifications", type: "info" })}
          >
            🔔
            <span style={styles.notifDot} />
          </button>
          <button className="btn-primary" style={styles.button} onClick={() => setOpen(true)}>
            <span>+ New Loan</span>
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div style={styles.statsGrid}>
        <StatCard icon="💰" label="Pool Balance" value={`₹${poolBalance.toLocaleString()}`} trend="on-chain" trendUp={true} />
        <StatCard icon="📊" label="Active Loans" value={String(pendingLoans)} trend={pendingLoans > 0 ? `${pendingLoans} pending` : "none"} trendUp={pendingLoans > 0} />
        <StatCard icon="👥" label="Circle Members" value={String(members.length)} trend="active" trendUp={true} />
        <StatCard icon="✅" label="Repayment Rate" value="94%" trend="3%" trendUp={true} />
      </div>

      {/* Circle Quick Card */}
      <div style={styles.circleCard} onClick={() => router.push("/dashboard/circle")} className="card-hover">
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div style={styles.circleIcon}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#00f2ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" /><path d="M8 12h8" /><path d="M12 8v8" />
            </svg>
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ margin: 0, fontSize: "14px", fontWeight: 700, color: "#eef0ff" }}>Tech Professionals Circle</p>
            <p style={{ margin: "2px 0 0", fontSize: "11px", color: "#4a5178" }}>{members.length} members · ₹{poolBalance.toLocaleString()} pool · Polygon Mumbai</p>
          </div>
          <div style={styles.circleArrow}>→</div>
        </div>
      </div>

      {/* Main Grid */}
      <div style={styles.grid}>
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div className="card-hover" style={styles.card}>
            <TrustScore score={currentUser?.trustScore || 80} />
            <div style={{ marginTop: "14px", padding: "12px", borderRadius: "10px", background: "rgba(0,242,255,0.03)", border: "1px solid rgba(0,242,255,0.06)" }}>
              <p style={{ fontSize: "10px", color: "#4a5178", margin: "0 0 4px", textTransform: "uppercase", letterSpacing: "1px" }}>AI Trust Engine</p>
              <p style={{ fontSize: "12px", color: "#7a82a6", margin: 0, lineHeight: 1.5 }}>Score powered by behavioral analysis, repayment history, and peer endorsements.</p>
            </div>
          </div>
          <div className="card-hover" style={styles.card}>
            <WalletConnect />
          </div>
        </div>
        <div className="card-hover" style={{ ...styles.card }}>
          <AnalyticsChart />
        </div>
      </div>

      {/* Activity Feed */}
      <div className="card-hover" style={{ ...styles.card, marginTop: "24px" }}>
        <ActivityFeed />
      </div>

      <GlassModal
        open={open}
        onClose={() => setOpen(false)}
        onConfirm={handleLoanConfirm}
      />
    </div>
  );
}

const styles = {
  container: {
    padding: "32px 36px",
    color: "#eef0ff",
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
    animation: "fadeIn 0.3s ease",
  },
  headerRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "28px",
  },
  greeting: {
    color: "#4a5178",
    fontSize: "13px",
    fontWeight: 500,
    margin: "0 0 4px",
    letterSpacing: "0.3px",
  },
  title: {
    fontSize: "28px",
    margin: 0,
    fontWeight: 800,
    letterSpacing: "-0.5px",
    background: "linear-gradient(135deg, #eef0ff, #7a82a6)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  headerActions: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  notifBtn: {
    width: "42px",
    height: "42px",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.06)",
    background: "var(--bg-card)",
    cursor: "pointer",
    fontSize: "18px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    transition: "all 0.2s ease",
  },
  notifDot: {
    position: "absolute",
    top: "8px",
    right: "10px",
    width: "7px",
    height: "7px",
    borderRadius: "50%",
    background: "#ff2d55",
    border: "2px solid #0a0b1e",
  },
  button: {
    padding: "11px 26px",
    borderRadius: "12px",
    border: "none",
    color: "white",
    fontSize: "13px",
    fontWeight: 700,
    cursor: "pointer",
    letterSpacing: "0.3px",
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "18px",
    marginBottom: "24px",
  },
  circleCard: {
    background: "linear-gradient(135deg, rgba(0,242,255,0.04), rgba(123,47,247,0.04))",
    border: "1px solid rgba(0,242,255,0.08)",
    borderRadius: "16px",
    padding: "16px 20px",
    marginBottom: "24px",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
  circleIcon: {
    width: "44px",
    height: "44px",
    borderRadius: "12px",
    background: "rgba(0,242,255,0.08)",
    border: "1px solid rgba(0,242,255,0.12)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  circleArrow: {
    fontSize: "18px",
    color: "#4a5178",
    transition: "transform 0.2s",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 2fr",
    gap: "18px",
  },
  card: {
    background: "var(--bg-card)",
    backdropFilter: "blur(24px) saturate(1.2)",
    border: "1px solid var(--border-subtle)",
    padding: "28px",
    borderRadius: "var(--radius-lg)",
    animation: "fadeInScale 0.5s ease both",
  },
};