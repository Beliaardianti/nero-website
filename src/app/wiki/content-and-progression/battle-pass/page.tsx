import type { Metadata } from "next";
export const metadata: Metadata = { title: "Battle Pass — NeRO" };

export default function BattlePassPage() {
  return (
    <>
      <h1 id="battle-pass">Battle Pass</h1>
      <p>The Battle Pass replaces daily quests. To level up, choose one of these options:</p>
      <ul>
        <li>Daily quest</li>
        <li>PVP / MVP Points</li>
        <li>Purchase a level with <strong>10,000 CP</strong></li>
      </ul>
      <p>It <strong>resets monthly</strong>, and all rewards are <strong>account-bound</strong>.</p>
      <h3 id="reward-list">Reward list</h3>
      <div className="tbl-wrap"><table>
        <thead>
          <tr><th>Level</th><th>Rewards</th></tr>
        </thead>
        <tbody>
          <tr><td>1</td><td>Battle Manual, Job Manual ×1</td></tr>
          <tr><td>2</td><td>Bubble Gum x1</td></tr>
          <tr><td>3</td><td>Megaphone ×2</td></tr>
          <tr><td>4</td><td>VIP 2h x1</td></tr>
          <tr><td>5</td><td>Nero Token x2, Nero Shadow Orb x6</td></tr>
          <tr><td>6</td><td>HE Battle Manual x1</td></tr>
          <tr><td>7</td><td>All Stat Dish (7) x1</td></tr>
          <tr><td>8</td><td>Token of Siegfried x1</td></tr>
          <tr><td>9</td><td>Convex Mirror x1</td></tr>
          <tr><td>10</td><td>Nero Token x2, Nero Shadow Orb x6</td></tr>
          <tr><td>11</td><td>Old Card Album ×1</td></tr>
          <tr><td>12</td><td>Abrasive x2</td></tr>
          <tr><td>13</td><td>HE Battle Manual x1</td></tr>
          <tr><td>14</td><td>Bubble Gum x1</td></tr>
          <tr><td>15</td><td>Nero Token x2, Nero Shadow Orb x6</td></tr>
          <tr><td>16</td><td>VIP 2h x2</td></tr>
          <tr><td>17</td><td>Abrasive x2</td></tr>
          <tr><td>18</td><td>Enrich Ori x1</td></tr>
          <tr><td>19</td><td>Enrich Elu x1</td></tr>
          <tr><td>20</td><td>Nero Token x2, Nero Shadow Orb x6</td></tr>
          <tr><td>21</td><td>Era Relic Scroll x1</td></tr>
          <tr><td>22</td><td>HD Oridecon x1</td></tr>
          <tr><td>23</td><td>HD Elunium x1</td></tr>
          <tr><td>24</td><td>Blacksmith Blessing x1</td></tr>
          <tr><td>25</td><td>Nero Token x2, Nero Shadow Orb x6</td></tr>
          <tr><td>26++</td><td>Nero Token x4, Nero Shadow Orb x10</td></tr>
        </tbody>
      </table></div>
    </>
  );
}
