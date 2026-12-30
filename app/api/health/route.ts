import { NextResponse } from "next/server";
import { getPool } from "@/lib/server/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  let databaseConnection: "connected" | "unavailable" | "not_configured" = "not_configured";

  if (process.env.DATABASE_URL) {
    try {
      await getPool().query("SELECT 1");
      databaseConnection = "connected";
    } catch {
      databaseConnection = "unavailable";
    }
  }

  return NextResponse.json({
    status: "ok",
    checkedAt: new Date().toISOString(),
    app: "STALLCRUZ",
    service: "stallcruz-web",
    mode: process.env.APP_ENV ?? "development",
    integrations: { ai: false, payments: false },
    database: {
      configured: Boolean(process.env.DATABASE_URL),
      connection: databaseConnection,
    },
  }, {
    headers: { "Cache-Control": "no-store" },
  });
}
