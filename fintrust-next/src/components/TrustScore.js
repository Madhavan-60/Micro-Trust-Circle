"use client";

import { useEffect, useState } from "react";

export default function TrustScore({ score = 0, size = 140 }) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const radius = (size - 16) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = ((100 - animatedScore) / 100) * circumference;
  const color = score >= 70 ? "#00f2ff" : score >= 40 ? "#ffcc00" : "#ff2d55";
  const label = score >= 80 ? "Excellent" : score >= 60 ? "Good" : score >= 40 ? "Fair" : "At Risk";

  useEffect(() => {
    let start = 0;
    const step = Math.max(1, Math.floor(score / 30));
    const timer = setInterval(() => {
      start += step;
      if (start >= score) { start = score; clearInterval(timer); }
      setAnimatedScore(start);
    }, 25);
    return () => clearInterval(timer);
  }, [score]);

  return (
    <div style={{ textAlign: "center" }}>
      <p style={{
        fontSize: "12px",
        textTransform: "uppercase",
        letterSpacing: "2px",
        color: "#7a82a6",
        marginBottom: "16px",
        fontWeight: 600,
      }}>
        Trust Score
      </p>

      <div style={{ position: "relative", width: size, height: size, margin: "0 auto" }}>
        {/* Glow */}
        <div style={{
          position: "absolute",
          inset: "10%",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${color}15, transparent 70%)`,
          filter: "blur(8px)",
        }} />

        <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
          {/* Track */}
          <circle
            cx={size / 2} cy={size / 2} r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="8"
          />
          {/* Progress */}
          <circle
            cx={size / 2} cy={size / 2} r={radius}
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={progress}
            style={{
              transition: "stroke-dashoffset 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
              filter: `drop-shadow(0 0 6px ${color}66)`,
            }}
          />
        </svg>

        {/* Center text */}
        <div style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}>
          <span style={{
            fontSize: size * 0.28,
            fontWeight: 800,
            color,
            lineHeight: 1,
            animation: "countUp 0.6s ease forwards",
          }}>
            {animatedScore}
          </span>
          <span style={{
            fontSize: "11px",
            color: "#7a82a6",
            marginTop: "4px",
            letterSpacing: "0.5px",
          }}>
            / 100
          </span>
        </div>
      </div>

      <div style={{
        marginTop: "14px",
        padding: "5px 16px",
        borderRadius: "20px",
        display: "inline-block",
        background: `${color}12`,
        border: `1px solid ${color}30`,
      }}>
        <span style={{ fontSize: "12px", color, fontWeight: 600 }}>{label}</span>
      </div>
    </div>
  );
}
