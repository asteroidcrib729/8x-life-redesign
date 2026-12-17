import { PrismaClient } from "@/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import { attachDatabasePool } from "@vercel/functions";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
  pgPool: Pool | undefined;
};

function normalizeConnectionString(rawUrl: string, isLocal: boolean) {
  if (isLocal) {
    return rawUrl;
  }

  try {
    const parsed = new URL(rawUrl);
    const sslMode = parsed.searchParams.get("sslmode");
    const hasCompat = parsed.searchParams.has("uselibpqcompat");
    if (
      !hasCompat &&
      (!sslMode || ["prefer", "require", "verify-ca"].includes(sslMode))
    ) {
      parsed.searchParams.set("sslmode", "verify-full");
      return parsed.toString();
    }
  } catch {
    // Keep original string if URL parsing cannot normalize query parameters
  }

  return rawUrl;
}

function createPrismaClient() {
  const rawConnectionString = process.env.DATABASE_URL_POOLED ?? process.env.DATABASE_URL;

  if (!rawConnectionString) {
    throw new Error("Missing DATABASE_URL or DATABASE_URL_POOLED environment variable.");
  }

  const isLocal =
    rawConnectionString.includes("localhost") ||
    rawConnectionString.includes("127.0.0.1");
  const connectionString = normalizeConnectionString(rawConnectionString, isLocal);

  const pool =
    globalForPrisma.pgPool ??
    new Pool({
      connectionString,
      max: isLocal ? 1 : 3,
      idleTimeoutMillis: 5000,
      connectionTimeoutMillis: 10000,
    });

  if (process.env.VERCEL === "1") {
    attachDatabasePool(pool);
  }

  if (process.env.NODE_ENV !== "production") {
    globalForPrisma.pgPool = pool;
  }

  const adapter = new PrismaPg(pool);
  return new PrismaClient({ adapter });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
