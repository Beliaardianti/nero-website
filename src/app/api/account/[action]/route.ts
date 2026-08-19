import { NextRequest, NextResponse } from "next/server";
import { getPool } from "@/lib/db";
import { signToken, verifyToken, extractToken } from "@/lib/jwt";
import type { RowDataPacket, ResultSetHeader } from "mysql2";

// POST /api/account/login
// POST /api/account/changepw
// POST /api/account/changeemail
export async function POST(req: NextRequest, { params }: { params: Promise<{ action: string }> }) {
  const { action } = await params;

  let body: Record<string, string>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const pool = getPool();

  try {
    // ── LOGIN ────────────────────────────────────────────────────────────────
    if (action === "login") {
      const { userid, password } = body;
      if (!userid || !password)
        return NextResponse.json({ ok: false, error: "Enter username and password" }, { status: 400 });

      const [rows] = await pool.execute<RowDataPacket[]>(
        "SELECT account_id, userid FROM login WHERE userid = ? AND user_pass = ? AND state = 0 LIMIT 1",
        [userid, password],
      );

      if (rows.length === 0)
        return NextResponse.json({ ok: false, error: "Invalid username or password" });

      const acc = rows[0];
      const token = signToken({ sub: acc.account_id, userid: acc.userid });

      return NextResponse.json({ ok: true, data: { userid: acc.userid, token } });
    }

    // ── AUTHENTICATED ACTIONS ────────────────────────────────────────────────
    const raw = extractToken(req);
    if (!raw) return NextResponse.json({ ok: false, error: "Missing token" }, { status: 401 });

    const payload = verifyToken(raw);
    if (!payload) return NextResponse.json({ ok: false, error: "Invalid or expired token" }, { status: 401 });

    const accountId = payload.sub;

    // ── CHANGE PASSWORD ──────────────────────────────────────────────────────
    if (action === "changepw") {
      const { current, password } = body;
      if (!current || !password)
        return NextResponse.json({ ok: false, error: "Missing fields" }, { status: 400 });

      const [result] = await pool.execute<ResultSetHeader>(
        "UPDATE login SET user_pass = ? WHERE account_id = ? AND user_pass = ?",
        [password, accountId, current],
      );

      if (result.affectedRows === 0)
        return NextResponse.json({ ok: false, error: "Current password is incorrect" });

      return NextResponse.json({ ok: true });
    }

    // ── CHANGE EMAIL ─────────────────────────────────────────────────────────
    if (action === "changeemail") {
      const { email, current } = body;
      if (!email || !current)
        return NextResponse.json({ ok: false, error: "Missing fields" }, { status: 400 });

      const [result] = await pool.execute<ResultSetHeader>(
        "UPDATE login SET email = ? WHERE account_id = ? AND user_pass = ?",
        [email, accountId, current],
      );

      if (result.affectedRows === 0)
        return NextResponse.json({ ok: false, error: "Password is incorrect" });

      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ ok: false, error: "Unknown action" }, { status: 400 });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error(`[/api/account/${action}]`, msg);
    return NextResponse.json({ ok: false, error: msg }, { status: 500 });
  }
}
