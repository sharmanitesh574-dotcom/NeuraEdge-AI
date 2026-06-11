'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MessageCircle, X, Send, Sparkles, MessageSquare } from 'lucide-react';

type Msg = { role: 'user' | 'assistant'; content: string };

const WHATSAPP_NUMBER = '919324575633';
const WA_PREFILL = encodeURIComponent(
  "Hi Nitesh — I was on neuraedge-ai.vercel.app and I'd like to chat about a tool / dashboard / automation idea.",
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WA_PREFILL}`;

const SUGGESTIONS = [
  'What do you actually build?',
  'How does pricing work?',
  'Can you automate Amazon Ads?',
];

const INITIAL_MSG =
  "Hey — I'm the Neuraedge assistant. I can answer questions about what we build (dashboards, forecasts, ad automation, margin engines), pricing, and how we work. What's on your mind?";

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    { role: 'assistant', content: INITIAL_MSG },
  ]);
  const [input, setInput] = useState('');
  const [streaming, setStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, streaming]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [open]);

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || streaming) return;

      setError(null);
      setInput('');
      const next: Msg[] = [
        ...messages,
        { role: 'user', content: trimmed },
        { role: 'assistant', content: '' },
      ];
      setMessages(next);
      setStreaming(true);

      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: next.slice(0, -1).map((m) => ({ role: m.role, content: m.content })),
          }),
        });

        if (!res.ok || !res.body) {
          const errBody = await res.json().catch(() => ({ error: 'Chat failed' }));
          throw new Error(errBody.error || 'Chat failed');
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let acc = '';

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          acc += decoder.decode(value, { stream: true });
          setMessages((prev) => {
            const copy = [...prev];
            copy[copy.length - 1] = { role: 'assistant', content: acc };
            return copy;
          });
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Something went wrong.');
        setMessages((prev) => prev.slice(0, -1));
      } finally {
        setStreaming(false);
      }
    },
    [messages, streaming],
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const showSuggestions = messages.length === 1 && !streaming;
  const showWaCta = messages.filter((m) => m.role === 'user').length >= 2;

  return (
    <>
      {/* Floating trigger button */}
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
            aria-label="Open chat"
          >
            <span className="relative grid h-7 w-7 place-items-center rounded-full bg-[var(--color-accent)] text-[var(--color-ink)]">
              <Sparkles className="h-3.5 w-3.5" strokeWidth={2.8} />
              <span className="pulse-dot absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[var(--color-success)] ring-2 ring-[var(--color-ink)]" />
            </span>
            <span className="max-md:hidden">Ask Neuraedge</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-6 right-6 z-[60] flex h-[600px] w-[400px] flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-line)] bg-[var(--color-surface)] shadow-[var(--shadow-xl)] max-md:bottom-0 max-md:right-0 max-md:h-[100dvh] max-md:w-full max-md:rounded-none"
            role="dialog"
            aria-label="Neuraedge assistant"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[var(--color-line)] bg-[var(--color-ink)] px-5 py-3.5 text-[var(--color-bg)]">
              <div className="flex items-center gap-3">
                <div className="relative grid h-9 w-9 place-items-center rounded-full bg-[var(--color-accent)] text-[var(--color-ink)]">
                  <Sparkles className="h-4 w-4" strokeWidth={2.8} />
                  <span className="pulse-dot absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[var(--color-success)] ring-2 ring-[var(--color-ink)]" />
                </div>
                <div>
                  <div className="text-[14px] font-bold tracking-[-0.01em]">
                    Neuraedge Assistant
                  </div>
                  <div className="mono text-[10px] uppercase tracking-[0.12em] text-[rgba(247,244,236,0.55)]">
                    AI · usually replies instantly
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid h-8 w-8 place-items-center rounded-lg text-[rgba(247,244,236,0.7)] transition-all hover:bg-[rgba(247,244,236,0.08)] hover:text-[var(--color-bg)]"
                  aria-label="Chat on WhatsApp"
                  title="Talk to Nitesh on WhatsApp"
                >
                  <MessageSquare className="h-4 w-4" strokeWidth={2.2} />
                </a>
                <button
                  onClick={() => setOpen(false)}
                  className="grid h-8 w-8 place-items-center rounded-lg text-[rgba(247,244,236,0.7)] transition-all hover:bg-[rgba(247,244,236,0.08)] hover:text-[var(--color-bg)]"
                  aria-label="Close chat"
                >
                  <X className="h-4 w-4" strokeWidth={2.2} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto bg-[var(--color-bg-2)] p-5"
            >
              <div className="flex flex-col gap-4">
                {messages.map((m, i) => (
                  <MessageBubble key={i} role={m.role} content={m.content} />
                ))}
                {streaming &&
                  messages[messages.length - 1]?.content === '' && (
                    <TypingDots />
                  )}

                {showSuggestions && (
                  <div className="mt-2 flex flex-col gap-2">
                    <div className="mono text-[10px] font-semibold uppercase tracking-[0.15em] text-[var(--color-ink-3)]">
                      Try asking
                    </div>
                    {SUGGESTIONS.map((s) => (
                      <button
                        key={s}
                        onClick={() => sendMessage(s)}
                        className="rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] px-4 py-2.5 text-left text-[13px] text-[var(--color-ink)] transition-all hover:-translate-y-0.5 hover:border-[var(--color-ink)] hover:shadow-[var(--shadow-sm)]"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}

                {showWaCta && !streaming && (
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center justify-between rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] px-4 py-3 text-[13px] font-semibold text-[var(--color-ink)] shadow-[var(--shadow-sm)] transition-all hover:-translate-y-0.5 hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-[var(--color-bg)]"
                  >
                    <span className="flex items-center gap-2.5">
                      <MessageSquare className="h-4 w-4" strokeWidth={2.5} />
                      Talk to Nitesh on WhatsApp
                    </span>
                    <span aria-hidden>→</span>
                  </a>
                )}

                {error && (
                  <div className="rounded-lg border border-[rgba(229,62,62,0.3)] bg-[rgba(229,62,62,0.05)] px-3 py-2 text-[12px] text-[#b91c1c]">
                    {error}
                  </div>
                )}
              </div>
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-end gap-2 border-t border-[var(--color-line)] bg-[var(--color-surface)] p-3.5"
            >
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about what we build..."
                rows={1}
                disabled={streaming}
                className="max-h-[120px] min-h-[40px] flex-1 resize-none rounded-xl border border-[var(--color-line)] bg-[var(--color-bg)] px-3.5 py-2.5 text-[14px] text-[var(--color-ink)] outline-none transition-colors placeholder:text-[var(--color-ink-3)] focus:border-[var(--color-ink)] disabled:opacity-50"
                style={{ scrollbarWidth: 'thin' }}
              />
              <button
                type="submit"
                disabled={!input.trim() || streaming}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--color-ink)] text-[var(--color-bg)] transition-all hover:bg-[var(--color-accent)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-[var(--color-ink)]"
                aria-label="Send message"
              >
                <Send className="h-4 w-4" strokeWidth={2.5} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function MessageBubble({ role, content }: { role: 'user' | 'assistant'; content: string }) {
  const isUser = role === 'user';
  if (!content && !isUser) return null;
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      <div
        className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-[14px] leading-[1.5] ${
          isUser
            ? 'rounded-br-md bg-[var(--color-ink)] text-[var(--color-bg)]'
            : 'rounded-bl-md border border-[var(--color-line)] bg-[var(--color-surface)] text-[var(--color-ink)] shadow-[var(--shadow-sm)]'
        }`}
      >
        {content}
      </div>
    </motion.div>
  );
}

function TypingDots() {
  return (
    <div className="flex justify-start">
      <div className="flex gap-1.5 rounded-2xl rounded-bl-md border border-[var(--color-line)] bg-[var(--color-surface)] px-4 py-3 shadow-[var(--shadow-sm)]">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="h-1.5 w-1.5 rounded-full bg-[var(--color-ink-3)]"
            animate={{ y: [0, -3, 0], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.1, delay: i * 0.15, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>
    </div>
  );
}
