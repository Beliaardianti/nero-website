import type { Metadata } from "next";
export const metadata: Metadata = { title: "Era Headgear and Garment Enchant — NeRO" };

export default function EraHeadgearEnchantPage() {
  return (
    <>
      <h1 id="era-headgear-and-garment-enchant">Era Headgear and Garment Enchant</h1>
      <p><strong>Era Headgears and Garments</strong> can be awakened with <strong>Era Crystals</strong>. Double-click the crystal, insert the headgear or garment you want to awaken, then confirm. If you cancel, the crystal is not consumed.</p>
      <h3 id="era-crystal-types">Era Crystal types</h3>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Crystal</th>
            <th>Focus</th>
          </tr>
        </thead>
        <tbody>
          <tr><td><strong>Power (Headgear Only)</strong></td><td>Physical / Critical damage</td></tr>
          <tr><td><strong>Arcane (Headgear Only)</strong></td><td>Magic damage, cast, ignore MDEF</td></tr>
          <tr><td><strong>Guardian (Headgear Only)</strong></td><td>Survivability (HP, resist, DEF/MDEF)</td></tr>
          <tr><td><strong>Ascension (Garment Only)</strong></td><td>All options above</td></tr>
        </tbody>
      </table></div>
      <h3 id="rarity-odds-per-enchant">Rarity odds (per enchant)</h3>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Rarity</th>
            <th>Chance</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Common</td><td>55%</td></tr>
          <tr><td>Rare</td><td>27%</td></tr>
          <tr><td>Epic</td><td>12%</td></tr>
          <tr><td>Legendary</td><td>5%</td></tr>
          <tr><td>Mythic</td><td>1%</td></tr>
        </tbody>
      </table></div>
      <p>Higher rarities grant stronger effects.</p>
    </>
  );
}
