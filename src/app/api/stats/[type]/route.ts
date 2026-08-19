import { NextRequest, NextResponse } from "next/server";
import { getPool } from "@/lib/db";
import { extractToken, verifyToken } from "@/lib/jwt";
import type { RowDataPacket } from "mysql2";

function getAccountId(req: NextRequest): number | null {
  const raw = extractToken(req);
  if (!raw) return null;
  const payload = verifyToken(raw);
  return payload ? payload.sub : null;
}

// GET /api/stats/me
// GET /api/stats/pvp
// GET /api/stats/zeny
// GET /api/stats/mvp
// GET /api/stats/woe
export async function GET(req: NextRequest, { params }: { params: Promise<{ type: string }> }) {
  const { type } = await params;
  const pool = getPool();

  try {
    // ── ME ─────────────────────────────────────────────────────────────────
    if (type === "me") {
      const accountId = getAccountId(req);
      if (!accountId)
        return NextResponse.json({ ok: false, error: "Not authenticated" }, { status: 401 });

      const [accRows] = await pool.execute<RowDataPacket[]>(
        `SELECT account_id, userid, email, lastlogin, sex, group_id, state
         FROM login WHERE account_id = ? LIMIT 1`,
        [accountId],
      );
      if (accRows.length === 0)
        return NextResponse.json({ ok: false, error: "Account not found" }, { status: 404 });
      const acc = accRows[0];

      let cash_point = 0;
      try {
        const [cp] = await pool.execute<RowDataPacket[]>(
          `SELECT value FROM acc_reg_num WHERE account_id = ? AND \`key\` = '#CASHPOINTS' LIMIT 1`,
          [accountId],
        );
        if (cp.length > 0) cash_point = Number(cp[0].value) || 0;
      } catch { /* column may differ */ }

      const [chars] = await pool.execute<RowDataPacket[]>(
        `SELECT c.name, c.class, c.base_level, c.job_level, c.zeny, c.online,
                g.name AS guild
         FROM \`char\` c
         LEFT JOIN guild g ON g.guild_id = c.guild_id
         WHERE c.account_id = ? ORDER BY c.char_num`,
        [accountId],
      );

      let donations: RowDataPacket[] = [];
      try {
        const [rows] = await pool.execute<RowDataPacket[]>(
          `SELECT created, ref, amount_rp, credit_cp, bonus_cp, streamer, guild, status
           FROM nero_donations WHERE account_id = ? ORDER BY created DESC LIMIT 50`,
          [accountId],
        );
        donations = rows;
      } catch { /* table not created yet */ }

      return NextResponse.json({
        ok: true,
        data: {
          account: {
            account_id: String(acc.account_id),
            userid: acc.userid, email: acc.email,
            lastlogin: acc.lastlogin, sex: acc.sex,
            group_id: acc.group_id, state: acc.state, cash_point,
          },
          characters: chars,
          donations,
        },
      });
    }

    // ── MVP ─────────────────────────────────────────────────────────────────
    if (type === "mvp") {
      const [rows] = await pool.execute<RowDataPacket[]>(
        `SELECT c.name, c.class, c.base_level, g.name AS guild,
                SUM(m.kills) AS total_kills
         FROM mvpladder m
         JOIN \`char\` c ON c.char_id = m.char_id
         LEFT JOIN guild g ON g.guild_id = c.guild_id
         GROUP BY m.char_id
         ORDER BY total_kills DESC LIMIT 50`,
      );
      return NextResponse.json({ ok: true, data: rows });
    }

    // ── PVP ─────────────────────────────────────────────────────────────────
    if (type === "pvp") {
      const [rows] = await pool.execute<RowDataPacket[]>(
        `SELECT c.name, c.class, c.base_level, g.name AS guild,
                p.kills, p.deaths, p.streaks
         FROM pvpladder p
         JOIN \`char\` c ON c.char_id = p.char_id
         LEFT JOIN guild g ON g.guild_id = c.guild_id
         ORDER BY p.kills DESC LIMIT 50`,
      );
      return NextResponse.json({ ok: true, data: rows });
    }

    // ── WOE ─────────────────────────────────────────────────────────────────
    if (type === "woe") {
      const [rows] = await pool.execute<RowDataPacket[]>(
        `SELECT g.name AS guild, g.guild_lv, g.average_lv, g.connect_member AS online_members,
                COUNT(gc.castle_id) AS castles
         FROM guild g
         INNER JOIN guild_castle gc ON gc.guild_id = g.guild_id
         WHERE gc.guild_id > 0
         GROUP BY g.guild_id
         ORDER BY castles DESC, g.guild_lv DESC LIMIT 20`,
      );
      return NextResponse.json({ ok: true, data: rows });
    }

    // ── ZENY ────────────────────────────────────────────────────────────────
    if (type === "zeny") {
      const [rows] = await pool.execute<RowDataPacket[]>(
        `SELECT c.name, c.class, c.base_level, c.zeny, g.name AS guild
         FROM \`char\` c
         LEFT JOIN guild g ON g.guild_id = c.guild_id
         ORDER BY c.zeny DESC LIMIT 50`,
      );
      return NextResponse.json({ ok: true, data: rows });
    }

    return NextResponse.json({ ok: false, error: "Unknown type" }, { status: 400 });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error(`[/api/stats/${type}]`, msg);
    return NextResponse.json({ ok: false, error: msg }, { status: 500 });
  }
}
