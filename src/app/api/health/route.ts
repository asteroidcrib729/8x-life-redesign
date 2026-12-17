import { connection } from "next/server";
import { prisma } from "@/lib/prisma";

async function probeDatabase() {
  await prisma.$queryRaw`SELECT 1`;
  const [verticals, roles, signals] = await Promise.all([
    prisma.vertical.count(),
    prisma.coreRole.count(),
    prisma.candidateSignal.count(),
  ]);

  return { verticals, roles, signals };
}

export async function GET() {
  await connection();
  try {
    let counts;
    try {
      counts = await probeDatabase();
    } catch {
      // Retry once after a brief pause for serverless Prisma Postgres cold wake-up
      await new Promise((resolve) => setTimeout(resolve, 600));
      counts = await probeDatabase();
    }

    return Response.json({
      ok: true,
      database: "connected",
      counts,
    });
  } catch (error) {
    console.error("Health check failed:", error);
    return Response.json({ ok: false, database: "error" }, { status: 500 });
  }
}
