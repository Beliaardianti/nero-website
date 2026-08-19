import type { Metadata } from "next";
export const metadata: Metadata = { title: "Lifesteal Sets — NeRO" };

export default function LifestealSetsPage() {
  return (
    <>
      <h1 id="lifesteal-sets">Lifesteal Sets</h1>
      <h3 id="lifesteal-shadow-set-physical">Lifesteal Shadow Set (Physical)</h3>
      <p><strong>Set Bonus:</strong> 10% chance to restore 10% of damage as HP on <strong>physical</strong> attacks. +1% chance and +1% HP for every <strong>2 refine levels</strong> across the Armor, Shield, and Shoes.</p>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Shadow Gear</th>
            <th>Effect</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Vladmir Shadow Armor</td><td>MaxHP +100. MaxHP +30 per level. At +7, Max HP +1%.</td></tr>
          <tr><td>Vladmir Shadow Shield</td><td>MaxHP +30 per level. HP Recovery +5%. At +7, HP Recovery +5% more.</td></tr>
          <tr><td>Vladmir Shadow Shoes</td><td>MaxHP +1%. MaxHP +30 per level. At +7, Max HP +1% more.</td></tr>
        </tbody>
      </table></div>
      <h3 id="bloodstone-shadow-set-magical">Bloodstone Shadow Set (Magical)</h3>
      <p><strong>Set Bonus:</strong> 10% chance to restore 5% of damage as HP on <strong>magical</strong> attacks. +1% chance and +1% HP for every <strong>2 refine levels</strong> across the Armor, Shield, and Shoes.</p>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Shadow Gear</th>
            <th>Effect</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Octarine Shadow Armor</td><td>MaxHP +100. MaxHP +30 per level. At +7, Max HP +1%.</td></tr>
          <tr><td>Octarine Shadow Shield</td><td>MaxHP +30 per level. HP Recovery +5%. At +7, HP Recovery +5% more.</td></tr>
          <tr><td>Octarine Shadow Shoes</td><td>MaxHP +1%. MaxHP +30 per level. At +7, Max HP +1% more.</td></tr>
        </tbody>
      </table></div>
    </>
  );
}
