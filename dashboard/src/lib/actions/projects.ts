"use server";

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db, projects } from "@/db";
import { getSession } from "@/lib/auth";

const schema = z.object({
  title: z.string().min(1, "Title is required"),
  category: z.string().optional().default(""),
  description: z.string().optional().default(""),
  imageUrl: z.string().optional().default(""),
  link: z.string().optional().default(""),
  sortOrder: z.coerce.number().int().optional().default(0),
  published: z.boolean().optional().default(true),
});

async function requireAuth() {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");
}

function parse(formData: FormData) {
  return schema.parse({
    title: formData.get("title") ?? "",
    category: formData.get("category") ?? "",
    description: formData.get("description") ?? "",
    imageUrl: formData.get("imageUrl") ?? "",
    link: formData.get("link") ?? "",
    sortOrder: formData.get("sortOrder") ?? 0,
    published: formData.get("published") === "on" ||
      formData.get("published") === "true",
  });
}

export async function createProject(formData: FormData) {
  await requireAuth();
  const data = parse(formData);
  await db.insert(projects).values(data);
  revalidatePath("/dashboard/projects");
  revalidatePath("/dashboard");
}

export async function updateProject(id: number, formData: FormData) {
  await requireAuth();
  const data = parse(formData);
  await db
    .update(projects)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(projects.id, id));
  revalidatePath("/dashboard/projects");
}

export async function deleteProject(id: number) {
  await requireAuth();
  await db.delete(projects).where(eq(projects.id, id));
  revalidatePath("/dashboard/projects");
  revalidatePath("/dashboard");
}
