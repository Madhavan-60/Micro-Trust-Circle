import "./globals.css";
import { AuthProvider } from "../context/AuthContext";

export const metadata = {
  title: "FINTRUST — Micro Trust Circles",
  description: "Peer-to-peer micro-lending powered by community trust",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}