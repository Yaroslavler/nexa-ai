import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { getPool } from "@/lib/server/db";
import { createSession } from "@/lib/server/session";
import { isSameOrigin, jsonError } from "@/lib/server/http";

export const runtime = "nodejs";
const schema = z.object({ email: z.string().trim().email().max(254), password: z.string().min(1).max(128) });

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return jsonError("Недопустимый источник запроса.", 403);
  let body: unknown;
  try { body = await request.json(); } catch { return jsonError("Некорректный JSON."); }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return jsonError("Неверный email или пароль.", 401);
  try {
    const result = await getPool().query(
      "SELECT id, email, display_name, password_hash FROM users WHERE lower(email) = $1 AND status = 'active' AND deleted_at IS NULL AND password_hash IS NOT NULL LIMIT 1",
      [parsed.data.email.toLowerCase()],
    );
    const user = result.rows[0];
    if (!user || !await bcrypt.compare(parsed.data.password, user.password_hash)) return jsonError("Неверный email или пароль.", 401);
    await createSession(user.id);
    return NextResponse.json({ user: { id: user.id, email: user.email, display_name: user.display_name } });
  } catch (error) {
    console.error("Login failed", error);
    return jsonError("Не удалось выполнить вход. Попробуйте позже.", 500);
  }
}
