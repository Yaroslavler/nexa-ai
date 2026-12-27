import type { PoolClient } from "pg";
import { getPool } from "./db";

function assertAmount(amount: number) {
  if (!Number.isSafeInteger(amount) || amount <= 0) throw new Error("Credit amount must be a positive safe integer");
}

export async function reserveCredits(userId: string, amount: number, idempotencyKey: string) {
  assertAmount(amount);
  if (!idempotencyKey || idempotencyKey.length > 200) throw new Error("Invalid idempotency key");
  const client = await getPool().connect();
  try {
    await client.query("BEGIN");
    const account = await client.query("SELECT id, balance, reserved FROM credit_accounts WHERE user_id = $1 FOR UPDATE", [userId]);
    if (!account.rowCount) throw new Error("Credit account not found");
    const existing = await client.query("SELECT id FROM credit_transactions WHERE idempotency_key = $1", [idempotencyKey]);
    if (existing.rowCount) {
      await client.query("COMMIT");
      return { reserved: false, duplicate: true };
    }
    const row = account.rows[0];
    if (Number(row.balance) - Number(row.reserved) < amount) throw new Error("INSUFFICIENT_CREDITS");
    await client.query("UPDATE credit_accounts SET reserved = reserved + $1, updated_at = now() WHERE id = $2", [amount, row.id]);
    await client.query(
      "INSERT INTO credit_transactions (account_id, entry_type, amount, idempotency_key, description) VALUES ($1, 'reserve', $2, $3, 'Generation credit reservation')",
      [row.id, amount, idempotencyKey],
    );
    await client.query("COMMIT");
    return { reserved: true, duplicate: false };
  } catch (error) {
    await client.query("ROLLBACK").catch(() => undefined);
    throw error;
  } finally {
    client.release();
  }
}

export async function settleReservedCredits(userId: string, reservedAmount: number, chargedAmount: number, idempotencyKey: string, generationId?: string) {
  assertAmount(reservedAmount);
  if (!Number.isSafeInteger(chargedAmount) || chargedAmount < 0 || chargedAmount > reservedAmount) throw new Error("Invalid charged amount");
  if (!idempotencyKey || idempotencyKey.length > 180) throw new Error("Invalid idempotency key");
  const client = await getPool().connect();
  try {
    await client.query("BEGIN");
    const account = await client.query("SELECT id, balance, reserved FROM credit_accounts WHERE user_id = $1 FOR UPDATE", [userId]);
    if (!account.rowCount) throw new Error("Credit account not found");
    const row = account.rows[0];
    const captureKey = idempotencyKey + ":capture";
    const releaseKey = idempotencyKey + ":release";
    const existing = await client.query("SELECT id FROM credit_transactions WHERE idempotency_key IN ($1, $2)", [captureKey, releaseKey]);
    if (existing.rowCount) {
      await client.query("COMMIT");
      return { settled: false, duplicate: true };
    }
    if (Number(row.reserved) < reservedAmount || Number(row.balance) < chargedAmount) throw new Error("RESERVATION_MISMATCH");
    await client.query(
      "UPDATE credit_accounts SET balance = balance - $1, reserved = reserved - $2, updated_at = now() WHERE id = $3",
      [chargedAmount, reservedAmount, row.id],
    );
    if (chargedAmount > 0) {
      await client.query(
        "INSERT INTO credit_transactions (account_id, generation_id, entry_type, amount, idempotency_key, description) VALUES ($1, $2, 'capture', $3, $4, 'Generation usage captured')",
        [row.id, generationId ?? null, chargedAmount, captureKey],
      );
    }
    if (reservedAmount > chargedAmount) {
      await client.query(
        "INSERT INTO credit_transactions (account_id, generation_id, entry_type, amount, idempotency_key, description) VALUES ($1, $2, 'release', $3, $4, 'Unused generation reservation released')",
        [row.id, generationId ?? null, reservedAmount - chargedAmount, releaseKey],
      );
    }
    await client.query("COMMIT");
    return { settled: true, duplicate: false };
  } catch (error) {
    await client.query("ROLLBACK").catch(() => undefined);
    throw error;
  } finally {
    client.release();
  }
}

export async function releaseReservedCredits(userId: string, amount: number, idempotencyKey: string, generationId?: string) {
  assertAmount(amount);
  if (!idempotencyKey || idempotencyKey.length > 200) throw new Error("Invalid idempotency key");
  const client: PoolClient = await getPool().connect();
  try {
    await client.query("BEGIN");
    const account = await client.query("SELECT id, reserved FROM credit_accounts WHERE user_id = $1 FOR UPDATE", [userId]);
    if (!account.rowCount) throw new Error("Credit account not found");
    const key = idempotencyKey + ":release";
    const existing = await client.query("SELECT id FROM credit_transactions WHERE idempotency_key = $1", [key]);
    if (existing.rowCount) {
      await client.query("COMMIT");
      return { released: false, duplicate: true };
    }
    if (Number(account.rows[0].reserved) < amount) throw new Error("RESERVATION_MISMATCH");
    await client.query("UPDATE credit_accounts SET reserved = reserved - $1, updated_at = now() WHERE id = $2", [amount, account.rows[0].id]);
    await client.query(
      "INSERT INTO credit_transactions (account_id, generation_id, entry_type, amount, idempotency_key, description) VALUES ($1, $2, 'release', $3, $4, 'Failed generation reservation released')",
      [account.rows[0].id, generationId ?? null, amount, key],
    );
    await client.query("COMMIT");
    return { released: true, duplicate: false };
  } catch (error) {
    await client.query("ROLLBACK").catch(() => undefined);
    throw error;
  } finally {
    client.release();
  }
}
