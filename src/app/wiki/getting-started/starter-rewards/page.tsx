import type { Metadata } from "next";
export const metadata: Metadata = { title: "New Player Start — NeRO" };

export default function StarterRewardsPage() {
  return (
    <>
      <h1 id="new-player-start">New Player Start</h1>
      <p>Every new character receives:</p>
      <h3 id="starter-buff-choose-one">Starter Buff (choose one)</h3>
      <p>Pick <strong>one</strong> after creating your character. It sits in a <strong>Costume ACC / Shadow</strong> slot, is <strong>account-bound</strong>, and can be upgraded later.</p>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Option</th>
            <th>Effect</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>Reduce Damage from Demi-Human +1%</td>
          </tr>
          <tr>
            <td>2</td>
            <td>Reduce Damage from Non-Player +2%</td>
          </tr>
          <tr>
            <td>3</td>
            <td>Increase Damage to Demi-Human +1%</td>
          </tr>
          <tr>
            <td>4</td>
            <td>Increase Damage to Non-Player +2%</td>
          </tr>
          <tr>
            <td>5</td>
            <td>Increase Drop Rate +2%</td>
          </tr>
          <tr>
            <td>6</td>
            <td>Increase Max HP &amp; SP +1%</td>
          </tr>
        </tbody>
      </table></div>
      <h3 id="starting-items-per-account">Starting Items (per account)</h3>
      <ul>
        <li><strong>100,000 zeny</strong></li>
        <li><strong>1x Main Gauche [3]</strong></li>
        <li><strong>1x Zipper Bear Card</strong></li>
      </ul>
      <h3 id="freebies-per-account">Freebies (per account)</h3>
      <ul>
        <li>Battle Manual x3</li>
        <li>HE Battle Manual x3</li>
        <li>VIP 3 Days x1</li>
      </ul>
      <blockquote>
        <p>All starter items are account-bound — they can&apos;t be traded or stored in Kafra.</p>
      </blockquote>
    </>
  );
}
