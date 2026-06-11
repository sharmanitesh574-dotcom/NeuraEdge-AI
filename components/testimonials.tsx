import { Reveal } from './reveal';
import { SectionHead } from './section-head';

const categories = [
  { label: 'D2C', accent: 'orange' },
  { label: 'Marketplace', accent: 'violet' },
  { label: 'Quick-commerce', accent: 'cyan' },
  { label: 'Audio & Pro Audio', accent: 'orange' },
  { label: 'Cross-border', accent: 'violet' },
];

const accentMap: Record<string, string> = {
  orange: 'text-[var(--color-accent)]',
  violet: 'text-[#a78bfa]',
  cyan: 'text-[var(--color-cyan)]',
};

export function Testimonials() {
  return (
    <section className="bg-[var(--color-bg-2)] py-[120px] max-md:py-20">
      <div className="mx-auto max-w-[1240px] px-8 max-md:px-5">
        <SectionHead
          tag="Built for"
          title={<>Operators across <span className="serif text-[var(--color-accent)] font-normal">every</span> ecommerce category.</>}
          sub="Whatever channel you sell on, the data lives somewhere — Amazon Ads, SP-API, quick-commerce portals, internal sheets. We turn it into tools your team actually opens."
        />

        <Reveal>
          <div className="grid grid-cols-5 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-surface)] shadow-[var(--shadow-sm)] max-lg:grid-cols-2 max-md:grid-cols-1">
            {categories.map((c, i) => (
              <div
                key={c.label}
                className="border-r border-[var(--color-line)] p-8 px-6 text-center last:border-r-0 max-lg:[&:nth-child(2n)]:border-r-0 max-lg:[&:nth-child(-n+4)]:border-b max-lg:[&:nth-child(-n+4)]:border-b-[var(--color-line)] max-md:border-r-0 max-md:[&:not(:last-child)]:border-b max-md:[&:not(:last-child)]:border-b-[var(--color-line)]"
              >
                <div className={`mono mb-2 text-[11px] font-bold uppercase tracking-[0.15em] ${accentMap[c.accent]}`}>
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div className="text-[17px] font-bold tracking-[-0.015em] text-[var(--color-ink)]">
                  {c.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
