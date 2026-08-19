"use client";
import { useEffect, useState } from "react";
import PageShell from "@/components/PageShell";
import { NeroAPI } from "@/lib/api";

interface WoeRow {
  guild: string; guild_lv: number; average_lv: number;
  online_members: number; castles: number;
}

export default function StatWoePage() {
  const [rows, setRows] = useState<WoeRow[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    NeroAPI.get<WoeRow[]>("woe").then(d => {
      if (d) setRows(d);
      else setError("Gagal memuat data.");
    });
  }, []);

  return (
    <PageShell>
      <div className="flex items-center gap-3 mb-6">
        <i className="ti ti-shield text-2xl text-(--gold)" />
        <h1 className="text-2xl font-bold text-(--gold)">War of Emperium</h1>
      </div>

      {!rows && !error && (
        <div className="text-(--muted) text-sm py-16 text-center">Loading…</div>
      )}
      {error && (
        <div className="text-[#f0a3a3] text-sm py-16 text-center">{error}</div>
      )}
      {rows && rows.length === 0 && (
        <div className="flex flex-col items-center text-center py-24 gap-4">
          <i className="ti ti-shield-off text-5xl text-(--muted)" />
          <p className="text-(--muted)">Tidak ada guild yang menguasai castle saat ini.</p>
        </div>
      )}
      {rows && rows.length > 0 && (
        <div className="tbl-wrap">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr>
                {["#","Guild","Guild Lv","Avg Lv","Online","Castles"].map(h => (
                  <th key={h} className="text-left px-3 py-2.5 text-xs text-(--gold) font-semibold bg-[rgba(228,184,75,0.1)] border-b border-(--line)">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className="border-b border-[rgba(255,255,255,0.06)] hover:bg-[rgba(255,255,255,0.04)]">
                  <td className="px-3 py-2.5 font-bold text-(--gold) w-8">{i + 1}</td>
                  <td className="px-3 py-2.5 font-semibold text-white">{r.guild}</td>
                  <td className="px-3 py-2.5 text-(--muted)">{r.guild_lv}</td>
                  <td className="px-3 py-2.5 text-(--muted)">{r.average_lv}</td>
                  <td className="px-3 py-2.5 text-[#46d17f]">{r.online_members}</td>
                  <td className="px-3 py-2.5">
                    <span className="inline-flex items-center gap-1 text-(--gold) font-semibold">
                      <i className="ti ti-building-castle text-xs" />
                      {r.castles}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </PageShell>
  );
}
