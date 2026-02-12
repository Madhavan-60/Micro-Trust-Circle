"use client";

const activities = [
  { id: 1, action: "Loan Repaid", user: "Arjun K.", amount: "₹2,000", time: "2 min ago", type: "success", icon: "✓" },
  { id: 2, action: "New Member Joined", user: "Priya S.", amount: null, time: "15 min ago", type: "info", icon: "+" },
  { id: 3, action: "Loan Requested", user: "Ravi M.", amount: "₹5,000", time: "1 hr ago", type: "warning", icon: "↗" },
  { id: 4, action: "Trust Upgraded", user: "Deepa L.", amount: null, time: "3 hrs ago", type: "success", icon: "★" },
  { id: 5, action: "Late Payment", user: "Kiran P.", amount: "₹1,500", time: "5 hrs ago", type: "error", icon: "!" },
];

const typeConfig = {
  success: { color: "#00ff7f", bg: "rgba(0,255,127,0.08)" },
  info: { color: "#00f2ff", bg: "rgba(0,242,255,0.08)" },
  warning: { color: "#ffcc00", bg: "rgba(255,204,0,0.08)" },
  error: { color: "#ff2d55", bg: "rgba(255,45,85,0.08)" },
};

export default function ActivityFeed() {
  return (
    <div>
      <div style={styles.header}>
        <h3 style={styles.title}>Recent Activity</h3>
        <button style={styles.viewAllBtn}>View All →</button>
      </div>
      <div style={styles.list}>
        {activities.map((a, i) => {
          const cfg = typeConfig[a.type];
          return (
            <div
              key={a.id}
              style={{
                ...styles.row,
                animationDelay: `${i * 0.06}s`,
              }}
            >
              <div style={{ ...styles.iconBadge, background: cfg.bg, color: cfg.color }}>
                {a.icon}
              </div>
              <div style={styles.content}>
                <p style={styles.desc}>
                  <span style={{ color: "#eef0ff", fontWeight: 500 }}>{a.action}</span>
                  {" "}
                  <span style={{ color: "#7a82a6" }}>by</span>
                  {" "}
                  <span style={{ color: cfg.color, fontWeight: 600 }}>{a.user}</span>
                </p>
                <p style={styles.time}>{a.time}</p>
              </div>
              {a.amount && (
                <span style={{ ...styles.amount, color: cfg.color }}>{a.amount}</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },
  title: {
    color: "#eef0ff",
    fontSize: "16px",
    fontWeight: 700,
    margin: 0,
  },
  viewAllBtn: {
    background: "transparent",
    border: "none",
    color: "#7a82a6",
    fontSize: "12px",
    cursor: "pointer",
    fontWeight: 500,
    padding: "4px 8px",
    borderRadius: "6px",
    transition: "color 0.2s",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  row: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    padding: "14px 16px",
    borderRadius: "14px",
    background: "rgba(255,255,255,0.02)",
    border: "1px solid rgba(255,255,255,0.03)",
    animation: "slideUp 0.4s ease both",
    transition: "background 0.2s ease",
  },
  iconBadge: {
    width: "36px",
    height: "36px",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "14px",
    fontWeight: 700,
    flexShrink: 0,
  },
  content: { flex: 1, minWidth: 0 },
  desc: {
    margin: 0,
    fontSize: "13px",
    lineHeight: 1.4,
  },
  time: {
    margin: "3px 0 0",
    color: "#3a3f5c",
    fontSize: "11px",
    fontWeight: 500,
  },
  amount: {
    fontWeight: 700,
    fontSize: "14px",
    flexShrink: 0,
    letterSpacing: "-0.3px",
  },
};
