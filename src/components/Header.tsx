"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { usePanel } from "@/context/PanelContext";
import { DISCORD_URL, fmtNum, initials } from "@/lib/config";
import { useServerStatus } from "@/lib/useServerStatus";

const NAV_TABS = [
  { label: "Wiki",   href: "/wiki" },
  { label: "WoE",    href: "/stat-woe" },
  { label: "PvP",    href: "/stat-pvp" },
  { label: "MVP",    href: "/stat-mvp" },
  { label: "Zeny",   href: "/stat-zeny" },
  { label: "Market", href: "/marketplace" },
];

export default function Header() {
  const pathname = usePathname();
  const { loggedIn, username } = useAuth();
  const { openPanel } = usePanel();
  const status = useServerStatus();

  const isActive = (href: string) =>
    href === "/wiki" ? pathname.startsWith("/wiki") : pathname === href;

  return (
    <header className="sticky top-0 z-9 flex items-center gap-4 px-6 py-3 bg-[rgba(7,11,18,0.86)] backdrop-blur border-b border-(--line)">
      <Link href="/">
        <Image
          src="/assets/logo.png"
          alt="NeRO Home"
          width={112}
          height={56}
          className="h-14 w-auto cursor-pointer drop-shadow-lg hover:scale-105 transition-transform duration-200"
        />
      </Link>

      <nav className="ml-2 hidden sm:flex gap-2 flex-wrap">
        {NAV_TABS.map((t) => (
          <Link
            key={t.href}
            href={t.href}
            className={`text-xs tracking-wider px-4 py-2 rounded-full border backdrop-blur transition whitespace-nowrap ${
              isActive(t.href)
                ? "bg-(--gold) text-[#1a1206] font-semibold border-(--gold)"
                : "bg-[rgba(8,13,24,0.55)] border-(--line) text-white hover:bg-(--gold) hover:text-[#1a1206]"
            }`}
          >
            {t.label}
          </Link>
        ))}
      </nav>

      <div className="ml-auto flex items-center gap-2 shrink-0">
        {/* Server status badge */}
        <div className="hidden md:flex items-center gap-2 bg-[rgba(8,13,24,0.6)] border border-(--line) rounded-full px-3 py-1.5 backdrop-blur text-xs">
          {status === null ? (
            <span className="text-(--muted)">…</span>
          ) : status.online ? (
            <>
              <span className="w-2 h-2 rounded-full bg-[#46d17f] inline-block animate-pulse" />
              <span className="text-[#46d17f] font-medium">Online</span>
              <span className="text-(--muted)">·</span>
              <span className="text-white font-medium">{fmtNum(status.players)}</span>
              <span className="text-(--muted)">players</span>
            </>
          ) : (
            <>
              <span className="w-2 h-2 rounded-full bg-[#f0a3a3] inline-block" />
              <span className="text-[#f0a3a3] font-medium">Offline</span>
            </>
          )}
        </div>

        {/* Discord */}
        <a
          href={DISCORD_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-[rgba(88,101,242,0.22)] border border-[rgba(122,133,245,0.6)] rounded-full px-4 py-2 text-[#c5cbfb] text-xs hover:bg-[#5865F2] hover:text-white hover:border-[#5865F2] transition backdrop-blur whitespace-nowrap"
        >
          <i className="ti ti-brand-discord text-base" />
          <span className="hidden sm:inline">Discord</span>
        </a>

        {/* Auth chip */}
        {loggedIn ? (
          <button
            onClick={() => openPanel("account")}
            className="flex items-center gap-2 bg-[rgba(8,13,24,0.6)] border border-(--line) rounded-full pl-1 pr-4 py-1 hover:border-(--gold) hover:bg-[rgba(228,184,75,0.14)] transition backdrop-blur"
          >
            <span className="w-8 h-8 rounded-full bg-linear-to-br from-[#E4B84B] to-[#a5761b] flex items-center justify-center text-[#1a1206] font-bold text-sm">
              {initials(username)}
            </span>
            <span className="text-xs text-white font-medium max-w-25 truncate">{username}</span>
          </button>
        ) : (
          <button
            onClick={() => openPanel("login")}
            className="flex items-center gap-2 bg-[rgba(8,13,24,0.55)] border border-(--line) rounded-full px-4 py-2 text-white text-xs hover:bg-(--gold) hover:text-[#1a1206] transition backdrop-blur"
          >
            <i className="ti ti-login" />
            Login
          </button>
        )}
      </div>
    </header>
  );
}
