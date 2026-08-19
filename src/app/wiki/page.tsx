import type { Metadata } from "next";
export const metadata: Metadata = { title: "NeRO Wiki — NeRO" };

export default function WikiIndexPage() {
  return (
    <>
      <h1 id="nero-wiki">NeRO Wiki</h1>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <div><figure><img src="/assets/logo.png" alt="New Era Ragnarok Online - NeRO" style={{ maxWidth: 200 }} /></figure></div>

      <p>Welcome to <strong>NeRO (New Era Ragnarok Online)</strong> — a custom Pre-Renewal Ragnarok Online server (Episode 10.3).</p>
      <p>This wiki covers everything players need: rates, systems, NPCs, PvP/WoE rules, and progression. Pages are short and beginner-friendly.</p>
      <h3 id="quick-links">Quick Links</h3>
      <ul>
        <li><a href="/wiki/getting-started/server-information">Server Information</a> — rates, level caps, core rules</li>
        <li><a href="/wiki/getting-started/starter-rewards">New Player Start</a> — your first buff, freebies, and zeny</li>
        <li><a href="/wiki/game-systems/refine-system">Refine System</a> — upgrade odds and safe refines</li>
        <li><a href="/wiki/game-systems/currencies">Currencies</a> — what every token is for</li>
        <li><a href="/broken/pages/prfBgM5VJ61vUf1XvVsr">WoE &amp; PvP</a> — siege rules and rewards</li>
      </ul>
    </>
  );
}
