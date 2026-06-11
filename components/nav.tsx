import Link from 'next/link';
import { BrandLockup } from './brand-mark';
import { ArrowRight } from 'lucide-react';

export function Nav() {
  return (
    <nav className="sticky top-0 z-50 border-b border-[var(--color-line)] bg-[rgba(247,244,236,0.78)] backdrop-blur-[20px] backdrop-saturate-[180%]">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between px-8 py-4 max-md:px-5 max-md:py-3.5">
        <div className="flex items-center gap-3">
          <Link href="#" aria-label="Neuraedge.AI home">
            <BrandLockup />
          </Link>
          <span
            className="mono hidden items-center gap-1.5 rounded-full border border-[var(--color-line)] bg-[var(--color-surface)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--color-ink-3)] shadow-[var(--shadow-sm)] lg:inline-flex"
            aria-hidden
          >
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[var(--color-success)]" />
            <span className="text-[var(--color-ink-2)]">5 brands · 11 channels</span>
          </span>
        </div>

        <div
          role="navigation"
          aria-label="Primary"
          className="flex gap-0.5 rounded-full border border-[var(--color-line)] bg-[var(--color-surface)] p-1 shadow-[var(--shadow-sm)] max-md:hidden"
        >
          {[
            ['About', '#about'],
            ['Services', '#services'],
            ['Work', '#work'],
            ['Pricing', '#pricing'],
            ['Team', '#team'],
          ].map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="rounded-full px-4 py-2 text-[13px] font-medium text-[var(--color-ink-2)] transition-colors hover:bg-[var(--color-surface-2)] hover:text-[var(--color-ink)]"
            >
              {label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="group inline-flex items-center gap-1.5 rounded-full bg-[var(--color-ink)] px-[18px] py-2.5 text-[13px] font-semibold text-[var(--color-bg)] transition-all hover:-translate-y-0.5 hover:bg-[var(--color-accent)]"
        >
          Start a project
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>
    </nav>
  );
}
