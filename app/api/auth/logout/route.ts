import { NextResponse } from "next/server";
import { destroySession } from "@/lib/server/session";
import { isSameOrigin, jsonError } from "@/lib/server/http";

export const runtime = "nodejs";
export async function POST(request: Request) {
  if (!isSameOrigin(request)) return jsonError("Недопустимый источник запроса.", 403);
  await destroySession();
  return NextResponse.json({ ok: true });
}
