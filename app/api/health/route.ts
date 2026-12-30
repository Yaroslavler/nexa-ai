import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    app: "STALLCRUZ",
    service: "stallcruz-web",
    mode: process.env.APP_ENV ?? "development",
    integrations: { ai: false, payments: false },
    databaseConfigured: Boolean(process.env.DATABASE_URL),
  }, {
    headers: { "Cache-Control": "no-store" },
  });
}
