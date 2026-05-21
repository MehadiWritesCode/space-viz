import { notFound } from "next/navigation";
import { PROJECTS } from "@/data/projects";
import DetailPanel from "@/components/DetailPannel";
import VizFrame from "@/components/VizFrame";

export default async function VizPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.id === slug);
  if (!project) notFound();

  return (
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        minWidth: 0,
        minHeight: 0,
      }}
    >
      <DetailPanel project={project} />
      {project.status === "live" ? (
        <VizFrame src={`/${project.id}/index.html`} title={project.title} />
      ) : (
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <p style={{ color: "rgba(255,255,255,0.2)", fontSize: 14 }}>
            Coming Soon
          </p>
        </div>
      )}
    </div>
  );
}
