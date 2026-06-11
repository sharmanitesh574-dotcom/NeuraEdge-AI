import { Reveal } from './reveal';
import { SectionHead } from './section-head';

const DashMock = () => (
  <div className="flex h-full w-full flex-col gap-2 rounded-[10px] border border-[var(--color-line)] bg-[var(--color-surface)] p-3 shadow-[0_8px_24px_-8px_rgba(11,11,13,0.08)]">
    <div className="flex items-center justify-between border-b border-[var(--color-line)] pb-2">
      <span className="text-[10px] font-bold tracking-[-0.01em] text-[var(--color-ink)]">Weekly Sales · W23</span>
      <span className="mono rounded bg-[rgba(21,160,107,0.08)] px-1.5 py-0.5 text-[8px] font-semibold text-[var(--color-success)]">
        +18.4%
      </span>
    </div>
    <div className="flex h-[70px] items-end gap-[3px] py-1">
      {[35, 48, 42, 58, 65, 55, 72, 68, 88, 80, 92, 100].map((h, i) => (
        <span
          key={i}
          className="flex-1 rounded-[2px_2px_0_0]"
          style={{
            height: `${h}%`,
            background: i === 8 || i === 11 ? 'var(--color-accent)' : 'var(--color-ink)',
            opacity: i === 8 || i === 11 ? 1 : i % 2 ? 0.5 : 0.85,
          }}
        />
      ))}
    </div>
    <div className="grid grid-cols-3 gap-1">
      {[
        ['₹42.8L', 'REVENUE'],
        ['3.8x', 'ROAS'],
        ['22%', 'MARGIN'],
      ].map(([v, l]) => (
        <div key={l} className="rounded bg-[var(--color-bg)] px-1 py-1.5 text-center">
          <div className="text-[9px] font-bold text-[var(--color-ink)]">{v}</div>
          <div className="text-[7px] text-[var(--color-ink-3)]">{l}</div>
        </div>
      ))}
    </div>
  </div>
);

const CalcMock = () => (
  <div className="flex h-full w-full flex-col gap-1.5 rounded-[10px] border border-[var(--color-line)] bg-[var(--color-surface)] p-3 shadow-[0_8px_24px_-8px_rgba(11,11,13,0.08)]">
    <div className="flex items-center justify-between border-b border-[var(--color-line)] pb-1 text-[10px] font-bold text-[var(--color-ink)]">
      <span>Margin Calculator</span>
      <span className="mono text-[var(--color-ink-2)]">FBA · IN</span>
    </div>
    {[
      ['Selling Price', '₹1,899'],
      ['Amazon Fees (15%)', '-₹285'],
      ['FBA + Storage', '-₹128'],
      ['Ad Spend (ACOS 22%)', '-₹418'],
      ['COGS + Returns', '-₹540'],
    ].map(([l, v]) => (
      <div
        key={l}
        className="flex items-center justify-between rounded bg-[var(--color-bg-2)] px-2 py-1.5 text-[9px]"
      >
        <span className="text-[var(--color-ink-2)]">{l}</span>
        <span className="mono font-semibold text-[var(--color-ink)]">{v}</span>
      </div>
    ))}
    <div className="mt-1 flex items-center justify-between rounded bg-[var(--color-ink)] px-2 py-2 text-[9px]">
      <span className="font-semibold text-[var(--color-bg)] opacity-80">Contribution Margin</span>
      <span className="mono text-[11px] font-semibold text-[var(--color-accent)]">₹528 · 28%</span>
    </div>
  </div>
);

const AdsMock = () => (
  <div className="flex h-full w-full flex-col gap-1.5 rounded-[10px] border border-[var(--color-line)] bg-[var(--color-surface)] p-3 shadow-[0_8px_24px_-8px_rgba(11,11,13,0.08)]">
    <div className="flex items-center justify-between border-b border-[var(--color-line)] pb-1.5 text-[10px] font-bold text-[var(--color-ink)]">
      <span>Ads Automation · Live</span>
      <span className="mono rounded bg-[rgba(21,160,107,0.08)] px-1.5 py-0.5 text-[8px] font-semibold text-[var(--color-success)]">
        12 actions
      </span>
    </div>
    {[
      { kw: 'usb-mic-condenser', tag: 'bid -18%', tagClass: 'bg-[rgba(255,79,10,0.12)] text-[var(--color-accent)]', meta: 'acos↑42' },
      { kw: 'studio-mic-pro', tag: 'bid +12%', tagClass: 'bg-[rgba(21,160,107,0.12)] text-[var(--color-success)]', meta: 'roas 5.8x' },
      { kw: 'cheap blue mic', tag: 'added neg', tagClass: 'bg-[var(--color-ink)] text-[var(--color-bg)]', meta: 'brand' },
      { kw: 'podcast-mic-kit', tag: 'harvested', tagClass: 'bg-[rgba(21,160,107,0.12)] text-[var(--color-success)]', meta: '→ SKAG' },
    ].map((r) => (
      <div key={r.kw} className="grid grid-cols-[1fr_auto_auto] items-center gap-1.5 rounded bg-[var(--color-bg-2)] p-1.5 text-[9px]">
        <span className="mono truncate font-medium text-[var(--color-ink)]">{r.kw}</span>
        <span className={`mono rounded px-1 py-px text-[8px] font-semibold ${r.tagClass}`}>{r.tag}</span>
        <span className="mono text-right text-[var(--color-ink-3)]">{r.meta}</span>
      </div>
    ))}
    <div className="mono mt-auto flex justify-between border-t border-dashed border-[var(--color-line)] pt-1.5 text-[8px] text-[var(--color-ink-3)]">
      <span>SP · SB · SD</span>
      <span>NEXT RUN 06:00</span>
    </div>
  </div>
);

