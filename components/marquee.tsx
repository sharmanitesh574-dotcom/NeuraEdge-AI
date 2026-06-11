const items = [
  { label: 'DASHBOARDS', color: 'orange' },
  { label: 'FORECASTING', color: 'violet' },
  { label: 'AD AUTOMATION', color: 'orange' },
  { label: 'MARGIN ENGINES', color: 'cyan' },
  { label: 'WEEKLY REPORTS', color: 'violet' },
  { label: 'BUYBOX MONITORING', color: 'orange' },
  { label: 'SQP ANALYSIS', color: 'cyan' },
  { label: 'REPLENISHMENT', color: 'violet' },
];

const colorMap: Record<string, string> = {
  orange: 'text-[var(--color-accent)]',
  violet: 'text-[#a78bfa]',
  cyan: 'text-[var(--color-cyan)]',
};

export function Marquee() {
  const all = [...items, ...items];
  return (
    <div
      aria-hidden
      className="relative overflow-hidden border-y border-[rgba(255,255,255,0.06)] bg-[var(--color-ink)] py-7 text-[var(--color-bg)]"
    >
      {/* Fade edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-[var(--color-ink)] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-[var(--color-ink)] to-transparent" />

      <div className="marquee-track flex gap-16 whitespace-nowrap">
        {all.map((item, i) => (
          <div
            key={`${item.label}-${i}`}
            className="flex flex-shrink-0 items-center gap-4 text-[24px] font-semibold tracking-[-0.02em]"
          >
            <span className="opacity-95">{item.label}</span>
            <span className={`text-[12px] ${colorMap[item.color]}`}>◆</span>
          </div>
        ))}
      </div>
    </div>
  );
}
