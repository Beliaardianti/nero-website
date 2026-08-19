import { DOWNLOAD_URL } from "@/lib/config";

export default function DownloadPanel() {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm text-[var(--muted)] leading-relaxed mb-1">
        Download the NeRO game client and patcher to begin your adventure.
      </p>
      {[
        ["Client size", "TBC"],
        ["OS", "Windows 10 / 11"],
      ].map(([k, v]) => (
        <div key={k} className="flex justify-between py-2 border-b border-[var(--line)] text-sm">
          <span className="text-[var(--muted)]">{k}</span>
          <span className="text-white font-medium">{v}</span>
        </div>
      ))}
      <a
        href={DOWNLOAD_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 block w-full text-center bg-[var(--gold)] text-[#1a1206] font-semibold text-sm py-3 rounded-lg hover:bg-[var(--gold-soft)] transition tracking-wide"
      >
        Download Full Client
      </a>
    </div>
  );
}
