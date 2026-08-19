import { NextResponse } from "next/server";

const BEARER = [{ BearerAuth: [] }];

const spec = {
  openapi: "3.0.0",
  info: {
    title: "NeRO API",
    version: "1.0.0",
    description: "API untuk website NeRO Ragnarok Online private server.\n\n**Auth:** Login dulu via `POST /api/account/login`, copy `token` dari response, lalu klik tombol **Authorize 🔓** di atas dan paste tokennya.",
  },
  servers: [{ url: "http://localhost:3000" }],
  components: {
    securitySchemes: {
      BearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
      },
    },
  },
  tags: [
    { name: "Auth",  description: "Login akun" },
    { name: "Account", description: "Manajemen akun (butuh login)" },
    { name: "Stats",   description: "Leaderboard & data publik" },
    { name: "Me",      description: "Data akun sendiri (butuh login)" },
  ],
  paths: {
    // ── AUTH ──────────────────────────────────────────────────────────────────
    "/api/account/login": {
      post: {
        tags: ["Auth"],
        summary: "Login akun",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["userid", "password"],
                properties: {
                  userid:   { type: "string", example: "Admin_1" },
                  password: { type: "string", example: "tester" },
                },
              },
            },
          },
        },
        responses: {
          200: {
            description: "Berhasil — cookie `nero_sid` di-set otomatis",
            content: {
              "application/json": {
                example: { ok: true, data: { userid: "Admin_1" } },
              },
            },
          },
          400: { description: "Username/password kosong" },
        },
      },
    },

    // ── CHANGE PASSWORD ───────────────────────────────────────────────────────
    "/api/account/changepw": {
      post: {
        tags: ["Account"],
        summary: "Ganti password",
        security: BEARER,
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["current", "password"],
                properties: {
                  current:  { type: "string", example: "passwordlama" },
                  password: { type: "string", example: "passwordbaru" },
                },
              },
            },
          },
        },
        responses: {
          200: { description: "Berhasil", content: { "application/json": { example: { ok: true } } } },
          401: { description: "Belum login" },
        },
      },
    },

    // ── CHANGE EMAIL ──────────────────────────────────────────────────────────
    "/api/account/changeemail": {
      post: {
        tags: ["Account"],
        summary: "Ganti email",
        security: BEARER,
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["email", "current"],
                properties: {
                  email:   { type: "string", example: "baru@email.com" },
                  current: { type: "string", example: "passwordmu" },
                },
              },
            },
          },
        },
        responses: {
          200: { description: "Berhasil", content: { "application/json": { example: { ok: true } } } },
          401: { description: "Belum login" },
        },
      },
    },

    // ── ME ────────────────────────────────────────────────────────────────────
    "/api/stats/me": {
      get: {
        tags: ["Me"],
        summary: "Data akun sendiri (karakter + donasi)",
        security: BEARER,
        responses: {
          200: {
            description: "Berhasil",
            content: {
              "application/json": {
                example: {
                  ok: true,
                  data: {
                    account: { account_id: "12345", userid: "Admin_1", email: "email@contoh.com", sex: "M", group_id: 0, cash_point: 5000 },
                    characters: [{ name: "HeroKu", class: 4008, base_level: 99, job_level: 70, zeny: 1000000, online: 0, guild: "Valhalla" }],
                    donations: [],
                  },
                },
              },
            },
          },
          401: { description: "Belum login" },
        },
      },
    },

    // ── DONATION ─────────────────────────────────────────────────────────────
    "/api/donation": {
      get: {
        tags: ["Me"],
        summary: "CP balance + riwayat donasi",
        security: BEARER,
        responses: {
          200: {
            description: "Berhasil",
            content: {
              "application/json": {
                example: {
                  ok: true,
                  data: {
                    balance: 23800,
                    history: [{ id: 1, ref: "TXN-ABC123", credits: 5000, amount: "50000", currency: "IDR", status: "Completed", date: "2026-08-18", item: "Cash Point", note: null }],
                  },
                },
              },
            },
          },
          401: { description: "Belum login" },
        },
      },
    },

    // ── MVP ───────────────────────────────────────────────────────────────────
    "/api/stats/mvp": {
      get: {
        tags: ["Stats"],
        summary: "MVP Leaderboard — total MVP kill terbanyak",
        responses: {
          200: {
            description: "Berhasil",
            content: {
              "application/json": {
                example: {
                  ok: true,
                  data: [{ name: "Jagoan", class: 4008, base_level: 99, guild: "Valhalla", total_kills: 42 }],
                },
              },
            },
          },
        },
      },
    },

    // ── PVP ───────────────────────────────────────────────────────────────────
    "/api/stats/pvp": {
      get: {
        tags: ["Stats"],
        summary: "PvP Leaderboard — kills, deaths, streaks",
        responses: {
          200: {
            description: "Berhasil",
            content: {
              "application/json": {
                example: {
                  ok: true,
                  data: [{ name: "Jagoan", class: 4008, base_level: 99, guild: "Valhalla", kills: 100, deaths: 20, streaks: 10 }],
                },
              },
            },
          },
        },
      },
    },

    // ── WOE ───────────────────────────────────────────────────────────────────
    "/api/stats/woe": {
      get: {
        tags: ["Stats"],
        summary: "WoE — guild dengan castle terbanyak",
        responses: {
          200: {
            description: "Berhasil",
            content: {
              "application/json": {
                example: {
                  ok: true,
                  data: [{ guild: "Valhalla", guild_lv: 10, average_lv: 99, online_members: 5, castles: 3 }],
                },
              },
            },
          },
        },
      },
    },

    // ── ZENY ──────────────────────────────────────────────────────────────────
    "/api/stats/zeny": {
      get: {
        tags: ["Stats"],
        summary: "Zeny Rankings — karakter terkaya",
        responses: {
          200: {
            description: "Berhasil",
            content: {
              "application/json": {
                example: {
                  ok: true,
                  data: [{ name: "KayaRaya", class: 10, base_level: 99, zeny: 9999999999, guild: null }],
                },
              },
            },
          },
        },
      },
    },
  },
};

export function GET() {
  return NextResponse.json(spec);
}
