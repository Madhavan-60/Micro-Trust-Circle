"use client";

import { useState } from "react";

const allTransactions = [
  { id: 1, type: "credit", desc: "Loan Repayment from Arjun K.", amount: 2000, date: "2026-02-12", status: "completed" },
  { id: 2, type: "debit", desc: "Loan to Ravi M.", amount: 5000, date: "2026-02-11", status: "active" },
  { id: 3, type: "credit", desc: "Pool Contribution", amount: 3000, date: "2026-02-10", status: "completed" },
  { id: 4, type: "credit", desc: "Loan Repayment from Deepa L.", amount: 1500, date: "2026-02-09", status: "completed" },
  { id: 5, type: "debit", desc: "Loan to Priya S.", amount: 4000, date: "2026-02-08", status: "active" },
  { id: 6, type: "credit", desc: "Interest Received", amount: 250, date: "2026-02-07", status: "completed" },
  { id: 7, type: "debit", desc: "Loan to Kiran P.", amount: 1500, date: "2026-02-05", status: "overdue" },
  { id: 8, type: "credit", desc: "Pool Contribution", amount: 3000, date: "2026-02-01", status: "completed" },
  { id: 9, type: "credit", desc: "Loan Repayment from Suresh", amount: 2500, date: "2026-01-28", status: "completed" },
  { id: 10, type: "debit", desc: "Loan to Anita R.", amount: 3500, date: "2026-01-25", status: "completed" },
];

const statusConfig = {
  completed: { color: "#00ff7f", bg: "rgba(0,255,127,0.06)", label: "Completed" },
  active: { color: "#00f2ff", bg: "rgba(0,242,255,0.06)", label: "Active" },
  overdue: { color: "#ff4664", bg: "rgba(255,70,100,0.06)", label: "Overdue" },
};

const typeIcons = {
  credit: { icon: "↓", color: "#00ff7f", bg: "rgba(0,255,127,0.1)" },
  debit: { icon: "↑", color: "#ff4664", bg: "rgba(255,70,100,0.1)" },
};

