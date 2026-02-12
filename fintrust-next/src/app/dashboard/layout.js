import Sidebar from "../../components/Sidebar";
import { MemberProvider } from "../../context/MemberContext";

export default function DashboardLayout({ children }) {
  return (
    <MemberProvider>
      <div style={{ display: "flex", minHeight: "100vh" }}>
        <Sidebar />
        <main style={mainStyle}>
          {/* Ambient background effects */}
          <div style={orbStyle1} />
          <div style={orbStyle2} />
          <div style={{ position: "relative", zIndex: 1 }}>
            {children}
          </div>
        </main>
      </div>
    </MemberProvider>
  );
}

const mainStyle = {
  marginLeft: "260px",
  flex: 1,
  background: "#0a0b1e",
  minHeight: "100vh",
  position: "relative",
  overflow: "hidden",
};

const orbStyle1 = {
  position: "fixed",
  width: "600px",
  height: "600px",
  borderRadius: "50%",
  background: "radial-gradient(circle, rgba(123,47,247,0.06), transparent 70%)",
  top: "-200px",
  right: "-100px",
  pointerEvents: "none",
  animation: "float 20s ease-in-out infinite",
};

const orbStyle2 = {
  position: "fixed",
  width: "500px",
  height: "500px",
  borderRadius: "50%",
  background: "radial-gradient(circle, rgba(0,242,255,0.04), transparent 70%)",
  bottom: "-150px",
  left: "200px",
  pointerEvents: "none",
  animation: "float 25s ease-in-out infinite reverse",
};
