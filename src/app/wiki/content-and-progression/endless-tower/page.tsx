import type { Metadata } from "next";
export const metadata: Metadata = { title: "Endless Tower — NeRO" };

export default function EndlessTowerPage() {
  return (
    <>
      <h1 id="endless-tower">Endless Tower</h1>
      <p>A climbing dungeon with saveable progress and scaling difficulty.</p>
      <h3 id="rules">Rules</h3>
      <ul>
        <li>Every <strong>10th floor</strong>, the party leader can <strong>save</strong>. If the party stays together, the NPC can recall members.</li>
        <li>The leader picks a <strong>difficulty</strong> before climbing. Harder difficulties offer better rewards.</li>
        <li><strong>Multiple parties</strong> can enter at once (no queue).</li>
        <li>Save points <strong>reset weekly</strong>.</li>
        <li>Rewards are given <strong>automatically</strong> at set floors.</li>
      </ul>
      <h3 id="difficulty-modifiers">Difficulty modifiers</h3>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Mode</th>
            <th>Mob HP</th>
            <th>Mob DMG</th>
            <th>Mob Reduce Taken</th>
            <th>DEF/MDEF</th>
            <th>HIT</th>
            <th>Flee</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Normal</td><td>+0%</td><td>+0%</td><td>−0%</td><td>+0%</td><td>+0%</td><td>+0%</td></tr>
          <tr><td>Hard</td><td>+150%</td><td>+150%</td><td>−30%</td><td>+60%</td><td>+150%</td><td>+60%</td></tr>
          <tr><td>Hell</td><td>+300%</td><td>+300%</td><td>−60%</td><td>+90%</td><td>+300%</td><td>+90%</td></tr>
        </tbody>
      </table></div>
      <h3 id="rewards-every-10-floors">Rewards (every 10 floors)</h3>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Mode</th>
            <th>Reward per 10 floors</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Normal</td><td>TBC</td></tr>
          <tr><td>Hard</td><td>TBC</td></tr>
          <tr><td>Extreme</td><td>TBC</td></tr>
        </tbody>
      </table></div>
      <blockquote>
        <p>Floors 1–25 feature themed monster waves (every 5th floor is a mini-boss floor, e.g. Golden Thief Bug on F5, Mistress on F10, Phreeoni on F15, Drake on F20).</p>
      </blockquote>
    </>
  );
}
