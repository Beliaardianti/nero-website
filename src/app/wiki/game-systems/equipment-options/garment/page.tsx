import type { Metadata } from "next";
export const metadata: Metadata = { title: "Garment — NeRO" };

export default function GarmentOptionsPage() {
  return (
    <>
      <h1 id="garment">Garment</h1>
      <h3 id="garment-option-1">Garment — Option 1</h3>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Option</th>
            <th>Effect</th>
            <th>Chance</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>ATK</td><td>+1 ~ 15</td><td>15.4%</td></tr>
          <tr><td>MATK</td><td>+10 ~ 20</td><td>15.4%</td></tr>
          <tr><td>Flee</td><td>+5 ~ 15</td><td>15.4%</td></tr>
          <tr><td>Crit Dmg %</td><td>+1% ~ 4%</td><td>15.4%</td></tr>
          <tr><td>DEF</td><td>+1 ~ 4</td><td>15.4%</td></tr>
          <tr><td>MDEF</td><td>+1 ~ 4</td><td>15.4%</td></tr>
          <tr><td>Max SP</td><td>+10 ~ 50</td><td>3%</td></tr>
          <tr><td>Critical Rate</td><td>+5 ~ 10</td><td>3%</td></tr>
          <tr><td>ASPD</td><td>+1</td><td>0.66%</td></tr>
          <tr><td>Reduce All Elemental Damage %</td><td>+1% ~ 4%</td><td>0.66%</td></tr>
        </tbody>
      </table></div>
      <h3 id="garment-option-2">Garment — Option 2</h3>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Option</th>
            <th>Effect</th>
            <th>Chance</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>ATK</td><td>+5 ~ 15</td><td>14.83%</td></tr>
          <tr><td>MATK</td><td>+10 ~ 20</td><td>14.83%</td></tr>
          <tr><td>Flee</td><td>+5 ~ 15</td><td>14.83%</td></tr>
          <tr><td>Critical Rate</td><td>+5 ~ 10</td><td>14.83%</td></tr>
          <tr><td>ASPD</td><td>+1% ~ 2%</td><td>14.83%</td></tr>
          <tr><td>Reduce All Elemental Damage</td><td>+1% ~ 2%</td><td>14.83%</td></tr>
          <tr><td>Reduce DMG from Player %</td><td>+1% ~ 2%</td><td>3%</td></tr>
          <tr><td>INC Physical DMG to Player %</td><td>+1% ~ 2%</td><td>3%</td></tr>
          <tr><td>INC Magical DMG to Player %</td><td>+1% ~ 2%</td><td>3%</td></tr>
          <tr><td>Reduce DMG from Player %</td><td>+3% ~ 4%</td><td>0.66%</td></tr>
          <tr><td>INC Physical DMG to Player %</td><td>+3% ~ 4%</td><td>0.66%</td></tr>
          <tr><td>INC Magical DMG to Player %</td><td>+3% ~ 4%</td><td>0.66%</td></tr>
        </tbody>
      </table></div>
    </>
  );
}
