import { asc } from "drizzle-orm";
import { db, experiences } from "@/db";
import { PageShell } from "@/components/data-table-shell";
import { ExperienceClient } from "./experience-client";

export const dynamic = "force-dynamic";

export default async function ExperiencePage() {
  let rows: (typeof experiences.$inferSelect)[] = [];
  try {
    rows = await db
      .select()
      .from(experiences)
      .orderBy(asc(experiences.sortOrder), asc(experiences.id));
  } catch {
    rows = [];
  }

  return (
    <PageShell
      title="Experience"
      description="Your education & experience timeline."
    >
      <ExperienceClient experiences={rows} />
    </PageShell>
  );
}
