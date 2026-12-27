import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/server/session";
import { getPool } from "@/lib/server/db";
import { jsonError } from "@/lib/server/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) return jsonError("Требуется авторизация.", 401);
    const result = await getPool().query(
      "SELECT balance, reserved, balance - reserved AS available, updated_at FROM credit_accounts WHERE user_id = $1 LIMIT 1",
      [user.id],
    );
    if (!result.rowCount) return jsonError("Кредитный счёт не найден.", 404);
    const row = result.rows[0];
    return NextResponse.json({
      credits: {
        balance: Number(row.balance),
        reserved: Number(row.reserved),
        available: Number(row.available),
        updatedAt: row.updated_at,
      },
    });
  } catch {
    return jsonError("Не удалось загрузить баланс.", 503);
  }
}
