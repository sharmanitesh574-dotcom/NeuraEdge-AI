interface BrandMarkProps {
  size?: number;
  className?: string;
}

export function BrandMark({ size = 34, className }: BrandMarkProps) {
  return (
    <span
      aria-hidden
      className={className}
      style={{
        width: size,
        height: size,
        background: 'var(--color-ink)',
        borderRadius: 9,
        display: 'grid',
        placeItems: 'center',
        boxShadow: '0 4px 14px -3px rgba(11,11,13,0.4), inset 0 0 0 1px rgba(255,255,255,0.04)',
        flexShrink: 0,
      }}
    >
      <svg viewBox="0 0 40 40" width={size} height={size} xmlns="http://www.w3.org/2000/svg">
        <line x1="13.5" y1="26.5" x2="26.5" y2="13.5" stroke="#ff4f0a" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="12" cy="28" r="4" fill="#ff4f0a" />
        <circle cx="28" cy="12" r="4" fill="#ff4f0a" />
      </svg>
    </span>
  );
}

export function BrandLockup({ size = 34 }: { size?: number }) {
  return (
    <span className="flex items-center gap-3">
      <BrandMark size={size} />
      <span className="font-extrabold text-[17px] tracking-[-0.02em] text-[var(--color-ink)]">
        Neuraedge<span className="text-[var(--color-accent)]">.</span>AI
      </span>
    </span>
  );
}
