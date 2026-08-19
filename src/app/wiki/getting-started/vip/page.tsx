import type { Metadata } from "next";
export const metadata: Metadata = { title: "VIP Benefits — NeRO" };

export default function VipPage() {
  return (
    <>
      <h1 id="vip-benefits">VIP Benefits</h1>
      <p>VIP is available from the Item Mall and various rewards, including the Battle Pass, events, and instances.</p>
      <h3 id="while-vip-is-active">While VIP is active</h3>
      <ul>
        <li><strong>+50% EXP, Job, and Drop rate</strong></li>
        <li><strong>All dishes +3</strong> (stat food bonus)</li>
        <li><strong>Storage limit +300</strong></li>
        <li>Support buffs: <strong>Suffragium, Impositio, Assumptio, Spirit Link, Magnificat, Agility, Blessing</strong></li>
      </ul>
      <blockquote>
        <p>Tip: Earn VIP time for free through the Battle Pass, instances, events, and Gacha Boxes.</p>
      </blockquote>
    </>
  );
}
