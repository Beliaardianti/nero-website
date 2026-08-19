import type { Metadata } from "next";
export const metadata: Metadata = { title: "Refine System — NeRO" };

export default function RefineSystemPage() {
  return (
    <>
      <h1 id="refine-system">Refine System</h1>
      <p>Upgrade gear through refining. Each refine attempt costs <strong>5,000 zeny</strong> (Shadow gear: <strong>200,000 zeny</strong>).</p>
      <h3 id="normal-hd-materials">Normal / HD Materials</h3>
      <p>Success rate by refine level:</p>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Equipment</th>
            <th>+5</th>
            <th>+6</th>
            <th>+7</th>
            <th>+8</th>
            <th>+9</th>
            <th>+10</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Weapon Lv1</td><td>100%</td><td>100%</td><td>100%</td><td>55%</td><td>35%</td><td>25%</td></tr>
          <tr><td>Weapon Lv2</td><td>100%</td><td>100%</td><td>55%</td><td>35%</td><td>25%</td><td>20%</td></tr>
          <tr><td>Weapon Lv3</td><td>100%</td><td>55%</td><td>35%</td><td>25%</td><td>20%</td><td>12%</td></tr>
          <tr><td>Weapon Lv4</td><td>60%</td><td>35%</td><td>25%</td><td>20%</td><td>12%</td><td>7%</td></tr>
          <tr><td>Armor</td><td>60%</td><td>35%</td><td>25%</td><td>20%</td><td>12%</td><td>7%</td></tr>
        </tbody>
      </table></div>
      <h3 id="enrich-materials-higher-odds">Enrich Materials (higher odds)</h3>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Equipment</th>
            <th>+5</th>
            <th>+6</th>
            <th>+7</th>
            <th>+8</th>
            <th>+9</th>
            <th>+10</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Weapon Lv1</td><td>100%</td><td>100%</td><td>100%</td><td>65%</td><td>45%</td><td>35%</td></tr>
          <tr><td>Weapon Lv2</td><td>100%</td><td>100%</td><td>65%</td><td>45%</td><td>35%</td><td>30%</td></tr>
          <tr><td>Weapon Lv3</td><td>100%</td><td>65%</td><td>45%</td><td>35%</td><td>30%</td><td>22%</td></tr>
          <tr><td>Weapon Lv4</td><td>70%</td><td>45%</td><td>35%</td><td>30%</td><td>22%</td><td>17%</td></tr>
          <tr><td>Armor</td><td>70%</td><td>45%</td><td>35%</td><td>30%</td><td>22%</td><td>17%</td></tr>
        </tbody>
      </table></div>
      <h3 id="blacksmith-blessing-bsb">Blacksmith Blessing (BSB)</h3>
      <ul>
        <li>Works only with <strong>Normal or HD Elunium</strong>.</li>
        <li>Adds <strong>+5%</strong> success rate.</li>
        <li>Your gear <strong>won&apos;t break</strong> or <strong>drop below +7</strong> while using it.
          <ul>
            <li>1 Blacksmith Blessing is required to refine from +4 to +5.</li>
            <li>2 Blacksmith Blessings are required to refine from +5 to +6.</li>
            <li>3 Blacksmith Blessings are required to refine from +7 to +8.</li>
            <li>4 Blacksmith Blessings are required to refine from +9 to +10.</li>
          </ul>
        </li>
      </ul>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Equipment</th>
            <th>+5</th>
            <th>+6</th>
            <th>+7</th>
            <th>+8</th>
            <th>+9</th>
            <th>+10</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Weapon Lv1</td><td>100%</td><td>100%</td><td>100%</td><td>60%</td><td>40%</td><td>30%</td></tr>
          <tr><td>Weapon Lv2</td><td>100%</td><td>100%</td><td>60%</td><td>40%</td><td>30%</td><td>25%</td></tr>
          <tr><td>Weapon Lv3</td><td>100%</td><td>60%</td><td>40%</td><td>30%</td><td>25%</td><td>17%</td></tr>
          <tr><td>Weapon Lv4</td><td>60%</td><td>40%</td><td>30%</td><td>25%</td><td>17%</td><td>12%</td></tr>
          <tr><td>Armor</td><td>60%</td><td>40%</td><td>30%</td><td>25%</td><td>17%</td><td>12%</td></tr>
        </tbody>
      </table></div>
      <h3 id="shadow-equipment-refine">Shadow Equipment Refine</h3>
      <p>Buy and refine with <strong>Nero Shadow Orbs</strong> (10 per item). Refine cost: <strong>200,000 zeny</strong>.</p>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Level</th>
            <th>+5</th>
            <th>+6</th>
            <th>+7</th>
            <th>+8</th>
            <th>+9</th>
            <th>+10</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Shadow gear</td><td>60%</td><td>60%</td><td>40%</td><td>20%</td><td>20%</td><td>10%</td></tr>
        </tbody>
      </table></div>
      <ul>
        <li><strong>Cannot drop below +4</strong> once you reach +4.</li>
        <li><strong>Cannot drop below +7</strong> once you reach +7.</li>
      </ul>
    </>
  );
}
