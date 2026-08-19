import { NextRequest, NextResponse } from "next/server";
import { getPool } from "@/lib/db";
import { extractToken, verifyToken } from "@/lib/jwt";
import type { RowDataPacket } from "mysql2";

// GET /api/donation  →  balance + history (requires auth)
export async function GET(req: NextRequest) {
  const raw = extractToken(req);
  if (!raw) return NextResponse.json({ ok: false, error: "Missing token" }, { status: 401 });

  const payload = verifyToken(raw);
  if (!payload) return NextResponse.json({ ok: false, error: "Invalid or expired token" }, { status: 401 });

  const accountId = payload.sub;
  const pool = getPool();

  try {
    // ── CP Balance ────────────────────────────────────────────────────────────
    let balance = 0;
    const [cpRows] = await pool.execute<RowDataPacket[]>(
      "SELECT value FROM acc_reg_num WHERE account_id = ? AND `key` = '#CASHPOINTS' LIMIT 1",
      [accountId],
    );
    if (cpRows.length > 0) balance = Number(cpRows[0].value) || 0;

    // ── Transaction history ───────────────────────────────────────────────────
    const [txns] = await pool.execute<RowDataPacket[]>(
      `SELECT id, credits, payment_status, process_date,
              mc_gross, mc_currency, txn_id, item_name, pending_reason
       FROM cp_txnlog
       WHERE account_id = ?
       ORDER BY process_date DESC
       LIMIT 50`,
      [accountId],
    );

    const history = txns.map((t) => ({
      id:       t.id,
      ref:      t.txn_id || `TXN-${t.id}`,
      credits:  t.credits,
      amount:   t.mc_gross,
      currency: t.mc_currency,
      status:   t.payment_status,
      date:     t.process_date,
      item:     t.item_name,
      note:     t.pending_reason || null,
    }));

    return NextResponse.json({ ok: true, data: { balance, history } });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("[/api/donation]", msg);
    return NextResponse.json({ ok: false, error: msg }, { status: 500 });
  }
}