const tools = [
  {
    mock: <DashMock />,
    label: '// Dashboard',
    title: 'Weekly Sales & Target Engine',
    desc: 'Sun-Sat week reporting. Pulls Ads + SP-API + quick-commerce. Auto-emails the Monday brief at 09:00 IST.',
    stack: 'NEXT.JS · FASTAPI',
    impact: '8h/week saved',
    glow: 'orange',
  },
  {
    mock: <CalcMock />,
    label: '// Calculator',
    title: 'Multi-Channel Margin Engine',
    desc: 'FBA, FBM, quick-commerce, and cross-border in one tool. Handles GST, returns, ad spend, contribution margin.',
    stack: 'REACT · PYTHON',
    impact: 'Pricing in 30s',
    glow: 'cyan',
  },
  {
    mock: <AdsMock />,
    label: '// AI Automation',
    title: 'Amazon Ads Pilot (Hector-style)',
    desc: 'Bid optimization, negative harvesting, search-term mining, brand-defense — all reversible, all logged.',
    stack: 'CLAUDE · ADS API v3',
    impact: '-31% ACOS avg',
    glow: 'violet',
  },
];

const glowStyles: Record<string, { shadow: string; border: string; label: string; bg: string }> = {
  orange: {
    shadow: 'hover:shadow-[var(--shadow-glow-orange)]',
    border: 'hover:border-[rgba(255,79,10,0.35)]',
    label: 'text-[var(--color-accent)]',
    bg: 'group-hover:bg-[rgba(255,79,10,0.04)]',
  },
  violet: {
    shadow: 'hover:shadow-[var(--shadow-glow-violet)]',
    border: 'hover:border-[rgba(124,58,237,0.35)]',
    label: 'text-[#a78bfa]',
    bg: 'group-hover:bg-[rgba(124,58,237,0.04)]',
  },
  cyan: {
    shadow: 'hover:shadow-[var(--shadow-glow-cyan)]',
    border: 'hover:border-[rgba(6,182,212,0.35)]',
    label: 'text-[var(--color-cyan)]',
    bg: 'group-hover:bg-[rgba(6,182,212,0.04)]',
  },
};

export function ToolGallery() {
  return (
    <section className="relative border-b border-[var(--color-line)] py-[100px]">
      {/* Single ambient orb */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="orb orb-cyan absolute right-[8%] top-[20%] h-[420px] w-[420px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1240px] px-8 max-md:px-5">
        <SectionHead
          centered
          tag="Recently shipped"
          title={
            <>
              A look at what's <span className="serif text-[var(--color-accent)] font-normal">running</span> today.
            </>
          }
          sub="Sanitized previews from production tools live with clients now."
        />

        <div className="grid grid-cols-3 gap-5 max-lg:grid-cols-2 max-md:grid-cols-1">
          {tools.map((t, i) => {
            const g = glowStyles[t.glow];
            return (
              <Reveal key={t.title} delay={i * 0.08} as="article">
                <article
                  className={`group flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-surface)] shadow-[var(--shadow-sm)] transition-all duration-300 hover:-translate-y-2 ${g.shadow} ${g.border}`}
                >
                  <div className={`relative h-[200px] overflow-hidden border-b border-[var(--color-line)] bg-[var(--color-bg-3)] p-4 transition-colors ${g.bg}`}>
                    <div className="mb-3 flex gap-1">
                      <span className="h-2 w-2 rounded-full bg-[var(--color-line-2)]" />
                      <span className="h-2 w-2 rounded-full bg-[var(--color-line-2)]" />
                      <span className="h-2 w-2 rounded-full bg-[var(--color-line-2)]" />
                    </div>
                    <div className="h-[calc(100%-20px)] transition-transform duration-500 group-hover:scale-[1.03]">{t.mock}</div>
                  </div>
                  <div className="flex flex-1 flex-col gap-2.5 p-6">
                    <div className={`mono text-[11px] font-semibold uppercase tracking-[0.12em] ${g.label}`}>
                      {t.label}
                    </div>
                    <h3 className="text-[19px] font-bold leading-[1.2] tracking-[-0.02em] text-[var(--color-ink)]">
                      {t.title}
                    </h3>
                    <p className="text-sm leading-[1.5] text-[var(--color-ink-2)]">{t.desc}</p>
                    <div className="mono mt-auto flex items-center justify-between border-t border-dashed border-[var(--color-line)] pt-3.5 text-[11px] text-[var(--color-ink-3)]">
                      <span>{t.stack}</span>
                      <span className="font-semibold text-[var(--color-success)]">{t.impact}</span>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
