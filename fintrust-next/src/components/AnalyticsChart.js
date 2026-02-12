"use client";

import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const data = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
  datasets: [
    {
      label: "Trust Score",
      data: [50, 55, 60, 70, 75, 80, 85],
      borderColor: "#00f2ff",
      backgroundColor: (ctx) => {
        const gradient = ctx.chart.ctx.createLinearGradient(0, 0, 0, 300);
        gradient.addColorStop(0, "rgba(0,242,255,0.15)");
        gradient.addColorStop(1, "rgba(0,242,255,0)");
        return gradient;
      },
      tension: 0.4,
      fill: true,
      borderWidth: 2.5,
      pointRadius: 0,
      pointHoverRadius: 6,
      pointHoverBackgroundColor: "#00f2ff",
      pointHoverBorderColor: "#0a0b1e",
      pointHoverBorderWidth: 3,
    },
    {
      label: "Pool Growth",
      data: [30, 40, 35, 55, 60, 58, 72],
      borderColor: "#ff00cc",
      backgroundColor: (ctx) => {
        const gradient = ctx.chart.ctx.createLinearGradient(0, 0, 0, 300);
        gradient.addColorStop(0, "rgba(255,0,204,0.08)");
        gradient.addColorStop(1, "rgba(255,0,204,0)");
        return gradient;
      },
      tension: 0.4,
      fill: true,
      borderWidth: 2,
      pointRadius: 0,
      pointHoverRadius: 6,
      pointHoverBackgroundColor: "#ff00cc",
      pointHoverBorderColor: "#0a0b1e",
      pointHoverBorderWidth: 3,
      borderDash: [6, 4],
    },
  ],
};

const options = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: {
    mode: "index",
    intersect: false,
  },
  plugins: {
    legend: {
      position: "top",
      align: "end",
      labels: {
        color: "#7a82a6",
        font: { size: 11, weight: 500 },
        padding: 16,
        usePointStyle: true,
        pointStyleWidth: 8,
      },
    },
    tooltip: {
      backgroundColor: "rgba(12,14,36,0.95)",
      titleColor: "#eef0ff",
      bodyColor: "#7a82a6",
      borderColor: "rgba(255,255,255,0.08)",
      borderWidth: 1,
      padding: 12,
      cornerRadius: 10,
      titleFont: { weight: 600 },
      displayColors: true,
      boxPadding: 4,
    },
  },
  scales: {
    x: {
      ticks: { color: "#3a3f5c", font: { size: 11, weight: 500 } },
      grid: { display: false },
      border: { display: false },
    },
    y: {
      ticks: { color: "#3a3f5c", font: { size: 11 }, padding: 8 },
      grid: { color: "rgba(255,255,255,0.03)", drawBorder: false },
      border: { display: false },
    },
  },
};

export default function AnalyticsChart() {
  return (
    <div>
      <div style={styles.header}>
        <h3 style={styles.title}>Analytics Overview</h3>
        <div style={styles.periodSelector}>
          {["7D", "1M", "3M", "1Y"].map((p, i) => (
            <button key={p} style={{
              ...styles.periodBtn,
              ...(i === 1 ? styles.periodBtnActive : {}),
            }}>{p}</button>
          ))}
        </div>
      </div>
      <div style={{ height: "260px", marginTop: "8px" }}>
        <Line data={data} options={options} />
      </div>
    </div>
  );
}

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "4px",
  },
  title: {
    color: "#eef0ff",
    fontSize: "16px",
    fontWeight: 700,
    margin: 0,
  },
  periodSelector: {
    display: "flex",
    gap: "4px",
    background: "rgba(255,255,255,0.03)",
    borderRadius: "10px",
    padding: "3px",
  },
  periodBtn: {
    padding: "5px 12px",
    borderRadius: "8px",
    border: "none",
    background: "transparent",
    color: "#4a5178",
    fontSize: "11px",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.2s",
  },
  periodBtnActive: {
    background: "rgba(0,242,255,0.1)",
    color: "#00f2ff",
  },
};
