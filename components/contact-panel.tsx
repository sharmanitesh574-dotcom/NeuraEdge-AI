'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MessageCircle, X, MessageSquare, Mail, ArrowRight } from 'lucide-react';

const WHATSAPP_NUMBER = '919324575633';
const EMAIL = 'neuraedge@zohomail.in';

const QUICK_CHIPS = [
  'Senior team',
  'Fixed quote',
  'Code in your repo',
  'Replies same day',
];

function buildWhatsAppUrl(message: string) {
  const base = `Hi Nitesh — I'm on neuraedge.ai.`;
  const body = message.trim() ? `${base}\n\n${message.trim()}` : base;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(body)}`;
}

function buildMailtoUrl(message: string) {
  const subject = 'Neuraedge — project enquiry';
  const body = message.trim()
    ? `Hi Nitesh,\n\n${message.trim()}\n\n— from neuraedge.ai`
    : `Hi Nitesh,\n\nI saw your site and wanted to reach out.\n\n— from neuraedge.ai`;
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function ContactPanel() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => textareaRef.current?.focus(), 250);
    }
  }, [open]);

  return (
    <>
      {/* Floating trigger */}
      <AnimatePresence>
        {!open && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setOpen(true)}
            className="fixed bottom-6 right-6 z-[60] inline-flex items-center gap-2.5 rounded-full bg-[var(--color-ink)] py-3.5 pl-4 pr-5 text-sm font-semibold text-[var(--color-bg)] shadow-[var(--shadow-lg)] transition-colors hover:bg-[var(--color-accent)] max-md:bottom-5 max-md:right-5"
            aria-label="Open contact panel"
          >
            <span className="relative grid h-7 w-7 place-items-center rounded-full bg-[var(--color-accent)] text-[var(--color-ink)]">
              <MessageCircle className="h-3.5 w-3.5" strokeWidth={2.8} />
              <span className="pulse-dot absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[var(--color-success)] ring-2 ring-[var(--color-ink)]" />
            </span>
            <span className="max-md:hidden">Talk to Neuraedge</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-6 right-6 z-[60] flex w-[400px] flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-line)] bg-[var(--color-surface)] shadow-[var(--shadow-xl)] max-md:bottom-0 max-md:right-0 max-md:h-[100dvh] max-md:w-full max-md:rounded-none"
            role="dialog"
            aria-label="Contact Neuraedge"
          >
            {/* Header */}
            <div className="flex items-start justify-between border-b border-[rgba(247,244,236,0.06)] bg-[var(--color-ink)] px-6 py-5 text-[var(--color-bg)]">
              <div className="flex items-start gap-3.5">
                <div className="relative grid h-10 w-10 place-items-center rounded-xl bg-[var(--color-accent)] text-[var(--color-ink)]">
                  <MessageCircle className="h-4 w-4" strokeWidth={2.8} />
                  <span className="pulse-dot absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[var(--color-success)] ring-2 ring-[var(--color-ink)]" />
                </div>
                <div>
                  <div className="font-display text-[19px] font-bold leading-[1.1] tracking-[-0.02em]">
                    Talk to Neuraedge
                  </div>
                  <div className="mt-1 text-[12px] leading-[1.45] text-[rgba(247,244,236,0.55)]">
                    Direct line to Nitesh. WhatsApp is fastest.
                  </div>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-[rgba(247,244,236,0.7)] transition-all hover:bg-[rgba(247,244,236,0.08)] hover:text-[var(--color-bg)]"
                aria-label="Close"
              >
                <X className="h-4 w-4" strokeWidth={2.2} />
              </button>
            </div>

            {/* Body */}
            <div className="bg-[var(--color-bg-2)] p-6 max-md:flex-1 max-md:overflow-y-auto">
              <label
                htmlFor="contact-msg"
                className="mono mb-2.5 block text-[10px] font-semibold uppercase tracking-[0.15em] text-[var(--color-ink-3)]"
              >
                Briefly, what do you want built?
              </label>
              <textarea
                id="contact-msg"
                ref={textareaRef}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="e.g. weekly margin report by channel, Ads automation for D2C, projection dashboard..."
                rows={4}
                className="w-full resize-none rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] px-3.5 py-3 text-[14px] leading-[1.5] text-[var(--color-ink)] outline-none transition-colors placeholder:text-[var(--color-ink-3)] focus:border-[var(--color-ink)]"
                style={{ scrollbarWidth: 'thin' }}
              />

              <div className="mt-4 flex flex-col gap-2.5">
                <a
                  href={buildWhatsAppUrl(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-between rounded-xl bg-[var(--color-ink)] px-4 py-3.5 text-[14px] font-semibold text-[var(--color-bg)] shadow-[var(--shadow-md)] transition-all hover:-translate-y-0.5 hover:bg-[var(--color-accent)]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <span className="grid h-7 w-7 place-items-center rounded-lg bg-[var(--color-accent)] text-[var(--color-ink)] transition-colors group-hover:bg-[var(--color-bg)]">
                      <MessageSquare className="h-3.5 w-3.5" strokeWidth={2.8} />
                    </span>
                    Send on WhatsApp
                  </span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2.5} />
                </a>

                <a
                  href={buildMailtoUrl(message)}
                  className="group inline-flex items-center justify-between rounded-xl border border-[var(--color-line-2)] bg-[var(--color-surface)] px-4 py-3.5 text-[14px] font-semibold text-[var(--color-ink)] transition-all hover:-translate-y-0.5 hover:border-[var(--color-ink)]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <span className="grid h-7 w-7 place-items-center rounded-lg bg-[var(--color-bg)] text-[var(--color-ink)]">
                      <Mail className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </span>
                    Send via Email
                  </span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2.5} />
                </a>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {QUICK_CHIPS.map((c) => (
                  <span
                    key={c}
                    className="mono rounded-md border border-[var(--color-line)] bg-[var(--color-surface)] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.08em] text-[var(--color-ink-2)]"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="mono flex items-center justify-between border-t border-[var(--color-line)] bg-[var(--color-surface)] px-6 py-3 text-[10px] uppercase tracking-[0.12em] text-[var(--color-ink-3)]">
              <span>Built in India</span>
              <span className="text-[var(--color-ink-2)]">Founded by Nitesh Sharma</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
