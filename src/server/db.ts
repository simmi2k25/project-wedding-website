import "server-only";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";
import { serverEnv } from "./env";

/**
 * One Prisma client per server process. In development, hot reload would
 * otherwise open a new pool on every edit, so the client is kept on globalThis.
 */
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function createClient() {
  const adapter = new PrismaPg({
    connectionString: serverEnv.DATABASE_URL,
    max: serverEnv.DATABASE_POOL_MAX,
  });
  return new PrismaClient({
    adapter,
    // A capped local pool queues work, so transactions may wait for the one
    // connection. Production (uncapped) keeps Prisma's defaults.
    ...(serverEnv.DATABASE_POOL_MAX ? { transactionOptions: { maxWait: 15_000 } } : {}),
  });
}

export const db = globalForPrisma.prisma ?? createClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