export default function TransactionsPage() {
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all"
    ? allTransactions
    : allTransactions.filter((t) => t.type === filter);

  const totalIn = allTransactions.filter(t => t.type === "credit").reduce((s, t) => s + t.amount, 0);
  const totalOut = allTransactions.filter(t => t.type === "debit").reduce((s, t) => s + t.amount, 0);

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Transactions</h1>
          <p style={styles.subtitle}>{allTransactions.length} total transactions this month</p>
        </div>
        <button className="btn-primary" style={styles.exportBtn}>
          Export CSV
        </button>
      </div>

      {/* Summary Cards */}
      <div style={styles.summaryRow}>
        {[
          { label: "Total Inflow", value: totalIn, color: "#00ff7f", icon: "↓" },
          { label: "Total Outflow", value: totalOut, color: "#ff4664", icon: "↑" },
          { label: "Net Balance", value: totalIn - totalOut, color: "#00f2ff", icon: "≡" },
        ].map((card, i) => (
          <div key={i} className="card-hover" style={styles.summaryCard}>
            <div style={{ ...styles.cardIcon, background: `${card.color}12`, color: card.color }}>
              {card.icon}
            </div>
            <div>
              <p style={styles.summaryLabel}>{card.label}</p>
              <h2 style={{ ...styles.summaryValue, color: card.color }}>
                ₹{card.value.toLocaleString()}
              </h2>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={styles.filterRow}>
        {[
          { key: "all", label: "All" },
          { key: "credit", label: "Inflow" },
          { key: "debit", label: "Outflow" },
        ].map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            style={{
              ...styles.filterBtn,
              ...(filter === f.key ? styles.filterBtnActive : {}),
            }}
          >
            {f.label}
            {filter === f.key && (
              <span style={styles.filterCount}>
                {f.key === "all" ? allTransactions.length : allTransactions.filter(t => t.type === f.key).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Transaction List */}
      <div style={styles.list}>
        {filtered.map((t, idx) => {
          const tIcon = typeIcons[t.type];
          const sConf = statusConfig[t.status];
          return (
            <div
              key={t.id}
              className="card-hover"
              style={{
                ...styles.row,
                animation: `fadeIn 0.3s ease ${idx * 0.04}s both`,
              }}
            >
              <div style={styles.rowLeft}>
                <div style={{ ...styles.iconBadge, background: tIcon.bg, color: tIcon.color }}>
                  {tIcon.icon}
                </div>
                <div>
                  <p style={styles.desc}>{t.desc}</p>
                  <p style={styles.date}>
                    {new Date(t.date).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>
              <div style={styles.rowRight}>
                <span style={{ ...styles.amount, color: tIcon.color }}>
                  {t.type === "credit" ? "+" : "-"}₹{t.amount.toLocaleString()}
                </span>
                <span style={{ ...styles.statusPill, background: sConf.bg, color: sConf.color }}>
                  {sConf.label}
                </span>
              </div>
            </div>
          );
        })}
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
    color: "var(--text-primary, #eef0ff)",
  },
  subtitle: {
    color: "#4a5178",
    fontSize: "13px",
    margin: "6px 0 0",
    fontWeight: 500,
  },
  exportBtn: {
    padding: "10px 22px",
    borderRadius: "12px",
    border: "none",
    color: "#fff",
    fontSize: "12px",
    fontWeight: 700,
    cursor: "pointer",
    letterSpacing: "0.3px",
  },
  summaryRow: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "16px",
    marginBottom: "28px",
  },
  summaryCard: {
    background: "var(--bg-card, rgba(255,255,255,0.02))",
    borderRadius: "var(--radius-lg, 16px)",
    padding: "22px 24px",
    border: "1px solid var(--border-subtle, rgba(255,255,255,0.04))",
    display: "flex",
    alignItems: "center",
    gap: "16px",
  },
  cardIcon: {
    width: "44px",
    height: "44px",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "18px",
    fontWeight: 800,
    flexShrink: 0,
  },
  summaryLabel: {
    color: "#4a5178",
    fontSize: "11px",
    textTransform: "uppercase",
    letterSpacing: "1.2px",
    margin: "0 0 4px",
    fontWeight: 600,
  },
  summaryValue: { fontSize: "22px", margin: 0, fontWeight: 800, letterSpacing: "-0.5px" },
  filterRow: {
    display: "flex",
    gap: "8px",
    marginBottom: "20px",
  },
  filterBtn: {
    padding: "9px 20px",
    borderRadius: "10px",
    border: "1px solid rgba(255,255,255,0.05)",
    background: "rgba(255,255,255,0.02)",
    color: "#4a5178",
    cursor: "pointer",
    fontSize: "12px",
    fontWeight: 600,
    transition: "all 0.2s ease",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  filterBtnActive: {
    background: "rgba(0,242,255,0.06)",
    color: "#00f2ff",
    border: "1px solid rgba(0,242,255,0.15)",
  },
  filterCount: {
    background: "rgba(0,242,255,0.15)",
    padding: "2px 8px",
    borderRadius: "6px",
    fontSize: "10px",
    fontWeight: 700,
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 20px",
    borderRadius: "var(--radius-md, 12px)",
    background: "var(--bg-card, rgba(255,255,255,0.02))",
    border: "1px solid var(--border-subtle, rgba(255,255,255,0.03))",
  },
  rowLeft: { display: "flex", alignItems: "center", gap: "14px" },
  rowRight: { display: "flex", alignItems: "center", gap: "16px" },
  iconBadge: {
    width: "36px",
    height: "36px",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "15px",
    fontWeight: 800,
    flexShrink: 0,
  },
  desc: { margin: 0, fontSize: "13px", color: "#c8cce5", fontWeight: 500 },
  date: { margin: "3px 0 0", fontSize: "11px", color: "#3a3f5c", fontWeight: 500 },
  amount: { fontSize: "14px", fontWeight: 700, letterSpacing: "-0.3px" },
  statusPill: {
    fontSize: "10px",
    textTransform: "uppercase",
    letterSpacing: "0.8px",
    fontWeight: 700,
    padding: "4px 10px",
    borderRadius: "6px",
  },
};
