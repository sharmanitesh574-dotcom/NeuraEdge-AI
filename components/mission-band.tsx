import { Reveal } from './reveal';

const pillars = [
  {
    num: '01',
    title: 'Built to be used',
    desc: 'Tools your team opens on Monday morning. No slide decks, no Figma-only mockups.',
  },
  {
    num: '02',
    title: 'Logged & reversible',
    desc: 'Every AI action is traced, auditable, and undoable. Trust by default, not by faith.',
  },
  {
    num: '03',
    title: 'Yours to keep',
    desc: 'Code in your repo. Data in your stack. No vendor lock — swap us out any week.',
  },
];

export function MissionBand() {
  return (
    <section className="relative overflow-hidden bg-[var(--color-ink)] py-[130px] text-[var(--color-bg)] max-md:py-20">
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <div
          className="orb orb-orange orb-drift left-[40%] top-[-100px] h-[600px] w-[600px]"
          style={{ animationDelay: '-9s' }}
        />
        <div className="absolute inset-0 bg-dotgrid-dark opacity-40" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1240px] px-8 max-md:px-5">
        <div className="mx-auto max-w-[920px] text-center">
          <Reveal>
            <div className="mono mb-7 inline-flex items-center gap-2.5 rounded-full border border-[rgba(247,244,236,0.12)] bg-[rgba(247,244,236,0.03)] px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[rgba(247,244,236,0.55)]">
              <span className="h-1 w-1 rounded-full bg-[var(--color-accent)]" />
              Our mission
            </div>
            <h2 className="text-[clamp(38px,5.5vw,76px)] font-extrabold leading-[1.02] tracking-[-0.04em] text-[var(--color-bg)]">
              Solving business problems<br />
              with <span className="serif font-normal text-[var(--color-accent)]">AI intelligence.</span>
            </h2>
            <p className="mx-auto mt-8 max-w-[600px] text-[18px] leading-[1.6] text-[rgba(247,244,236,0.62)]">
              Every tool we ship removes hours from someone's week — every week, forever. The math compounds. The team stops doing what the software should.
            </p>
          </Reveal>
        </div>

        {/* Principle pillars */}
        <div className="mt-20 grid grid-cols-3 gap-4 max-lg:grid-cols-1 max-lg:max-w-[560px] max-lg:mx-auto">
          {pillars.map((p, i) => (
            <Reveal key={p.num} delay={i * 0.08}>
              <article className="group relative h-full overflow-hidden rounded-[var(--radius-lg)] border border-[rgba(247,244,236,0.08)] bg-[rgba(247,244,236,0.03)] p-8 px-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(255,79,10,0.35)] hover:bg-[rgba(255,79,10,0.04)]">
                <div className="mono mb-5 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.15em] text-[rgba(247,244,236,0.4)]">
                  <span>// {p.num}</span>
                  <span className="h-px w-10 bg-[rgba(247,244,236,0.15)] transition-colors group-hover:bg-[var(--color-accent)]" />
                </div>
                <h3 className="mb-3 text-[22px] font-bold leading-[1.15] tracking-[-0.025em] text-[var(--color-bg)]">
                  {p.title}
                </h3>
                <p className="text-[14.5px] leading-[1.55] text-[rgba(247,244,236,0.6)]">
                  {p.desc}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
