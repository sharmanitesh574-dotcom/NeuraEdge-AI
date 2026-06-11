import { Reveal } from './reveal';
import { SectionHead } from './section-head';
import { Check } from 'lucide-react';

const promises = [
  {
    title: 'Code lives in your repo',
    desc: 'Every line we write is pushed to a repo you own. No platform lock, no API hostage.',
  },
  {
    title: 'Senior-only team',
    desc: 'You talk to the people writing the code. No account managers, no juniors, no handoffs.',
  },
  {
    title: 'Fixed scope. Fixed price.',
    desc: 'You see the quote before we start. No mystery line items, no scope creep.',
  },
  {
    title: 'Audit trail on every action',
    desc: 'Every AI decision is logged with reasoning and tool calls. Reversible within a 7-day window.',
  },
];

export function About() {
  return (
    <section id="about" className="bg-[var(--color-bg-2)] py-[120px] max-md:py-20">
      <div className="mx-auto max-w-[1240px] px-8 max-md:px-5">
        <SectionHead
          tag="About"
          title={
            <>
              We use these tools <span className="serif text-[var(--color-accent)] font-normal">ourselves</span> first.
            </>
          }
        />

        <div className="grid grid-cols-[1.15fr_1fr] gap-16 max-lg:grid-cols-1 max-lg:gap-12">
          {/* Left: narrative */}
          <Reveal>
            <div className="space-y-6 text-[17px] leading-[1.65] text-[var(--color-ink-2)]">
              <p>
                Neuraedge.AI started inside an ecommerce operation. The dashboards, forecasting models, and ad-automation engines we sell today were tools we built for our own ops team first — to kill the Sunday-night report ritual and the 6am inbox triage.
              </p>
              <p>
                We're not an agency that learned ecommerce. We're <span className="serif text-[var(--color-ink)] text-[1.05em]">operators</span> who learned how to ship software.
              </p>
              <p>
                Every engagement ends with a working tool in your repo, on your domain — not a slide deck, not a Figma file, not a roadmap. If the tool isn't being used by Monday, we didn't ship it.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-dashed border-[var(--color-line)] pt-7">
                <div>
                  <div className="mono text-[10px] font-semibold uppercase tracking-[0.15em] text-[var(--color-ink-3)]">
                    Founded by
                  </div>
                  <div className="mt-1 text-[15px] font-bold tracking-[-0.01em] text-[var(--color-ink)]">
                    Nitesh Sharma
                  </div>
                </div>
                <div>
                  <div className="mono text-[10px] font-semibold uppercase tracking-[0.15em] text-[var(--color-ink-3)]">
                    Built in
                  </div>
                  <div className="mt-1 text-[15px] font-bold tracking-[-0.01em] text-[var(--color-ink)]">
                    India · shipping globally
                  </div>
                </div>
                <div>
                  <div className="mono text-[10px] font-semibold uppercase tracking-[0.15em] text-[var(--color-ink-3)]">
                    Powered by
                  </div>
                  <div className="mt-1 text-[15px] font-bold tracking-[-0.01em] text-[var(--color-ink)]">
                    Claude · Next.js · FastAPI
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: promises */}
          <Reveal delay={0.12}>
            <div className="rounded-[var(--radius-xl)] border border-[var(--color-line)] bg-[var(--color-surface)] p-8 shadow-[var(--shadow-md)]">
              <div className="mono mb-7 text-[10px] font-bold uppercase tracking-[0.15em] text-[var(--color-accent)]">
                // The promise
              </div>
              <div className="space-y-5">
                {promises.map((p, i) => (
                  <div
                    key={p.title}
                    className={`flex gap-4 ${i < promises.length - 1 ? 'border-b border-[var(--color-line)] pb-5' : ''}`}
                  >
                    <div className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[var(--color-ink)] text-[var(--color-accent)]">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.8} />
                    </div>
                    <div>
                      <div className="text-[15.5px] font-bold tracking-[-0.01em] text-[var(--color-ink)]">
                        {p.title}
                      </div>
                      <div className="mt-1 text-[13.5px] leading-[1.55] text-[var(--color-ink-2)]">
                        {p.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
