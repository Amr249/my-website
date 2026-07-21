"use server";

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db, experiences } from "@/db";
import { getSession } from "@/lib/auth";

const schema = z.object({
  company: z.string().min(1, "Company is required"),
  role: z.string().optional().default(""),
  dateRange: z.string().optional().default(""),
  description: z.string().optional().default(""),
  sortOrder: z.coerce.number().int().optional().default(0),
});

async function requireAuth() {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");
}

function parse(formData: FormData) {
  return schema.parse({
    company: formData.get("company") ?? "",
    role: formData.get("role") ?? "",
    dateRange: formData.get("dateRange") ?? "",
    description: formData.get("description") ?? "",
    sortOrder: formData.get("sortOrder") ?? 0,
  });
}

export async function createExperience(formData: FormData) {
  await requireAuth();
  const data = parse(formData);
  await db.insert(experiences).values(data);
  revalidatePath("/dashboard/experience");
  revalidatePath("/dashboard");
}

export async function updateExperience(id: number, formData: FormData) {
  await requireAuth();
  const data = parse(formData);
  await db
    .update(experiences)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(experiences.id, id));
  revalidatePath("/dashboard/experience");
}

export async function deleteExperience(id: number) {
  await requireAuth();
  await db.delete(experiences).where(eq(experiences.id, id));
  revalidatePath("/dashboard/experience");
  revalidatePath("/dashboard");
}
