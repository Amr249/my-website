"use client";

import { usePathname } from "next/navigation";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";

const titles: Record<string, string> = {
  "/dashboard": "Overview",
  "/dashboard/projects": "Projects",
  "/dashboard/experience": "Experience",
  "/dashboard/companies": "Companies",
};

export function DashboardHeader() {
  const pathname = usePathname();
  const title =
    titles[pathname] ??
    Object.entries(titles).find(([key]) =>
      key !== "/dashboard" ? pathname.startsWith(key) : false
    )?.[1] ??
    "Dashboard";

  return (
    <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="mr-2 h-4" />
      <h1 className="text-base font-semibold">{title}</h1>
    </header>
  );
}
