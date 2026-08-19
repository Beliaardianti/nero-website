import type { Metadata } from "next";
export const metadata: Metadata = { title: "Rankings — NeRO" };

export default function PvpAndRanksPage() {
  return (
    <>
      <h1 id="rankings">Rankings</h1>
      <h3 id="pk-rules">PK Rules</h3>
      <ul>
        <li><strong>PK is always ON</strong> on every MVP map — expect to fight for MVPs.</li>
      </ul>
      <h3 id="reward-points-if-solo">Reward Points (If Solo)</h3>
      <div className="tbl-wrap"><table>
        <thead>
          <tr><th>Action</th><th>Points</th></tr>
        </thead>
        <tbody>
          <tr><td>PvP Kill</td><td>12</td></tr>
          <tr><td>MVP Kill</td><td>12</td></tr>
        </tbody>
      </table></div>

      <h3 id="reward-points-if-party">Reward Points (If Party)</h3>
      <div className="tbl-wrap"><table>
        <thead>
          <tr><th>Action</th><th>Points</th></tr>
        </thead>
        <tbody>
          <tr><td>PvP Kill</td><td>Points are divided equally when the party disbands. The killer earns +2 points per kill.</td></tr>
          <tr><td>MVP Kill</td><td>Points are divided equally when the party disbands. The killer earns +2 points per kill.</td></tr>
        </tbody>
      </table></div>

      <p>Spend points at the <strong>Nero PvP &amp; MVP Reward</strong> NPC (see Reward Exchange on Prontera).</p>
      <h3 id="rankings-reset-monthly">Rankings (reset monthly)</h3>
      <ul>
        <li><strong>Top PvP Kills</strong> and <strong>Top MVP Kills</strong> leaderboards, with monthly rewards.</li>
        <li><strong>PvP Rank</strong> and <strong>MVP Rank</strong> NPCs display standings.</li>
      </ul>
      <h3 id="notifications">Notifications</h3>
      <p>The server announces PvP kills and MVP ownership in a dedicated chat channel.</p>
    </>
  );
}
