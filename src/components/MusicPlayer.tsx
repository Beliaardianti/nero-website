"use client";
import { useState } from "react";
import { useMusic } from "@/context/MusicContext";
import { TRACKS } from "@/lib/config";

export default function MusicPlayer() {
  const { idx, playing, toggle, next, pick } = useMusic();
  const [listOpen, setListOpen] = useState(false);
  const title = TRACKS[idx]?.title ?? "—";

  return (
    <div className="fixed bottom-4 left-4 z-30 flex items-center gap-2 bg-[rgba(7,11,18,0.75)] backdrop-blur border border-[var(--line)] rounded-full px-3 py-2 text-sm">
      <button
        onClick={toggle}
        className="text-[var(--gold)] hover:text-[var(--gold-soft)] transition w-6 h-6 flex items-center justify-center"
        title="Play / Pause"
      >
        <i className={`ti ${playing ? "ti-player-pause" : "ti-player-play"}`} />
      </button>

      <span className="text-[var(--muted)] max-w-[140px] truncate">{title}</span>

      <button
        onClick={next}
        className="text-[var(--muted)] hover:text-[var(--gold)] transition"
        title="Next track"
      >
        <i className="ti ti-player-track-next" />
      </button>

      <div className="relative">
        <button
          onClick={(e) => { e.stopPropagation(); setListOpen(v => !v); }}
          className="text-[var(--muted)] hover:text-[var(--gold)] transition"
          title="Playlist"
        >
          <i className="ti ti-playlist" />
        </button>

        {listOpen && (
          <div
            className="absolute bottom-8 left-0 bg-[rgba(8,13,24,0.95)] border border-[var(--line)] rounded-xl py-2 w-52 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-1 text-xs text-[var(--gold)] font-semibold tracking-widest uppercase">Playlist</div>
            {TRACKS.map((t, i) => (
              <button
                key={i}
                onClick={() => { pick(i); setListOpen(false); }}
                className={`w-full text-left px-4 py-2 text-sm flex items-center gap-2 hover:bg-[rgba(228,184,75,0.1)] transition ${i === idx ? "text-[var(--gold)]" : "text-[var(--muted)]"}`}
              >
                <i className="ti ti-music text-xs" />
                {t.title}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
