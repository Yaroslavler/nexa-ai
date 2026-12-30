import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/server/session";
import { getPool } from "@/lib/server/db";
import { isSameOrigin, jsonError } from "@/lib/server/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const schema = z.object({
  brandName: z.string().trim().max(120),
  niche: z.string().trim().max(180),
  audience: z.string().trim().max(500),
  tone: z.string().trim().max(500),
  notes: z.string().trim().max(3000),
});

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) return jsonError("Требуется авторизация.", 401);
    const result = await getPool().query(
      "SELECT brand_name, niche, audience, tone, notes, updated_at FROM brand_profiles WHERE user_id = $1 LIMIT 1",
      [user.id],
    );
    const row = result.rows[0];
    return NextResponse.json({ profile: row ? {
      brandName: row.brand_name, niche: row.niche, audience: row.audience,
      tone: row.tone, notes: row.notes, updatedAt: row.updated_at,
    } : { brandName: "", niche: "", audience: "", tone: "", notes: "" } });
  } catch {
    return jsonError("Не удалось загрузить настройки бренда.", 503);
  }
}

export async function PUT(request: Request) {
  if (!isSameOrigin(request)) return jsonError("Недопустимый источник запроса.", 403);
  let body: unknown;
  try { body = await request.json(); } catch { return jsonError("Некорректный JSON."); }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return jsonError("Проверьте поля профиля бренда.");
  try {
    const user = await getCurrentUser();
    if (!user) return jsonError("Требуется авторизация.", 401);
    const p = parsed.data;
    const result = await getPool().query(
      `INSERT INTO brand_profiles (user_id, brand_name, niche, audience, tone, notes)
       VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (user_id) DO UPDATE SET brand_name = EXCLUDED.brand_name,
         niche = EXCLUDED.niche, audience = EXCLUDED.audience, tone = EXCLUDED.tone,
         notes = EXCLUDED.notes, updated_at = now()
       RETURNING brand_name, niche, audience, tone, notes, updated_at`,
      [user.id, p.brandName, p.niche, p.audience, p.tone, p.notes],
    );
    const row = result.rows[0];
    return NextResponse.json({ profile: {
      brandName: row.brand_name, niche: row.niche, audience: row.audience,
      tone: row.tone, notes: row.notes, updatedAt: row.updated_at,
    } });
  } catch {
    return jsonError("Не удалось сохранить настройки бренда.", 503);
  }
}
