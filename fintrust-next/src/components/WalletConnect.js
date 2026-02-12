"use client";

import { useState } from "react";

export default function WalletConnect() {
  const [status, setStatus] = useState("disconnected"); // disconnected | connecting | connected
  const [address, setAddress] = useState("");
  const [balance, setBalance] = useState(null);

  const connectWallet = () => {
    setStatus("connecting");
    setTimeout(() => {
      const addr = "0x" + Array.from({ length: 40 }, () => "0123456789abcdef"[Math.floor(Math.random() * 16)]).join("");
      setAddress(addr);
      setBalance((Math.random() * 2 + 0.01).toFixed(4));
      setStatus("connected");
    }, 1800);
  };

  const disconnect = () => {
    setStatus("disconnected");
    setAddress("");
    setBalance(null);
  };

  return (
    <div style={st.container}>
      {status === "disconnected" && (
        <div style={{ animation: "fadeIn 0.3s ease" }}>
          <div style={st.iconWrap}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7b2ff7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="6" width="20" height="12" rx="2" /><path d="M22 10H2" /><path d="M6 14h4" />
            </svg>
          </div>
          <p style={st.label}>Connect Wallet</p>
          <p style={st.sub}>Link your Polygon-compatible wallet to interact with the blockchain pool.</p>
          <button onClick={connectWallet} style={st.connectBtn}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 6 }}>
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
            </svg>
            Connect MetaMask
          </button>
          <p style={st.note}>Polygon Mumbai Testnet</p>
        </div>
      )}

      {status === "connecting" && (
        <div style={{ textAlign: "center", padding: "20px 0", animation: "fadeIn 0.3s ease" }}>
          <div style={st.spinner}>
            <div style={st.spinnerDot} />
          </div>
          <p style={{ fontSize: "13px", fontWeight: 600, color: "#eef0ff", margin: "12px 0 4px" }}>Connecting...</p>
          <p style={{ fontSize: "11px", color: "#4a5178", margin: 0 }}>Confirm in MetaMask</p>
        </div>
      )}

      {status === "connected" && (
        <div style={{ animation: "fadeIn 0.3s ease" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "14px" }}>
            <div style={st.dot} />
            <span style={{ fontSize: "12px", fontWeight: 700, color: "#00ff7f", textTransform: "uppercase", letterSpacing: "1px" }}>Connected</span>
          </div>

          <div style={st.addrRow}>
            <span style={st.addrLabel}>Address</span>
            <span style={st.addrValue}>{address.slice(0, 6)}...{address.slice(-4)}</span>
          </div>

          <div style={st.addrRow}>
            <span style={st.addrLabel}>Balance</span>
            <span style={{ ...st.addrValue, color: "#00f2ff" }}>{balance} MATIC</span>
          </div>

          <div style={st.addrRow}>
            <span style={st.addrLabel}>Network</span>
            <span style={{ ...st.addrValue, color: "#7b2ff7" }}>Polygon Mumbai</span>
          </div>

          <button onClick={disconnect} style={st.disconnectBtn}>Disconnect</button>
        </div>
      )}
    </div>
  );
}

const st = {
  container: { background: "var(--bg-card)", backdropFilter: "blur(24px)", border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-lg)", padding: "24px" },
  iconWrap: { width: "48px", height: "48px", borderRadius: "14px", background: "rgba(123,47,247,0.08)", border: "1px solid rgba(123,47,247,0.12)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "14px" },
  label: { fontSize: "15px", fontWeight: 700, color: "#eef0ff", margin: "0 0 6px" },
  sub: { fontSize: "12px", color: "#4a5178", margin: "0 0 18px", lineHeight: 1.5 },
  connectBtn: { width: "100%", padding: "12px", borderRadius: "12px", border: "none", background: "linear-gradient(135deg, #7b2ff7, #5a1fd6)", color: "#fff", fontSize: "13px", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" },
  note: { fontSize: "10px", color: "#3a3f5c", margin: "10px 0 0", textAlign: "center" },
  spinner: { width: "36px", height: "36px", borderRadius: "50%", border: "2px solid rgba(123,47,247,0.15)", borderTopColor: "#7b2ff7", margin: "0 auto", animation: "spin 0.8s linear infinite", position: "relative" },
  spinnerDot: { width: "6px", height: "6px", borderRadius: "50%", background: "#7b2ff7", position: "absolute", top: "-3px", left: "50%", transform: "translateX(-50%)" },
  dot: { width: "8px", height: "8px", borderRadius: "50%", background: "#00ff7f", boxShadow: "0 0 8px rgba(0,255,127,0.5)", animation: "pulse 2s ease-in-out infinite" },
  addrRow: { display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,0.03)" },
  addrLabel: { fontSize: "12px", color: "#4a5178", fontWeight: 500 },
  addrValue: { fontSize: "12px", color: "#eef0ff", fontWeight: 600, fontFamily: "monospace" },
  disconnectBtn: { width: "100%", marginTop: "16px", padding: "10px", borderRadius: "10px", border: "1px solid rgba(255,70,100,0.15)", background: "rgba(255,70,100,0.06)", color: "#ff4664", fontSize: "12px", fontWeight: 600, cursor: "pointer" },
};
