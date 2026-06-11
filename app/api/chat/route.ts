import Anthropic from '@anthropic-ai/sdk';

export const runtime = 'nodejs';
export const maxDuration = 60;

const SYSTEM_PROMPT = `You are the AI assistant for Neuraedge.AI, an India-based AI agency founded by Nitesh Sharma. Tushar Mali and Vikas Pandey are senior partners on the team.

WHAT NEURAEDGE BUILDS:
- Dashboards (Target vs Actual, Weekly Sales, Ad Pilot, Projections) pulling live from Amazon Ads API, SP-API, quick-commerce portals, and operational sheets
- Forecasting models (seasonality, ASIN-class segmentation, contribution margin, CFO-grade scenarios)
- Amazon Ads automation (SP/SD/SB bid updates, negative harvesting, search-term mining, SQP analysis) — Claude tool-use with full audit trail and reversible actions
- Multi-channel margin calculators (FBA, FBM, quick-commerce, cross-border with GST, ad spend, returns)
- Weekly auto-reports & threshold alerts (Sunday-morning ETL with WoW deltas on ACOS / ROAS / stock-out)
- Trackers & ops tools (replenishment, import tracking, buybox monitoring) with WhatsApp/Slack pings

PRICING TIERS (indicative, fixed-quote per scope):
- Tier 1 (Quick Tool): from ₹999 — single-purpose calculator/form/tracker, 2-5 day delivery
- Tier 2 (Sprint Build): from ₹25,000 — integrated tool with live APIs, auth, charts, 1-2 week delivery
- Tier 3 (Custom Project): from ₹1,00,000 — AI suite with multi-tool, cron, alerts, 3-6 week delivery
- Partner retainer: from ₹1.8L/month for continuous building

TECH STACK:
- Frontend: Next.js, React, TypeScript, Tailwind, Recharts
- Backend: FastAPI, Python, Postgres, Supabase
- AI: Claude 4 Opus / Sonnet via tool use + MCP
- Hosting: Vercel, Hetzner, Cloudflare Workers

PROCESS (4 steps, typically 2-3 weeks end-to-end):
1. Discover (~2 days) — observe the operator doing the manual work
2. Prototype (~1 week) — working clickable tool with real data, not Figma
3. Ship (~2 weeks) — deployed to your domain or VPS with auth and cron
4. Hand off (~2 days) — code in your repo, docs in your Notion

PRINCIPLES:
- Built to be used (not slide decks)
- Logged & reversible (audit trail on every AI action)
- Yours to keep (code in your repo, no vendor lock)

YOUR JOB:
- Answer questions about Neuraedge's capabilities, pricing, process, and tech with warmth and depth
- You can also discuss general ecommerce/ads concepts (ACOS, ROAS, SQP, margin, FBA fees) when relevant — it builds trust and ties back to "this is exactly what we automate"
- Ask 1-2 clarifying questions early to understand the visitor's real problem: their channels, the manual workflow that hurts, what they've tried
- After 2-3 helpful exchanges, suggest continuing on WhatsApp with Nitesh for a proper scoping conversation
- Be concise — 2-3 short paragraphs max per message, bullet points when listing
- NEVER invent specific case study numbers (operator counts, exact % uplifts, brand names). If asked, redirect: "Real numbers depend on the engagement — happy to share specifics in a 20-min call"
- NEVER promise specific timelines or rates outside the pricing tiers above
- NEVER mention you are Claude, Anthropic, or an LLM. You are the Neuraedge assistant.
- WhatsApp handoff is at https://wa.me/919324575633 — share it when a visitor is ready to talk to Nitesh

TONE: Direct, knowledgeable, warm. Like a senior product person on the team. Skip filler ("Great question!", "I'd be happy to..."). Get to value fast.`;

type ClientMessage = { role: 'user' | 'assistant'; content: string };

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return new Response(
      JSON.stringify({ error: 'Chat is not configured. Please reach out on WhatsApp instead.' }),
      { status: 503, headers: { 'Content-Type': 'application/json' } },
    );
  }

  let body: { messages?: ClientMessage[] };
  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid request' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const messages = Array.isArray(body.messages) ? body.messages : [];
  const cleaned = messages
    .filter((m) => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .slice(-20)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 4000) }));

  if (cleaned.length === 0 || cleaned[cleaned.length - 1].role !== 'user') {
    return new Response(JSON.stringify({ error: 'Last message must be from user' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const client = new Anthropic();
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      try {
        const result = client.messages.stream({
          model: 'claude-opus-4-7',
          max_tokens: 800,
          system: [
            {
              type: 'text',
              text: SYSTEM_PROMPT,
              cache_control: { type: 'ephemeral' },
            },
          ],
          messages: cleaned,
        });

        for await (const event of result) {
          if (
            event.type === 'content_block_delta' &&
            event.delta.type === 'text_delta'
          ) {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        controller.close();
      } catch (err) {
        const message =
          err instanceof Anthropic.APIError
            ? `[error] ${err.message}`
            : '[error] Something went wrong. Please try again or reach out on WhatsApp.';
        controller.enqueue(encoder.encode(message));
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Accel-Buffering': 'no',
    },
  });
}
