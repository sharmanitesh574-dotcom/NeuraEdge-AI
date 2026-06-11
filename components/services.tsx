import { Reveal } from './reveal';
import { SectionHead } from './section-head';

const services = [
  {
    num: '01', icon: 'D', accent: 'orange',
    title: 'Dashboards that drive decisions',
    desc: 'Target vs Actual, Projections, Weekly Sales, Ad Pilot — pulling live from Ads API, SP-API, and your operational sheets. Each one has a "so what" panel; not just charts.',
    tags: ['Next.js', 'FastAPI', 'Recharts', 'Postgres'],
  },
  {
    num: '02', icon: 'F', accent: 'violet',
    title: 'Forecasting & projection models',
    desc: 'Weekly / monthly sales projections with seasonality, ASIN-class segmentation, contribution margin overlays, and scenario modelling. The kind of forecast your CFO actually trusts.',
    tags: ['Prophet', 'Scenario sim', 'CFO lens', 'YoY / MoM'],
  },
  {
    num: '03', icon: 'A', accent: 'orange',
    title: 'Amazon Ads automation',
    desc: 'Hector-AI style full SP / SB / SD automation — bid updates, negative harvesting, search-term mining, placement optimisation, SQP funnel analysis. Claude-powered with full audit trail.',
    tags: ['Ads API v3', 'Claude tool use', 'MCP', 'SQP'],
  },
  {
    num: '04', icon: '$', accent: 'cyan',
    title: 'Margin calculators & pricing tools',
    desc: 'Per-channel margin engines that handle FBA fees, ads spend, returns, GST, and contribution margin. Powering pricing decisions across D2C, quick-commerce and cross-border lines.',
    tags: ['Python', 'React', 'Excel I/O', 'SP-API'],
  },
  {
    num: '05', icon: 'R', accent: 'violet',
    title: 'Weekly auto-reports & alerts',
    desc: 'Sunday-morning ETL that ingests Ads, sales, inventory, returns, margin — produces weekly snapshots, WoW deltas, threshold alerts on ACOS / ROAS / stock-out / WoW dips.',
    tags: ['Cron', 'Sun→Sat weeks', 'Threshold alerts', 'Excel out'],
  },
  {
    num: '06', icon: 'T', accent: 'cyan',
    title: 'Trackers & ops tools',
    desc: 'Replenishment trackers, import trackers, buybox monitors. Cron\'d, watching the right tables, pinging the right people on WhatsApp / Slack — not yet-another-email.',
    tags: ['Cron', 'WhatsApp API', 'Twilio', 'Pandas'],
  },
];

const accentStyles: Record<string, { bg: string; text: string; glow: string; border: string }> = {
  orange: {
    bg: 'bg-[var(--color-ink)]',
    text: 'text-[var(--color-accent)]',
    glow: 'group-hover:shadow-[var(--shadow-glow-orange)]',
    border: 'group-hover:border-[rgba(255,79,10,0.3)]',
  },
  violet: {
    bg: 'bg-[var(--color-ink)]',
    text: 'text-[#a78bfa]',
    glow: 'group-hover:shadow-[var(--shadow-glow-violet)]',
    border: 'group-hover:border-[rgba(124,58,237,0.3)]',
  },
  cyan: {
    bg: 'bg-[var(--color-ink)]',
    text: 'text-[var(--color-cyan)]',
    glow: 'group-hover:shadow-[var(--shadow-glow-cyan)]',
    border: 'group-hover:border-[rgba(6,182,212,0.3)]',
  },
};

export function Services() {
  return (
    <section id="services" className="relative py-[120px] max-md:py-20">
      {/* Single ambient orb */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="orb orb-violet absolute left-[-5%] top-[40%] h-[420px] w-[420px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1240px] px-8 max-md:px-5">
        <SectionHead
          tag="What we build"
          title={<>Six categories. <span className="serif text-[var(--color-accent)] font-normal">Built</span> to be used, not admired.</>}
          sub="Working tools that plug into your existing data — Amazon Ads, SP-API, quick-commerce portals, GA4, internal sheets — and surface decisions. Not charts for the sake of charts."
        />

        <div className="grid grid-cols-3 gap-4 max-lg:grid-cols-2 max-md:grid-cols-1">
          {services.map((s, i) => {
            const a = accentStyles[s.accent];
            return (
              <Reveal key={s.num} delay={(i % 3) * 0.08} as="article">
                <article
                  className={`group relative h-full overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-surface)] p-9 px-8 shadow-[var(--shadow-sm)] transition-all duration-300 hover:-translate-y-1.5 ${a.glow} ${a.border}`}
                >
                  <div className="mono absolute right-7 top-7 text-xs font-semibold text-[var(--color-ink-3)]">
                    {s.num}
                  </div>
                  <div className={`mono mb-6 grid h-12 w-12 place-items-center rounded-[12px] ${a.bg} ${a.text} text-lg font-bold transition-transform group-hover:scale-110 group-hover:rotate-3`}>
                    {s.icon}
                  </div>
                  <h3 className="mb-3 text-[22px] font-bold leading-[1.2] tracking-[-0.02em] text-[var(--color-ink)]">
                    {s.title}
                  </h3>
                  <p className="mb-6 text-[15px] leading-[1.55] text-[var(--color-ink-2)]">{s.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {s.tags.map((t) => (
                      <span
                        key={t}
                        className="mono rounded-md border border-[var(--color-line)] bg-[var(--color-bg)] px-2.5 py-1 text-[11px] font-medium text-[var(--color-ink-2)]"
                      >
                        {t}
                      </span>
                    ))}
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
