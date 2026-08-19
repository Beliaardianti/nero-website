import type { Metadata } from "next";
export const metadata: Metadata = { title: "Gacha Boxes — NeRO" };

export default function GachaBoxesPage() {
  return (
    <>
      <h1 id="gacha-boxes">Gacha Boxes</h1>
      <p>NeRO&apos;s random reward boxes. Rates shown are the roll chance for that rarity tier.</p>
      <h3 id="era-relic-scroll-cash-point">Era Relic Scroll (Cash Point)</h3>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Rarity</th>
            <th>Chance</th>
            <th>Examples</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Mythic</td><td>0.2%</td><td>Wings costumes</td></tr>
          <tr><td>Legendary</td><td>1.2%</td><td>Upper / Mid / Lower / collab costumes</td></tr>
          <tr><td>Epic</td><td>10.5%</td><td>Toktok/Magic Candy, Nero Magnifier, Ascension Stone, HD Ori/Elu, refine tickets, BSB</td></tr>
          <tr><td>Rare</td><td>23%</td><td>Bloody Branch, Stat Dish Boxes, Elemental Awakening Stone, VIP 1D</td></tr>
          <tr><td>Common</td><td>65.1%</td><td>+10 Stat Dishes, Enrich Oridecon, Elunium, HE Manuals, Coupons, Nero Token, Nero Shadow Orb</td></tr>
        </tbody>
      </table></div>
      <h3 id="season-1-gacha-box-zeny-version">Season 1 Gacha Box (Zeny version)</h3>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Rarity</th>
            <th>Chance</th>
            <th>Examples</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Mythic</td><td>0.3%</td><td>Wings</td></tr>
          <tr><td>Legendary</td><td>1.2%</td><td>Costumes (Upper/Mid/Lower/Garment)</td></tr>
          <tr><td>Epic</td><td>6%</td><td>Headgears, Bloody Branch</td></tr>
          <tr><td>Rare</td><td>15%</td><td>+10 stat Dishes, Yggdrasil Berry, Status boxes</td></tr>
          <tr><td>Common</td><td>77.5%</td><td>Nero Dungeon Scrap, Yggdrasil Seed, potions, Oridecon, Elunium</td></tr>
        </tbody>
      </table></div>
      <h3 id="common-dungeon-treasure">Common Dungeon Treasure</h3>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Rarity</th>
            <th>Chance</th>
            <th>Examples</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Mythic</td><td>0.01%</td><td>Blacksmith Blessing, Nero Premium Token</td></tr>
          <tr><td>Ultra Rare</td><td>0.1%</td><td>Enrich Ori/Elu, HD Ori/Elu</td></tr>
          <tr><td>Rare</td><td>4.89%</td><td>HE Battle Manual, Bubble Gum, Random +10 Dish, OPB, Nero Shadow Orb x2, Nero Coin x2, OCA, Ygg Berry</td></tr>
          <tr><td>Common</td><td>95%</td><td>Zeny Bag (5k–50k), Ori/Elu, Old Blue Box, Emperium, Ygg Seed, FCP/EDP/Acid boxes, Nero Token, Nero Shadow Orb</td></tr>
        </tbody>
      </table></div>
      <blockquote>
        <p>Global notifications announce rare Gacha pulls. Anti-spam rules apply to these notices.</p>
      </blockquote>
    </>
  );
}
