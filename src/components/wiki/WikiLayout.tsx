"use client";
import { useState } from "react";
import WikiSidebar from "./WikiSidebar";

export default function WikiLayout({ children }: { children: React.ReactNode }) {
  const [sideOpen, setSideOpen] = useState(false);
  return (
    <div className="wiki-layout">
      <WikiSidebar isOpen={sideOpen} onClose={() => setSideOpen(false)} />
      <main className="wiki-main">
        <button
          onClick={() => setSideOpen(true)}
          className="md:hidden flex items-center gap-2 mb-4 text-sm text-[var(--muted)] border border-[var(--tline)] rounded-lg px-3 py-2 hover:border-[var(--gold)] hover:text-[var(--gold)] transition"
        >
          <i className="ti ti-menu-2" /> Wiki Contents
        </button>
        {children}
      </main>
    </div>
  );
}
