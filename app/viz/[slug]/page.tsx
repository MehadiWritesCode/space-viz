/*
 * space-viz - An interactive astrophysics visualization
 * Copyright (C) 2026 Md. Mehadi Hasan
 *
 * SPDX-License-Identifier: AGPL-3.0-only
 *
 * Licensed under the GNU AGPL-3.0-only, with additional terms under
 * Section 7 of the AGPL-3.0. See LICENSE and NOTICE for details.
 *
 * Original Author: Md. Mehadi Hasan
 */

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
    <div className="flex w-full h-full overflow-hidden min-w-0 min-h-0">
      <DetailPanel project={project} />
      {project.status === "live" ? (
        <VizFrame src={`/${project.id}/index.html`} title={project.title} />
      ) : (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-sm text-white/20">Coming Soon</p>
        </div>
      )}
    </div>
  );
}
