import type { Metadata } from "next";
export const metadata: Metadata = { title: "Shield — NeRO" };

export default function ShieldOptionsPage() {
  return (
    <>
      <h1 id="shield">Shield</h1>
      <h3 id="shield-option-1">Shield — Option 1</h3>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Option</th>
            <th>Effect</th>
            <th>Chance</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Reduce All Elemental Damage %</td><td>+1% ~ 2%</td><td>18.5%</td></tr>
          <tr><td>Max HP %</td><td>+1% ~ 2%</td><td>18.5%</td></tr>
          <tr><td>HP Recovery</td><td>+1% ~ 10%</td><td>18.5%</td></tr>
          <tr><td>SP Recovery</td><td>+1% ~ 10%</td><td>18.5%</td></tr>
          <tr><td>Max HP</td><td>+250 ~ 350</td><td>18.5%</td></tr>
          <tr><td>DEF</td><td>+4 ~ 7</td><td>3%</td></tr>
          <tr><td>MDEF</td><td>+4 ~ 7</td><td>3%</td></tr>
          <tr><td>Max HP</td><td>+350 ~ 500</td><td>0.66%</td></tr>
          <tr><td>Reduce All Elemental Damage %</td><td>+3% ~ 6%</td><td>0.66%</td></tr>
        </tbody>
      </table></div>
      <h3 id="shield-option-2">Shield — Option 2</h3>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Option</th>
            <th>Effect</th>
            <th>Chance</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>DEF</td><td>+1 ~ 4</td><td>15%</td></tr>
          <tr><td>MDEF</td><td>+1 ~ 4</td><td>15%</td></tr>
          <tr><td>Reduce Damage (Small Monster)</td><td>+2% ~ 7%</td><td>15%</td></tr>
          <tr><td>Reduce Damage (Medium Monster)</td><td>+2% ~ 7%</td><td>15%</td></tr>
          <tr><td>Reduce Damage (Large Monster)</td><td>+2% ~ 7%</td><td>15%</td></tr>
          <tr><td>Reduce Damage (Boss)</td><td>+5% ~ 10%</td><td>15%</td></tr>
          <tr><td>DEF</td><td>+5 ~ 7</td><td>3%</td></tr>
          <tr><td>MDEF</td><td>+5 ~ 7</td><td>3%</td></tr>
          <tr><td>Reduce DMG from All Sizes (non-player) %</td><td>+3% ~ 6%</td><td>3%</td></tr>
          <tr><td>Reduce DMG from Player %</td><td>+1% ~ 4%</td><td>0.66%</td></tr>
          <tr><td>Max HP %</td><td>+3% ~ 5%</td><td>0.66%</td></tr>
        </tbody>
      </table></div>
    </>
  );
}
