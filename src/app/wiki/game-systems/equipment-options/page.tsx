import type { Metadata } from "next";
export const metadata: Metadata = { title: "Equipment Options — NeRO" };

export default function EquipmentOptionsPage() {
  return (
    <>
      <h1 id="equipment-options">Equipment Options</h1>
      <p>Custom gear can roll <strong>random bonus options</strong> (a gacha-style system). Each piece has an <strong>Option 1</strong> and <strong>Option 2</strong> slot.</p>
      <h3 id="rules">Rules</h3>
      <ul>
        <li><strong>Option 1:</strong> Pay <strong>1,000,000 zeny + 2 Nero Token</strong> for a random Option 1. Works on gear from <strong>+0 to +10</strong>.</li>
        <li><strong>Option 2:</strong> Pay <strong>2,000,000 zeny + 4 Nero Token</strong> for a random Option 2. Works only on gear from <strong>+7 to +10</strong>.</li>
        <li>You can roll an option a <strong>maximum of 10 times</strong> per equipment. To keep rolling on the same gear, pay <strong>2,000,000 zeny</strong> to reset.</li>
        <li>To keep the option but change only its <strong>value</strong>, use a <strong>Nero Magnifier</strong>.</li>
        <li>Options stack across pieces, so the same stat can appear on multiple slots.</li>
      </ul>
      <h3 id="nero-magnifier-re-roll-option-values">Nero Magnifier — Re-roll Option Values</h3>
      <p>Re-rolls only the value of an equipment option or costume garment enchant. Re-rolling basic gear gives a random value.<br /></p>
      <p>The table below applies only to <strong>Costume Garment Enchant</strong> re-rolls:</p>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Tier Upgrade</th>
            <th>Chance</th>
            <th>Ascension Stone needed</th>
            <th>Nero Magnifier needed</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>I → II</td><td>55%</td><td>1</td><td>1</td></tr>
          <tr><td>II → III</td><td>30%</td><td>1</td><td>1</td></tr>
          <tr><td>III → IV</td><td>15%</td><td>2</td><td>1</td></tr>
          <tr><td>IV → V</td><td>7%</td><td>2</td><td>1</td></tr>
        </tbody>
      </table></div>
    </>
  );
}
