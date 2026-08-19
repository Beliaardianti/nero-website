"use client";
import { createContext, useContext, useState, ReactNode } from "react";

export type PanelType = "server" | "download" | "donation" | "login" | "register" | "account" | null;

interface PanelCtx {
  panel: PanelType;
  openPanel: (type: PanelType) => void;
  closePanel: () => void;
}

const PanelContext = createContext<PanelCtx>({
  panel: null,
  openPanel: () => {},
  closePanel: () => {},
});

export function PanelProvider({ children }: { children: ReactNode }) {
  const [panel, setPanel] = useState<PanelType>(null);

  const openPanel = (type: PanelType) => setPanel(type);
  const closePanel = () => setPanel(null);

  return (
    <PanelContext.Provider value={{ panel, openPanel, closePanel }}>
      {children}
    </PanelContext.Provider>
  );
}

export const usePanel = () => useContext(PanelContext);
