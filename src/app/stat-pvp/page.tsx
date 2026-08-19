"use client";
import { useEffect, useState } from "react";
import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { NeroAPI } from "@/lib/api";
import { fmtNum } from "@/lib/config";

const JOB_NAMES: Record<number, string> = {
  0:"Novice",1:"Swordman",2:"Mage",3:"Archer",4:"Acolyte",5:"Merchant",6:"Thief",
  7:"Knight",8:"Priest",9:"Wizard",10:"Blacksmith",11:"Hunter",12:"Assassin",14:"Crusader",
  15:"Monk",16:"Sage",17:"Rogue",18:"Alchemist",19:"Bard",20:"Dancer",23:"Super Novice",
  24:"Gunslinger",25:"Ninja",4001:"Novice High",4002:"Swordman High",4003:"Mage High",
  4004:"Archer High",4005:"Acolyte High",4006:"Merchant High",4007:"Thief High",
  4008:"Lord Knight",4009:"High Priest",4010:"High Wizard",4011:"Whitesmith",4012:"Sniper",
  4013:"Assassin Cross",4015:"Paladin",4016:"Champion",4017:"Professor",4018:"Stalker",
  4019:"Creator",4020:"Clown",4021:"Gypsy",
};

interface PvpRow {
  name: string; class: number; base_level: number;
  guild: string | null; kills: number; deaths: number; streaks: number;
}

const MEDAL = ["🥇","🥈","🥉"];

export default function StatPvpPage() {
  const [rows, setRows] = useState<PvpRow[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    NeroAPI.get<PvpRow[]>("pvp").then(d => {
      if (d) setRows(d);
      else setError("Gagal memuat data.");
    });
  }, []);

  return (
    <PageShell>
      <div className="flex items-center gap-3 mb-6">
        <i className="ti ti-sword text-2xl text-(--gold)" />
        <h1 className="text-2xl font-bold text-(--gold)">PvP Leaderboard</h1>
      </div>

      {!rows && !error && (
        <div className="text-(--muted) text-sm py-16 text-center">Loading…</div>
      )}
      {error && (
        <div className="text-[#f0a3a3] text-sm py-16 text-center">{error}</div>
      )}
      {rows && rows.length === 0 && (
        <div className="flex flex-col items-center text-center py-24 gap-4">
          <i className="ti ti-sword-off text-5xl text-(--muted)" />
          <p className="text-(--muted)">Belum ada data PvP.</p>
        </div>
      )}
      {rows && rows.length > 0 && (
        <div className="tbl-wrap">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr>
                {["#","Character","Class","Lv","Guild","Kills","Deaths","Streaks","K/D"].map(h => (
                  <th key={h} className="text-left px-3 py-2.5 text-xs text-(--gold) font-semibold bg-[rgba(228,184,75,0.1)] border-b border-(--line)">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => {
                const kd = r.deaths > 0 ? (r.kills / r.deaths).toFixed(2) : r.kills > 0 ? "∞" : "—";
                return (
                  <tr key={i} className="border-b border-[rgba(255,255,255,0.06)] hover:bg-[rgba(255,255,255,0.04)]">
                    <td className="px-3 py-2.5 font-bold text-(--gold) w-8">
                      {i < 3 ? MEDAL[i] : i + 1}
                    </td>
                    <td className="px-3 py-2.5 font-semibold text-white">{r.name}</td>
                    <td className="px-3 py-2.5 text-(--muted)">{JOB_NAMES[r.class] ?? `Class ${r.class}`}</td>
                    <td className="px-3 py-2.5 text-white">{r.base_level}</td>
                    <td className="px-3 py-2.5 text-(--muted)">{r.guild || "—"}</td>
                    <td className="px-3 py-2.5 text-[#46d17f] font-medium">{fmtNum(r.kills)}</td>
                    <td className="px-3 py-2.5 text-[#f0a3a3]">{fmtNum(r.deaths)}</td>
                    <td className="px-3 py-2.5 text-(--gold)">{fmtNum(r.streaks)}</td>
                    <td className="px-3 py-2.5 text-white font-medium">{kd}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </PageShell>
  );
}
