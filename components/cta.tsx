import { Reveal } from './reveal';
import { BOOK_CALL_URL, EMAIL, social } from '@/lib/site';

export function CTA() {
  return (
    <section id="contact" className="py-[120px] max-md:py-20">
      <div className="mx-auto max-w-[1240px] px-8 max-md:px-5">
        <Reveal>
          <div className="relative overflow-hidden rounded-[var(--radius-xl)] bg-[var(--color-ink)] px-15 py-24 text-center text-[var(--color-bg)] shadow-[var(--shadow-xl)] max-md:rounded-[var(--radius-lg)] max-md:px-7 max-md:py-16">
            {/* Single ambient orb */}
            <div
              aria-hidden
              className="orb orb-orange orb-drift pointer-events-none left-[40%] top-[-150px] h-[500px] w-[500px]"
            />

            <div className="relative z-10">
              <div className="mono mb-6 inline-flex items-center justify-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.25em] text-[rgba(247,244,236,0.5)]">
                Let's build
              </div>
              <h2 className="mx-auto mb-7 max-w-[820px] text-[clamp(38px,5vw,68px)] font-extrabold leading-[1.05] tracking-[-0.04em] text-[var(--color-bg)]">
                Spending <span className="serif font-normal text-[var(--color-accent)]">10+ hours</span> a week<br />
                on something manual?
              </h2>
              <p className="mx-auto mb-10 max-w-[580px] text-[18px] leading-[1.6] text-[rgba(247,244,236,0.65)]">
                Send us the spreadsheet, the report, or the workflow. We'll reply in 24 hours with whether we can automate it and what it costs.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-accent)] px-[24px] py-3.5 text-sm font-semibold text-[var(--color-bg)] shadow-[var(--shadow-md)] transition-all hover:-translate-y-0.5 hover:bg-[#e64508]"
                >
                  {EMAIL}
                  <span aria-hidden>→</span>
                </a>
                <a
                  href={BOOK_CALL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[rgba(247,244,236,0.18)] bg-transparent px-[22px] py-3.5 text-sm font-semibold text-[var(--color-bg)] transition-all hover:-translate-y-0.5 hover:border-[rgba(247,244,236,0.4)] hover:bg-[rgba(247,244,236,0.04)]"
                >
                  Book a 20-min call
                </a>
              </div>
              <div className="mt-10 text-[12px] leading-[1.8] text-[rgba(247,244,236,0.45)]">
                Or reach us on{' '}
                <a
                  className="text-[var(--color-accent)] hover:underline"
                  href={social.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>
                {' '}·{' '}
                <a className="text-[var(--color-accent)] hover:underline" href={social.email}>
                  Email
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
