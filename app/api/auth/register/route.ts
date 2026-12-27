import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { getPool } from "@/lib/server/db";
import { createSession } from "@/lib/server/session";
import { isSameOrigin, jsonError } from "@/lib/server/http";

export const runtime = "nodejs";
const schema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(12).max(128),
  displayName: z.string().trim().min(1).max(80).optional(),
});

export async function POST(request: Request) {
  if (process.env.PUBLIC_REGISTRATION_ENABLED !== "true") return jsonError("Регистрация временно закрыта.", 503);
  if (!isSameOrigin(request)) return jsonError("Недопустимый источник запроса.", 403);
  let body: unknown;
  try { body = await request.json(); } catch { return jsonError("Некорректный JSON."); }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return jsonError("Проверьте email и пароль (не менее 12 символов).");
  const email = parsed.data.email.toLowerCase();
  const client = await getPool().connect();
  try {
    await client.query("BEGIN");
    const existing = await client.query("SELECT id FROM users WHERE lower(email) = $1 AND deleted_at IS NULL", [email]);
    if (existing.rowCount) {
      await client.query("ROLLBACK");
      return jsonError("Аккаунт с таким email уже существует.", 409);
    }
    const passwordHash = await bcrypt.hash(parsed.data.password, 12);
    const inserted = await client.query(
      "INSERT INTO users (email, password_hash, display_name) VALUES ($1, $2, $3) RETURNING id, email, display_name",
      [email, passwordHash, parsed.data.displayName ?? null],
    );
    const user = inserted.rows[0];
    await client.query("INSERT INTO credit_accounts (user_id, balance) VALUES ($1, 0)", [user.id]);
    await client.query("COMMIT");
    await createSession(user.id);
    return NextResponse.json({ user }, { status: 201 });
  } catch (error) {
    await client.query("ROLLBACK").catch(() => undefined);
    if (typeof error === "object" && error !== null && "code" in error && error.code === "23505") return jsonError("Аккаунт с таким email уже существует.", 409);
    console.error("Registration failed", error);
    return jsonError("Не удалось создать аккаунт. Попробуйте позже.", 500);
  } finally {
    client.release();
  }
}
