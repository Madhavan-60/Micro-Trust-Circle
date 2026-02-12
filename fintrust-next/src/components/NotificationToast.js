"use client";

import { useState, useEffect } from "react";

export default function NotificationToast({ message, type = "info", onClose }) {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setExiting(true);
      setTimeout(() => { setVisible(false); onClose?.(); }, 300);
    }, 3500);
    return () => clearTimeout(timer);
  }, [onClose]);

  if (!visible) return null;

  const cfg = {
    success: { bg: "rgba(0,255,127,0.08)", border: "rgba(0,255,127,0.2)", color: "#00ff7f", icon: "✓" },
    error: { bg: "rgba(255,45,85,0.08)", border: "rgba(255,45,85,0.2)", color: "#ff2d55", icon: "✕" },
    info: { bg: "rgba(0,242,255,0.08)", border: "rgba(0,242,255,0.2)", color: "#00f2ff", icon: "i" },
    warning: { bg: "rgba(255,204,0,0.08)", border: "rgba(255,204,0,0.2)", color: "#ffcc00", icon: "!" },
  }[type] || { bg: "rgba(0,242,255,0.08)", border: "rgba(0,242,255,0.2)", color: "#00f2ff", icon: "i" };

  return (
    <div style={{
      position: "fixed",
      top: "24px",
      right: "24px",
      background: "rgba(12,14,36,0.95)",
      backdropFilter: "blur(24px)",
      border: `1px solid ${cfg.border}`,
      borderRadius: "var(--radius-md)",
      padding: "14px 20px",
      color: "#eef0ff",
      display: "flex",
      alignItems: "center",
      gap: "12px",
      zIndex: 2000,
      animation: exiting ? "slideIn 0.3s ease reverse forwards" : "slideIn 0.3s ease",
      minWidth: "300px",
      maxWidth: "420px",
      boxShadow: `0 12px 40px rgba(0,0,0,0.4), 0 0 0 1px ${cfg.border}`,
    }}>
      <div style={{
        width: "30px",
        height: "30px",
        borderRadius: "8px",
        background: cfg.bg,
        color: cfg.color,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "13px",
        fontWeight: 800,
        flexShrink: 0,
      }}>{cfg.icon}</div>
      <span style={{ flex: 1, fontSize: "13px", fontWeight: 500, lineHeight: 1.4 }}>{message}</span>
      <button
        onClick={() => { setExiting(true); setTimeout(() => { setVisible(false); onClose?.(); }, 200); }}
        style={{
          background: "rgba(255,255,255,0.04)",
          border: "none",
          color: "#4a5178",
          cursor: "pointer",
          fontSize: "14px",
          width: "26px",
          height: "26px",
          borderRadius: "6px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >✕</button>
    </div>
  );
}
