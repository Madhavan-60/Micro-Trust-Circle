"use client";

export default function QuantumBadge({ size = "default", showDetails = false }) {
  const isSmall = size === "small";

  return (
    <div style={{
      display: "inline-flex", alignItems: "center", gap: isSmall ? "6px" : "10px",
      padding: isSmall ? "4px 10px" : "8px 16px",
      borderRadius: isSmall ? "8px" : "12px",
      background: "linear-gradient(135deg, rgba(0,255,127,0.06), rgba(0,242,255,0.04))",
      border: "1px solid rgba(0,255,127,0.12)",
      position: "relative", overflow: "hidden",
    }}>
      {/* Shimmer */}
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(90deg, transparent 0%, rgba(0,255,127,0.04) 50%, transparent 100%)",
        animation: "quantumShimmer 3s ease-in-out infinite",
      }} />

      {/* Shield icon */}
      <svg width={isSmall ? "12" : "16"} height={isSmall ? "12" : "16"} viewBox="0 0 24 24" fill="none" stroke="#00ff7f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, position: "relative", zIndex: 1 }}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>

      <div style={{ position: "relative", zIndex: 1 }}>
        <span style={{
          fontSize: isSmall ? "10px" : "12px",
          fontWeight: 700,
          color: "#00ff7f",
          letterSpacing: isSmall ? "0.5px" : "1px",
          textTransform: "uppercase",
        }}>
          Quantum-Resistant
        </span>
        {showDetails && (
          <span style={{
            display: "block",
            fontSize: "10px",
            color: "#4a5178",
            marginTop: "2px",
          }}>
            CRYSTALS-Dilithium2
          </span>
        )}
      </div>

      <style jsx>{`
        @keyframes quantumShimmer {
          0%, 100% { transform: translateX(-100%); }
          50% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
}
