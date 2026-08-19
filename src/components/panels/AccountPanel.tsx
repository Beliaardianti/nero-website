"use client";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { usePanel } from "@/context/PanelContext";
import { initials } from "@/lib/config";

export default function AccountPanel() {
  const { username, logout } = useAuth();
  const { openPanel, closePanel } = usePanel();
  const n = username || "Adventurer";

  const doLogout = () => {
    logout();
    closePanel();
  };

  return (
    <div className="flex flex-col gap-1">
      {/* Profile hero */}
      <div className="flex items-center gap-4 mb-4">
        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#E4B84B] to-[#a5761b] flex items-center justify-center text-[#1a1206] font-bold text-xl flex-shrink-0">
          {initials(n)}
        </div>
        <div>
          <div className="font-semibold text-white text-base">{n}</div>
          <div className="text-xs text-[var(--muted)]">Member since 2026</div>
        </div>
      </div>

      {[
        ["Cash Point", "1,250,000 CP"],
        ["Characters", "3"],
        ["Guild", "Valhalla"],
        ["Status", "Online"],
      ].map(([k, v]) => (
        <div key={k} className="flex justify-between py-2 border-b border-[var(--line)] text-sm">
          <span className="text-[var(--muted)]">{k}</span>
          <span className={`font-medium ${k === "Status" ? "text-[#46d17f]" : "text-white"}`}>{v}</span>
        </div>
      ))}

      <button
        onClick={() => openPanel("donation")}
        className="mt-5 w-full bg-[var(--gold)] text-[#1a1206] font-semibold text-sm py-3 rounded-lg hover:bg-[var(--gold-soft)] transition"
      >
        Donate / Top Up
      </button>
      <Link
        href="/account"
        onClick={closePanel}
        className="mt-2 block w-full text-center border border-[var(--tline)] text-[var(--text)] text-sm py-2.5 rounded-lg hover:border-[var(--gold)] hover:text-[var(--gold)] transition"
      >
        Manage Account
      </Link>
      <Link
        href="/marketplace"
        onClick={closePanel}
        className="mt-2 block w-full text-center border border-[var(--tline)] text-[var(--text)] text-sm py-2.5 rounded-lg hover:border-[var(--gold)] hover:text-[var(--gold)] transition"
      >
        My Marketplace Listings
      </Link>
      <button
        onClick={doLogout}
        className="mt-2 w-full border border-[var(--tline)] text-[var(--text)] text-sm py-2.5 rounded-lg hover:border-[var(--gold)] hover:text-[var(--gold)] transition"
      >
        Log Out
      </button>
      <p className="text-xs text-[var(--muted)] mt-3">Profile data is placeholder until the backend is connected.</p>
    </div>
  );
}
