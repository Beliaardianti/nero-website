import type { Metadata } from "next";
export const metadata: Metadata = { title: "Player Commands — NeRO" };

export default function PlayerCommandsPage() {
  return (
    <>
      <h1 id="player-commands">Player Commands</h1>
      <p>Handy in-game commands. Type them in chat.</p>
      <h3 id="movement-storage">Movement &amp; Storage</h3>
      <p><code>@go</code> · <code>@load</code> · <code>@storage</code> · <code>@guildstorage</code> · <code>@autotrade</code></p>
      <h3 id="info-utility">Info &amp; Utility</h3>
      <p><code>@iteminfo</code> · <code>@whodrops</code> · <code>@whereis</code> · <code>@mobinfo</code> · <code>@servertime</code> · <code>@commands</code> · <code>@jailtime</code> · <code>@request</code></p>
      <h3 id="autoloot">Autoloot</h3>
      <p><code>@autoloot</code> · <code>@autoloottype</code> · <code>@autolootitem</code></p>
      <h3 id="party-social">Party &amp; Social</h3>
      <p><code>@invite</code> · <code>@leave</code> · <code>@accept</code> · <code>@duel</code></p>
      <h3 id="pets-homunculus">Pets &amp; Homunculus</h3>
      <p><code>@hidepet</code> · <code>@hidepetall</code> · <code>@hominfo</code> · <code>@homstats</code></p>
      <h3 id="screen">Screen</h3>
      <p><code>@refresh</code></p>
    </>
  );
}
