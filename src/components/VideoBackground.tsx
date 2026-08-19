"use client";
export default function VideoBackground({ dim = true }: { dim?: boolean }) {
  return (
    <div className="pagebg">
      <video autoPlay muted loop playsInline>
        <source src="/assets/nero_landingpage.mp4" type="video/mp4" />
      </video>
      <div className="pagebg-veil" style={dim ? {} : { opacity: 0 }} />
    </div>
  );
}
