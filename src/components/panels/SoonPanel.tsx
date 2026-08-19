export default function SoonPanel({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center text-center py-12 gap-4">
      <i className="ti ti-clock-hour-4 text-5xl text-[var(--gold)]" />
      <h3 className="text-lg font-semibold text-white">Coming Soon</h3>
      <p className="text-sm text-[var(--muted)] leading-relaxed max-w-xs">{message}</p>
    </div>
  );
}
