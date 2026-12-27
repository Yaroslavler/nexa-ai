import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/server/session";
import { jsonError } from "@/lib/server/http";
import { getPool } from "@/lib/server/db";

export const runtime = "nodejs";

// Provider execution is intentionally disabled until provider contracts, data flows and billing are approved.
export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) return jsonError("Требуется авторизация.", 401);
    const result = await getPool().query(
      "SELECT id, capability, status, prompt, estimated_credits, charged_credits, created_at, finished_at FROM generations WHERE user_id = $1 ORDER BY created_at DESC LIMIT 50",
      [user.id],
    );
    return NextResponse.json({ generations: result.rows, executionEnabled: false });
  } catch {
    return jsonError("Не удалось загрузить историю генераций.", 503);
  }
}

export async function POST() {
  return NextResponse.json({
    error: "AI-генерации пока отключены. Сначала подключите проверенного провайдера и настройте обработку данных.",
    code: "PROVIDERS_NOT_CONFIGURED",
  }, { status: 503 });
}
