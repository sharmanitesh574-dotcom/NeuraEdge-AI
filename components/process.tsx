import { Reveal } from './reveal';
import { SectionHead } from './section-head';

const steps = [
  { num: '01', title: 'Discover', desc: 'We sit with the operator doing the manual work. We want to see the spreadsheet, the WhatsApp group, the 6am ritual.', time: '~ 2 days' },
  { num: '02', title: 'Prototype', desc: 'Working clickable thing with your real data — not Figma. We decide what stays based on what feels right to use.', time: '~ 1 week' },
  { num: '03', title: 'Ship', desc: 'Deployed to your domain or VPS. Real auth. Real data. Real cron jobs. The team starts using it on Monday.', time: '~ 2 weeks' },
  { num: '04', title: 'Hand off', desc: 'Code in your repo. Docs in your Notion. Optional retainer for tweaks. No vendor lock — you can replace us anytime.', time: '~ 2 days' },
];

export function Process() {
  return (
    <section id="process" className="bg-[var(--color-bg-2)] py-[120px] max-md:py-20">
      <div className="mx-auto max-w-[1240px] px-8 max-md:px-5">
        <SectionHead
          tag="How we work"
          title={<>Fixed scope. <span className="serif text-[var(--color-accent)] font-normal">Fixed</span> price. Shipped fast.</>}
          sub="Each engagement ends in a working tool, not a slide deck. If a project would take longer than four weeks, the scope is wrong — and we trim it together."
        />

        <div className="grid grid-cols-4 gap-4 max-lg:grid-cols-2 max-md:grid-cols-1">
          {steps.map((s, i) => (
            <Reveal key={s.num} delay={i * 0.08} as="article">
              <article className="h-full rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-surface)] p-8 px-7 shadow-[var(--shadow-sm)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)]">
                <div className="serif mb-5 text-[64px] font-normal italic leading-[0.9] text-[var(--color-accent)]">
                  {s.num}
                </div>
                <h4 className="mb-2.5 text-[19px] font-bold tracking-[-0.02em] text-[var(--color-ink)]">
                  {s.title}
                </h4>
                <p className="text-sm leading-[1.55] text-[var(--color-ink-2)]">{s.desc}</p>
                <div className="mono mt-5 border-t border-dashed border-[var(--color-line)] pt-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--color-ink-3)]">
                  {s.time}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
