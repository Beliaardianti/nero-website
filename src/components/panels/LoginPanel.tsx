"use client";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { usePanel } from "@/context/PanelContext";
import { NeroAPI } from "@/lib/api";

export default function LoginPanel() {
  const { login } = useAuth();
  const { openPanel } = usePanel();
  const [id, setId] = useState("");
  const [pw, setPw] = useState("");
  const [msg, setMsg] = useState<{ text: string; ok: boolean } | null>(null);
  const [loading, setLoading] = useState(false);

  const doLogin = async () => {
    if (!id || !pw) return setMsg({ text: "Masukkan username dan password.", ok: false });
    setLoading(true);
    const res = await NeroAPI.post<{ userid: string; token: string }>("/api/account/login", { userid: id, password: pw });
    setLoading(false);
    if (res.ok && res.data) {
      login(res.data.userid, res.data.token);
      openPanel("account");
    } else {
      setMsg({ text: res.error || "Login gagal.", ok: false });
    }
  };

  return (
    <div className="flex flex-col gap-5 p-1">
      <div>
        <h2 className="text-xl font-bold text-white">Sign In</h2>
        <p className="text-sm text-(--muted) mt-1">Masuk ke akun NeRO kamu.</p>
      </div>

      {msg && (
        <div className={`text-xs px-3 py-2.5 rounded-lg ${msg.ok ? "bg-[rgba(70,209,127,0.12)] border border-[rgba(70,209,127,0.5)] text-[#8ce0b4]" : "bg-[rgba(226,75,74,0.12)] border border-[rgba(226,75,74,0.5)] text-[#f0a3a3]"}`}>
          {msg.text}
        </div>
      )}

      <div className="flex flex-col gap-1">
        <label className="text-xs uppercase tracking-wider text-(--muted)">Username</label>
        <input
          type="text"
          autoComplete="username"
          value={id}
          onChange={e => setId(e.target.value)}
          onKeyDown={e => e.key === "Enter" && doLogin()}
          className="w-full bg-[rgba(255,255,255,0.07)] border border-(--tline) rounded-lg px-3 py-2.5 text-sm text-white outline-none focus:border-(--gold) transition"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-xs uppercase tracking-wider text-(--muted)">Password</label>
        <input
          type="password"
          autoComplete="current-password"
          value={pw}
          onChange={e => setPw(e.target.value)}
          onKeyDown={e => e.key === "Enter" && doLogin()}
          className="w-full bg-[rgba(255,255,255,0.07)] border border-(--tline) rounded-lg px-3 py-2.5 text-sm text-white outline-none focus:border-(--gold) transition"
        />
      </div>

      <button
        onClick={doLogin}
        disabled={loading}
        className="w-full bg-(--gold) text-[#1a1206] font-semibold text-sm py-2.5 rounded-lg hover:bg-(--gold-soft) transition disabled:opacity-60"
      >
        {loading ? "Signing in…" : "Sign In"}
      </button>
    </div>
  );
}
