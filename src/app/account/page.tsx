"use client";
import { useState, useEffect } from "react";
import PageShell from "@/components/PageShell";
import { useAuth } from "@/context/AuthContext";
import { usePanel } from "@/context/PanelContext";
import { NeroAPI } from "@/lib/api";
import { fmtNum, fmtRp, initials } from "@/lib/config";
import { pwFirstError, pwCheck } from "@/lib/password";

const JOB_NAMES: Record<number, string> = {
  0:"Novice",1:"Swordman",2:"Mage",3:"Archer",4:"Acolyte",5:"Merchant",6:"Thief",
  7:"Knight",8:"Priest",9:"Wizard",10:"Blacksmith",11:"Hunter",12:"Assassin",14:"Crusader",
  15:"Monk",16:"Sage",17:"Rogue",18:"Alchemist",19:"Bard",20:"Dancer",23:"Super Novice",
  24:"Gunslinger",25:"Ninja",4001:"Novice High",4002:"Swordman High",4003:"Mage High",
  4004:"Archer High",4005:"Acolyte High",4006:"Merchant High",4007:"Thief High",
  4008:"Lord Knight",4009:"High Priest",4010:"High Wizard",4011:"Whitesmith",4012:"Sniper",
  4013:"Assassin Cross",4015:"Paladin",4016:"Champion",4017:"Professor",4018:"Stalker",
  4019:"Creator",4020:"Clown",4021:"Gypsy",
};
const jobName = (c: number) => JOB_NAMES[c] || `Class ${c}`;

type Tab = "details" | "security" | "donation";

interface AccountData {
  account?: {
    userid?: string; email?: string; account_id?: string; lastlogin?: string;
    registered?: string; sex?: string; group_id?: number; state?: number; cash_point?: number;
  };
  characters?: Array<{ name: string; class: number; base_level: number; job_level: number; zeny: number; guild?: string; online: number; }>;
}

interface DonationData {
  balance: number;
  history: Array<{ id: number; ref: string; credits: number; amount: string; currency: string; status: string; date: string; item: string; note: string | null; }>;
}

function Inp({ id, ...props }: { id: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      id={id}
      className="w-full bg-[rgba(255,255,255,0.07)] border border-[var(--tline)] rounded-lg px-3 py-2.5 text-sm text-white outline-none focus:border-[var(--gold)] transition mt-1.5 disabled:opacity-50"
      {...props}
    />
  );
}

function Msg({ msg }: { msg: { text: string; ok: boolean } | null }) {
  if (!msg) return null;
  return (
    <div className={`text-xs px-3 py-2.5 rounded-lg mb-3 ${msg.ok ? "bg-[rgba(70,209,127,0.12)] border border-[rgba(70,209,127,0.5)] text-[#8ce0b4]" : "bg-[rgba(226,75,74,0.12)] border border-[rgba(226,75,74,0.5)] text-[#f0a3a3]"}`}>
      {msg.text}
    </div>
  );
}

