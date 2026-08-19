export type WikiNavItem =
  | { type: "group"; label: string }
  | { type: "link"; label: string; href: string; sub?: boolean };

export const WIKI_NAV: WikiNavItem[] = [
  { type: "link", label: "Welcome to NeRO", href: "/wiki" },
  { type: "group", label: "Getting Started" },
  { type: "link", label: "Server Information", href: "/wiki/getting-started/server-information" },
  { type: "link", label: "New Player Start", href: "/wiki/getting-started/starter-rewards" },
  { type: "link", label: "Player Commands", href: "/wiki/getting-started/player-commands" },
  { type: "link", label: "VIP Benefits", href: "/wiki/getting-started/vip" },
  { type: "group", label: "Game Systems" },
  { type: "link", label: "Refine System", href: "/wiki/game-systems/refine-system" },
  { type: "link", label: "Equipment Options", href: "/wiki/game-systems/equipment-options" },
  { type: "link", label: "Weapon", href: "/wiki/game-systems/equipment-options/weapon", sub: true },
  { type: "link", label: "Armor", href: "/wiki/game-systems/equipment-options/armor", sub: true },
  { type: "link", label: "Shield", href: "/wiki/game-systems/equipment-options/shield", sub: true },
  { type: "link", label: "Garment", href: "/wiki/game-systems/equipment-options/garment", sub: true },
  { type: "link", label: "Shoes", href: "/wiki/game-systems/equipment-options/shoes", sub: true },
  { type: "link", label: "Shadow Equipment", href: "/wiki/game-systems/shadow-equipment" },
  { type: "link", label: "Status Sets", href: "/wiki/game-systems/shadow-equipment/status-sets", sub: true },
  { type: "link", label: "Offense Sets", href: "/wiki/game-systems/shadow-equipment/offense-sets", sub: true },
  { type: "link", label: "Lifesteal Sets", href: "/wiki/game-systems/shadow-equipment/lifesteal-sets", sub: true },
  { type: "link", label: "Earring Shadow", href: "/wiki/game-systems/shadow-equipment/earring-shadow", sub: true },
  { type: "link", label: "Era Headgear and Garment Enchant", href: "/wiki/game-systems/era-headgear-enchant" },
  { type: "link", label: "Gacha Boxes", href: "/wiki/game-systems/gacha-boxes" },
  { type: "link", label: "MVP Card Deposit & Resonance", href: "/wiki/game-systems/mvp-card-deposit" },
  { type: "link", label: "Currencies & Tokens", href: "/wiki/game-systems/currencies" },
  { type: "group", label: "Reward Exchange" },
  { type: "link", label: "Rankings", href: "/wiki/reward-exchange/pvp-and-ranks" },
  { type: "link", label: "PVP & MVP Points", href: "/wiki/reward-exchange/pvp-and-mvp-points" },
  { type: "link", label: "Nero Dungeon Scrap", href: "/wiki/reward-exchange/nero-dungeon-scrap" },
  { type: "group", label: "Content & Progression" },
  { type: "link", label: "Battle Pass", href: "/wiki/content-and-progression/battle-pass" },
  { type: "link", label: "Endless Tower", href: "/wiki/content-and-progression/endless-tower" },
  { type: "link", label: "Instances & Dungeons", href: "/wiki/content-and-progression/instances" },
];

// Wiki search index — title, section label, excerpt, url
export interface WikiIndexEntry {
  t: string;   // title
  s: string;   // section
  x: string;   // text excerpt for search
  u: string;   // url path
}

export const WIKI_INDEX: WikiIndexEntry[] = WIKI_NAV
  .filter((n): n is Extract<WikiNavItem, { type: "link" }> => n.type === "link" && n.href !== "/wiki")
  .map((n) => ({ t: n.label, s: "", x: n.label.toLowerCase(), u: n.href }));
