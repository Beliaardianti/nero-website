import type { Metadata } from "next";
export const metadata: Metadata = { title: "Status Sets — NeRO" };

export default function StatusSetsPage() {
  return (
    <>
      <h1 id="status-sets">Status Sets</h1>
      <h3 id="power-shadow-set">Power Shadow Set</h3>
      <p><strong>Set Bonus:</strong> STR +1. At <strong>+20 total refine</strong>, Physical Damage +2%.</p>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Shadow Gear</th>
            <th>Effect</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Power Shadow Earring</td><td>STR +1. At +7, STR +1. At +9, STR +1.</td></tr>
          <tr><td>Power Shadow Pendant</td><td>STR +1. MaxHP +10 per level. ATK +1 per level.</td></tr>
        </tbody>
      </table></div>
      <h3 id="athletic-shadow-set">Athletic Shadow Set</h3>
      <p><strong>Set Bonus:</strong> AGI +1. At <strong>+20 total refine</strong>, ASPD +1 and Movement Speed +1.</p>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Shadow Gear</th>
            <th>Effect</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Athletic Shadow Shield</td><td>AGI +1. At +7, AGI +1. At +9, AGI +1.</td></tr>
          <tr><td>Athletic Shadow Shoes</td><td>AGI +1. MaxHP +10 per level. Flee +1 per level.</td></tr>
        </tbody>
      </table></div>
      <h3 id="vital-shadow-set">Vital Shadow Set</h3>
      <p><strong>Set Bonus:</strong> VIT +1. At <strong>+20 total refine</strong>, Max HP +6%.</p>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Shadow Gear</th>
            <th>Effect</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Vital Shadow Shield</td><td>VIT +1. MaxHP +10 and Hard DEF +1 per level.</td></tr>
          <tr><td>Vital Shadow Shoes</td><td>VIT +1. MaxHP +10 per level. At +7, VIT +1. At +9, VIT +1.</td></tr>
        </tbody>
      </table></div>
      <h3 id="intelligent-shadow-set">Intelligent Shadow Set</h3>
      <p><strong>Set Bonus:</strong> INT +1. At <strong>+20 total refine</strong>, MATK +8%.</p>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Shadow Gear</th>
            <th>Effect</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Intelligent Shadow Earring</td><td>INT +1. MaxHP +10 per level. MATK +1 per level.</td></tr>
          <tr><td>Intelligent Shadow Pendant</td><td>INT +1. At +7, INT +1. At +9, INT +1.</td></tr>
        </tbody>
      </table></div>
      <h3 id="dexterous-shadow-set">Dexterous Shadow Set</h3>
      <p><strong>Set Bonus:</strong> DEX +1. At <strong>+20 total refine</strong>, Physical Damage +2%.</p>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Shadow Gear</th>
            <th>Effect</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Dexterous Shadow Armor</td><td>DEX +1. MaxHP +10 per level. At +7, DEX +1. At +9, DEX +1.</td></tr>
          <tr><td>Dexterous Shadow Weapon</td><td>DEX +1. HIT +1, ATK +1, MATK +1 per level.</td></tr>
        </tbody>
      </table></div>
      <h3 id="lucky-shadow-set">Lucky Shadow Set</h3>
      <p><strong>Set Bonus:</strong> LUK +1. At <strong>+20 total refine</strong>, Critical Damage +5%.</p>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Shadow Gear</th>
            <th>Effect</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Lucky Shadow Armor</td><td>LUK +1. MaxHP +10 per level. CRIT +1 per 2 levels.</td></tr>
          <tr><td>Lucky Shadow Weapon</td><td>LUK +1. ATK +1, MATK +1 per level. At +7, LUK +1. At +9, LUK +1.</td></tr>
        </tbody>
      </table></div>
    </>
  );
}
