// POST /api/chat: the website's AI assistant. Runs on the server, so the API key never reaches
// the browser. Vercel serves this file by itself; vite.config.ts serves it during development.
import Anthropic from '@anthropic-ai/sdk';
import {
  LANGS,
  MAX_ANSWER,
  MAX_MESSAGES,
  MAX_QUESTION,
  type ChatError,
  type ChatEvent,
  type ChatMessage,
  type Lang,
} from '../src/data/chat.js';
import { KNOWLEDGE } from '../server/knowledge.js';

const MODEL = 'claude-opus-5-6';
const MAX_TOKENS = 4000;

// Limits per visitor. Each running copy of the function counts separately, so this only slows
// abuse down; the spend limit in the Claude Console is what caps the bill.
const PER_MINUTE = 10;
const PER_DAY = 100;
const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;
const visits = new Map<string, number[]>();

function overLimit(ip: string): boolean {
  const now = Date.now();
  if (visits.size > 5000) {
    for (const [key, times] of visits) {
      if (now - times[times.length - 1] > DAY) visits.delete(key);
    }
  }
  const times = (visits.get(ip) ?? []).filter((t) => now - t < DAY);
  if (times.length >= PER_DAY || times.filter((t) => now - t < MINUTE).length >= PER_MINUTE) {
    return true;
  }
  visits.set(ip, [...times, now]);
  return false;
}

/** Browsers always send Origin on a POST, so this keeps other websites from using the endpoint. */
function sameSite(request: Request): boolean {
  const origin = request.headers.get('origin');
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host');
  try {
    return !!origin && new URL(origin).host === host;
  } catch {
    return false;
  }
}

function parse(body: unknown): { messages: ChatMessage[]; lang: Lang } | null {
  if (typeof body !== 'object' || body === null) return null;
  const { messages, lang } = body as { messages?: unknown; lang?: unknown };
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > MAX_MESSAGES) {
    return null;
  }
  const clean: ChatMessage[] = [];
  for (const m of messages) {
    const { role, content } = (m ?? {}) as Partial<ChatMessage>;
    if (role !== 'user' && role !== 'assistant') return null;
    if (typeof content !== 'string' || !content.trim()) return null;
    if (content.length > (role === 'user' ? MAX_QUESTION : MAX_ANSWER)) return null;
    clean.push({ role, content });
  }
  if (clean[0].role !== 'user' || clean[clean.length - 1].role !== 'user') return null;
  return { messages: clean, lang: LANGS.find((l) => l.key === lang)?.key ?? 'en' };
}

const fail = (status: number, error: ChatError) => Response.json({ error }, { status });

let client: Anthropic | undefined;

export async function POST(request: Request): Promise<Response> {
  if (!sameSite(request)) return fail(403, 'unavailable');
  if (overLimit(request.headers.get('x-real-ip') ?? 'local')) return fail(429, 'busy');

  const input = parse(await request.json().catch(() => null));
  if (!input) return fail(400, 'unavailable');

  const abort = new AbortController();
  const encoder = new TextEncoder();
  const language = LANGS.find((l) => l.key === input.lang)?.name;

  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (event: ChatEvent) => {
        if (!abort.signal.aborted) controller.enqueue(encoder.encode(`${JSON.stringify(event)}\n`));
      };
      try {
        client ??= new Anthropic();
        const stream = client.beta.messages.stream(
          {
            model: MODEL,
            max_tokens: MAX_TOKENS,
            output_config: { effort: 'low' },
            // If a safety filter wrongly declines a question, another Claude model answers it.
            betas: ['server-side-fallback-2026-07-01'],
            fallbacks: 'default',
            system: [
              // The large, unchanging part is cached, so repeat questions cost far less.
              { type: 'text', text: KNOWLEDGE, cache_control: { type: 'ephemeral' } },
              {
                type: 'text',
                text: `The visitor has set the chat window to ${language}. Use it only when the language of their message is unclear.`,
              },
            ],
            messages: input.messages,
          },
          { signal: abort.signal },
        );
        for await (const event of stream) {
          if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
            send({ text: event.delta.text });
          }
        }
        const { stop_reason } = await stream.finalMessage();
        if (stop_reason === 'refusal') send({ error: 'refused' });
        else if (stop_reason === 'max_tokens') send({ error: 'cut' });
      } catch (error) {
        if (abort.signal.aborted) return;
        if (error instanceof Anthropic.RateLimitError) {
          console.error('[chat] Claude rate or spend limit reached:', error.message);
          send({ error: 'busy' });
        } else if (error instanceof Anthropic.APIError) {
          console.error(`[chat] Claude API error ${error.status ?? ''}:`, error.message);
          send({ error: 'unavailable' });
        } else {
          console.error('[chat]', error instanceof Error ? error.message : error);
          send({ error: 'unavailable' });
        }
      }
      if (!abort.signal.aborted) controller.close();
    },
    cancel() {
      abort.abort();
    },
  });

  return new Response(body, {
    headers: {
      'Content-Type': 'application/x-ndjson; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}
