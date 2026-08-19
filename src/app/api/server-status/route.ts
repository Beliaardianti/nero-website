import { NextResponse } from "next/server";
import { getPool } from "@/lib/db";
import type { RowDataPacket } from "mysql2";

// GET /api/server-status
// Returns online player count. If DB is reachable → server Online.
export async function GET() {
  try {
    const pool = getPool();
    const [[row]] = await pool.execute<RowDataPacket[]>(
      "SELECT COUNT(*) AS online FROM `char` WHERE online = 1",
    );
    return NextResponse.json({ ok: true, online: true, players: Number(row.online) });
  } catch {
    return NextResponse.json({ ok: true, online: false, players: 0 });
  }
}
