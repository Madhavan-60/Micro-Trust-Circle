"use client";

import { useRouter } from "next/navigation";
import { useMemberContext } from "../../../context/MemberContext";
import { useAuth } from "../../../context/AuthContext";

const purposeLabels = { personal: "Personal", medical: "Medical", education: "Education", business: "Business" };
const purposeColors = {
  personal: { color: "#00f2ff", bg: "rgba(0,242,255,0.08)" },
  medical: { color: "#ff4664", bg: "rgba(255,70,100,0.08)" },
  education: { color: "#ffcc00", bg: "rgba(255,204,0,0.08)" },
  business: { color: "#00ff7f", bg: "rgba(0,255,127,0.08)" },
};

const statusStyles = {
  pending: { color: "#ffcc00", bg: "rgba(255,204,0,0.06)", label: "Pending" },
  approved: { color: "#00ff7f", bg: "rgba(0,255,127,0.06)", label: "Approved" },
  declined: { color: "#ff4664", bg: "rgba(255,70,100,0.06)", label: "Declined" },
};

export default function LoanApprovalsPage() {
  const router = useRouter();
  const { isAdmin } = useAuth();
  const { loanRequests, approveLoan, declineLoan } = useMemberContext();

  if (!isAdmin) {
    return (
      <div style={{ padding: "80px 40px", textAlign: "center" }}>
        <div style={{ fontSize: "48px", marginBottom: "16px" }}>🚫</div>
        <h2 style={{ color: "#eef0ff", fontSize: "22px", fontWeight: 700, marginBottom: "8px" }}>Access Denied</h2>
        <p style={{ color: "#4a5178", fontSize: "14px", marginBottom: "24px" }}>Only admins can manage loan approvals.</p>
        <button className="btn-primary" style={{ padding: "12px 28px", border: "none", borderRadius: "12px", color: "#fff", fontWeight: 600, cursor: "pointer" }} onClick={() => router.push("/dashboard")}>Back to Dashboard</button>
      </div>
    );
  }

  const pendingLoans = loanRequests.filter((l) => l.status === "pending");
  const processedLoans = loanRequests.filter((l) => l.status !== "pending");
  const totalPending = pendingLoans.reduce((s, l) => s + l.amount, 0);

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Loan Approvals</h1>
          <p style={styles.subtitle}>Review and manage loan requests from circle members</p>
        </div>
      </div>

      {/* Stats */}
      <div style={styles.statsRow}>
        {[
          { label: "Pending Requests", value: pendingLoans.length, color: "#ffcc00", icon: "◈" },
          { label: "Total Pending Amount", value: `₹${totalPending.toLocaleString()}`, color: "#ff00cc", icon: "₹" },
          { label: "Approved This Month", value: loanRequests.filter(l => l.status === "approved").length, color: "#00ff7f", icon: "✓" },
          { label: "Declined", value: loanRequests.filter(l => l.status === "declined").length, color: "#ff4664", icon: "✕" },
        ].map((s, i) => (
          <div key={i} className="card-hover" style={styles.statCard}>
            <div style={{ ...styles.statIcon, background: `${s.color}10`, color: s.color }}>
              {s.icon}
            </div>
            <p style={styles.statLabel}>{s.label}</p>
            <h3 style={{ ...styles.statValue, color: s.color }}>{s.value}</h3>
          </div>
        ))}
      </div>

      {/* Pending Section */}
      {pendingLoans.length > 0 && (
        <>
          <h2 style={styles.sectionTitle}>
            Pending Review
            <span style={styles.sectionCount}>{pendingLoans.length}</span>
          </h2>
          <div style={styles.cardsGrid}>
            {pendingLoans.map((loan, idx) => {
              const pc = purposeColors[loan.purpose];
              return (
                <div
                  key={loan.id}
                  className="card-hover"
                  style={{
                    ...styles.loanCard,
                    animation: `fadeInScale 0.3s ease ${idx * 0.05}s both`,
                  }}
                >
                  <div style={styles.cardTop}>
                    <div style={styles.loanAvatar}>{loan.avatar}</div>
                    <div style={{ flex: 1 }}>
                      <p style={styles.loanName}>{loan.memberName}</p>
                      <p style={styles.loanDate}>{loan.requestDate}</p>
                    </div>
                    <span style={{ ...styles.purposePill, color: pc.color, background: pc.bg }}>
                      {purposeLabels[loan.purpose]}
                    </span>
                  </div>

                  <div style={styles.amountSection}>
                    <h2 style={styles.loanAmount}>₹{loan.amount.toLocaleString()}</h2>
                    <p style={styles.amountLabel}>Loan Amount</p>
                  </div>

                  <div style={styles.loanDetails}>
                    <div style={styles.detailItem}>
                      <span style={styles.detailLabel}>Duration</span>
                      <span style={styles.detailValue}>{loan.duration} days</span>
                    </div>
                    <div style={styles.detailItem}>
                      <span style={styles.detailLabel}>Interest</span>
                      <span style={{ ...styles.detailValue, color: "#ffcc00" }}>₹{loan.interest}</span>
                    </div>
                    <div style={styles.detailItem}>
                      <span style={styles.detailLabel}>Total Repay</span>
                      <span style={{ ...styles.detailValue, color: "#00ff7f" }}>₹{loan.total.toLocaleString()}</span>
                    </div>
                  </div>

                  <div style={styles.loanActions}>
                    <button
                      className="btn-primary"
                      style={styles.approveBtn}
                      onClick={() => approveLoan(loan.id)}
                    >
                      ✓ Approve Loan
                    </button>
                    <button
                      style={styles.declineBtn}
                      onClick={() => declineLoan(loan.id)}
                    >
                      ✕ Decline
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {pendingLoans.length === 0 && (
        <div style={styles.emptyState}>
          <div style={styles.emptyIcon}>✓</div>
          <h3 style={styles.emptyTitle}>No Pending Loans</h3>
          <p style={styles.emptyText}>All loan requests have been reviewed</p>
        </div>
      )}

      {/* Processed Section */}
      {processedLoans.length > 0 && (
        <>
          <h2 style={{ ...styles.sectionTitle, marginTop: "36px" }}>
            Recent Decisions
          </h2>
          <div style={styles.processedList}>
            {processedLoans.map((loan, idx) => {
              const ss = statusStyles[loan.status];
              return (
                <div
                  key={loan.id}
                  style={{
                    ...styles.processedRow,
                    animation: `fadeIn 0.25s ease ${idx * 0.04}s both`,
                  }}
                >
                  <div style={styles.processedLeft}>
                    <div style={styles.processedAvatar}>{loan.avatar}</div>
                    <div>
                      <p style={styles.processedName}>{loan.memberName}</p>
                      <p style={styles.processedPurpose}>{purposeLabels[loan.purpose]} · {loan.duration}d</p>
                    </div>
                  </div>
                  <span style={styles.processedAmount}>₹{loan.amount.toLocaleString()}</span>
                  <span style={{ ...styles.processedStatus, color: ss.color, background: ss.bg }}>
                    {ss.label}
                  </span>
                </div>
              );
            })}
          </div>
        </>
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
  statsRow: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "14px",
    marginBottom: "32px",
  },
  statCard: {
    background: "var(--bg-card, rgba(255,255,255,0.02))",
    borderRadius: "var(--radius-lg, 16px)",
    padding: "20px",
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
    fontSize: "15px",
    fontWeight: 800,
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
  statValue: { fontSize: "20px", margin: 0, fontWeight: 800, letterSpacing: "-0.5px" },
  sectionTitle: {
    fontSize: "16px",
    fontWeight: 700,
    margin: "0 0 18px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    letterSpacing: "-0.2px",
  },
  sectionCount: {
    background: "rgba(255,204,0,0.1)",
    color: "#ffcc00",
    fontSize: "10px",
    fontWeight: 700,
    padding: "3px 10px",
    borderRadius: "6px",
  },
  cardsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
    gap: "16px",
  },
  loanCard: {
    background: "var(--bg-card, rgba(255,255,255,0.02))",
    borderRadius: "var(--radius-lg, 16px)",
    padding: "24px",
    border: "1px solid var(--border-subtle, rgba(255,255,255,0.04))",
  },
  cardTop: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "20px",
  },
  loanAvatar: {
    width: "40px",
    height: "40px",
    borderRadius: "12px",
    background: "linear-gradient(135deg, #7b2ff7, #00f2ff)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontWeight: 700,
    fontSize: "15px",
    flexShrink: 0,
  },
  loanName: { margin: 0, fontSize: "14px", fontWeight: 700, color: "#eef0ff" },
  loanDate: { margin: "2px 0 0", fontSize: "11px", color: "#3a3f5c", fontWeight: 500 },
  purposePill: {
    fontSize: "10px",
    fontWeight: 700,
    padding: "4px 10px",
    borderRadius: "6px",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  amountSection: {
    textAlign: "center",
    padding: "16px 0",
    margin: "0 0 16px",
    background: "rgba(255,255,255,0.015)",
    borderRadius: "12px",
  },
  loanAmount: {
    margin: 0,
    fontSize: "32px",
    fontWeight: 800,
    background: "linear-gradient(135deg, #ff00cc, #7b2ff7)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    letterSpacing: "-1px",
  },
  amountLabel: { color: "#3a3f5c", fontSize: "10px", textTransform: "uppercase", letterSpacing: "1.5px", margin: "4px 0 0", fontWeight: 600 },
  loanDetails: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "20px",
    padding: "14px 16px",
    background: "rgba(255,255,255,0.02)",
    borderRadius: "10px",
  },
  detailItem: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "4px",
  },
  detailLabel: { fontSize: "10px", color: "#3a3f5c", textTransform: "uppercase", letterSpacing: "0.8px", fontWeight: 600 },
  detailValue: { fontSize: "14px", fontWeight: 700, color: "#c8cce5" },
  loanActions: {
    display: "flex",
    gap: "10px",
  },
  approveBtn: {
    flex: 1,
    padding: "11px",
    borderRadius: "10px",
    border: "none",
    color: "#fff",
    fontSize: "12px",
    fontWeight: 700,
    cursor: "pointer",
  },
  declineBtn: {
    flex: 1,
    padding: "11px",
    borderRadius: "10px",
    border: "1px solid rgba(255,70,100,0.12)",
    background: "rgba(255,70,100,0.04)",
    color: "#ff6488",
    fontSize: "12px",
    fontWeight: 700,
    cursor: "pointer",
    transition: "all 0.2s",
  },
  emptyState: { textAlign: "center", padding: "60px 20px" },
  emptyIcon: {
    width: "56px", height: "56px", borderRadius: "16px",
    background: "rgba(0,255,127,0.08)", color: "#00ff7f",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: "24px", fontWeight: 800, margin: "0 auto 16px",
  },
  emptyTitle: { fontSize: "18px", fontWeight: 700, margin: "0 0 6px", color: "#eef0ff" },
  emptyText: { color: "#4a5178", fontSize: "13px", margin: 0, fontWeight: 500 },

  // Processed
  processedList: { display: "flex", flexDirection: "column", gap: "6px" },
  processedRow: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    padding: "14px 20px",
    borderRadius: "var(--radius-md, 12px)",
    background: "var(--bg-card, rgba(255,255,255,0.02))",
    border: "1px solid var(--border-subtle, rgba(255,255,255,0.03))",
  },
  processedLeft: { display: "flex", alignItems: "center", gap: "12px", flex: 1 },
  processedAvatar: {
    width: "32px", height: "32px", borderRadius: "8px",
    background: "rgba(123,47,247,0.15)", display: "flex",
    alignItems: "center", justifyContent: "center",
    color: "#7b2ff7", fontWeight: 700, fontSize: "12px", flexShrink: 0,
  },
  processedName: { margin: 0, fontSize: "13px", fontWeight: 600, color: "#c8cce5" },
  processedPurpose: { margin: "2px 0 0", fontSize: "11px", color: "#3a3f5c", fontWeight: 500 },
  processedAmount: { fontSize: "14px", fontWeight: 700, color: "#7a82a6" },
  processedStatus: {
    fontSize: "10px", textTransform: "uppercase", letterSpacing: "0.8px",
    fontWeight: 700, padding: "4px 10px", borderRadius: "6px",
  },
};
