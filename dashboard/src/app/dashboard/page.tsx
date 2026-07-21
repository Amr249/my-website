import Link from "next/link";
import { count } from "drizzle-orm";
import { FolderKanban, Briefcase, Building2, ArrowRight } from "lucide-react";
import { db, projects, experiences, companies } from "@/db";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

export const dynamic = "force-dynamic";

async function safeCount(table: typeof projects | typeof experiences | typeof companies) {
  try {
    const [row] = await db.select({ value: count() }).from(table);
    return row?.value ?? 0;
  } catch {
    return null;
  }
}

const stats = [
  {
    key: "projects",
    title: "Projects",
    href: "/dashboard/projects",
    icon: FolderKanban,
  },
  {
    key: "experience",
    title: "Experience",
    href: "/dashboard/experience",
    icon: Briefcase,
  },
  {
    key: "companies",
    title: "Companies",
    href: "/dashboard/companies",
    icon: Building2,
  },
] as const;

export default async function DashboardPage() {
  const [projectCount, experienceCount, companyCount] = await Promise.all([
    safeCount(projects),
    safeCount(experiences),
    safeCount(companies),
  ]);

  const counts: Record<string, number | null> = {
    projects: projectCount,
    experience: experienceCount,
    companies: companyCount,
  };

  const dbError = [projectCount, experienceCount, companyCount].every(
    (c) => c === null
  );

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">
          Welcome back
        </h2>
        <p className="text-sm text-muted-foreground">
          Manage the content that powers your portfolio site.
        </p>
      </div>

      {dbError && (
        <Card className="border-destructive/50">
          <CardHeader>
            <CardTitle className="text-destructive">
              Database not connected
            </CardTitle>
            <CardDescription>
              Add your Neon <code>DATABASE_URL</code> to{" "}
              <code>.env.local</code> and run <code>npm run db:push</code> then{" "}
              <code>npm run db:seed</code>. See the README for details.
            </CardDescription>
          </CardHeader>
        </Card>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((s) => (
          <Card key={s.key}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {s.title}
              </CardTitle>
              <s.icon className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <div className="text-3xl font-bold">
                {counts[s.key] ?? "—"}
              </div>
              <Link
                href={s.href}
                className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
              >
                Manage {s.title.toLowerCase()}
                <ArrowRight className="size-3.5" />
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
