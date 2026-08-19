import type { Metadata } from "next";
export const metadata: Metadata = { title: "Earring Shadow — NeRO" };

export default function EarringShadowPage() {
  return (
    <>
      <h1 id="earring-shadow">Earring Shadow</h1>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Shadow Gear</th>
            <th>Effect</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Era of Paladin Earring</td><td>MaxHP +30 per level. At +7, MaxHP +1%. At +9, MaxHP +1%. At +10, All Stats +1.</td></tr>
          <tr><td>Era of Sorcerer Earring</td><td>MaxSP +10 per level. At +7, MaxSP +1%. At +9, MaxSP +1%. At +10, All Stats +1.</td></tr>
        </tbody>
      </table></div>
    </>
  );
}
