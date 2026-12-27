import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/server/session";
import { jsonError } from "@/lib/server/http";

export const runtime = "nodejs";
export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) return jsonError("Требуется авторизация.", 401);
    return NextResponse.json({ user });
  } catch {
    return jsonError("Сервис авторизации временно недоступен.", 503);
  }
}
