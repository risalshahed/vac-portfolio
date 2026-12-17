// Server-only: never import from a "use client" file.
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "@/lib/generated/prisma/client";

// Dev hot reloads re-run this module, so the client is kept on globalThis to
// avoid opening a new connection pool each time.
const globalForDb = globalThis as typeof globalThis & { db?: PrismaClient };

/**
 * Returns the shared database client. It is created on first use, so pages
 * still build when DATABASE_URL is not set.
 */
export const getDb = (): PrismaClient => {
  if (globalForDb.db) return globalForDb.db;

  const url = process.env.DATABASE_URL?.trim();
  if (!url) throw new Error("[db] Missing env: DATABASE_URL.");

  globalForDb.db = new PrismaClient({ adapter: new PrismaMariaDb(url) });
  return globalForDb.db;
};