export default function AccountPage() {
  const { loggedIn, username, logout } = useAuth();
  const { openPanel } = usePanel();
  const [tab, setTab] = useState<Tab>("details");
  const [data, setData] = useState<AccountData | null>(null);
  const [donationData, setDonationData] = useState<DonationData | null>(null);

  // Security form
  const [oldPw, setOldPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [newPw2, setNewPw2] = useState("");
  const [pwMsg, setPwMsg] = useState<{ text: string; ok: boolean } | null>(null);
  const [pwLoading, setPwLoading] = useState(false);

  // Email form
  const [newMail, setNewMail] = useState("");
  const [mailPw, setMailPw] = useState("");
  const [mailMsg, setMailMsg] = useState<{ text: string; ok: boolean } | null>(null);
  const [mailLoading, setMailLoading] = useState(false);

  useEffect(() => {
    if (!loggedIn) return;
    NeroAPI.get<AccountData>("me").then(d => setData(d));
    NeroAPI.getUrl<DonationData>("/api/donation").then(r => {
      if (r.ok && r.data) setDonationData(r.data);
    });
  }, [loggedIn]);

  if (!loggedIn) {
    return (
      <PageShell>
        <div className="flex items-center gap-6 bg-[rgba(8,13,24,0.7)] border border-[var(--line)] rounded-2xl p-8 max-w-lg mx-auto mt-16">
          <i className="ti ti-lock text-4xl text-(--muted)" />
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-white mb-1">You are not signed in</h3>
            <p className="text-sm text-(--muted)">Log in to view your characters, donations and account settings.</p>
          </div>
          <button
            onClick={() => openPanel("login")}
            className="bg-[var(--gold)] text-[#1a1206] font-semibold text-sm px-5 py-2.5 rounded-lg hover:bg-[var(--gold-soft)] transition"
          >
            Log in
          </button>
        </div>
      </PageShell>
    );
  }

  const n = (data?.account?.userid) || username || "Adventurer";
  const demo = !data;
  const chars = data?.characters || [];
  const totalZeny = chars.reduce((s, c) => s + (Number(c.zeny) || 0), 0);
  const cp = donationData ? fmtNum(donationData.balance) : (data?.account?.cash_point != null ? fmtNum(data.account.cash_point) : "—");

  const doChangePw = async () => {
    if (!oldPw) return setPwMsg({ text: "Enter your current password.", ok: false });
    const err = pwFirstError(newPw, username);
    if (err) return setPwMsg({ text: err, ok: false });
    if (newPw !== newPw2) return setPwMsg({ text: "New passwords do not match.", ok: false });
    setPwLoading(true);
    const res = await NeroAPI.post("/api/account/changepw", { current: oldPw, password: newPw });
    setPwLoading(false);
    if (res.ok) { setPwMsg({ text: "Password updated.", ok: true }); setOldPw(""); setNewPw(""); setNewPw2(""); }
    else setPwMsg({ text: res.error || "Could not update.", ok: false });
  };

  const doChangeMail = async () => {
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(newMail)) return setMailMsg({ text: "Enter a valid email.", ok: false });
    if (!mailPw) return setMailMsg({ text: "Confirm with your password.", ok: false });
    setMailLoading(true);
    const res = await NeroAPI.post("/api/account/changeemail", { email: newMail, current: mailPw });
    setMailLoading(false);
    if (res.ok) { setMailMsg({ text: "Email updated.", ok: true }); NeroAPI.get<AccountData>("me").then(d => setData(d)); }
    else setMailMsg({ text: res.error || "Could not update.", ok: false });
  };

  const pwRules = pwCheck(newPw, username);

  const TABS: { key: Tab; label: string; icon: string }[] = [
    { key: "details",  label: "Account Details", icon: "ti-user" },
    { key: "security", label: "Security",         icon: "ti-lock" },
    { key: "donation", label: "Donations & CP",   icon: "ti-heart" },
  ];

  return (
    <PageShell>
      <h1 className="text-2xl font-bold text-(--gold) mb-6">My Account</h1>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 border-b border-[var(--line)] pb-2">
        {TABS.map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition ${tab === t.key ? "bg-[rgba(228,184,75,0.15)] text-(--gold) font-medium" : "text-(--muted) hover:text-white"}`}
          >
            <i className={`ti ${t.icon}`} />{t.label}
          </button>
        ))}
      </div>

      {/* ── DETAILS TAB ── */}
      {tab === "details" && (
        <div className="flex flex-col gap-6">
          {/* Profile banner */}
          <div className="flex items-center gap-5 bg-[rgba(8,13,24,0.6)] border border-[var(--line)] rounded-2xl p-6">
            <div className="w-16 h-16 rounded-full bg-linear-to-br from-[#E4B84B] to-[#a5761b] flex items-center justify-center text-[#1a1206] font-bold text-2xl flex-shrink-0">
              {initials(n)}
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-white">{n}</h2>
              <p className="text-sm text-(--muted)">{demo ? "not connected" : (data?.account?.email || "—")}</p>
              <div className="flex gap-2 mt-2">
                <span className="text-xs px-2.5 py-1 rounded-full bg-[rgba(70,209,127,0.12)] border border-[rgba(70,209,127,0.3)] text-[#46d17f]">
                  {demo ? "Demo mode" : "Active"}
                </span>
                <span className="text-xs px-2.5 py-1 rounded-full bg-[rgba(228,184,75,0.1)] border border-[var(--line)] text-(--muted)">
                  Account #{data?.account?.account_id || "—"}
                </span>
              </div>
            </div>
            <div className="flex gap-6 text-center">
              {[["Cash Point", cp], ["Characters", demo ? "—" : String(chars.length)], ["Total Zeny", demo ? "—" : fmtNum(totalZeny)]].map(([l, v]) => (
                <div key={l}>
                  <div className="text-lg font-bold text-white">{v}</div>
                  <div className="text-xs text-(--muted)">{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Info row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[["Last login", data?.account?.lastlogin || "—"], ["Registered", data?.account?.registered || "—"], ["Gender", data?.account?.sex === "F" ? "Female" : "Male"], ["Group", (data?.account?.group_id || 0) > 0 ? "Staff" : "Player"]].map(([l, v]) => (
              <div key={l} className="bg-[rgba(8,13,24,0.5)] border border-[var(--line)] rounded-xl p-4">
                <div className="text-xs text-(--muted) mb-1">{l}</div>
                <div className="text-sm font-medium text-white">{v}</div>
              </div>
            ))}
          </div>

          {/* Characters table */}
          <div>
            <h2 className="text-base font-semibold text-(--gold) mb-3 flex items-center gap-2"><i className="ti ti-users" /> Characters</h2>
            <div className="tbl-wrap">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr>
                    {["Character","Class","Base Lv","Job Lv","Zeny","Guild","Status"].map(h => (
                      <th key={h} className="text-left px-3 py-2.5 text-xs text-(--gold) font-semibold bg-[rgba(228,184,75,0.1)] border-b border-[var(--line)]">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {chars.length === 0 ? (
                    <tr><td colSpan={7} className="px-3 py-4 text-center text-(--muted) text-sm">
                      {demo ? "Connect the backend to see your characters." : "No characters on this account yet."}
                    </td></tr>
                  ) : chars.map((c, i) => (
                    <tr key={i} className="border-b border-[rgba(255,255,255,0.06)] hover:bg-[rgba(255,255,255,0.04)]">
                      <td className="px-3 py-2.5 font-semibold text-white">{c.name}</td>
                      <td className="px-3 py-2.5 text-(--muted)">{jobName(c.class)}</td>
                      <td className="px-3 py-2.5 text-white font-medium">{c.base_level}</td>
                      <td className="px-3 py-2.5 text-(--muted)">{c.job_level}</td>
                      <td className="px-3 py-2.5 text-(--muted)">{fmtNum(c.zeny)}</td>
                      <td className="px-3 py-2.5 text-(--muted)">{c.guild || "—"}</td>
                      <td className="px-3 py-2.5">
                        <span className={`text-xs px-2 py-0.5 rounded-full ${c.online ? "bg-[rgba(70,209,127,0.15)] text-[#46d17f]" : "bg-[rgba(255,255,255,0.06)] text-(--muted)"}`}>
                          {c.online ? "Online" : "Offline"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ── SECURITY TAB ── */}
      {tab === "security" && (
        <div className="grid md:grid-cols-2 gap-6">
          {/* Change password */}
          <div className="bg-[rgba(8,13,24,0.6)] border border-[var(--line)] rounded-2xl p-6 flex flex-col gap-1">
            <h2 className="text-base font-semibold text-white mb-3 flex items-center gap-2"><i className="ti ti-lock text-(--gold)" /> Change password</h2>
            <Msg msg={pwMsg} />
            <label className="text-xs uppercase tracking-wider text-(--muted)">Current password</label>
            <Inp id="pw-old" type="password" autoComplete="current-password" value={oldPw} onChange={e => setOldPw(e.target.value)} />
            <label className="text-xs uppercase tracking-wider text-(--muted) mt-3">New password</label>
            <Inp id="pw-new" type="password" autoComplete="new-password" value={newPw} onChange={e => setNewPw(e.target.value)} />
            {newPw.length > 0 && (
              <ul className="mt-2 flex flex-col gap-1 text-xs">
                {[["len","Between 8 and 31 characters"],["upper","At least 1 uppercase letter"],["lower","At least 1 lowercase letter"],["digit","At least 1 number"],["name","Cannot contain your username"]].map(([k, txt]) => (
                  <li key={k} className={`flex items-center gap-1.5 ${pwRules[k] ? "text-[#46d17f]" : "text-[#f0a3a3]"}`}>
                    <i className={`ti ${pwRules[k] ? "ti-circle-check" : "ti-circle-x"} text-xs`} />{txt}
                  </li>
                ))}
              </ul>
            )}
            <label className="text-xs uppercase tracking-wider text-(--muted) mt-3">Confirm new password</label>
            <Inp id="pw-new2" type="password" autoComplete="new-password" value={newPw2} onChange={e => setNewPw2(e.target.value)} />
            <button
              onClick={doChangePw}
              disabled={pwLoading}
              className="mt-4 w-full bg-[var(--gold)] text-[#1a1206] font-semibold text-sm py-2.5 rounded-lg hover:bg-[var(--gold-soft)] transition disabled:opacity-60"
            >
              {pwLoading ? "Updating…" : "Update password"}
            </button>
          </div>

          {/* Change email */}
          <div className="bg-[rgba(8,13,24,0.6)] border border-[var(--line)] rounded-2xl p-6 flex flex-col gap-1">
            <h2 className="text-base font-semibold text-white mb-3 flex items-center gap-2"><i className="ti ti-mail text-(--gold)" /> Change email</h2>
            <Msg msg={mailMsg} />
            <label className="text-xs uppercase tracking-wider text-(--muted)">Current email</label>
            <Inp id="mail-cur" disabled value={demo ? "not connected" : (data?.account?.email || "—")} />
            <label className="text-xs uppercase tracking-wider text-(--muted) mt-3">New email</label>
            <Inp id="mail-new" type="email" maxLength={39} value={newMail} onChange={e => setNewMail(e.target.value)} />
            <label className="text-xs uppercase tracking-wider text-(--muted) mt-3">Confirm with your password</label>
            <Inp id="mail-pw" type="password" autoComplete="current-password" value={mailPw} onChange={e => setMailPw(e.target.value)} />
            <button
              onClick={doChangeMail}
              disabled={mailLoading}
              className="mt-4 w-full bg-[var(--gold)] text-[#1a1206] font-semibold text-sm py-2.5 rounded-lg hover:bg-[var(--gold-soft)] transition disabled:opacity-60"
            >
              {mailLoading ? "Updating…" : "Update email"}
            </button>

            <h2 className="text-base font-semibold text-white mt-6 mb-2 flex items-center gap-2"><i className="ti ti-logout text-(--muted)" /> Session</h2>
            <p className="text-xs text-(--muted) mb-3">Signs you out of this browser only.</p>
            <button
              onClick={() => logout()}
              className="w-full border border-[var(--tline)] text-(--text) text-sm py-2.5 rounded-lg hover:border-[var(--gold)] hover:text-(--gold) transition"
            >
              Log out
            </button>
          </div>
        </div>
      )}

      {/* ── DONATIONS TAB ── */}
      {tab === "donation" && (
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between bg-[rgba(8,13,24,0.6)] border border-[var(--line)] rounded-2xl p-6">
            <div>
              <div className="text-xs text-(--muted) mb-1">Current balance</div>
              <div className="text-2xl font-bold text-(--gold)">
                {donationData ? `${fmtNum(donationData.balance)} CP` : "—"}
              </div>
            </div>
            <button
              onClick={() => openPanel("donation")}
              className="flex items-center gap-2 bg-[var(--gold)] text-[#1a1206] font-semibold text-sm px-5 py-2.5 rounded-lg hover:bg-[var(--gold-soft)] transition"
            >
              <i className="ti ti-plus" /> Purchase Cash Point
            </button>
          </div>

          <div>
            <h2 className="text-base font-semibold text-(--gold) mb-3 flex items-center gap-2"><i className="ti ti-receipt" /> Donation history</h2>
            <div className="tbl-wrap">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr>
                    {["Date","Reference","Amount","CP credited","Status","Note"].map(h => (
                      <th key={h} className="text-left px-3 py-2.5 text-xs text-(--gold) font-semibold bg-[rgba(228,184,75,0.1)] border-b border-[var(--line)]">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {!donationData || donationData.history.length === 0 ? (
                    <tr><td colSpan={6} className="px-3 py-4 text-center text-(--muted) text-sm">No donations yet.</td></tr>
                  ) : donationData.history.map((d, i) => {
                    const st = (d.status || "pending").toLowerCase();
                    return (
                      <tr key={i} className="border-b border-[rgba(255,255,255,0.06)] hover:bg-[rgba(255,255,255,0.04)]">
                        <td className="px-3 py-2.5 text-(--muted)">{d.date ? new Date(d.date).toLocaleDateString("id-ID") : "—"}</td>
                        <td className="px-3 py-2.5"><code className="bg-[rgba(228,184,75,0.1)] text-(--gold-soft) text-xs px-1.5 py-0.5 rounded">{d.ref}</code></td>
                        <td className="px-3 py-2.5 text-(--muted)">{d.amount} {d.currency}</td>
                        <td className="px-3 py-2.5 text-white font-medium">{fmtNum(d.credits)} CP</td>
                        <td className="px-3 py-2.5">
                          <span className={`text-xs px-2 py-0.5 rounded-full ${st === "completed" ? "bg-[rgba(70,209,127,0.15)] text-[#46d17f]" : st === "pending" ? "bg-[rgba(228,184,75,0.15)] text-(--gold)" : "bg-[rgba(226,75,74,0.12)] text-[#f0a3a3]"}`}>
                            {st.charAt(0).toUpperCase() + st.slice(1)}
                          </span>
                        </td>
                        <td className="px-3 py-2.5 text-(--muted) text-xs">{d.note || "—"}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-(--muted) mt-3">Cash Points are credited once payment is confirmed. Pending items usually clear within a few minutes.</p>
          </div>
        </div>
      )}
    </PageShell>
  );
}
