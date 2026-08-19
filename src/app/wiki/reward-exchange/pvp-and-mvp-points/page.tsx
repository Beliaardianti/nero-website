import type { Metadata } from "next";
export const metadata: Metadata = { title: "PVP & MVP Points — NeRO" };

export default function PvpAndMvpPointsPage() {
  return (
    <>
      <h1 id="pvp-mvp-points">PVP &amp; MVP Points</h1>
      <h3 id="pvp-points-exchange">PVP Points Exchange</h3>
      <div className="tbl-wrap"><table>
        <thead>
          <tr><th>No.</th><th>Reward</th><th>Points</th></tr>
        </thead>
        <tbody>
          <tr><td>1</td><td>Battle Pass Level Up</td><td>1,000 points</td></tr>
          <tr><td>2</td><td>VIP 1D</td><td>1,000 points</td></tr>
          <tr><td>3</td><td>Enriched Elunium</td><td>1,000 points</td></tr>
          <tr><td>4</td><td>Enriched Oridecon</td><td>1,000 points</td></tr>
          <tr><td>5</td><td>HD Elunium</td><td>1,000 points</td></tr>
          <tr><td>6</td><td>HD Oridecon</td><td>1,000 points</td></tr>
          <tr><td>7</td><td>Nero Token</td><td>1,000 points</td></tr>
          <tr><td>8</td><td>Nero Shadow Orb</td><td>1,000 points</td></tr>
          <tr><td>9</td><td>Box of Sunlight</td><td>1,000 points</td></tr>
          <tr><td>10</td><td>Box of Gloom</td><td>1,000 points</td></tr>
          <tr><td>11</td><td>Box of Drowsiness</td><td>1,000 points</td></tr>
          <tr><td>12</td><td>Box of Resentment</td><td>1,000 points</td></tr>
          <tr><td>13</td><td>Box of Thunder</td><td>1,000 points</td></tr>
          <tr><td>14</td><td>Dish +10</td><td>1,000 points</td></tr>
        </tbody>
      </table></div>

      <h3 id="mvp-exchange">MVP Exchange</h3>
      <div className="tbl-wrap"><table>
        <thead>
          <tr><th>No.</th><th>Reward</th><th>Exchange</th></tr>
        </thead>
        <tbody>
          <tr><td>1</td><td>Bubble Gum</td><td>1,000 points</td></tr>
          <tr><td>2</td><td>Convex Mirror</td><td>1,000 points</td></tr>
          <tr><td>3</td><td>HE BG</td><td>1,000 points</td></tr>
          <tr><td>4</td><td>OCA</td><td>1,000 points</td></tr>
          <tr><td>5</td><td>Battle Pass Level Up</td><td>1,000 points</td></tr>
          <tr><td>6</td><td>VIP 1D</td><td>1,000 points</td></tr>
          <tr><td>7</td><td>Enriched Elunium</td><td>1,000 points</td></tr>
          <tr><td>8</td><td>Enriched Oridecon</td><td>1,000 points</td></tr>
          <tr><td>9</td><td>HD Elunium</td><td>1,000 points</td></tr>
          <tr><td>10</td><td>HD Oridecon</td><td>1,000 points</td></tr>
          <tr><td>11</td><td>Nero Token</td><td>1,000 points</td></tr>
          <tr><td>12</td><td>Nero Shadow Orb</td><td>1,000 points</td></tr>
          <tr><td>13</td><td>Dish +10</td><td>1,000 points</td></tr>
          <tr><td>14</td><td>Bloody Branch</td><td>1,000 points</td></tr>
          <tr><td>15</td><td>Mythical Card Album</td><td>1,000 points</td></tr>
        </tbody>
      </table></div>
    </>
  );
}
