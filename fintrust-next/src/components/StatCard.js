"use client";

export default function StatCard({ icon, label, value, trend, trendUp }) {
  return (
    <div className="card-hover" style={styles.card}>
      <div style={styles.header}>
        <div style={styles.iconWrap}>{icon}</div>
        <span style={{ ...styles.trend, color: trendUp ? "#00ff7f" : "#ff2d55" }}>
          {trendUp ? "↑" : "↓"} {trend}
        </span>
      </div>
      <h2 style={styles.value}>{value}</h2>
      <p style={styles.label}>{label}</p>

      {/* Shimmer line */}
      <div style={styles.shimmer} />
    </div>
  );
}

const styles = {
  card: {
    background: "var(--bg-card)",
    backdropFilter: "blur(24px) saturate(1.2)",
    border: "1px solid var(--border-subtle)",
    padding: "24px 26px",
    borderRadius: "var(--radius-lg)",
    position: "relative",
    overflow: "hidden",
    animation: "fadeInScale 0.5s ease both",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "18px",
  },
  iconWrap: {
    width: "42px",
    height: "42px",
    borderRadius: "12px",
    background: "rgba(255,255,255,0.04)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "22px",
  },
  trend: {
    fontSize: "12px",
    fontWeight: 700,
    padding: "4px 10px",
    borderRadius: "20px",
    background: "rgba(255,255,255,0.04)",
  },
  value: {
    fontSize: "30px",
    margin: "0 0 4px",
    color: "var(--text-primary)",
    fontWeight: 800,
    letterSpacing: "-0.5px",
  },
  label: {
    margin: 0,
    color: "var(--text-muted)",
    fontSize: "12px",
    textTransform: "uppercase",
    letterSpacing: "1.5px",
    fontWeight: 500,
  },
  shimmer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "2px",
    background: "linear-gradient(90deg, transparent, rgba(0,242,255,0.3), transparent)",
    backgroundSize: "200% 100%",
    animation: "shimmer 3s ease-in-out infinite",
  },
};
