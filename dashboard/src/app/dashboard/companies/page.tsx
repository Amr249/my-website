import { asc } from "drizzle-orm";
import { db, companies } from "@/db";
import { PageShell } from "@/components/data-table-shell";
import { CompaniesClient } from "./companies-client";

export const dynamic = "force-dynamic";

export default async function CompaniesPage() {
  let rows: (typeof companies.$inferSelect)[] = [];
  try {
    rows = await db
      .select()
      .from(companies)
      .orderBy(asc(companies.sortOrder), asc(companies.id));
  } catch {
    rows = [];
  }

  return (
    <PageShell
      title="Companies"
      description="Logos shown in the “Companies I worked with” marquee."
    >
      <CompaniesClient companies={rows} />
    </PageShell>
  );
}
