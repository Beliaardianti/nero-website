"use client";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { DONATE_AMOUNTS, PAYPAL, fmtNum } from "@/lib/config";

const PAYPAL_URL = PAYPAL.sandbox
  ? "https://www.sandbox.paypal.com/cgi-bin/webscr"
  : "https://www.paypal.com/cgi-bin/webscr";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export default function DonationPanel() {
  const { username } = useAuth();
  const [selected, setSelected] = useState<number | null>(null);

  const pkg = selected !== null ? DONATE_AMOUNTS[selected] : null;

  if (!PAYPAL.email) {
    return (
      <div className="flex flex-col items-center text-center py-12 gap-4">
        <i className="ti ti-alert-circle text-5xl text-[#f0a3a3]" />
        <p className="text-sm text-(--muted)">PayPal belum dikonfigurasi. Set <code>NEXT_PUBLIC_PAYPAL_EMAIL</code> di <code>.env.local</code>.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h3 className="text-sm font-semibold text-(--gold) mb-3 uppercase tracking-wider">Pilih Paket</h3>
        <div className="grid grid-cols-1 gap-2">
          {DONATE_AMOUNTS.map((pkg, i) => (
            <button
              key={i}
              onClick={() => setSelected(i)}
              className={`flex items-center justify-between px-4 py-3 rounded-xl border text-sm transition ${
                selected === i
                  ? "border-(--gold) bg-[rgba(228,184,75,0.12)] text-(--gold)"
                  : "border-(--tline) text-(--text) hover:border-(--gold) hover:text-(--gold)"
              }`}
            >
              <span className="font-semibold">{fmtNum(pkg.cp)} CP</span>
              <span className="text-(--muted) text-xs">${pkg.usd.toFixed(2)} USD</span>
            </button>
          ))}
        </div>
      </div>

      {pkg && (
        <div className="bg-[rgba(228,184,75,0.07)] border border-[rgba(228,184,75,0.3)] rounded-xl p-4 text-sm flex flex-col gap-1">
          <div className="flex justify-between text-(--muted)">
            <span>Paket</span>
            <span className="text-white font-semibold">{fmtNum(pkg.cp)} CP</span>
          </div>
          <div className="flex justify-between text-(--muted)">
            <span>Harga</span>
            <span className="text-white font-semibold">${pkg.usd.toFixed(2)} USD</span>
          </div>
          <div className="flex justify-between text-(--muted)">
            <span>Akun</span>
            <span className="text-white font-semibold">{username || "—"}</span>
          </div>
        </div>
      )}

      {/* PayPal form — submit langsung ke PayPal */}
      <form
        action={PAYPAL_URL}
        method="post"
        target="_blank"
        onSubmit={e => { if (!pkg) { e.preventDefault(); } }}
      >
        <input type="hidden" name="cmd"           value="_xclick" />
        <input type="hidden" name="business"      value={PAYPAL.email} />
        <input type="hidden" name="item_name"     value={pkg ? `${fmtNum(pkg.cp)} Cash Points — NeRO` : ""} />
        <input type="hidden" name="amount"        value={pkg ? pkg.usd.toFixed(2) : ""} />
        <input type="hidden" name="currency_code" value="USD" />
        <input type="hidden" name="custom"        value={username || ""} />
        <input type="hidden" name="notify_url"    value={`${SITE_URL}/api/paypal/ipn`} />
        <input type="hidden" name="return"        value={`${SITE_URL}/account`} />
        <input type="hidden" name="cancel_return" value={`${SITE_URL}/`} />
        <input type="hidden" name="no_shipping"   value="1" />

        <button
          type="submit"
          disabled={!pkg}
          className="w-full flex items-center justify-center gap-2 bg-(--gold) text-[#1a1206] font-bold text-sm py-3 rounded-xl hover:bg-(--gold-soft) transition disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <i className="ti ti-brand-paypal text-lg" />
          {pkg ? `Bayar $${pkg.usd.toFixed(2)} via PayPal` : "Pilih paket dulu"}
        </button>
      </form>

      <p className="text-xs text-(--muted) text-center leading-relaxed">
        CP dikreditkan otomatis setelah pembayaran dikonfirmasi PayPal.<br />
        Biasanya dalam 1–2 menit.
        {PAYPAL.sandbox && <span className="block text-[#f0a3a3] mt-1">⚠ Mode Sandbox (testing)</span>}
      </p>
    </div>
  );
}
