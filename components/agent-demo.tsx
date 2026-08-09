'use client';

import { motion } from 'motion/react';
import { Reveal } from './reveal';
import { SectionHead } from './section-head';
import { Check, ArrowRight, Cpu, Terminal, Sparkles, TrendingDown } from 'lucide-react';

const Stream = ({ delay, children, className = '' }: { delay: number; children: React.ReactNode; className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 8 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ delay, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

const ToolCall = ({ delay, name, args, result }: { delay: number; name: string; args: string; result: string }) => (
  <Stream delay={delay}>
    <div className="rounded-[10px] border border-[rgba(247,244,236,0.08)] bg-[rgba(247,244,236,0.025)] p-3.5">
      <div className="mono mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--color-cyan)]">
        <Terminal className="h-3 w-3" strokeWidth={2.5} />
        tool_use · {name}
      </div>
      <pre className="mono mb-2.5 overflow-x-auto rounded-md bg-[rgba(0,0,0,0.35)] p-2.5 text-[11px] leading-[1.55] text-[rgba(247,244,236,0.78)]">
        {args}
      </pre>
      <div className="mono flex items-start gap-2 text-[11px] leading-[1.5] text-[rgba(247,244,236,0.55)]">
        <span className="mt-0.5 text-[var(--color-success)]">→</span>
        <span>{result}</span>
      </div>
    </div>
  </Stream>
);

const ReasoningChip = ({ delay, text }: { delay: number; text: string }) => (
  <Stream delay={delay}>
    <div className="flex items-start gap-2.5 px-1">
      <div className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[rgba(124,58,237,0.12)] text-[#a78bfa]">
        <Cpu className="h-2.5 w-2.5" strokeWidth={2.5} />
      </div>
      <p className="text-[13px] leading-[1.55] text-[rgba(247,244,236,0.7)]">{text}</p>
    </div>
  </Stream>
);

export function AgentDemo() {
  return (
    <section id="agent" className="relative overflow-hidden py-[120px] max-md:py-20">
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <div className="orb orb-violet absolute right-[-10%] top-[10%] h-[520px] w-[520px]" />
        <div className="orb orb-cyan absolute left-[-8%] bottom-[5%] h-[420px] w-[420px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1240px] px-8 max-md:px-5">
        <SectionHead
          tag="Preview · See it think"
          title={
            <>
              Tools that <span className="serif text-[var(--color-accent)] font-normal">reason</span>, not just report.
            </>
          }
          sub="Below is the agent loop running inside the Ad Pilot. Ask a question, watch it pull data, diagnose, propose actions — fully reversible, fully logged."
        />

        <Reveal>
          <div className="overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-line)] bg-[var(--color-surface)] shadow-[var(--shadow-xl)]">
            {/* Top chrome bar */}
            <div className="flex items-center gap-3 border-b border-[var(--color-line)] bg-[var(--color-surface-2)] px-5 py-3.5">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              </div>
              <div className="mono mx-auto max-w-[420px] flex-1 truncate rounded-md border border-[var(--color-line)] bg-[var(--color-surface)] px-3 py-1 text-center text-[11px] text-[var(--color-ink-3)]">
                <span className="mr-1.5 text-[var(--color-success)]">⌬</span>
                ad-pilot / agent.run
              </div>
              <div className="mono inline-flex items-center gap-1.5 rounded-md border border-[rgba(21,160,107,0.25)] bg-[rgba(21,160,107,0.08)] px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--color-success)]">
                <span className="pulse-dot h-1 w-1 rounded-full bg-[var(--color-success)]" />
                streaming
              </div>
            </div>

            {/* Split body */}
            <div className="grid grid-cols-[0.85fr_1.15fr] items-stretch max-lg:grid-cols-1">
              {/* === LEFT: User question === */}
              <div className="border-r border-[var(--color-line)] p-9 max-lg:border-r-0 max-lg:border-b max-lg:border-b-[var(--color-line)] max-md:p-6">
                <div className="mono mb-4 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--color-ink-3)]">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-[var(--color-ink)] text-[10px] font-bold text-[var(--color-accent)]">
                    HO
                  </span>
                  Head of Ops · 09:12 IST
                </div>

                <Stream delay={0}>
                  <div className="rounded-2xl rounded-tl-md border border-[var(--color-line)] bg-[var(--color-bg-2)] p-5 shadow-[var(--shadow-sm)]">
                    <p className="text-[17px] leading-[1.45] tracking-[-0.01em] text-[var(--color-ink)]">
                      Why did <span className="mono rounded bg-[var(--color-ink)] px-1.5 py-0.5 text-[12px] font-semibold text-[var(--color-accent)]">USB Condenser Mic</span> ACOS jump to <span className="font-semibold">38%</span> last week? Was it auto-targets or a search-term issue?
                    </p>
                  </div>
                </Stream>

                <div className="mt-7 space-y-3.5">
                  <div className="mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--color-ink-3)]">
                    Context the agent has
                  </div>
                  {[
                    ['Brand', 'Pro Audio · Multi-SKU'],
                    ['Channel', 'Amazon IN · SP/SB/SD'],
                    ['Week convention', 'Sun → Sat · ISO-W21'],
                    ['Tools available', '28 (Ads API v3 · SP-API · sku_master · sqp)'],
                  ].map(([k, v]) => (
                    <div
                      key={k}
                      className="flex items-center justify-between rounded-lg border border-dashed border-[var(--color-line)] bg-[var(--color-bg)] px-3 py-2"
                    >
                      <span className="mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--color-ink-3)]">
                        {k}
                      </span>
                      <span className="text-[12px] font-semibold text-[var(--color-ink)]">{v}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* === RIGHT: Agent response === */}
              <div className="bg-[var(--color-ink)] p-9 text-[var(--color-bg)] max-md:p-6">
                <div className="mono mb-5 flex items-center justify-between gap-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-[rgba(247,244,236,0.5)]">
                  <div className="flex items-center gap-2">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-[var(--color-accent)] text-[10px] font-bold text-[var(--color-ink)]">
                      N
                    </span>
                    Neuraedge Agent · Claude 4.7
                  </div>
                  <span className="hidden text-[rgba(247,244,236,0.4)] sm:inline">3 tool calls · 1.8s</span>
                </div>

                <div className="space-y-3.5">
                  <ReasoningChip
                    delay={0.15}
                    text="Pulling 14-day search-term performance for the SKU, then segmenting auto vs manual targets to isolate the spike."
                  />

                  <ToolCall
                    delay={0.3}
                    name="analytics_search_term_list"
                    args={`{
  brand: "PROAUDIO",
  asin: "B0XXXXX...",
  range: "last_14d",
  segment: "target_type"
}`}
                    result="142 rows · 3 net-new search terms · 1 outlier flagged"
                  />

                  <ReasoningChip
                    delay={0.45}
                    text='One auto-target — "cheap blue mic" — is consuming 31% of spend at 84% ACOS. Checking if it leaked into manual.'
                  />

                  <ToolCall
                    delay={0.6}
                    name="analytics_targeting_performance"
                    args={`{
  campaign: "ProAudio-Auto-SP-IN",
  range: "wow",
  metrics: ["acos", "spend", "orders"]
}`}
                    result="ACOS 38% (was 22%) · 92% of delta from 1 auto-target"
                  />

                  <Stream delay={0.78}>
                    <div className="rounded-xl border border-[rgba(255,79,10,0.25)] bg-[rgba(255,79,10,0.06)] p-4">
                      <div className="mono mb-2.5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--color-accent)]">
                        <TrendingDown className="h-3 w-3" strokeWidth={2.5} />
                        Diagnosis
                      </div>
                      <ul className="space-y-1.5 text-[13px] leading-[1.55] text-[rgba(247,244,236,0.85)]">
                        <li className="flex gap-2">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--color-accent)]" />
                          Auto-target <span className="mono font-semibold text-[var(--color-bg)]">"cheap blue mic"</span> — irrelevant traffic, ACOS 84%
                        </li>
                        <li className="flex gap-2">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--color-accent)]" />
                          Negative missing across 4 sibling campaigns
                        </li>
                        <li className="flex gap-2">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--color-accent)]" />
                          Converting term <span className="mono font-semibold text-[var(--color-bg)]">"usb condenser mic"</span> stuck in auto — should be harvested to manual
                        </li>
                      </ul>
                    </div>
                  </Stream>

                  <Stream delay={0.93}>
                    <div className="rounded-xl border border-[rgba(247,244,236,0.1)] bg-[rgba(247,244,236,0.03)] p-4">
                      <div className="mono mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[#a78bfa]">
                        <Sparkles className="h-3 w-3" strokeWidth={2.5} />
                        Recommended actions · reversible
                      </div>
                      <div className="space-y-1.5">
                        {[
                          'Add "cheap blue mic" as exact negative across 4 portfolios',
                          'Pause auto-target on parent ASIN — keep manual variants',
                          'Reduce bid 15% on broad-match "blue mic"',
                          'Harvest "usb condenser mic" → manual Brand-SKAG-SP-IN',
                        ].map((action) => (
                          <div
                            key={action}
                            className="flex items-start gap-2.5 rounded-md px-2 py-1.5 text-[12.5px] leading-[1.45] text-[rgba(247,244,236,0.88)] transition-colors hover:bg-[rgba(247,244,236,0.04)]"
                          >
                            <div className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-[5px] border border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-ink)]">
                              <Check className="h-2.5 w-2.5" strokeWidth={3} />
                            </div>
                            <span>{action}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Stream>

                  <Stream delay={1.08}>
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[rgba(247,244,236,0.08)] bg-[rgba(247,244,236,0.025)] p-4">
                      <div>
                        <div className="mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[rgba(247,244,236,0.4)]">
                          Projected · 7 days post-apply
                        </div>
                        <div className="mt-1 text-[20px] font-extrabold tracking-[-0.025em] text-[var(--color-bg)]">
                          ACOS <span className="text-[var(--color-accent)]">38% → 24%</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <span
                          className="mono inline-flex cursor-default items-center gap-1.5 rounded-lg bg-[var(--color-accent)]/80 px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--color-ink)] opacity-90"
                          title="Preview only — actions run inside the live Ad Pilot"
                        >
                          Apply
                          <ArrowRight className="h-3 w-3" strokeWidth={3} />
                        </span>
                        <span
                          className="mono cursor-default rounded-lg border border-[rgba(247,244,236,0.15)] bg-transparent px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[rgba(247,244,236,0.55)]"
                          title="Preview only — actions run inside the live Ad Pilot"
                        >
                          Dry-run
                        </span>
                      </div>
                    </div>
                  </Stream>
                </div>
              </div>
            </div>

            {/* Footer rail */}
            <div className="mono flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-line)] bg-[var(--color-surface-2)] px-5 py-3 text-[10px] uppercase tracking-[0.1em] text-[var(--color-ink-3)]">
              <span>Audit trail · every action logged · reversible window 7d</span>
              <span className="hidden sm:inline">Cron · weekly Sun 07:00 IST</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
