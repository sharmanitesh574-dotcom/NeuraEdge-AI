'use client';

import { motion } from 'motion/react';

export function FloatingDashboard() {
  return (
    <div className="relative h-full w-full">
      {/* Main floating card — Motion handles enter; CSS float runs on inner wrapper */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
        className="absolute right-0 top-0 w-[400px] max-md:w-[300px]"
      >
        <div className="float-slow">
          <div className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-xl)]" style={{ transform: 'rotate(-2deg)' }}>
            {/* Header */}
            <div className="mb-4 flex items-center justify-between border-b border-[var(--color-line)] pb-3">
              <div>
                <div className="text-[13px] font-bold tracking-[-0.01em] text-[var(--color-ink)]">
                  Weekly Sales
                </div>
                <div className="mono text-[9px] text-[var(--color-ink-3)]">W23 · Sun-Sat</div>
              </div>
              <div className="mono inline-flex items-center gap-1 rounded-md bg-[rgba(21,160,107,0.08)] px-2 py-1 text-[10px] font-bold text-[var(--color-success)]">
                <span className="pulse-dot h-1 w-1 rounded-full bg-[var(--color-success)]" />
                +18.4%
              </div>
            </div>

            {/* Chart */}
            <div className="mb-4 flex h-[80px] items-end gap-1">
              {[35, 48, 42, 58, 65, 55, 72, 68, 88, 80, 92, 100].map((h, i) => (
                <motion.span
                  key={i}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ delay: 0.6 + i * 0.04, duration: 0.5, ease: 'easeOut' }}
                  className="flex-1 origin-bottom rounded-t-[2px]"
                  style={{
                    height: `${h}%`,
                    background: i === 11 ? 'var(--color-accent)' : 'var(--color-ink)',
                    opacity: i === 11 ? 1 : i % 2 ? 0.55 : 0.88,
                  }}
                />
              ))}
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-3 gap-2">
              {[
                ['₹42.8L', 'REVENUE', 'var(--color-ink)'],
                ['3.8x', 'ROAS', 'var(--color-accent)'],
                ['22%', 'MARGIN', 'var(--color-ink)'],
              ].map(([v, l, color], i) => (
                <motion.div
                  key={l}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 + i * 0.08 }}
                  className="rounded-md border border-[var(--color-line)] bg-[var(--color-bg)] p-2 text-center"
                >
                  <div className="text-[12px] font-bold" style={{ color }}>{v}</div>
                  <div className="mono mt-0.5 text-[8px] text-[var(--color-ink-3)]">{l}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Secondary floating chip — Ads automation */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
        className="absolute left-0 top-[180px] w-[240px] max-md:left-[-10px] max-md:top-[200px] max-md:w-[200px]"
      >
        <div className="float-slower" style={{ animationDelay: '-2s' }}>
          <div className="rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-ink)] p-3.5 shadow-[var(--shadow-xl)]">
            <div className="mb-2.5 flex items-center justify-between border-b border-[rgba(255,255,255,0.08)] pb-2">
              <div className="text-[11px] font-bold text-[var(--color-bg)]">Ads Pilot</div>
              <div className="mono rounded bg-[var(--color-accent)] px-1.5 py-0.5 text-[8px] font-bold text-[var(--color-bg)]">
                LIVE
              </div>
            </div>
            {[
              ['usb-mic-condenser', 'bid −18%', 'orange'],
              ['studio-mic-pro', 'bid +12%', 'success'],
              ['podcast-kit', '+ negative', 'violet'],
            ].map(([kw, change, color], i) => (
              <motion.div
                key={kw}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 + i * 0.12 }}
                className="mb-1.5 flex items-center justify-between gap-2 text-[10px] last:mb-0"
              >
                <span className="mono truncate text-[rgba(247,244,236,0.85)]">{kw}</span>
                <span
                  className={`mono shrink-0 rounded px-1.5 py-0.5 text-[8px] font-bold ${
                    color === 'success'
                      ? 'bg-[rgba(21,160,107,0.2)] text-[var(--color-success)]'
                      : color === 'violet'
                        ? 'bg-[rgba(124,58,237,0.2)] text-[#a78bfa]'
                        : 'bg-[rgba(255,79,10,0.2)] text-[var(--color-accent)]'
                  }`}
                >
                  {change}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Tertiary tiny chip — Margin */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 1.1 }}
        className="absolute right-[60px] top-[300px] max-md:right-[20px] max-md:top-[290px]"
      >
        <div className="float-slow" style={{ animationDelay: '-3s' }}>
          <div className="rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-surface)] px-4 py-3 shadow-[var(--shadow-lg)]">
            <div className="mono text-[9px] uppercase tracking-[0.1em] text-[var(--color-ink-3)]">
              Contribution margin
            </div>
            <div className="mt-1 text-[20px] font-extrabold tracking-[-0.02em] text-[var(--color-ink)]">
              ₹528 <span className="text-[var(--color-accent)]">· 28%</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
