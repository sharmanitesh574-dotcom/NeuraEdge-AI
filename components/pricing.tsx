import { Reveal } from './reveal';
import { SectionHead } from './section-head';
import { ArrowRight } from 'lucide-react';

const tiers = [
  {
    label: '// Tier 1 · Quick Tool',
    title: 'Basic Ops Tool',
    price: 'from ₹999',
    desc: 'Single-purpose, single-page tool. Perfect for "this one annoying spreadsheet" problems. Delivered in days.',
    list: [
      'Simple calculator, form, or tracker',
      'One data source / no live APIs',
      'Hosted on Vercel (free)',
      '2–5 day delivery',
      '1 round of revisions',
    ],
    cta: 'Request a quote',
    featured: false,
  },
  {
    label: '// Tier 2 · Sprint Build',
    title: 'Integrated Tool',
    price: 'from ₹25,000',
    desc: 'Mid-complexity build with live data, integrations, and real workflow. The everyday "we need a proper dashboard" tier.',
    list: [
      'Live API / database integration',
      'Auth + multi-user access',
      'Charts, filters, exports',
      '1–2 week delivery',
      '30-day post-launch support',
    ],
    cta: 'Scope a sprint',
    featured: true,
  },
  {
    label: '// Tier 3 · Custom Project',
    title: 'AI Tool Suite',
    price: 'from ₹1,00,000',
    desc: 'Full automation systems, AI agents, multi-tool suites. The Operations Control Center tier.',
    list: [
      '3+ tools with shared auth',
      'Claude-powered AI agents',
      'Cron jobs + alerts + WhatsApp/Slack',
      '3–6 week delivery',
      '60-day post-launch support',
      'Team onboarding session',
    ],
    cta: 'Scope a project',
    featured: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-[120px] max-md:py-20">
      <div className="mx-auto max-w-[1240px] px-8 max-md:px-5">
        <SectionHead
          tag="Pricing"
          title={<>Starts at <span className="serif text-[var(--color-accent)] font-normal">₹999.</span> Scales with complexity.</>}
          sub="We price by scope, not hours. A basic margin calculator starts at ₹999 — a full control center with AI agents lands in lakhs. Send your requirement; we reply in 24 hours with a fixed quote."
        />

        <div className="grid grid-cols-3 items-stretch gap-5 max-lg:grid-cols-1 max-lg:max-w-[520px] max-lg:mx-auto">
          {tiers.map((t, i) => (
            <Reveal key={t.title} delay={i * 0.08} as="article">
              <article
                className={`relative flex h-full flex-col rounded-[var(--radius-xl)] border p-10 px-8 transition-all duration-200 hover:-translate-y-1 ${
                  t.featured
                    ? 'border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-bg)] shadow-[var(--shadow-lg)]'
                    : 'border-[var(--color-line)] bg-[var(--color-surface)] shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-lg)]'
                }`}
              >
                {t.featured && (
                  <span className="mono absolute -top-2.5 left-8 rounded-full bg-[var(--color-accent)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--color-bg)]">
                    Most requested
                  </span>
                )}
                <div className="mono mb-3.5 text-[11px] font-bold uppercase tracking-[0.15em] text-[var(--color-accent)]">
                  {t.label}
                </div>
                <div className={`mb-2 text-[28px] font-extrabold tracking-[-0.025em] ${t.featured ? 'text-[var(--color-bg)]' : 'text-[var(--color-ink)]'}`}>
                  {t.title}
                </div>
                <div className={`mb-1 text-[32px] font-extrabold tracking-[-0.025em] ${t.featured ? 'text-[var(--color-bg)]' : 'text-[var(--color-ink)]'}`}>
                  {t.price}
                </div>
                <div className={`mb-6 mt-4 border-t pt-4 text-sm leading-[1.5] ${t.featured ? 'border-[rgba(247,244,236,0.1)] text-[rgba(247,244,236,0.7)]' : 'border-[var(--color-line)] text-[var(--color-ink-2)]'}`}>
                  {t.desc}
                </div>
                <ul className="mb-7 flex-1 list-none space-y-0">
                  {t.list.map((item) => (
                    <li
                      key={item}
                      className={`flex items-start gap-2.5 border-b border-dashed py-2.5 text-sm last:border-none ${t.featured ? 'border-[rgba(247,244,236,0.1)] text-[rgba(247,244,236,0.85)]' : 'border-[var(--color-line)] text-[var(--color-ink-2)]'}`}
                    >
                      <ArrowRight className="mt-1 h-3.5 w-3.5 flex-shrink-0 text-[var(--color-accent)]" strokeWidth={2.5} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`block rounded-[10px] border px-5 py-3.5 text-center text-sm font-semibold transition-all hover:-translate-y-px ${
                    t.featured
                      ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-bg)]'
                      : 'border-[var(--color-line-2)] bg-[var(--color-bg)] text-[var(--color-ink)]'
                  }`}
                >
                  {t.cta} →
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mx-auto mt-10 max-w-[800px] rounded-2xl border border-dashed border-[var(--color-line-2)] bg-[var(--color-surface-2)] p-6 text-center text-sm text-[var(--color-ink-2)]">
            <span className="mono mr-3 text-[11px] font-bold uppercase tracking-[0.15em] text-[var(--color-accent)]">
              Pricing methodology
            </span>
            We price by <strong className="font-semibold text-[var(--color-ink)]">scope complexity</strong>, not hours billed. Every quote is fixed-price — no surprise invoices. Need monthly continuous building? Ask about our <strong className="font-semibold text-[var(--color-ink)]">Partner retainer</strong> (from ₹1.8L/month).
          </div>
        </Reveal>
      </div>
    </section>
  );
}
