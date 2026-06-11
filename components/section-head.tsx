import type { ReactNode } from 'react';
import { Reveal } from './reveal';

interface SectionHeadProps {
  tag: string;
  title: ReactNode;
  sub?: ReactNode;
  centered?: boolean;
}

export function SectionHead({ tag, title, sub, centered }: SectionHeadProps) {
  return (
    <Reveal className={centered ? 'mb-[72px] mx-auto max-w-[700px] text-center' : 'mb-[72px] max-w-[820px]'}>
      <div
        className={`mono mb-[18px] inline-flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.15em] text-[var(--color-accent)] ${centered ? 'justify-center' : ''}`}
      >
        <span aria-hidden className="h-px w-7 bg-[var(--color-accent)]" />
        {tag}
      </div>
      <h2 className="mb-[22px] text-[clamp(36px,5.2vw,64px)] font-extrabold leading-[1.02] tracking-[-0.035em] text-[var(--color-ink)]">
        {title}
      </h2>
      {sub && (
        <p className={`text-[19px] leading-[1.55] text-[var(--color-ink-2)] ${centered ? 'mx-auto max-w-[640px]' : 'max-w-[640px]'}`}>
          {sub}
        </p>
      )}
    </Reveal>
  );
}
