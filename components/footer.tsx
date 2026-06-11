import { BrandLockup } from './brand-mark';

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-line)] py-16 pb-8">
      <div className="mx-auto max-w-[1240px] px-8 max-md:px-5">
        <div className="grid grid-cols-[2fr_1fr_1fr_1fr] gap-12 border-b border-[var(--color-line)] pb-12 max-lg:grid-cols-[1fr_1fr] max-md:grid-cols-1 max-md:gap-8">
          <div className="max-w-[340px]">
            <div className="mb-5"><BrandLockup /></div>
            <p className="mb-6 text-sm leading-[1.6] text-[var(--color-ink-2)]">
              AI-engineered internal tools, dashboards, and automations for ecommerce operators.
              Built in India. Shipping globally. Founded by Nitesh Sharma.
            </p>
            <div className="flex gap-2">
              {[
                ['in', 'LinkedIn'],
                ['𝕏', 'X / Twitter'],
                ['gh', 'GitHub'],
                ['@', 'Email'],
              ].map(([label, aria]) => (
                <a
                  key={aria}
                  href={aria === 'Email' ? 'mailto:neuraedge@zohomail.in' : '#'}
                  aria-label={aria}
                  className="grid h-9 w-9 place-items-center rounded-[10px] border border-[var(--color-line)] bg-[var(--color-surface)] text-sm font-semibold text-[var(--color-ink-2)] transition-all hover:-translate-y-0.5 hover:border-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-bg)]"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {[
            {
              title: 'Services',
              links: ['Dashboards', 'Forecasting', 'Ad Automation', 'Margin Engines', 'Weekly Reports'],
            },
            {
              title: 'Work',
              links: ['Operations Control', 'Projection Engine', 'Ad Pilot', 'Margin Engines'],
            },
            {
              title: 'Contact',
              links: ['neuraedge@zohomail.in', 'LinkedIn', 'X / Twitter', 'WhatsApp'],
            },
          ].map((col) => (
            <div key={col.title}>
              <h5 className="mono mb-5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-ink-3)]">
                {col.title}
              </h5>
              {col.links.map((link) => (
                <a
                  key={link}
                  href={link.includes('@') ? `mailto:${link}` : '#'}
                  className="mb-3 block text-sm text-[var(--color-ink-2)] transition-colors hover:text-[var(--color-accent)]"
                >
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>

        <div className="mono flex items-center justify-between pt-8 text-xs uppercase tracking-[0.08em] text-[var(--color-ink-3)] max-md:flex-col max-md:gap-4 max-md:text-center">
          <div>© 2026 Neuraedge.AI — All rights reserved</div>
          <div className="inline-flex items-center gap-1.5">
            Crafted with <span className="text-[var(--color-accent)]">●</span> Claude 4.7 Opus
          </div>
        </div>
      </div>
    </footer>
  );
}
