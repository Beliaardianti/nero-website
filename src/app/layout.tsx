import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { PanelProvider } from "@/context/PanelContext";
import { MusicProvider } from "@/context/MusicContext";
import SlidePanel from "@/components/SlidePanel";
import MusicPlayer from "@/components/MusicPlayer";

export const metadata: Metadata = {
  title: "New Era Ragnarok Online — NeRO",
  description: "New Era Ragnarok Online private server — newera-ro.com",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@2.47.0/tabler-icons.min.css"
        />
      </head>
      <body className="min-h-full">
        <AuthProvider>
          <PanelProvider>
            <MusicProvider>
              {children}
              <SlidePanel />
              <MusicPlayer />
            </MusicProvider>
          </PanelProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
