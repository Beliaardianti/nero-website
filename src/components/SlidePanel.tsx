"use client";
import { useEffect } from "react";
import { usePanel } from "@/context/PanelContext";
import { useAuth } from "@/context/AuthContext";
import ServerPanel from "./panels/ServerPanel";
import DownloadPanel from "./panels/DownloadPanel";
import SoonPanel from "./panels/SoonPanel";
import LoginPanel from "./panels/LoginPanel";
import AccountPanel from "./panels/AccountPanel";
import DonationPanel from "./panels/DonationPanel";

const ICONS: Record<string, string> = {
  server: "ti-scroll",
  download: "ti-download",
  donation: "ti-heart",
  login: "ti-login",
  register: "ti-user-plus",
  account: "ti-user-circle",
};
const TITLES: Record<string, string> = {
  server: "Server Detail",
  download: "Download",
  donation: "Donation",
  login: "Login",
  register: "Create Account",
  account: "My Account",
};

function PanelContent() {
  const { panel } = usePanel();
  switch (panel) {
    case "server":   return <ServerPanel />;
    case "download": return <DownloadPanel />;
    case "donation": return <DonationPanel />;
    case "login":    return <LoginPanel />;
    case "register": return <SoonPanel message="Account registration is being finished up. Check back soon!" />;
    case "account":  return <AccountPanel />;
    default:         return null;
  }
}

export default function SlidePanel() {
  const { panel, closePanel, openPanel } = usePanel();
  const { loggedIn } = useAuth();
  const isOpen = panel !== null;

  // Redirect login→account when already logged in
  useEffect(() => {
    if (panel === "login" && loggedIn) openPanel("account");
  }, [panel, loggedIn, openPanel]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") closePanel(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [closePanel]);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={closePanel}
        className={`fixed inset-0 bg-black/50 z-20 transition-opacity duration-300 ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      />

      {/* Panel */}
      <aside className={`panel-slide ${isOpen ? "show" : ""}`}>
        {panel && (
          <>
            <div className="flex items-center gap-3 px-6 py-5 border-b border-(--line)">
              <i className={`ti ${ICONS[panel]} text-2xl text-(--gold)`} />
              <h2 className="text-lg font-semibold text-(--gold) tracking-wide">{TITLES[panel]}</h2>
              <button
                onClick={closePanel}
                className="ml-auto text-(--muted) hover:text-white text-2xl leading-none transition"
              >
                &times;
              </button>
            </div>
            <div className="px-6 py-5 overflow-y-auto flex-1">
              <PanelContent />
            </div>
          </>
        )}
      </aside>
    </>
  );
}
