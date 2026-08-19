"use client";
import { useEffect, useState } from "react";

export interface ServerStatus { online: boolean; players: number; }

export function useServerStatus() {
  const [status, setStatus] = useState<ServerStatus | null>(null);
  useEffect(() => {
    const fetch_ = () =>
      fetch("/api/server-status")
        .then(r => r.json())
        .then(j => setStatus({ online: j.online, players: j.players }))
        .catch(() => setStatus({ online: false, players: 0 }));
    fetch_();
    const id = setInterval(fetch_, 30_000);
    return () => clearInterval(id);
  }, []);
  return status;
}
