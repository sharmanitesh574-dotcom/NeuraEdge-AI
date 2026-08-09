'use client';

import { useEffect, useId, useState } from 'react';
import Link from 'next/link';
import { BrandLockup } from './brand-mark';
import { ArrowRight, Menu, X } from 'lucide-react';

const LINKS = [
  ['About', '#about'],
  ['Services', '#services'],
  ['Work', '#work'],
  ['Pricing', '#pricing'],
  ['Team', '#team'],
] as const;

export function Nav() {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <nav className="sticky top-0 z-50 border-b border-[var(--color-line)] bg-[rgba(247,244,236,0.78)] backdrop-blur-[20px] backdrop-saturate-[180%]">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between px-8 py-4 max-md:px-5 max-md:py-3.5">
        <div className="flex items-center gap-3">
          <Link href="/" aria-label="Neuraedge.AI home" onClick={() => setOpen(false)}>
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
          {LINKS.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="rounded-full px-4 py-2 text-[13px] font-medium text-[var(--color-ink-2)] transition-colors hover:bg-[var(--color-surface-2)] hover:text-[var(--color-ink)]"
            >
              {label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="group inline-flex items-center gap-1.5 rounded-full bg-[var(--color-ink)] px-[18px] py-2.5 text-[13px] font-semibold text-[var(--color-bg)] transition-all hover:-translate-y-0.5 hover:bg-[var(--color-accent)] max-md:px-3.5 max-md:py-2 max-md:text-[12px]"
          >
            Start a project
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </a>

          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-[var(--color-line)] bg-[var(--color-surface)] text-[var(--color-ink)] md:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-4 w-4" strokeWidth={2.4} /> : <Menu className="h-4 w-4" strokeWidth={2.4} />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id={menuId}
          className="border-t border-[var(--color-line)] bg-[var(--color-bg)] px-5 py-4 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-1">
            {LINKS.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-[15px] font-semibold text-[var(--color-ink)] transition-colors hover:bg-[var(--color-surface)]"
              >
                {label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-xl bg-[var(--color-ink)] px-4 py-3 text-center text-[14px] font-semibold text-[var(--color-bg)]"
            >
              Start a project
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
