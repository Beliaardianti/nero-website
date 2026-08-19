import { NextRequest, NextResponse } from "next/server";
import { getPool } from "@/lib/db";
import type { RowDataPacket } from "mysql2";

// GET /api/marketplace?item_id=XXXX&page=1&limit=50
export async function GET(req: NextRequest) {
  const sp       = req.nextUrl.searchParams;
  const itemId   = sp.get("item_id");
  const page     = Math.max(1, parseInt(sp.get("page")  || "1"));
  const limit    = Math.min(100, parseInt(sp.get("limit") || "50"));
  const offset   = (page - 1) * limit;

  const pool = getPool();

  try {
    const conditions: string[] = [];
    const values: unknown[]    = [];

    if (itemId) {
      conditions.push("ci.nameid = ?");
      values.push(parseInt(itemId));
    }

    const where = conditions.length ? "WHERE " + conditions.join(" AND ") : "";

    const [rows] = await pool.execute<RowDataPacket[]>(
      `SELECT
         v.id          AS vend_id,
         v.title       AS shop_name,
         v.map,
         ch.name       AS seller,
         ci.nameid     AS item_id,
         ci.refine,
         ci.card0, ci.card1, ci.card2, ci.card3,
         vi.amount,
         vi.price
       FROM vendings v
       JOIN vending_items vi  ON vi.vending_id    = v.id
       JOIN cart_inventory ci ON ci.id            = vi.cartinventory_id
       JOIN \`char\` ch         ON ch.char_id       = v.char_id
       ${where}
       ORDER BY vi.price ASC
       LIMIT ? OFFSET ?`,
      [...values, limit, offset],
    );

    const [[{ total }]] = await pool.execute<RowDataPacket[]>(
      `SELECT COUNT(*) AS total
       FROM vendings v
       JOIN vending_items vi  ON vi.vending_id    = v.id
       JOIN cart_inventory ci ON ci.id            = vi.cartinventory_id
       JOIN \`char\` ch         ON ch.char_id       = v.char_id
       ${where}`,
      values,
    ) as [RowDataPacket[], unknown];

    return NextResponse.json({
      ok: true,
      data: {
        items: rows,
        total,
        page,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("[/api/marketplace]", msg);
    return NextResponse.json({ ok: false, error: msg }, { status: 500 });
  }
}
