import VizLayoutClient from "@/components/VizLayoutClient";

export default function VizLayout({ children }: { children: React.ReactNode }) {
  return <VizLayoutClient>{children}</VizLayoutClient>;
}
