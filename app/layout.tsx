import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Space Viz",
  description:
    "Interactive astrophysics visualizations — Kerr Black Hole, Solar System, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" style={{ height: "100%" }}>
      <body
        style={{
          height: "100%",
          margin: 0,
          padding: 0,
          overflow: "hidden",
          background: "#030305",
        }}
      >
        {children}
      </body>
    </html>
  );
}
