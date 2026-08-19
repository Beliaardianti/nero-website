import VideoBackground from "./VideoBackground";
import Header from "./Header";

export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <VideoBackground />
      <div className="relative z-[1] min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-10">
          {children}
        </main>
      </div>
    </>
  );
}
