import { Fragment } from 'react';
import { Reveal } from './reveal';
import { SectionHead } from './section-head';
import { ArrowUpRight } from 'lucide-react';

const groups = [
  {
    name: 'Dashboards',
    rows: [
      ['MARKETPLACE', 'mkt', 'Target vs Actual Dashboard'],
      ['D2C', 'd2c', 'Weekly Sales Dashboard'],
      ['AUDIO', 'aud', 'Target vs Actual Dashboard'],
      ['D2C', 'd2c', 'Ad Pilot Dashboard'],
      ['MARKETPLACE', 'mkt', 'Projections Dashboard'],
    ],
  },
  {
    name: 'Calculators',
    rows: [
      ['D2C', 'd2c', 'Margin Calculator'],
      ['AUDIO', 'aud', 'Cross-Border Margin Calculator'],
      ['Q-COMM', 'qc', 'Margin Calculator'],
    ],
  },
  {
    name: 'Trackers & Reports',
    rows: [
      ['D2C', 'd2c', 'AM Replenishment Tool'],
      ['D2C', 'd2c', 'Import Tracker'],
      ['D2C', 'd2c', 'Buybox Report'],
      ['MARKETPLACE', 'mkt', 'Weekly Auto-Report (Sun 07:00 IST)'],
    ],
  },
  {
    name: 'AI & Automation',
    rows: [
      ['D2C', 'd2c', 'Amazon Ads Automation (Hector-AI style)'],
      ['MARKETPLACE', 'mkt', 'Forecast & Projection Engine'],
      ['AUDIO', 'aud', 'SQP Funnel & Opportunity Finder'],
    ],
  },
];

const badgeStyles: Record<string, string> = {
  mkt: 'text-[#1d4ed8] border-[rgba(29,78,216,0.25)] bg-[rgba(29,78,216,0.05)]',
  d2c: 'text-[#b45309] border-[rgba(180,83,9,0.25)] bg-[rgba(180,83,9,0.05)]',
  aud: 'text-[#be185d] border-[rgba(190,24,93,0.25)] bg-[rgba(190,24,93,0.05)]',
  qc: 'text-[#15803d] border-[rgba(21,128,61,0.25)] bg-[rgba(21,128,61,0.05)]',
};

export function CaseStudy() {
  return (
    <section id="work" className="bg-[var(--color-bg-2)] py-[120px] max-md:py-20">
      <div className="mx-auto max-w-[1240px] px-8 max-md:px-5">
        <SectionHead
          tag="Case study · live"
          title={<>The Operations <span className="serif text-[var(--color-accent)] font-normal">Control Center</span>.</>}
          sub={
            <>
              A single command bar for a multi-channel ecommerce operation. Replaces a stack of bookmarked spreadsheets with one URL. Multi-brand internal tooling. <em>(Client name redacted under NDA.)</em>
            </>
          }
        />

        <Reveal>
          <div className="mt-6 mb-8 flex flex-wrap gap-8 border-b border-dashed border-[var(--color-line)] pb-8 text-[13px] text-[var(--color-ink-2)]">
            <div><strong className="font-bold text-[var(--color-ink)]">Stack:</strong> Next.js · FastAPI · Postgres</div>
          </div>
        </Reveal>

        <Reveal>
          <div className="overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-line)] bg-[var(--color-surface)] shadow-[var(--shadow-lg)]">
            {/* Browser chrome */}
            <div className="flex items-center gap-2 border-b border-[var(--color-line)] bg-[var(--color-surface-2)] px-5 py-3.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <div className="mono mx-auto max-w-[360px] flex-1 rounded-md border border-[var(--color-line)] bg-[var(--color-surface)] px-3 py-1 text-center text-xs text-[var(--color-ink-3)]">
                <span className="mr-1.5 text-[var(--color-success)]">⌬</span>
                control.client.internal
              </div>
              <div className="w-[60px]" />
            </div>

            <div className="p-10 max-md:p-5">
              <div className="mb-7 flex flex-wrap items-start justify-between gap-5 border-b border-[var(--color-line)] pb-6">
                <div>
                  <div className="text-[26px] font-extrabold tracking-[-0.025em] text-[var(--color-ink)]">
                    Operations Control Center
                  </div>
                  <div className="mt-1.5 text-[13px] text-[var(--color-ink-2)]">
                    Centralized access to all internal tools · multi-brand
                  </div>
                </div>
                <span className="mono inline-flex items-center gap-2 rounded-full border border-[rgba(21,160,107,0.3)] bg-[rgba(21,160,107,0.08)] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--color-success)]">
                  <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[var(--color-success)]" />
                  All systems live
                </span>
              </div>

              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="mono border-b border-[var(--color-line)] py-3.5 px-4 text-left text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-ink-3)]">
                      Channel
                    </th>
                    <th className="mono border-b border-[var(--color-line)] py-3.5 px-4 text-left text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-ink-3)]">
                      Tool
                    </th>
                    <th className="mono border-b border-[var(--color-line)] py-3.5 px-4 text-right text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-ink-3)]">
                      Launch
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {groups.map((g) => (
                    <Fragment key={g.name}>
                      <tr>
                        <td colSpan={3} className="mono px-4 pb-2.5 pt-5 text-[10px] font-bold uppercase tracking-[0.15em] text-[var(--color-accent)]">
                          // {g.name}
                        </td>
                      </tr>
                      {g.rows.map(([badge, badgeKey, tool], i) => (
                        <tr key={`${g.name}-${i}`} className="group transition-colors hover:bg-[var(--color-bg)]">
                          <td className="border-b border-[var(--color-line)] px-4 py-3.5 text-sm">
                            <span className={`mono inline-flex items-center rounded-[5px] border px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.04em] ${badgeStyles[badgeKey]}`}>
                              {badge}
                            </span>
                          </td>
                          <td className="border-b border-[var(--color-line)] px-4 py-3.5 text-sm text-[var(--color-ink)]">
                            {tool}
                          </td>
                          <td className="border-b border-[var(--color-line)] px-4 py-3.5 text-right">
                            <a
                              href="#"
                              className="mono inline-flex items-center gap-1.5 rounded-[7px] border border-[var(--color-line-2)] bg-[var(--color-surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--color-ink)] transition-all hover:-translate-y-px hover:border-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-bg)]"
                            >
                              Open
                              <ArrowUpRight className="h-3 w-3" />
                            </a>
                          </td>
                        </tr>
                      ))}
                    </Fragment>
                  ))}
                </tbody>
              </table>

            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
