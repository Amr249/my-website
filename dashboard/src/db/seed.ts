import { config } from "dotenv";
config({ path: ".env.local" });

import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { db } from "./index";
import { users, projects, experiences, companies } from "./schema";

async function seed() {
  const email = (process.env.ADMIN_EMAIL ?? "admin@example.com")
    .trim()
    .toLowerCase();
  const password = process.env.ADMIN_PASSWORD ?? "changeme123";
  const name = process.env.ADMIN_NAME ?? "Amro Gamar Aldwlah";

  // --- Admin user ---
  const existing = await db.query.users.findFirst({
    where: eq(users.email, email),
  });

  const passwordHash = await bcrypt.hash(password, 10);

  if (existing) {
    await db
      .update(users)
      .set({ passwordHash, name })
      .where(eq(users.id, existing.id));
    console.log(`Updated admin user: ${email}`);
  } else {
    await db.insert(users).values({ email, passwordHash, name });
    console.log(`Created admin user: ${email}`);
  }

  // --- Companies (from assets/logos) ---
  const companyCount = await db.select().from(companies);
  if (companyCount.length === 0) {
    await db.insert(companies).values(
      Array.from({ length: 9 }, (_, i) => ({
        name: `Company ${i + 1}`,
        logoUrl: `/assets/logos/${i + 1}.png`,
        sortOrder: i,
      }))
    );
    console.log("Seeded 9 companies");
  }

  // --- Experience timeline ---
  const expCount = await db.select().from(experiences);
  if (expCount.length === 0) {
    await db.insert(experiences).values([
      {
        company: "Mahsumah Business Solutions",
        role: "Software Engineer · Riyadh, Saudi Arabia (Remote)",
        dateRange: "2026 – Present",
        description:
          "Building client-facing websites and internal business systems, including CRM and ERP platforms end to end: database design, backend APIs, cloud deployment, and frontend. Working directly with business stakeholders to turn real requirements into production software.",
        sortOrder: 0,
      },
      {
        company: "Skylet Agency",
        role: "AI Engineer · Cairo, Egypt (Hybrid)",
        dateRange: "2025 – 2026",
        description:
          "Built and deployed AI-powered SaaS products from concept to launch, integrating LLMs and automation pipelines into production applications, covering model integration, backend APIs, frontend, and deployment.",
        sortOrder: 1,
      },
      {
        company: "OnePixle Agency",
        role: "Full-Stack Developer · Makkah, Saudi Arabia (Remote)",
        dateRange: "2025",
        description:
          "Customized themes with Elementor, PHP, and custom CSS/JS, and led performance optimization for speed and Core Web Vitals. Integrated WooCommerce and payment gateways, and handled deployment, DNS, SSL, and hosting.",
        sortOrder: 2,
      },
      {
        company: "Cellula Technologies",
        role: "Machine Learning Engineer Intern · Remote",
        dateRange: "Feb 2025 – Mar 2025",
        description:
          "Worked on two ML projects: EDA, feature engineering, and model development/fine-tuning with TensorFlow/PyTorch. Optimized performance through hyperparameter tuning, and deployed models with Flask/Docker.",
        sortOrder: 3,
      },
    ]);
    console.log("Seeded experience timeline");
  }

  // --- Sample projects ---
  const projCount = await db.select().from(projects);
  if (projCount.length === 0) {
    await db.insert(projects).values([
      {
        title: "Sample Project One",
        category: "Web App",
        description: "Replace with a real project.",
        imageUrl: "/assets/images/project-1.jpg",
        sortOrder: 0,
      },
      {
        title: "Sample Project Two",
        category: "AI / ML",
        description: "Replace with a real project.",
        imageUrl: "/assets/images/project-2.jpg",
        sortOrder: 1,
      },
    ]);
    console.log("Seeded sample projects");
  }

  console.log("\nDone. You can now sign in with:");
  console.log(`  Email:    ${email}`);
  console.log(`  Password: ${password}`);
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
