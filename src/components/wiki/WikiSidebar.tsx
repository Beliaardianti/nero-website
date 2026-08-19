"use client";
import { useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { WIKI_NAV, WIKI_INDEX } from "@/lib/wiki-nav";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function WikiSidebar({ isOpen, onClose }: Props) {
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const results = query.trim().length >= 2
    ? WIKI_INDEX.filter(e =>
        e.t.toLowerCase().includes(query.toLowerCase()) ||
        e.x.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 12)
    : [];

  const showResults = query.trim().length >= 2;

  return (
    <>
      {/* Mobile scrim */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      <nav className={`wiki-side ${isOpen ? "open" : ""}`}>
        {/* Mobile drawer header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--line)] md:hidden">
          <span className="text-sm font-semibold text-[var(--gold)]">Contents</span>
          <button onClick={onClose} className="text-[var(--muted)] hover:text-white">
            <i className="ti ti-x" />
          </button>
        </div>

        {/* Search */}
        <div className="flex items-center gap-2 px-4 py-2 border-b border-[var(--line)]">
          <i className="ti ti-search text-[var(--muted)] text-sm" />
          <input
            ref={inputRef}
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search the wiki…"
            autoComplete="off"
            className="bg-transparent text-sm text-white placeholder-[var(--muted)] outline-none flex-1"
          />
          {query && (
            <button onClick={() => setQuery("")} className="text-[var(--muted)] hover:text-white">
              <i className="ti ti-x text-xs" />
            </button>
          )}
        </div>

        {/* Search results */}
        {showResults ? (
          <div className="py-2">
            {results.length === 0 ? (
              <p className="px-4 py-3 text-xs text-[var(--muted)]">No pages found for &ldquo;{query}&rdquo;</p>
            ) : results.map(r => (
              <Link
                key={r.u}
                href={r.u}
                onClick={() => { setQuery(""); onClose(); }}
                className="block px-4 py-2.5 hover:bg-[rgba(228,184,75,0.08)] transition"
              >
                <div className="text-sm text-white">{highlight(r.t, query)}</div>
                {r.s && <div className="text-xs text-[var(--muted)]">{r.s}</div>}
              </Link>
            ))}
          </div>
        ) : (
          /* Normal nav */
          <div className="py-2">
            {WIKI_NAV.map((item, i) => {
              if (item.type === "group") {
                return (
                  <div key={i} className="px-4 py-1.5 mt-2 text-[10px] uppercase tracking-[0.1em] text-[var(--gold)] font-semibold">
                    {item.label}
                  </div>
                );
              }
              const isHome = item.href === "/wiki";
              const active = isHome
                ? pathname === "/wiki"
                : pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={`block py-2 text-sm transition ${item.sub ? "pl-8 pr-4" : "px-4"} ${
                    isHome ? "flex items-center gap-2 font-medium" : ""
                  } ${
                    active
                      ? "text-[var(--gold)] bg-[rgba(228,184,75,0.08)]"
                      : "text-[var(--muted)] hover:text-white hover:bg-[rgba(255,255,255,0.04)]"
                  }`}
                >
                  {isHome && <i className="ti ti-home text-xs" />}
                  {item.label}
                </Link>
              );
            })}
          </div>
        )}
      </nav>
    </>
  );
}

function highlight(text: string, query: string) {
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="bg-[rgba(228,184,75,0.3)] text-[var(--gold)] rounded">{text.slice(idx, idx + query.length)}</mark>
      {text.slice(idx + query.length)}
    </>
  );
}
