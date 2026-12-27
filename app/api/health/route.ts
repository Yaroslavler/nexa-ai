import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    app: "NEXA AI",
    mode: process.env.APP_ENV ?? "development",
    integrations: { ai: false, payments: false, database: false }
  });
}