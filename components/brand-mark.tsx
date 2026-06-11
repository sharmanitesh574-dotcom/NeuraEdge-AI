interface BrandMarkProps {
  size?: number;
  className?: string;
}

export function BrandMark({ size = 42, className }: BrandMarkProps) {
  return (
    <span
      aria-hidden
      className={className}
      style={{
        width: size,
        height: size,
        background: 'var(--color-ink)',
        borderRadius: size * 0.24,
        display: 'grid',
        placeItems: 'center',
        boxShadow:
          '0 8px 24px -6px rgba(11,11,13,0.35), inset 0 0 0 1px rgba(255,79,10,0.18), inset 0 1px 0 rgba(255,255,255,0.08)',
        flexShrink: 0,
        position: 'relative',
      }}
    >
      <svg
        viewBox="0 0 48 48"
        width={size * 0.78}
        height={size * 0.78}
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: 'block' }}
      >
        {/* Bold geometric N monogram */}
        <g fill="#ffffff">
          {/* Left vertical stroke */}
          <rect x="10" y="10" width="5" height="28" rx="0.5" />
          {/* Right vertical stroke */}
          <rect x="33" y="10" width="5" height="28" rx="0.5" />
          {/* Diagonal — top-left of left bar to bottom-right of right bar */}
          <path d="M 10 10 L 15 10 L 38 38 L 33 38 Z" />
        </g>
        {/* Orange spark — top-right corner */}
        <circle cx="40" cy="11" r="3.6" fill="#ff4f0a" />
        {/* Inner accent on the spark for depth */}
        <circle cx="40" cy="11" r="1.4" fill="#ffd6c2" opacity="0.85" />
      </svg>
      {/* Subtle ambient glow */}
      <span
        aria-hidden
        style={{
          position: 'absolute',
          inset: -2,
          borderRadius: size * 0.28,
          background:
            'radial-gradient(circle at 80% 20%, rgba(255,79,10,0.35), transparent 65%)',
          opacity: 0.55,
          filter: 'blur(8px)',
          zIndex: -1,
          pointerEvents: 'none',
        }}
      />
    </span>
  );
}

export function BrandLockup({ size = 42 }: { size?: number }) {
  return (
    <span className="flex items-center gap-3.5">
      <BrandMark size={size} />
      <span className="flex items-baseline gap-0">
        <span
          className="font-display text-[22px] font-black leading-none tracking-[-0.035em] text-[var(--color-ink)] max-md:text-[19px]"
          style={{ fontVariationSettings: "'opsz' 144, 'SOFT' 0" }}
        >
          neuraedge
        </span>
        <span
          className="serif ml-[2px] text-[22px] leading-none text-[var(--color-accent)] max-md:text-[19px]"
          style={{ fontStyle: 'italic', fontWeight: 500 }}
        >
          .ai
        </span>
      </span>
    </span>
  );
}
