import Header from "@/components/Header";
import VideoBackground from "@/components/VideoBackground";
import WikiLayout from "@/components/wiki/WikiLayout";

export default function WikiRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <VideoBackground />
      <div style={{ position: "relative", zIndex: 1 }}>
        <Header />
        <WikiLayout>{children}</WikiLayout>
      </div>
    </>
  );
}
