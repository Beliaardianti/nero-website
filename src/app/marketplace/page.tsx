"use client";
import { useEffect, useState, useCallback } from "react";
import PageShell from "@/components/PageShell";
import { fmtNum } from "@/lib/config";

interface MarketItem {
  vend_id: number;
  shop_name: string;
  map: string;
  seller: string;
  item_id: number;
  refine: number;
  card0: number; card1: number; card2: number; card3: number;
  amount: number;
  price: number;
}

interface MarketResult {
  items: MarketItem[];
  total: number;
  page: number;
  pages: number;
}

function itemLabel(item: MarketItem) {
  const refine = item.refine > 0 ? `+${item.refine} ` : "";
  const cards = [item.card0, item.card1, item.card2, item.card3].filter(c => c > 0);
  const cardStr = cards.length ? ` [${cards.join(",")}]` : "";
  return `${refine}Item #${item.item_id}${cardStr}`;
}

export default function MarketplacePage() {
  const [search, setSearch]   = useState("");
  const [input,  setInput]    = useState("");
  const [result, setResult]   = useState<MarketResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [page,   setPage]     = useState(1);

  const fetchData = useCallback(async (itemId: string, p: number) => {
    setLoading(true);
    const params = new URLSearchParams({ page: String(p), limit: "50" });
    if (itemId) params.set("item_id", itemId);
    const res = await fetch(`/api/marketplace?${params}`);
    const json = await res.json();
    if (json.ok) setResult(json.data);
    else setResult({ items: [], total: 0, page: 1, pages: 0 });
    setLoading(false);
  }, []);

  useEffect(() => { fetchData(search, page); }, [search, page, fetchData]);

  const doSearch = () => {
    const trimmed = input.trim();
    setSearch(trimmed);
    setPage(1);
  };

  return (
    <PageShell>
      <div className="flex items-center gap-3 mb-6">
        <i className="ti ti-building-store text-2xl text-(--gold)" />
        <h1 className="text-2xl font-bold text-(--gold)">Marketplace</h1>
        {result && (
          <span className="ml-auto text-xs text-(--muted)">
            {fmtNum(result.total)} item listing{result.total !== 1 ? "s" : ""}
          </span>
        )}
      </div>

      {/* Search */}
      <div className="flex gap-2 mb-6">
        <div className="relative flex-1">
          <i className="ti ti-search absolute left-3 top-1/2 -translate-y-1/2 text-(--muted)" />
          <input
            type="number"
            placeholder="Cari by Item ID (contoh: 1101)"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && doSearch()}
            className="w-full bg-[rgba(255,255,255,0.07)] border border-(--tline) rounded-lg pl-9 pr-4 py-2.5 text-sm text-white outline-none focus:border-(--gold) transition"
          />
        </div>
        <button
          onClick={doSearch}
          className="px-5 py-2.5 bg-(--gold) text-[#1a1206] font-semibold text-sm rounded-lg hover:bg-(--gold-soft) transition"
        >
          Search
        </button>
        {search && (
          <button
            onClick={() => { setInput(""); setSearch(""); setPage(1); }}
            className="px-4 py-2.5 border border-(--tline) text-(--muted) text-sm rounded-lg hover:border-(--gold) hover:text-(--gold) transition"
          >
            Reset
          </button>
        )}
      </div>

      {/* Table */}
      {loading && (
        <div className="text-(--muted) text-sm py-16 text-center">Loading…</div>
      )}

      {!loading && result?.items.length === 0 && (
        <div className="flex flex-col items-center text-center py-24 gap-4">
          <i className="ti ti-building-store text-5xl text-(--muted)" />
          <p className="text-white font-medium">
            {search ? `Item #${search} tidak ditemukan di market.` : "Tidak ada vendor aktif saat ini."}
          </p>
          <p className="text-(--muted) text-sm max-w-sm">
            Item hanya muncul saat player membuka toko di dalam game dengan autotrade aktif.
          </p>
        </div>
      )}

      {!loading && result && result.items.length > 0 && (
        <>
          <div className="tbl-wrap">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr>
                  {["Item","Item ID","Refine","Cards","Qty","Harga","Seller","Map","Toko"].map(h => (
                    <th key={h} className="text-left px-3 py-2.5 text-xs text-(--gold) font-semibold bg-[rgba(228,184,75,0.1)] border-b border-(--line)">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {result.items.map((item, i) => {
                  const cards = [item.card0, item.card1, item.card2, item.card3].filter(c => c > 0);
                  return (
                    <tr key={i} className="border-b border-[rgba(255,255,255,0.06)] hover:bg-[rgba(255,255,255,0.04)]">
                      <td className="px-3 py-2.5 font-semibold text-white">
                        {item.refine > 0 && <span className="text-(--gold) mr-1">+{item.refine}</span>}
                        Item #{item.item_id}
                      </td>
                      <td className="px-3 py-2.5">
                        <code className="bg-[rgba(228,184,75,0.1)] text-(--gold-soft) text-xs px-1.5 py-0.5 rounded">
                          {item.item_id}
                        </code>
                      </td>
                      <td className="px-3 py-2.5 text-(--gold) font-medium">
                        {item.refine > 0 ? `+${item.refine}` : "—"}
                      </td>
                      <td className="px-3 py-2.5 text-(--muted) text-xs">
                        {cards.length > 0 ? cards.map(c => `#${c}`).join(", ") : "—"}
                      </td>
                      <td className="px-3 py-2.5 text-white">{fmtNum(item.amount)}</td>
                      <td className="px-3 py-2.5 font-semibold text-(--gold)">{fmtNum(item.price)} z</td>
                      <td className="px-3 py-2.5 text-white">{item.seller}</td>
                      <td className="px-3 py-2.5 text-(--muted) text-xs">{item.map}</td>
                      <td className="px-3 py-2.5 text-(--muted) text-xs">{item.shop_name}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {result.pages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-6">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-3 py-1.5 border border-(--tline) text-(--muted) text-sm rounded-lg hover:border-(--gold) hover:text-(--gold) transition disabled:opacity-30"
              >
                <i className="ti ti-chevron-left" />
              </button>
              <span className="text-sm text-(--muted)">
                Page {page} / {result.pages}
              </span>
              <button
                onClick={() => setPage(p => Math.min(result.pages, p + 1))}
                disabled={page === result.pages}
                className="px-3 py-1.5 border border-(--tline) text-(--muted) text-sm rounded-lg hover:border-(--gold) hover:text-(--gold) transition disabled:opacity-30"
              >
                <i className="ti ti-chevron-right" />
              </button>
            </div>
          )}
        </>
      )}

      <p className="text-xs text-(--muted) mt-6">
        <i className="ti ti-info-circle mr-1" />
        Data diambil real-time dari toko vendor yang sedang aktif di dalam game.
        Ketik Item ID untuk mencari item spesifik.
      </p>
    </PageShell>
  );
}
