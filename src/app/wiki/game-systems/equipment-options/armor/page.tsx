import type { Metadata } from "next";
export const metadata: Metadata = { title: "Armor — NeRO" };

export default function ArmorOptionsPage() {
  return (
    <>
      <h1 id="armor">Armor</h1>
      <h3 id="armor-option-1">Armor — Option 1</h3>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Option</th>
            <th>Effect</th>
            <th>Chance</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Max HP</td><td>+100 ~ 350</td><td>21.6%</td></tr>
          <tr><td>Max SP</td><td>+15 ~ 50</td><td>21.6%</td></tr>
          <tr><td>DEF</td><td>+1 ~ 3</td><td>21.6%</td></tr>
          <tr><td>MDEF</td><td>+2 ~ 3</td><td>21.6%</td></tr>
          <tr><td>DEF</td><td>+5 ~ 7</td><td>3%</td></tr>
          <tr><td>MDEF</td><td>+5 ~ 7</td><td>3%</td></tr>
          <tr><td>Reduce DMG from All Sizes (non-player) %</td><td>+1% ~ 3%</td><td>3%</td></tr>
          <tr><td>Reduce DMG from Boss %</td><td>+1% ~ 4%</td><td>3%</td></tr>
          <tr><td>Max HP</td><td>+400 ~ 600</td><td>0.66%</td></tr>
          <tr><td>Max SP</td><td>+55 ~ 100</td><td>0.66%</td></tr>
        </tbody>
      </table></div>
      <h3 id="armor-option-2">Armor — Option 2</h3>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Option</th>
            <th>Effect</th>
            <th>Chance</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Reduce DMG from All Sizes (non-player) %</td><td>+2% ~ 3%</td><td>14.39%</td></tr>
          <tr><td>Reduce DMG from Boss %</td><td>+3% ~ 5%</td><td>14.39%</td></tr>
          <tr><td>INC DMG to All Sizes (non-player) %</td><td>+2% ~ 3%</td><td>14.39%</td></tr>
          <tr><td>INC DMG to Boss %</td><td>+3% ~ 5%</td><td>14.39%</td></tr>
          <tr><td>Max HP %</td><td>+3% ~ 5%</td><td>14.39%</td></tr>
          <tr><td>HP Recovery</td><td>+3% ~ 10%</td><td>14.39%</td></tr>
          <tr><td>Reduce DMG from Player %</td><td>+1% ~ 2%</td><td>3%</td></tr>
          <tr><td>INC Physical DMG to Player %</td><td>+1% ~ 2%</td><td>3%</td></tr>
          <tr><td>INC Magical DMG to Player %</td><td>+1% ~ 2%</td><td>3%</td></tr>
          <tr><td>Reduce DMG from Player %</td><td>+3% ~ 4%</td><td>0.66%</td></tr>
          <tr><td>Reduce DMG from All Sizes (non-player) %</td><td>+6% ~ 8%</td><td>0.66%</td></tr>
          <tr><td>Reduce DMG from Boss %</td><td>+6% ~ 10%</td><td>0.66%</td></tr>
          <tr><td>INC Physical DMG to Player %</td><td>+3% ~ 4%</td><td>0.66%</td></tr>
          <tr><td>INC Magical DMG to Player %</td><td>+3% ~ 4%</td><td>0.66%</td></tr>
          <tr><td>INC DMG to All Sizes (non-player) %</td><td>+6% ~ 8%</td><td>0.66%</td></tr>
          <tr><td>INC DMG to Boss %</td><td>+6% ~ 10%</td><td>0.66%</td></tr>
        </tbody>
      </table></div>
    </>
  );
}
