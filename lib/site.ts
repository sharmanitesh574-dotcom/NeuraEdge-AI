/** Canonical production URL — used for OG/Twitter absolute URLs. */
export const SITE_URL = 'https://neuraedge.ai';

export const EMAIL = 'neuraedge@zohomail.in';
export const WHATSAPP_NUMBER = '919324575633';

export function buildWhatsAppUrl(message?: string) {
  const base = `Hi Nitesh — I'm on neuraedge.ai.`;
  const body = message?.trim() ? `${base}\n\n${message.trim()}` : base;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(body)}`;
}

export function buildMailtoUrl(message?: string) {
  const subject = 'Neuraedge — project enquiry';
  const body = message?.trim()
    ? `Hi Nitesh,\n\n${message.trim()}\n\n— from neuraedge.ai`
    : `Hi Nitesh,\n\nI saw your site and wanted to reach out.\n\n— from neuraedge.ai`;
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Booking CTA — WhatsApp with a clear call request until a calendar link exists. */
export const BOOK_CALL_URL = buildWhatsAppUrl(
  "I'd like to book a 20-min call to discuss a project.",
);

export const social = {
  email: `mailto:${EMAIL}`,
  whatsapp: buildWhatsAppUrl(),
} as const;
