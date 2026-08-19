import type { Metadata } from "next";
export const metadata: Metadata = { title: "Weapon — NeRO" };

export default function WeaponOptionsPage() {
  return (
    <>
      <h1 id="weapon">Weapon</h1>
      <h3 id="weapon-option-1">Weapon — Option 1</h3>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Option</th>
            <th>Effect</th>
            <th>Chance</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>ATK</td><td>+1 ~ 15</td><td>11.5%</td></tr>
          <tr><td>ATK %</td><td>+1% ~ 2%</td><td>11.5%</td></tr>
          <tr><td>MATK</td><td>+5 ~ 20</td><td>11.5%</td></tr>
          <tr><td>MATK %</td><td>+1% ~ 2%</td><td>11.5%</td></tr>
          <tr><td>HIT</td><td>+1 ~ 10</td><td>11.5%</td></tr>
          <tr><td>Flee</td><td>+1 ~ 10</td><td>11.5%</td></tr>
          <tr><td>Critical Rate</td><td>+1 ~ 4</td><td>11.5%</td></tr>
          <tr><td>Max HP</td><td>+30 ~ 150</td><td>11.5%</td></tr>
          <tr><td>ASPD %</td><td>+1% ~ 2%</td><td>3%</td></tr>
          <tr><td>Crit Dmg %</td><td>+1% ~ 5%</td><td>3%</td></tr>
          <tr><td>ATK %</td><td>+3% ~ 5%</td><td>0.66%</td></tr>
          <tr><td>MATK %</td><td>+3% ~ 5%</td><td>0.66%</td></tr>
          <tr><td>Crit Dmg %</td><td>+5% ~ 6%</td><td>0.66%</td></tr>
        </tbody>
      </table></div>
      <h3 id="weapon-option-2">Weapon — Option 2</h3>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Option</th>
            <th>Effect</th>
            <th>Chance</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>ATK</td><td>+5 ~ 15</td><td>20.5%</td></tr>
          <tr><td>MATK</td><td>+10 ~ 20</td><td>20.5%</td></tr>
          <tr><td>HIT</td><td>+5 ~ 10</td><td>20.5%</td></tr>
          <tr><td>Critical Rate</td><td>+2 ~ 5</td><td>20.5%</td></tr>
          <tr><td>INC DMG to All Sizes (non-player) %</td><td>+1% ~ 4%</td><td>3%</td></tr>
          <tr><td>INC Physical DMG to Player %</td><td>+1% ~ 2%</td><td>3%</td></tr>
          <tr><td>INC Magical DMG to Player %</td><td>+1% ~ 2%</td><td>3%</td></tr>
          <tr><td>ASPD</td><td>+1</td><td>3%</td></tr>
          <tr><td>After Cast Delay %</td><td>-1% ~ 6%</td><td>3%</td></tr>
          <tr><td>INC Physical DMG to Player %</td><td>+3% ~ 4%</td><td>0.66%</td></tr>
          <tr><td>INC Magical DMG to Player %</td><td>+3% ~ 4%</td><td>0.66%</td></tr>
          <tr><td>INC DMG to All Sizes (non-player) %</td><td>+5% ~ 8%</td><td>0.66%</td></tr>
          <tr><td>INC DMG to Boss %</td><td>+4% ~ 10%</td><td>0.66%</td></tr>
        </tbody>
      </table></div>
    </>
  );
}
