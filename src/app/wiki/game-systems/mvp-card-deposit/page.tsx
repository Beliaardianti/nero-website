import type { Metadata } from "next";
export const metadata: Metadata = { title: "MVP Card Deposit & Resonance — NeRO" };

export default function MvpCardDepositPage() {
  return (
    <>
      <h1 id="mvp-card-deposit-resonance">MVP Card Deposit &amp; Resonance</h1>
      <p>Deposit MVP and mini-boss cards into your <strong>archive</strong> to permanently gain their <strong>Card Resonance</strong> buff — you keep the buff without wearing the card.</p>
      <blockquote>
        <p>&quot;The Soul of [Golden Thief Bug] has been successfully imprinted into your archive.&quot;</p>
      </blockquote>
      <h2 id="individual-card-buffs">Individual Card Buffs</h2>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Card</th>
            <th>Buff</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Amon Ra</td><td>INT +3</td></tr>
          <tr><td>Assassin Cross Eremes</td><td>Critical Damage +3%</td></tr>
          <tr><td>Atroce</td><td>ATK +15</td></tr>
          <tr><td>Bacsojin</td><td>Max SP +2%, SP Recovery +2%</td></tr>
          <tr><td>Baphomet</td><td>ATK +10, Physical Splash Damage +2%</td></tr>
          <tr><td>Beelzebub</td><td>Variable Cast -3%</td></tr>
          <tr><td>Boitata</td><td>Fire Damage +3%</td></tr>
          <tr><td>Dark Lord</td><td>Fire Damage +3%</td></tr>
          <tr><td>Detale</td><td>Max HP +3%, Boss Damage Reduction +2%</td></tr>
          <tr><td>Doppelganger</td><td>ASPD +2%</td></tr>
          <tr><td>Dracula</td><td>Max SP +3%, SP Recovery +3%</td></tr>
          <tr><td>Drake</td><td>Medium Size Damage +2%</td></tr>
          <tr><td>Eddga</td><td>AGI +3</td></tr>
          <tr><td>Evil Snake Lord</td><td>INT +2, MDEF +3</td></tr>
          <tr><td>Fallen Bishop Hibram</td><td>MATK +3%</td></tr>
          <tr><td>Garm / Hatii</td><td>Water Resistance +2%, Max HP +2%</td></tr>
          <tr><td>Gloom Under Night</td><td>Holy &amp; Shadow Damage +3%</td></tr>
          <tr><td>Golden Thief Bug</td><td>MDEF +5, Neutral Resistance +2%</td></tr>
          <tr><td>High Priest Margaretha</td><td>Recovery from Healing Items +5%</td></tr>
          <tr><td>High Wizard Katrinn</td><td>Magic Damage +2%</td></tr>
          <tr><td>Ifrit</td><td>All Stats +1</td></tr>
          <tr><td>Incantation Samurai</td><td>Ignore DEF +2%</td></tr>
          <tr><td>Kiel-D-01</td><td>Variable Cast -2%, ASPD +1%</td></tr>
          <tr><td>Stormy Knight</td><td>Water Damage +3%</td></tr>
          <tr><td>Ktullanux</td><td>Water Resistance +3%</td></tr>
          <tr><td>Lady Tanee</td><td>Max SP +5%</td></tr>
          <tr><td>Lord Knight Seyren</td><td>STR +2, ATK +10</td></tr>
          <tr><td>Lord of Death</td><td>Status Resistance +5%</td></tr>
          <tr><td>Maya</td><td>Reflect Magic Damage +2%</td></tr>
          <tr><td>Mistress</td><td>SP Cost -2%</td></tr>
          <tr><td>Moonlight Flower</td><td>Movement Speed +3%</td></tr>
          <tr><td>Orc Hero</td><td>STR +3</td></tr>
          <tr><td>Orc Lord</td><td>Reflect Physical Damage +2%</td></tr>
          <tr><td>Osiris</td><td>VIT +3</td></tr>
          <tr><td>Pharaoh</td><td>Max SP +3%</td></tr>
          <tr><td>Phreeoni</td><td>HIT +15</td></tr>
          <tr><td>RSX-0806</td><td>Max HP +3%</td></tr>
          <tr><td>Sniper Cecil</td><td>HIT +10, Critical +3</td></tr>
          <tr><td>Tao Gunka</td><td>Max HP +5%, DEF -5</td></tr>
          <tr><td>Thanatos</td><td>Ignore DEF +3%</td></tr>
          <tr><td>Turtle General</td><td>Physical Damage +3%</td></tr>
          <tr><td>Valkyrie Randgris</td><td>Demi-Human Damage +2%</td></tr>
          <tr><td>Vesper</td><td>Ignore MDEF +3%</td></tr>
          <tr><td>Whitesmith Howard</td><td>Weight Limit +1000</td></tr>
          <tr><td>Ygnizem</td><td>Max HP +2%, Max SP +2%</td></tr>
          <tr><td>Angeling</td><td>Recovery from Healing Items +5%</td></tr>
          <tr><td>Arc Angeling</td><td>SP Recovery +5%, Max SP +2%</td></tr>
          <tr><td>Dark Illusion</td><td>MATK +10</td></tr>
          <tr><td>Deviling</td><td>Neutral Resistance +2%</td></tr>
          <tr><td>Ghostring</td><td>Demi-Human Resistance +2%</td></tr>
        </tbody>
      </table></div>
      <h2 id="collection-bonuses">Collection Bonuses</h2>
      <p>Depositing a full themed set grants an <strong>extra</strong> bonus on top of the individual buffs.</p>
      <div className="tbl-wrap"><table>
        <thead>
          <tr>
            <th>Collection</th>
            <th>Members</th>
            <th>Bonus</th>
          </tr>
        </thead>
        <tbody>
          <tr><td><strong>Elemental Lords</strong></td><td>Dark Lord + Stormy Knight + Boitata</td><td>Fire, Water &amp; Wind Resistance +3%</td></tr>
          <tr><td><strong>Bio Laboratory Elite</strong></td><td>Lord Knight Seyren + High Wizard Katrinn + High Priest Margaretha + Assassin Cross Eremes + Whitesmith Howard + Sniper Cecil</td><td>ATK +10, MATK +10</td></tr>
          <tr><td><strong>Ancient Kings</strong></td><td>Amon Ra + Pharaoh + Osiris</td><td>Max HP +2%, Max SP +2%</td></tr>
          <tr><td><strong>Divine Guardians</strong></td><td>Golden Thief Bug + Valkyrie Randgris + Tao Gunka</td><td>Max HP +3%, Boss Damage Reduction +2%</td></tr>
          <tr><td><strong>Lords of Chaos</strong></td><td>Ifrit + Fallen Bishop Hibram + Beelzebub</td><td>Physical Damage +2%, Magic Damage +2%</td></tr>
          <tr><td><strong>Mechanical Genius</strong></td><td>Kiel-D-01 + RSX-0806 + Vesper</td><td>Variable Cast Time -1%, Ignore MDEF +2%</td></tr>
          <tr><td><strong>Lords of War</strong></td><td>Atroce + Turtle General + Orc Hero</td><td>ATK +15, HIT +10</td></tr>
          <tr><td><strong>Blade of Destiny</strong></td><td>Thanatos + Incantation Samurai + Doppelganger</td><td>Ignore DEF +2%, ASPD +1%</td></tr>
          <tr><td><strong>Night Stalkers</strong></td><td>Moonlight Flower + Dracula + Lord of Death</td><td>Movement Speed +2%, Status Resistance +3%</td></tr>
          <tr><td><strong>Dragon Lords</strong></td><td>Detale + Garm (Hatii) + Drake</td><td>Boss Damage +2%, Boss Damage Reduction +2%</td></tr>
          <tr><td><strong>Shadow Illusion</strong></td><td>Dark Illusion + Dark Lord</td><td>Variable Cast Time -3%</td></tr>
          <tr><td><strong>Full MVP Collection</strong></td><td>Deposit all MVP Cards</td><td>All Stats +2, ATK +15, MATK +15, Max HP +3%, Max SP +3%</td></tr>
        </tbody>
      </table></div>
    </>
  );
}
