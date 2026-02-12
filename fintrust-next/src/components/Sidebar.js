"use client";

import { usePathname, useRouter } from "next/navigation";

import { useMemberContext } from "../context/MemberContext";
import { useAuth } from "../context/AuthContext";

const allNavItems = [
  { label: "Dashboard", icon: "⚡", path: "/dashboard", roles: ["Admin", "Member"] },
  { label: "Trust Circle", icon: "◎", path: "/dashboard/circle", roles: ["Admin", "Member"] },
  { label: "Transactions", icon: "💸", path: "/dashboard/transactions", roles: ["Admin", "Member"] },
  { label: "Members", icon: "👥", path: "/dashboard/members", roles: ["Admin", "Member"] },
  { label: "Loan Approvals", icon: "✓", path: "/dashboard/loans", roles: ["Admin"] },
  { label: "Admin Panel", icon: "🛡", path: "/dashboard/admin", roles: ["Admin"] },
  { label: "Notifications", icon: "🔔", path: "/dashboard/notifications", hasBadge: true, roles: ["Admin", "Member"] },
  { label: "Settings", icon: "⚙", path: "/dashboard/settings", roles: ["Admin"] },
  { label: "Profile", icon: "👤", path: "/dashboard/profile", roles: ["Admin", "Member"] },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  let unreadCount = 0;
  try {
    const ctx = useMemberContext();
    unreadCount = ctx.unreadCount;
  } catch (e) {}

  let currentUser = null;
  let isAdmin = false;
  let logout = () => router.push("/");
  try {
    const auth = useAuth();
    currentUser = auth.currentUser;
    isAdmin = auth.isAdmin;
    logout = () => { auth.logout(); router.push("/"); };
  } catch (e) {}

  const userRole = currentUser?.role || "Member";
  const navItems = allNavItems.filter(item => item.roles.includes(userRole));

  return (
    <div style={styles.sidebar}>
      {/* Logo */}
      <div style={styles.logo} onClick={() => router.push("/dashboard")}>
        <div style={styles.logoGlyph}>
          <span style={{ fontSize: "20px" }}>◇</span>
        </div>
        <div>
          <span style={styles.logoText}>FINTRUST</span>
          <span style={styles.logoSub}>Trust Circle</span>
        </div>
      </div>

      {/* Navigation */}
      <nav style={styles.nav}>
        <p style={styles.navLabel}>Menu</p>
        {navItems.map((item, i) => {
          const active = pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => router.push(item.path)}
              className="card-hover"
              style={{
                ...styles.navItem,
                ...(active ? styles.navItemActive : {}),
                animationDelay: `${i * 0.05}s`,
              }}
            >
              {active && <div style={styles.activeIndicator} />}
              <span style={{
                ...styles.navIcon,
                ...(active ? { transform: "scale(1.1)" } : {}),
              }}>{item.icon}</span>
              <span style={{
                fontWeight: active ? 600 : 400,
                fontSize: "13px",
                flex: 1,
              }}>{item.label}</span>
              {item.hasBadge && unreadCount > 0 && (
                <span style={styles.navBadge}>{unreadCount}</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Quick Stats */}
      <div style={styles.quickStats}>
        <p style={styles.navLabel}>Quick Stats</p>
        <div style={styles.miniStat}>
          <span style={{ color: "#00ff7f", fontSize: "13px" }}>● Pool Health</span>
          <div style={styles.miniBar}>
            <div style={{ ...styles.miniBarFill, width: "85%" }} />
          </div>
        </div>
        <div style={styles.miniStat}>
          <span style={{ color: "#ffcc00", fontSize: "13px" }}>● Trust Level</span>
          <div style={styles.miniBar}>
            <div style={{ ...styles.miniBarFill, width: "92%", background: "linear-gradient(90deg, #ffcc00, #ff8800)" }} />
          </div>
        </div>
      </div>

      {/* User section */}
      <div style={styles.bottomSection}>
        <div style={styles.userCard}>
          <div style={styles.avatar}>
            <span>{currentUser?.avatar || "U"}</span>
            <div style={styles.onlineDot} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={styles.userName}>{currentUser?.name || "User"}</p>
            <p style={styles.userRole}>{isAdmin ? "Circle Admin" : "Member"}</p>
          </div>
        </div>
        <button
          style={styles.logoutBtn}
          onClick={logout}
          className="card-hover"
        >
          ← Sign Out
        </button>
      </div>
    </div>
  );
}

const styles = {
  sidebar: {
    width: "260px",
    minHeight: "100vh",
    background: "linear-gradient(180deg, rgba(8,10,28,0.98), rgba(12,14,36,0.98))",
    backdropFilter: "blur(30px) saturate(1.5)",
    borderRight: "1px solid rgba(255,255,255,0.04)",
    display: "flex",
    flexDirection: "column",
    padding: "28px 16px",
    position: "fixed",
    top: 0,
    left: 0,
    zIndex: 100,
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "6px 12px",
    marginBottom: "36px",
    cursor: "pointer",
  },
  logoGlyph: {
    width: "38px",
    height: "38px",
    borderRadius: "12px",
    background: "linear-gradient(135deg, #ff00cc22, #00f2ff22)",
    border: "1px solid rgba(0,242,255,0.15)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#00f2ff",
  },
  logoText: {
    fontSize: "17px",
    fontWeight: 800,
    color: "#eef0ff",
    letterSpacing: "2px",
    display: "block",
    lineHeight: 1.2,
  },
  logoSub: {
    fontSize: "10px",
    color: "#4a5178",
    letterSpacing: "1.5px",
    textTransform: "uppercase",
    fontWeight: 500,
    display: "block",
  },
  nav: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    flex: 1,
  },
  navLabel: {
    fontSize: "10px",
    textTransform: "uppercase",
    letterSpacing: "2px",
    color: "#3a3f5c",
    fontWeight: 600,
    padding: "0 14px",
    margin: "0 0 10px",
  },
  navItem: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "11px 14px",
    borderRadius: "12px",
    border: "1px solid transparent",
    background: "transparent",
    color: "#6b7194",
    fontSize: "14px",
    cursor: "pointer",
    textAlign: "left",
    width: "100%",
    position: "relative",
    transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
    animation: "slideInLeft 0.3s ease both",
  },
  navItemActive: {
    background: "rgba(0,242,255,0.06)",
    color: "#00f2ff",
    border: "1px solid rgba(0,242,255,0.12)",
  },
  activeIndicator: {
    position: "absolute",
    left: "-16px",
    top: "50%",
    transform: "translateY(-50%)",
    width: "3px",
    height: "20px",
    borderRadius: "0 4px 4px 0",
    background: "linear-gradient(180deg, #00f2ff, #7b2ff7)",
  },
  navIcon: {
    fontSize: "18px",
    transition: "transform 0.2s ease",
  },
  quickStats: {
    padding: "0 4px",
    marginBottom: "20px",
  },
  miniStat: {
    marginBottom: "12px",
  },
  miniBar: {
    height: "3px",
    borderRadius: "10px",
    background: "rgba(255,255,255,0.06)",
    marginTop: "6px",
    overflow: "hidden",
  },
  miniBarFill: {
    height: "100%",
    borderRadius: "10px",
    background: "linear-gradient(90deg, #00ff7f, #00f2ff)",
    transition: "width 1s ease",
  },
  bottomSection: {
    borderTop: "1px solid rgba(255,255,255,0.04)",
    paddingTop: "16px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  userCard: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "8px 10px",
    borderRadius: "12px",
    background: "rgba(255,255,255,0.02)",
  },
  avatar: {
    width: "36px",
    height: "36px",
    borderRadius: "10px",
    background: "linear-gradient(135deg, #ff00cc, #7b2ff7)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontWeight: 700,
    fontSize: "14px",
    position: "relative",
  },
  onlineDot: {
    position: "absolute",
    bottom: "-2px",
    right: "-2px",
    width: "10px",
    height: "10px",
    borderRadius: "50%",
    background: "#00ff7f",
    border: "2px solid #0a0b1e",
  },
  userName: {
    color: "#eef0ff",
    fontSize: "13px",
    fontWeight: 600,
    margin: 0,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  userRole: { color: "#4a5178", fontSize: "11px", margin: 0, fontWeight: 500 },
  logoutBtn: {
    padding: "9px 14px",
    borderRadius: "10px",
    border: "1px solid rgba(255,255,255,0.04)",
    background: "rgba(255,255,255,0.02)",
    color: "#6b7194",
    cursor: "pointer",
    fontSize: "13px",
    textAlign: "left",
    fontWeight: 500,
    transition: "all 0.2s ease",
  },
  navBadge: {
    background: "#ff2d55",
    color: "#fff",
    fontSize: "9px",
    fontWeight: 800,
    padding: "2px 6px",
    borderRadius: "6px",
    minWidth: "16px",
    textAlign: "center",
    lineHeight: "14px",
  },
};
