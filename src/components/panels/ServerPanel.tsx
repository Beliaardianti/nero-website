import Link from "next/link";
import { SERVER_INFO } from "@/lib/config";

export default function ServerPanel() {
  const s = SERVER_INFO;
  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm text-[var(--muted)] leading-relaxed mb-1">
        Core settings of New Era Ragnarok Online — NeRO.
      </p>
      {[
        ["Base Rate", s.base],
        ["Job Rate", s.job],
        ["Drop Rate", s.drop],
        ["Max Base Level", s.maxbase],
        ["Max Job Level", s.maxjob],
        ["Episode", s.episode],
      ].map(([k, v]) => (
        <div key={k} className="flex justify-between py-2 border-b border-[var(--line)] text-sm">
          <span className="text-[var(--muted)]">{k}</span>
          <span className="text-white font-medium">{v}</span>
        </div>
      ))}

      <p className="text-xs text-[var(--muted)] mt-2 mb-1">Statistics</p>
      <div className="grid grid-cols-4 gap-2">
        {[
          { label: "WoE",  icon: "ti-swords",  href: "/stat-woe" },
          { label: "PvP",  icon: "ti-skull",   href: "/stat-pvp" },
          { label: "MVP",  icon: "ti-crown",   href: "/stat-mvp" },
          { label: "Zeny", icon: "ti-coins",   href: "/stat-zeny" },
        ].map((b) => (
          <Link
            key={b.label}
            href={b.href}
            className="flex flex-col items-center gap-1 bg-[rgba(255,255,255,0.06)] border border-[var(--tline)] rounded-xl py-3 text-[var(--muted)] hover:border-[var(--gold)] hover:text-[var(--gold)] transition text-xs"
          >
            <i className={`ti ${b.icon} text-base`} />
            {b.label}
          </Link>
        ))}
      </div>

      <Link
        href="/wiki"
        className="mt-2 block w-full text-center bg-transparent border border-[var(--tline)] text-[var(--text)] text-sm py-2.5 rounded-lg hover:border-[var(--gold)] hover:text-[var(--gold)] transition"
      >
        Open Full Wiki
      </Link>
    </div>
  );
}
