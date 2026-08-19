import type { Metadata } from "next";
export const metadata: Metadata = { title: "Offense Sets — NeRO" };

export default function OffenseSetsPage() {
  return (
    <>
      <h1 id="offense-sets">Offense Sets</h1>
      <h3 id="physical-shadow-set">Physical Shadow Set</h3>
      <p><strong>Set Bonus:</strong> ATK + total refine of all set items. At <strong>+23 total refine</strong>, ATK +1%. At <strong>+27 total refine</strong>, ATK +1% more.</p>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Shadow Gear</th>
            <th>Effect</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Physical Shadow Weapon</td><td>ATK +10. ATK +1, MATK +1 per level. At +7, ATK +1%.</td></tr>
          <tr><td>Physical Shadow Earring</td><td>ASPD +1%. MaxHP +10 per level. At +7, ASPD +2%.</td></tr>
          <tr><td>Physical Shadow Pendant</td><td>MaxHP +100. MaxHP +10 per level. At +7, MaxHP +1%.</td></tr>
        </tbody>
      </table></div>
      <h3 id="magical-shadow-set">Magical Shadow Set</h3>
      <p><strong>Set Bonus:</strong> MATK + total refine of all set items. At <strong>+23 total refine</strong>, MATK +1%. At <strong>+27 total refine</strong>, MATK +1% more.</p>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Shadow Gear</th>
            <th>Effect</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Magical Shadow Weapon</td><td>MATK +10. ATK +1, MATK +1 per level. At +7, MATK +1%.</td></tr>
          <tr><td>Magical Shadow Earring</td><td>MaxHP +10 per level. Variable Cast Time -1%. At +7, VCT -2%.</td></tr>
          <tr><td>Magical Shadow Pendant</td><td>MaxSP +50. MaxHP +10 per level. At +7, MaxSP +1%.</td></tr>
        </tbody>
      </table></div>
      <hr />
      <h2 id="utility-set">Utility Set</h2>
      <h3 id="reload-shadow-set">Reload Shadow Set</h3>
      <p><strong>Set Bonus:</strong> Global skill delay -1%. At <strong>+23 total refine</strong>, global skill delay -4%. At <strong>+27 total refine</strong>, global skill delay -3% more.</p>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Shadow Gear</th>
            <th>Effect</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Reload Shadow Armor</td><td>Global delay -1%. At +7, -1%. At +9, -1%.</td></tr>
          <tr><td>Reload Shadow Shield</td><td>Global delay -1%. At +7, -1%. At +9, -1%.</td></tr>
          <tr><td>Reload Shadow Shoes</td><td>Global delay -1%. At +7, -1%. At +9, -1%.</td></tr>
        </tbody>
      </table></div>
    </>
  );
}
