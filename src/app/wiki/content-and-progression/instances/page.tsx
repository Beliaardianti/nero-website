import type { Metadata } from "next";
export const metadata: Metadata = { title: "Instances & Dungeons — NeRO" };

export default function InstancesPage() {
  return (
    <>
      <h1 id="instances-dungeons">Instances &amp; Dungeons</h1>
      <p>Instances reward <strong>Nero Dungeon Scrap</strong>, <strong>Common Dungeon Treasure</strong>, and tokens.</p>
      <h3 id="dungeon-c-example">Dungeon C (example)</h3>
      <p>Completion rewards include:</p>
      <ul>
        <li>1x Common Dungeon Treasure</li>
        <li>1x Nero Dungeon Scrap</li>
      </ul>
      <p>Spend Scrap and Treasure at the <a href="/wiki/reward-exchange/nero-dungeon-scrap">Reward Exchange</a> on refine materials, Gacha scrolls, and currencies.</p>
      <h3 id="where-the-currencies-go">Where the currencies go</h3>
      <ul>
        <li><strong>Nero Dungeon Scrap</strong> → Dungeon Reward NPC (BSB, Era scrolls, HD ores, orbs, coins).</li>
        <li><strong>Common Dungeon Treasure</strong> → open for a random reward (see <a href="/wiki/game-systems/gacha-boxes">Gacha Boxes</a>).</li>
      </ul>
    </>
  );
}
