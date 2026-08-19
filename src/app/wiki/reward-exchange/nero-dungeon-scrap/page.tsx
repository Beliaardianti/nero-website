import type { Metadata } from "next";
export const metadata: Metadata = { title: "Nero Dungeon Scrap — NeRO" };

export default function NeroDungeonScrapPage() {
  return (
    <>
      <h1 id="nero-dungeon-scrap">Nero Dungeon Scrap</h1>
      <div className="tbl-wrap"><table>
        <thead>
          <tr><th>No.</th><th>Reward</th><th>Items</th><th>Exchange</th></tr>
        </thead>
        <tbody>
          <tr><td>1</td><td>Era Premium Headgear (Gacha 100%)</td><td>All Era HG</td><td>3 Nero Premium Token</td></tr>
          <tr><td>2</td><td>Nero Egg (Gacha Box 100%)</td><td>All Era Premium Egg</td><td>3 Nero Premium Token</td></tr>
          <tr><td>3</td><td>Era Scroll Box</td><td>Era Scroll ×10</td><td>3 Nero Premium Token</td></tr>
          <tr><td>4</td><td>Nero Premium Token</td><td>—</td><td>4,000 Nero Dungeon Scrap</td></tr>
          <tr><td>5</td><td>Blacksmith Blessing</td><td>—</td><td>2,500 Nero Dungeon Scrap</td></tr>
          <tr><td>6</td><td>Era Relic Scroll</td><td>—</td><td>1,750 Nero Dungeon Scrap</td></tr>
          <tr><td>7</td><td>Bloody Dead Branch</td><td>—</td><td>1,250 Nero Dungeon Scrap</td></tr>
          <tr><td>8</td><td>HD Elu</td><td>—</td><td>1,000 Nero Dungeon Scrap</td></tr>
          <tr><td>9</td><td>HD Ori</td><td>—</td><td>1,000 Nero Dungeon Scrap</td></tr>
          <tr><td>10</td><td>Nero Shadow Orb</td><td>—</td><td>150 Nero Dungeon Scrap</td></tr>
          <tr><td>11</td><td>Nero Token</td><td>—</td><td>150 Nero Dungeon Scrap</td></tr>
        </tbody>
      </table></div>
    </>
  );
}
