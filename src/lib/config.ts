export const SERVER_INFO = {
  base: "x30",
  job: "x30",
  drop: "x30",
  maxbase: "99",
  maxjob: "70",
  episode: "10.3 (Abyss Lake)",
};

export const DONATE_AMOUNTS = [
  { cp: 100_000,   usd: 1.00 },
  { cp: 250_000,   usd: 2.50 },
  { cp: 500_000,   usd: 5.00 },
  { cp: 1_000_000, usd: 10.00 },
  { cp: 5_000_000, usd: 50.00 },
];

export const PAYPAL = {
  email: process.env.NEXT_PUBLIC_PAYPAL_EMAIL || "",
  sandbox: process.env.NEXT_PUBLIC_PAYPAL_SANDBOX === "true",
};

export const TRACKS = [
  { title: "The Place We Call Home", file: "/assets/place_we_call_home.mp3" },
  { title: "Theme of Prontera", file: "/assets/08.mp3" },
];

export const DISCORD_URL = "https://discord.gg/sXRqykzN3G";
export const DOWNLOAD_URL =
  "https://drive.google.com/drive/folders/1ST05UgDOSsT2Zvr3D8NG9hsgrxnw_8_r?usp=drive_link";

export const STREAMERS = [
  "AsuraLive",
  "PoringTV",
  "ValkyrieVODs",
  "MidgardMaster",
  "BraninRO",
];
export const GUILDS = [
  "Valhalla",
  "Nidhogg",
  "Ragnarok Elite",
  "Prontera Knights",
  "Shadow Covenant",
];

// Formatting helpers
export function fmtRp(n: number) {
  return "Rp " + n.toLocaleString("id-ID");
}
export function fmtNum(n: number) {
  return n.toLocaleString("en-US");
}
export function initials(name: string) {
  return (name || "A").trim().charAt(0).toUpperCase();
}

export const DB_CONFIG = {
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
};
