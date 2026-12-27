import { NextResponse } from "next/server";
import { z } from "zod";
import { getPool } from "@/lib/server/db";
import { getCurrentUser } from "@/lib/server/session";
import { isSameOrigin, jsonError } from "@/lib/server/http";

export const runtime = "nodejs";
const createSchema = z.object({ title: z.string().trim().min(1).max(120), description: z.string().trim().max(2000).optional() });

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) return jsonError("Требуется авторизация.", 401);
    const result = await getPool().query(
      "SELECT id, title, description, is_archived, created_at, updated_at FROM projects WHERE user_id = $1 AND is_archived = false ORDER BY updated_at DESC LIMIT 100",
      [user.id],
    );
    return NextResponse.json({ projects: result.rows });
  } catch (error) {
    console.error("Project list failed", error);
    return jsonError("Не удалось загрузить проекты.", 503);
  }
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return jsonError("Недопустимый источник запроса.", 403);
  let body: unknown;
  try { body = await request.json(); } catch { return jsonError("Некорректный JSON."); }
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) return jsonError("Проверьте название и описание проекта.");
  try {
    const user = await getCurrentUser();
    if (!user) return jsonError("Требуется авторизация.", 401);
    const result = await getPool().query(
      "INSERT INTO projects (user_id, title, description) VALUES ($1, $2, $3) RETURNING id, title, description, is_archived, created_at, updated_at",
      [user.id, parsed.data.title, parsed.data.description ?? null],
    );
    return NextResponse.json({ project: result.rows[0] }, { status: 201 });
  } catch (error) {
    console.error("Project creation failed", error);
    return jsonError("Не удалось создать проект.", 503);
  }
}
