"use client";

import { useMemberContext } from "../../../context/MemberContext";

const typeConfig = {
  loan: { icon: "↗", color: "#ff00cc", bg: "rgba(255,0,204,0.08)" },
  member: { icon: "◆", color: "#7b2ff7", bg: "rgba(123,47,247,0.08)" },
  payment: { icon: "₹", color: "#00ff7f", bg: "rgba(0,255,127,0.08)" },
  alert: { icon: "!", color: "#ff4664", bg: "rgba(255,70,100,0.08)" },
  system: { icon: "⚙", color: "#00f2ff", bg: "rgba(0,242,255,0.08)" },
};

export default function NotificationsPage() {
  const { notifications, unreadCount, markNotificationRead, markAllRead } = useMemberContext();

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Notifications</h1>
          <p style={styles.subtitle}>
            {unreadCount > 0
              ? `${unreadCount} unread notification${unreadCount > 1 ? "s" : ""}`
              : "All caught up!"}
          </p>
        </div>
        {unreadCount > 0 && (
          <button style={styles.markAllBtn} onClick={markAllRead}>
            Mark all as read
          </button>
        )}
      </div>

      {/* List */}
      <div style={styles.list}>
        {notifications.map((n, idx) => {
          const tc = typeConfig[n.type] || typeConfig.system;
          return (
            <div
              key={n.id}
              onClick={() => markNotificationRead(n.id)}
              style={{
                ...styles.card,
                ...(n.read ? {} : styles.cardUnread),
                animation: `fadeIn 0.25s ease ${idx * 0.03}s both`,
                cursor: n.read ? "default" : "pointer",
              }}
            >
              {!n.read && <div style={styles.unreadDot} />}
              <div style={{ ...styles.iconBadge, background: tc.bg, color: tc.color }}>
                {tc.icon}
              </div>
              <div style={{ flex: 1 }}>
                <p style={styles.notifTitle}>{n.title}</p>
                <p style={styles.notifMessage}>{n.message}</p>
              </div>
              <span style={styles.time}>{n.time}</span>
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
  },
  subtitle: {
    color: "#4a5178",
    fontSize: "13px",
    margin: "6px 0 0",
    fontWeight: 500,
  },
  markAllBtn: {
    padding: "9px 18px",
    borderRadius: "10px",
    border: "1px solid rgba(0,242,255,0.12)",
    background: "rgba(0,242,255,0.04)",
    color: "#00f2ff",
    fontSize: "12px",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  card: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    padding: "18px 22px",
    borderRadius: "var(--radius-md, 14px)",
    background: "var(--bg-card, rgba(255,255,255,0.02))",
    border: "1px solid var(--border-subtle, rgba(255,255,255,0.03))",
    transition: "all 0.2s ease",
    position: "relative",
  },
  cardUnread: {
    background: "rgba(0,242,255,0.02)",
    border: "1px solid rgba(0,242,255,0.06)",
  },
  unreadDot: {
    position: "absolute",
    top: "50%",
    left: "8px",
    transform: "translateY(-50%)",
    width: "6px",
    height: "6px",
    borderRadius: "50%",
    background: "#00f2ff",
  },
  iconBadge: {
    width: "40px",
    height: "40px",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "16px",
    fontWeight: 800,
    flexShrink: 0,
  },
  notifTitle: {
    margin: 0,
    fontSize: "13px",
    fontWeight: 700,
    color: "#eef0ff",
  },
  notifMessage: {
    margin: "3px 0 0",
    fontSize: "12px",
    color: "#4a5178",
    fontWeight: 500,
  },
  time: {
    fontSize: "11px",
    color: "#3a3f5c",
    fontWeight: 500,
    flexShrink: 0,
    whiteSpace: "nowrap",
  },
};
