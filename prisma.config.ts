import { existsSync } from "node:fs";
import { loadEnvFile } from "node:process";
import { defineConfig } from "prisma/config";

// The Prisma CLI does not read .env by itself. Hosts set the variable directly.
if (existsSync(".env")) loadEnvFile(".env");

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  // Optional here so `prisma generate` also works where no database is set.
  datasource: { url: process.env.DATABASE_URL ?? "" },
});
