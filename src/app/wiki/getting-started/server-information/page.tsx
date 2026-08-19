import type { Metadata } from "next";
export const metadata: Metadata = { title: "Server Information — NeRO" };

export default function ServerInformationPage() {
  return (
    <>
      <h1 id="server-information">Server Information</h1>
      <p>The core settings of NeRO at a glance.</p>
      <h3 id="rates">Rates</h3>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Setting</th>
            <th>Value</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Base / Job / Drop</td>
            <td>x30 / x30 / x30</td>
          </tr>
          <tr>
            <td>Normal Card</td>
            <td>0.3% (subject to change based on CBT)</td>
          </tr>
          <tr>
            <td>MVP / Mini-Boss Card</td>
            <td>0.01% (PvE &amp; Deposit Only)</td>
          </tr>
          <tr>
            <td>Episode</td>
            <td>10.3 (Abyss Lake)</td>
          </tr>
        </tbody>
      </table></div>
      <h3 id="caps-limits">Caps &amp; Limits</h3>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Setting</th>
            <th>Value</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Max Base / Job Level</td>
            <td>99 / 70</td>
          </tr>
          <tr>
            <td>Max Stats</td>
            <td>99</td>
          </tr>
          <tr>
            <td>Max ASPD</td>
            <td>190</td>
          </tr>
          <tr>
            <td>Party Size</td>
            <td>12 members (bonus +10% EXP per member)</td>
          </tr>
          <tr>
            <td>Party Share Range</td>
            <td>15 levels</td>
          </tr>
          <tr>
            <td>Multi-Client</td>
            <td>2 clients max</td>
          </tr>
          <tr>
            <td>Guild Cap in Castles</td>
            <td>26 members</td>
          </tr>
        </tbody>
      </table></div>
      <h3 id="core-rules">Core Rules</h3>
      <ul>
        <li><strong>MVP HP</strong> is increased by <strong>+100%</strong>, and MVP card deposit effects are balanced.</li>
        <li><strong>PK is always ON</strong> on every MVP map.</li>
        <li><strong>Guild Alliances are disabled for now.</strong></li>
        <li><strong>Emperium HP:</strong> 300,000.</li>
        <li><strong>Zeny is universal</strong> — shared across every character on the same account (no bank needed).</li>
        <li><code>@autotrade</code> (vending) is only allowed in <strong>Morroc</strong>.</li>
      </ul>
      <p>See also: <a href="/wiki/getting-started/player-commands">Player Commands</a> · <a href="/wiki/getting-started/vip">VIP Benefits</a></p>
    </>
  );
}
