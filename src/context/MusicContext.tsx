"use client";
import {
  createContext, useContext, useState, useEffect,
  useRef, useCallback, ReactNode,
} from "react";
import { TRACKS } from "@/lib/config";

interface MusicCtx {
  idx: number;
  playing: boolean;
  toggle: () => void;
  next: () => void;
  pick: (i: number) => void;
}

const MusicContext = createContext<MusicCtx>({
  idx: 0, playing: false,
  toggle: () => {}, next: () => {}, pick: () => {},
});

const DEFAULT_VOL = 0.15;

export function MusicProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const wantRef = useRef(true);

  // Restore saved state
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem("nero_mus") || "null");
      if (saved) {
        setIdx(saved.i ?? 0);
        wantRef.current = saved.w !== false;
      }
    } catch { /* ignore */ }
  }, []);

  // Sync audio src when idx changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !TRACKS.length) return;
    const track = TRACKS[idx % TRACKS.length];
    audio.src = track.file;
    audio.volume = DEFAULT_VOL;
    if (wantRef.current) {
      audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  }, [idx]);

  // Wire audio events once
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = DEFAULT_VOL;

    const onPlay  = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onEnded = () => setIdx(i => (i + 1) % TRACKS.length);

    audio.addEventListener("play",  onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("ended", onEnded);

    // Retry on first gesture if blocked
    const kick = () => {
      if (wantRef.current && audio.paused && audio.src) {
        audio.play().catch(() => {});
      }
    };
    const evts = ["pointerdown","mousedown","keydown","touchstart"];
    evts.forEach(e => document.addEventListener(e, kick, { once: true }));

    return () => {
      audio.removeEventListener("play",  onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("ended", onEnded);
    };
  }, []);

  const save = useCallback(() => {
    try {
      sessionStorage.setItem("nero_mus", JSON.stringify({
        i: idx, w: wantRef.current,
      }));
    } catch { /* ignore */ }
  }, [idx]);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    wantRef.current = audio.paused;
    if (audio.paused) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
    save();
  }, [save]);

  const next = useCallback(() => {
    wantRef.current = true;
    setIdx(i => (i + 1) % TRACKS.length);
    save();
  }, [save]);

  const pick = useCallback((i: number) => {
    wantRef.current = true;
    setIdx(i);
    save();
  }, [save]);

  return (
    <MusicContext.Provider value={{ idx, playing, toggle, next, pick }}>
      {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
      <audio ref={audioRef} preload="auto" />
      {children}
    </MusicContext.Provider>
  );
}

export const useMusic = () => useContext(MusicContext);
