'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, CornerDownLeft } from 'lucide-react';

const PROMPTS = [
  'Why did USB-mic ACOS spike last week?',
  'Auto-generate Monday brief for the brand portfolio.',
  'Which SKUs hit stockout risk in 14 days?',
  'Pause campaigns with ACOS > 40 for 7+ days.',
  'Show me WoW margin dip across quick-commerce states.',
];

const TYPE_SPEED = 38;
const ERASE_SPEED = 18;
const HOLD_AFTER_TYPE = 1800;
const HOLD_AFTER_ERASE = 350;

export function CommandBar() {
  const [promptIdx, setPromptIdx] = useState(0);
  const [text, setText] = useState('');
  const [phase, setPhase] = useState<'typing' | 'holding' | 'erasing'>('typing');

  useEffect(() => {
    const current = PROMPTS[promptIdx];

    if (phase === 'typing') {
      if (text.length < current.length) {
        const t = setTimeout(() => setText(current.slice(0, text.length + 1)), TYPE_SPEED);
        return () => clearTimeout(t);
      }
      const t = setTimeout(() => setPhase('erasing'), HOLD_AFTER_TYPE);
      return () => clearTimeout(t);
    }

    if (phase === 'erasing') {
      if (text.length > 0) {
        const t = setTimeout(() => setText(text.slice(0, -1)), ERASE_SPEED);
        return () => clearTimeout(t);
      }
      const t = setTimeout(() => {
        setPromptIdx((i) => (i + 1) % PROMPTS.length);
        setPhase('typing');
      }, HOLD_AFTER_ERASE);
      return () => clearTimeout(t);
    }
  }, [text, phase, promptIdx]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="mt-8 max-w-[540px] max-lg:mx-auto"
      role="presentation"
      aria-hidden
    >
      <div className="group relative flex items-center gap-3 overflow-hidden rounded-2xl border border-[var(--color-line-2)] bg-[var(--color-surface)] py-3.5 pl-4 pr-2.5 shadow-[var(--shadow-md)] transition-all hover:border-[var(--color-ink)]">
        <div className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[var(--color-ink)] text-[var(--color-accent)]">
          <Sparkles className="h-3.5 w-3.5" strokeWidth={2.5} />
        </div>
        <div className="min-w-0 flex-1 text-left">
          <div className="mono text-[10px] font-semibold uppercase tracking-[0.15em] text-[var(--color-ink-3)]">
            Ask Neuraedge
          </div>
          <div className="mt-0.5 truncate text-[15px] font-medium tracking-[-0.01em] text-[var(--color-ink)]">
            {text}
            <span className="ml-0.5 inline-block h-[16px] w-[2px] -translate-y-[1px] animate-[pulse-dot_0.9s_ease-in-out_infinite] bg-[var(--color-accent)] align-middle" />
          </div>
        </div>
        <div className="mono hidden shrink-0 items-center gap-1.5 rounded-lg border border-[var(--color-line)] bg-[var(--color-bg)] px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--color-ink-3)] sm:flex">
          <CornerDownLeft className="h-3 w-3" strokeWidth={2.5} />
          run
        </div>
      </div>
      <div className="mono mt-3 text-[10px] uppercase tracking-[0.15em] text-[var(--color-ink-3)] max-lg:text-center">
        Every tool we build understands questions like these.
      </div>
    </motion.div>
  );
}
