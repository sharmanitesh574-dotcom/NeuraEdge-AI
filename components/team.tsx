import { Reveal } from './reveal';
import { SectionHead } from './section-head';

const members = [
  {
    initials: 'NS',
    role: 'Founder',
    name: 'Nitesh Sharma',
    bio: 'Builds AI tools for ecommerce operations. Focused on replacing spreadsheets with software since 2022.',
    stats: [
      ['Focus', 'AI architecture · Strategy'],
      ['Building since', '2022'],
    ],
    featured: true,
  },
  {
    initials: 'TM',
    role: 'Senior · Engineering',
    name: 'Tushar Mali',
    bio: 'Backend systems and data pipelines. Builds the infrastructure that keeps everything running quietly in the background.',
    stats: [
      ['Focus', 'Backend · Data systems'],
      ['Stack', 'Python · FastAPI · SQL'],
    ],
    featured: false,
  },
  {
    initials: 'VP',
    role: 'Senior · Engineering',
    name: 'Vikas Pandey',
    bio: 'Frontend and interface design. Builds tools where dense operational data feels simple to read and act on.',
    stats: [
      ['Focus', 'Frontend · UX'],
      ['Stack', 'Next.js · React · Tailwind'],
    ],
    featured: false,
  },
];

export function Team() {
  return (
    <section id="team" className="py-[120px] max-md:py-20">
      <div className="mx-auto max-w-[1240px] px-8 max-md:px-5">
        <SectionHead
          tag="The team"
          title={<>A <span className="serif text-[var(--color-accent)] font-normal">small, senior</span> team. By design.</>}
          sub="No juniors. No account managers. You talk to the people building your tools."
        />

        <div className="grid grid-cols-3 items-stretch gap-5 max-lg:grid-cols-2 max-md:grid-cols-1">
          {members.map((m, i) => (
            <Reveal key={m.initials} delay={i * 0.08} as="article">
              <article
                className={`relative flex h-full flex-col overflow-hidden rounded-[var(--radius-xl)] border p-10 px-8 transition-all duration-200 hover:-translate-y-1.5 ${
                  m.featured
                    ? 'border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-bg)]'
                    : 'border-[var(--color-line)] bg-[var(--color-surface)] shadow-[var(--shadow-sm)] hover:border-[var(--color-line-2)] hover:shadow-[var(--shadow-lg)]'
                }`}
              >
                <div
                  className={`mono mb-6 grid h-[72px] w-[72px] place-items-center rounded-full text-[22px] font-bold tracking-[-0.02em] shadow-[0_4px_16px_-4px_rgba(11,11,13,0.2)] ${
                    m.featured
                      ? 'bg-[var(--color-accent)] text-[var(--color-ink)]'
                      : 'bg-[var(--color-ink)] text-[var(--color-accent)]'
                  }`}
                >
                  {m.initials}
                </div>

                <div className="mono mb-2 text-[11px] font-bold uppercase tracking-[0.15em] text-[var(--color-accent)]">
                  {m.role}
                </div>
                <div className={`mb-3.5 text-[26px] font-extrabold tracking-[-0.025em] ${m.featured ? 'text-[var(--color-bg)]' : 'text-[var(--color-ink)]'}`}>
                  {m.name}
                </div>
                <p className={`mb-7 flex-1 text-[15px] leading-[1.55] ${m.featured ? 'text-[rgba(247,244,236,0.7)]' : 'text-[var(--color-ink-2)]'}`}>
                  {m.bio}
                </p>

                <div>
                  {m.stats.map(([label, value], idx) => (
                    <div
                      key={label}
                      className={`flex items-center justify-between border-t pt-5 ${idx > 0 ? 'mt-4' : ''} ${
                        m.featured ? 'border-[rgba(247,244,236,0.1)]' : 'border-[var(--color-line)]'
                      }`}
                    >
                      <span className={`mono text-[11px] font-medium uppercase tracking-[0.08em] ${m.featured ? 'text-[rgba(247,244,236,0.5)]' : 'text-[var(--color-ink-3)]'}`}>
                        {label}
                      </span>
                      <span className={`text-[13px] font-semibold ${m.featured ? 'text-[var(--color-bg)]' : 'text-[var(--color-ink)]'}`}>
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
