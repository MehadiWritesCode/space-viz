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
    <html lang="en" className="h-full">
      <body className="h-full m-0 p-0 overflow-hidden bg-[#030305]">
        {children}
      </body>
    </html>
  );
}
