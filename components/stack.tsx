import { Reveal } from './reveal';
import { SectionHead } from './section-head';

const blocks = [
  {
    title: '// Frontend & apps',
    items: [
      ['Next.js 16', 'App router, Server Components'],
      ['React 19 + TypeScript', 'Strict mode, no any\'s'],
      ['Tailwind v4 + shadcn/ui', 'Design-system speed'],
      ['React Native (Expo)', 'When tools need to be mobile'],
      ['Motion (Framer)', 'Animations done right'],
    ],
  },
  {
    title: '// Backend & AI',
    items: [
      ['FastAPI + Python', 'Data pipelines & AI agents'],
      ['Claude 4.7 Opus / Sonnet', 'Tool use, MCP, RAG'],
      ['Postgres + Supabase', 'Auth, realtime, RLS'],
      ['Vercel / Hetzner', 'Edge functions + cheap VPS'],
      ['Cloudflare Workers', 'Edge cron jobs'],
    ],
  },
];

export function Stack() {
  return (
    <section id="stack" className="py-[120px] max-md:py-20">
      <div className="mx-auto max-w-[1240px] px-8 max-md:px-5">
        <SectionHead
          tag="Stack"
          title={<>Production-grade, <span className="serif text-[var(--color-accent)] font-normal">from</span> day one.</>}
          sub="Chosen for shipping speed and low ongoing cost. Most builds run on a $10/mo VPS or the free Vercel tier — your tools shouldn't cost more than they save."
        />

        <div className="grid grid-cols-2 gap-7 max-md:grid-cols-1">
          {blocks.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.08}>
              <div>
                <h4 className="mono mb-6 border-b border-[var(--color-line)] pb-3.5 text-[11px] font-bold uppercase tracking-[0.15em] text-[var(--color-accent)]">
                  {b.title}
                </h4>
                <div className="flex flex-col gap-2">
                  {b.items.map(([name, desc]) => (
                    <div
                      key={name}
                      className="flex items-center justify-between rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] px-5 py-4 transition-all hover:translate-x-0.5 hover:border-[var(--color-line-2)]"
                    >
                      <span className="text-[15px] font-semibold text-[var(--color-ink)]">{name}</span>
                      <span className="text-[13px] text-[var(--color-ink-2)]">{desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
