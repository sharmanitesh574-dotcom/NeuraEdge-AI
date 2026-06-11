import { Reveal } from './reveal';
import { CountUp } from './count-up';
import { FloatingDashboard } from './floating-dashboard';
import { CommandBar } from './command-bar';
import { MagneticButton } from './magnetic-button';

export function Hero() {
  return (
    <header className="relative overflow-hidden border-b border-[var(--color-line)] pt-[110px] pb-[100px] max-md:pt-[70px] max-md:pb-[60px]">
      {/* Single subtle ambient orb */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <div className="orb orb-orange orb-drift left-[60%] top-[-100px] h-[700px] w-[700px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1240px] px-8 max-md:px-5">
        <div className="grid grid-cols-[1.15fr_1fr] items-center gap-16 max-lg:grid-cols-1 max-lg:gap-14 max-lg:text-center">
          {/* === Left: Copy === */}
          <div>
            <Reveal>
              <div className="mb-9 inline-flex items-center gap-2.5 rounded-full border border-[var(--color-line)] bg-[var(--color-surface)]/90 px-3.5 py-1.5 pl-3 text-xs text-[var(--color-ink-2)] shadow-[var(--shadow-sm)] backdrop-blur-sm">
                <span
                  aria-hidden
                  className="pulse-dot h-1.5 w-1.5 rounded-full bg-[var(--color-success)]"
                  style={{ boxShadow: '0 0 0 3px rgba(21,160,107,0.18)' }}
                />
                <span className="mono font-semibold text-[var(--color-ink)]">Available</span>
                <span className="text-[var(--color-ink-3)]">·</span>
                taking 2 builds for Q3 2026
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="mb-8 text-[clamp(46px,6.8vw,92px)] font-black leading-[0.96] tracking-[-0.045em] text-[var(--color-ink)] max-lg:mx-auto">
                Software for the work<br />
                that <span className="serif text-[var(--color-accent)] font-normal">shouldn't</span><br />
                be manual.
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mb-11 max-w-[540px] text-[19px] leading-[1.6] text-[var(--color-ink-2)] max-lg:mx-auto">
                We build dashboards, forecasting models, ad automations, margin engines and weekly reports for ecommerce teams. Each tool ships in under two weeks.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="flex flex-wrap items-center gap-3 max-lg:justify-center">
                <MagneticButton href="#contact">
                  <span className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-ink)] px-[26px] py-3.5 text-sm font-semibold text-[var(--color-bg)] shadow-[var(--shadow-md)] transition-colors hover:bg-[var(--color-accent)]">
                    Start a project
                    <span aria-hidden>→</span>
                  </span>
                </MagneticButton>
                <MagneticButton href="#agent" strength={0.25}>
                  <span className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-line-2)] bg-[var(--color-surface)]/80 px-[22px] py-3.5 text-sm font-semibold text-[var(--color-ink)] backdrop-blur-sm transition-colors hover:border-[var(--color-ink)]">
                    See it think
                  </span>
                </MagneticButton>
              </div>
            </Reveal>

            <CommandBar />
          </div>

          {/* === Right: Floating dashboard visual === */}
          <div className="relative h-[480px] max-lg:h-[420px] max-md:h-[360px]">
            <FloatingDashboard />
          </div>
        </div>

        {/* === Stats === */}
        <Reveal delay={0.32}>
          <div className="mt-[100px] grid grid-cols-4 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-surface)]/95 shadow-[var(--shadow-sm)] backdrop-blur-md max-md:mt-14 max-md:grid-cols-2">
            {[
              { num: <><CountUp to={40} className="text-[var(--color-accent)]" />+</>, label: 'Tools shipped' },
              { num: <><CountUp to={120} />hrs</>, label: 'Saved per week / client' },
              { num: <><CountUp to={5} /> brands</>, label: 'Live in production' },
              { num: <><CountUp to={14} /> days</>, label: 'Average ship time' },
            ].map((s, i) => (
              <div
                key={i}
                className="border-r border-[var(--color-line)] p-7 px-8 text-left last:border-r-0 max-md:p-5 max-md:[&:nth-child(2n)]:border-r-0 max-md:[&:nth-child(-n+2)]:border-b max-md:[&:nth-child(-n+2)]:border-b-[var(--color-line)]"
              >
                <div className="mb-2 text-[36px] font-extrabold leading-none tracking-[-0.03em] text-[var(--color-ink)]">
                  {s.num}
                </div>
                <div className="text-[13px] text-[var(--color-ink-2)]">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </header>
  );
}
