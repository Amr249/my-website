import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

// Fall back to a syntactically valid placeholder so the app can boot without a
// configured database. Queries will fail at runtime (and are caught by callers)
// until a real Neon DATABASE_URL is provided in .env.local.
const databaseUrl =
  process.env.DATABASE_URL || "postgresql://user:pass@localhost:5432/db";

const sql = neon(databaseUrl);

export const db = drizzle(sql, { schema });
export * from "./schema";
