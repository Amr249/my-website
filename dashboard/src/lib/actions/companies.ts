"use server";

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db, companies } from "@/db";
import { getSession } from "@/lib/auth";

const schema = z.object({
  name: z.string().min(1, "Name is required"),
  logoUrl: z.string().optional().default(""),
  website: z.string().optional().default(""),
  sortOrder: z.coerce.number().int().optional().default(0),
});

async function requireAuth() {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");
}

function parse(formData: FormData) {
  return schema.parse({
    name: formData.get("name") ?? "",
    logoUrl: formData.get("logoUrl") ?? "",
    website: formData.get("website") ?? "",
    sortOrder: formData.get("sortOrder") ?? 0,
  });
}

export async function createCompany(formData: FormData) {
  await requireAuth();
  const data = parse(formData);
  await db.insert(companies).values(data);
  revalidatePath("/dashboard/companies");
  revalidatePath("/dashboard");
}

export async function updateCompany(id: number, formData: FormData) {
  await requireAuth();
  const data = parse(formData);
  await db.update(companies).set(data).where(eq(companies.id, id));
  revalidatePath("/dashboard/companies");
}

export async function deleteCompany(id: number) {
  await requireAuth();
  await db.delete(companies).where(eq(companies.id, id));
  revalidatePath("/dashboard/companies");
  revalidatePath("/dashboard");
}
