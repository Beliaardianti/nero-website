"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { usePanel } from "@/context/PanelContext";
import { useAuth } from "@/context/AuthContext";
import { DISCORD_URL, fmtNum, initials } from "@/lib/config";
import { useServerStatus } from "@/lib/useServerStatus";
import VideoBackground from "@/components/VideoBackground";

const PINS = [
  { id: "server",      img: "/assets/btn_server.png",      alt: "Server Detail", left: "16.88%", top: "43.5%",  width: "7.71%", delay: 0,    swayDelay: 0 },
  { id: "download",    img: "/assets/btn_download.png",    alt: "Download",      left: "48.93%", top: "43.6%",  width: "6.97%", delay: -0.9, swayDelay: -1.3 },
  { id: "marketplace", img: "/assets/btn_marketplace.png", alt: "Marketplace",   left: "67.06%", top: "53.6%",  width: "7.06%", delay: -1.8, swayDelay: -2.6 },
  { id: "donation",    img: "/assets/btn_donation.png",    alt: "Donation",      left: "58.7%",  top: "18.6%",  width: "7.09%", delay: -2.7, swayDelay: -3.9 },
  { id: "login",       img: "/assets/btn_login.png",       alt: "Login",         left: "79.64%", top: "13.6%",  width: "6.23%", delay: -3.6, swayDelay: -5.2 },
] as const;

export default function LandingPage() {
  const { openPanel } = usePanel();
  const { loggedIn, username } = useAuth();
  const router = useRouter();
  const status = useServerStatus();

  const handlePin = (id: string) => {
    if (id === "marketplace") { router.push("/marketplace"); return; }
    if (id === "login") {
      openPanel(loggedIn ? "account" : "login");
      return;
    }
    if (id === "donation" && !loggedIn) { openPanel("login"); return; }
    openPanel(id as Parameters<typeof openPanel>[0]);
  };

  return (
    <div className="landing">
      <VideoBackground dim={false} />

      <div className="stage-wrap">
        <div className="stage">
          {/* Home bar */}
          <div className="absolute top-0 left-0 right-0 z-8 flex items-center gap-4 px-6 py-3 pointer-events-none">
            <Image
              src="/assets/logo.png"
              alt="NeRO"
              width={112}
              height={56}
              className="h-14 w-auto drop-shadow-lg pointer-events-auto cursor-pointer hover:scale-105 transition-transform"
              onClick={() => {}}
              priority
            />
            <div className="ml-auto flex items-center gap-3 pointer-events-auto">
              {/* Server status */}
              <div className="flex items-center gap-2 bg-[rgba(8,13,24,0.6)] border border-(--line) rounded-full px-3 py-1.5 backdrop-blur text-xs">
                {status === null ? (
                  <span className="text-(--muted)">…</span>
                ) : status.online ? (
                  <>
                    <span className="w-2 h-2 rounded-full bg-[#46d17f] inline-block animate-pulse" />
                    <span className="text-[#46d17f] font-medium">Online</span>
                    <span className="text-(--muted)">·</span>
                    <span className="text-white font-medium">{fmtNum(status.players)}</span>
                    <span className="text-(--muted)">players</span>
                  </>
                ) : (
                  <>
                    <span className="w-2 h-2 rounded-full bg-[#f0a3a3] inline-block" />
                    <span className="text-[#f0a3a3] font-medium">Offline</span>
                  </>
                )}
              </div>
              {/* Discord */}
              <a
                href={DISCORD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center gap-2 bg-[rgba(88,101,242,0.22)] border border-[rgba(122,133,245,0.6)] rounded-full px-4 py-2 text-[#c5cbfb] text-xs hover:bg-[#5865F2] hover:text-white hover:border-[#5865F2] transition backdrop-blur"
              >
                <i className="ti ti-brand-discord text-base" />
                <span>Discord</span>
              </a>
              {/* Auth chip */}
              {loggedIn ? (
                <button
                  onClick={() => openPanel("account")}
                  className="flex items-center gap-2 bg-[rgba(8,13,24,0.6)] border border-(--line) rounded-full pl-1 pr-4 py-1 hover:border-(--gold) hover:bg-[rgba(228,184,75,0.14)] transition backdrop-blur"
                >
                  <span className="w-8 h-8 rounded-full bg-linear-to-br from-[#E4B84B] to-[#a5761b] flex items-center justify-center text-[#1a1206] font-bold text-sm">
                    {initials(username)}
                  </span>
                  <span className="text-xs text-white font-medium">{username}</span>
                </button>
              ) : null}
            </div>
          </div>

          {/* Signpost pins */}
          {PINS.map((pin) => {
            if (pin.id === "login" && loggedIn) return null;
            return (
              <button
                key={pin.id}
                className="pin"
                style={{ left: pin.left, top: pin.top, width: pin.width }}
                onClick={() => handlePin(pin.id)}
              >
                <span className="bob" style={{ animationDelay: `${pin.delay}s` }}>
                  <Image
                    src={pin.img}
                    alt={pin.alt}
                    width={120}
                    height={120}
                    className="w-full"
                    style={{ animationDelay: `${pin.swayDelay}s` }}
                    draggable={false}
                  />
                </span>
              </button>
            );
          })}

          <div className="absolute bottom-[3%] left-1/2 -translate-x-1/2 text-white/80 text-[13px] z-3 drop-shadow pointer-events-none tracking-[0.3px]">
            Click a signpost to explore
          </div>
        </div>
      </div>
    </div>
  );
}
