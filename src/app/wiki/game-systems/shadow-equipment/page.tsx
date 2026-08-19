import type { Metadata } from "next";
export const metadata: Metadata = { title: "Shadow Equipment — NeRO" };

export default function ShadowEquipmentPage() {
  return (
    <>
      <h1 id="shadow-equipment">Shadow Equipment</h1>
      <p>Shadow gear grants powerful set bonuses but it can&apos;t be <strong>traded</strong>.</p>
      <h3 id="rules">Rules</h3>
      <ul>
        <li>Trade <strong>10 Nero Shadow Orbs</strong> for a Shadow item of your choice.</li>
        <li>Refine with <strong>10 Nero Shadow Orbs + 200,000 zeny</strong> per attempt (see <a href="/wiki/game-systems/refine-system#shadow-equipment-refine">Refine System</a>).</li>
        <li>Shadow Equipment won&apos;t drop below +7 and +9.</li>
      </ul>
    </>
  );
}
