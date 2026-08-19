import type { Metadata } from "next";
export const metadata: Metadata = { title: "Currencies & Tokens — NeRO" };

export default function CurrenciesPage() {
  return (
    <>
      <h1 id="currencies-tokens">Currencies &amp; Tokens</h1>
      <p>What each NeRO currency is for.</p>
      <div className="tbl-wrap"><table>
        <thead>
          <tr><th>Currency</th><th>Used for</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Zeny</strong></td><td>Universal — shared across all characters on your account.</td></tr>
          <tr><td><strong>Cash Point</strong></td><td>Item Mall purchases. Earn 5 CP every 5 minutes online.</td></tr>
          <tr><td><strong>Nero Token</strong></td><td>Equipment <strong>option re-rolls</strong>.</td></tr>
          <tr><td><strong>Nero Shadow Orb</strong></td><td>Buying &amp; refining <strong>Shadow Equipment</strong>, and shadow option rolls.</td></tr>
          <tr><td><strong>Nero Dungeon Scrap</strong></td><td>Instance/dungeon reward exchange currency.</td></tr>
          <tr><td><strong>Nero Premium Token</strong></td><td>Premium exchanges (Era Premium Headgear/Egg, Era Scroll Box).</td></tr>
        </tbody>
      </table></div>

      <h3 id="how-to-earn-nero-token-nero-shadow-orb">How to earn Nero Token &amp; Nero Shadow Orb</h3>
      <ul>
        <li><strong>Battle Pass</strong></li>
        <li><strong>Endless Tower</strong>, <strong>Instances</strong>, <strong>WoE</strong>, <strong>PvP/MVP</strong>, and <strong>events</strong> all reward them.</li>
      </ul>
      <h3 id="passive-earning">Passive earning</h3>
      <ul>
        <li><strong>Hourly Point:</strong> One hour online (or AFK) earns one Hourly Point. Spend it at the Hourly Point Shop.</li>
        <li><strong>Rest / Zen Area:</strong> This is the only zone that grants XP: <strong>+4% per hour</strong> at all levels, for a <strong>maximum of 12 hours per day</strong>.</li>
      </ul>
    </>
  );
}
