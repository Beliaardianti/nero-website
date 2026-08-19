import type { Metadata } from "next";
export const metadata: Metadata = { title: "Shoes — NeRO" };

export default function ShoesOptionsPage() {
  return (
    <>
      <h1 id="shoes">Shoes</h1>
      <h3 id="shoes-option-1">Shoes — Option 1</h3>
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
          <tr><td>MATK</td><td>+5 ~ 20</td><td>15.4%</td></tr>
          <tr><td>HIT</td><td>+1 ~ 10</td><td>15.4%</td></tr>
          <tr><td>Flee</td><td>+1 ~ 10</td><td>15.4%</td></tr>
          <tr><td>Critical Rate</td><td>+1 ~ 4</td><td>15.4%</td></tr>
          <tr><td>HP Recovery %</td><td>+1% ~ 10%</td><td>15.4%</td></tr>
          <tr><td>Crit Dmg %</td><td>+1% ~ 5%</td><td>3%</td></tr>
          <tr><td>Movement Speed</td><td>+1</td><td>3%</td></tr>
          <tr><td>Max HP %</td><td>+5% ~ 10%</td><td>0.66%</td></tr>
          <tr><td>Max SP %</td><td>+1% ~ 5%</td><td>0.66%</td></tr>
        </tbody>
      </table></div>
      <h3 id="shoes-option-2">Shoes — Option 2</h3>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Option</th>
            <th>Effect</th>
            <th>Chance</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>HIT</td><td>+5 ~ 10</td><td>14.83%</td></tr>
          <tr><td>Flee</td><td>+2 ~ 5</td><td>14.83%</td></tr>
          <tr><td>Reduce DMG from All Sizes (non-player) %</td><td>+1% ~ 5%</td><td>14.83%</td></tr>
          <tr><td>Critical Rate</td><td>+2 ~ 5</td><td>14.83%</td></tr>
          <tr><td>Crit Dmg %</td><td>+2% ~ 7%</td><td>14.83%</td></tr>
          <tr><td>ASPD</td><td>+1% ~ 3%</td><td>14.83%</td></tr>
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
