import { asc } from "drizzle-orm";
import { db, projects } from "@/db";
import { PageShell } from "@/components/data-table-shell";
import { ProjectsClient } from "./projects-client";

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  let rows: (typeof projects.$inferSelect)[] = [];
  try {
    rows = await db
      .select()
      .from(projects)
      .orderBy(asc(projects.sortOrder), asc(projects.id));
  } catch {
    rows = [];
  }

  return (
    <PageShell
      title="Projects"
      description="The projects showcased on your portfolio."
    >
      <ProjectsClient projects={rows} />
    </PageShell>
  );
}
