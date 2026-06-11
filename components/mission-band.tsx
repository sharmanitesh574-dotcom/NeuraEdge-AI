import { Reveal } from './reveal';

export function MissionBand() {
  return (
    <section className="relative overflow-hidden bg-[var(--color-ink)] py-[120px] text-[var(--color-bg)] max-md:py-20">
      {/* Single subtle ambient orb */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <div
          className="orb orb-orange orb-drift left-[40%] top-[-100px] h-[600px] w-[600px]"
          style={{ animationDelay: '-9s' }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[920px] px-8 text-center max-md:px-5">
        <Reveal>
          <div className="mono mb-7 text-[11px] font-medium uppercase tracking-[0.25em] text-[var(--color-ink-3)]">
            Our mission
          </div>
          <p className="text-[clamp(34px,5vw,68px)] font-extrabold leading-[1.05] tracking-[-0.04em] text-[var(--color-bg)]">
            Solving business problems<br />
            with <span className="serif font-normal text-[var(--color-accent)]">AI intelligence.</span>
          </p>
          <p className="mx-auto mt-8 max-w-[600px] text-[17px] leading-[1.6] text-[rgba(247,244,236,0.6)]">
            Every tool we ship removes hours from someone's week — every week, forever.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
