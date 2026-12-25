import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Bot, MessageCircle, RotateCcw, SendHorizontal, X } from 'lucide-react';
import ChatText from './ChatText';
import { getCategory } from '../data/categories';
import { CHAT_TEXT, LANGS, MAX_QUESTION, type ChatError, type ChatMessage, type Lang } from '../data/chat';
import { waLink } from '../data/contact';
import { typesOf } from '../data/productTypes';
import { askAssistant } from '../lib/chat';

/** Product groups the reply links to, shown as photo cards under it. */
function linkedProducts(text: string) {
  const slugs = [...text.matchAll(/\]\(\/products\/([a-z0-9-]+)/g)].map((m) => m[1]);
  return [...new Set(slugs)].flatMap((slug) => getCategory(slug) ?? []).slice(0, 3);
}

/** WhatsApp message that carries the visitor's latest questions to the sales team. */
function handOff(messages: ChatMessage[]): string {
  const questions = messages.filter((m) => m.role === 'user').slice(-5);
  if (questions.length === 0) return waLink('Hello Bhavna Group, I have a question about rubber seals.');
  const lines = questions.map((q) => `- ${q.content.slice(0, 200)}`).join('\n');
  return waLink(`Hello Bhavna Group, I asked your website assistant:\n${lines}\nPlease help me further.`);
}

function ProductCards({ text, onOpen }: { text: string; onOpen: () => void }) {
  const products = linkedProducts(text);
  if (products.length === 0) return null;
  return (
    <ul className="mt-2 space-y-2">
      {products.map((c) => (
        <li key={c.slug}>
          <Link
            to={`/products/${c.slug}`}
            onClick={onOpen}
            className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-2 pr-3 transition hover:border-accent"
          >
            <img
              src={`/images/types/${typesOf(c.slug)[0]?.slug}.webp`}
              alt=""
              className="h-12 w-15 shrink-0 rounded-lg bg-photo object-cover"
            />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-bold text-navy">{c.name}</span>
              <span className="block truncate text-xs text-slate-600">{c.range}</span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 text-accent" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/**
 * AI assistant. The button is on the home page; once a chat has started it stays available on the
 * other pages, so a visitor can open a suggested product and carry on.
 */
export default function ChatBot() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<Lang>('en');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [typing, setTyping] = useState(false);
  const [error, setError] = useState<ChatError | null>(null);

  const request = useRef<AbortController | null>(null);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const t = CHAT_TEXT[lang];

  useEffect(() => () => request.current?.abort(), []);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [messages, typing, error, open]);

  useEffect(() => {
    // On a phone, focusing the field would cover half the greeting with the keyboard.
    if (open && !window.matchMedia('(pointer: coarse)').matches) input.current?.focus();
  }, [open]);

  const send = async (history: ChatMessage[]) => {
    const controller = new AbortController();
    request.current?.abort();
    request.current = controller;
    setMessages(history);
    setError(null);
    setTyping(true);

    let reply = '';
    const result = await askAssistant(
      history,
      lang,
      (text) => {
        if (controller.signal.aborted) return;
        reply += text;
        setMessages([...history, { role: 'assistant', content: reply }]);
      },
      controller.signal,
    );
    if (controller.signal.aborted) return;
    // A declined or broken reply is removed; one that was only too long is still useful.
    if (result && result !== 'cut') setMessages(history);
    setError(result);
    setTyping(false);
  };

  const ask = (question: string) => {
    const content = question.trim().slice(0, MAX_QUESTION);
    if (!content || typing) return;
    setDraft('');
    void send([...messages, { role: 'user', content }]);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    ask(draft);
  };

  const restart = () => {
    request.current?.abort();
    setMessages([]);
    setError(null);
    setTyping(false);
  };

  const close = () => {
    setOpen(false);
    requestAnimationFrame(() => launcher.current?.focus());
  };

  /** The chat covers the whole screen on phones, so it steps aside when a page is opened. */
  const closeOnPhone = () => {
    if (window.matchMedia('(max-width: 767px)').matches) setOpen(false);
  };

  if (pathname !== '/' && messages.length === 0 && !open) return null;

  if (!open) {
    return (
      <button
        ref={launcher}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Ask our AI assistant in English, Hindi or Gujarati"
        className="no-print fixed bottom-20 right-4 z-40 flex w-18 flex-col items-center rounded-2xl bg-accent px-1 py-2 text-white shadow-xl ring-1 ring-white/20 transition hover:bg-iblue md:bottom-6 md:right-6"
      >
        <Bot className="h-6 w-6" />
        <span className="mt-0.5 text-sm font-bold leading-tight">Ask AI</span>
        <span className="text-[11px] leading-tight text-blue-100">EN · हिं · ગુ</span>
      </button>
    );
  }

  const waiting = typing && messages[messages.length - 1]?.role === 'user';

  return (
    <div
      role="dialog"
      aria-label="AI assistant"
      lang={lang}
      onKeyDown={(e) => e.key === 'Escape' && close()}
      className="no-print anim-fade fixed inset-x-0 bottom-0 z-50 flex h-dvh flex-col bg-page md:inset-x-auto md:bottom-6 md:right-6 md:h-[min(660px,calc(100dvh-3rem))] md:w-[400px] md:overflow-hidden md:rounded-2xl md:shadow-2xl md:ring-1 md:ring-slate-200"
    >
      <div className="flex items-center gap-2 bg-navy px-4 py-3 text-white">
        <Bot className="h-6 w-6 shrink-0 text-blue-300" />
        <p className="min-w-0 flex-1 truncate text-sm font-bold" lang="en">
          AI assistant
        </p>
        <div className="flex rounded-full bg-white/10 p-0.5" role="group" aria-label="Language">
          {LANGS.map((l) => (
            <button
              key={l.key}
              type="button"
              lang={l.key}
              aria-label={l.name}
              aria-pressed={lang === l.key}
              onClick={() => setLang(l.key)}
              className={`h-8 min-w-9 rounded-full px-2 text-xs font-bold transition ${
                lang === l.key ? 'bg-white text-navy' : 'text-blue-100 hover:bg-white/10'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
        {messages.length > 0 && (
          <button type="button" onClick={restart} aria-label="Start a new chat" className="rounded-full p-2 hover:bg-white/10">
            <RotateCcw className="h-4 w-4" />
          </button>
        )}
        <button type="button" onClick={close} aria-label="Close chat" className="-mr-2 rounded-full p-2 hover:bg-white/10">
          <X className="h-5 w-5" />
        </button>
      </div>

      <div
        ref={log}
        role="log"
        aria-busy={typing}
        // Links inside a reply also step the phone view aside.
        onClick={(e) => (e.target as HTMLElement).closest('a[href^="/"]') && closeOnPhone()}
        className="flex-1 space-y-3 overflow-y-auto overscroll-contain p-4 text-sm leading-relaxed text-slate-900"
      >
        <p className="max-w-[88%] rounded-2xl rounded-tl-sm bg-white px-3.5 py-2.5 ring-1 ring-slate-200">
          {t.greeting}
        </p>

        {messages.length === 0 && (
          <div className="flex flex-col items-start gap-2 pt-1">
            {t.questions.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => ask(q)}
                className="rounded-full border border-blue-200 bg-blue-50 px-3.5 py-2 text-left font-semibold text-iblue transition hover:border-accent hover:bg-white"
              >
                {q}
              </button>
            ))}
          </div>
        )}

        {messages.map((m, i) => {
          if (m.role === 'user') {
            return (
              <p
                key={i}
                className="ml-auto w-fit max-w-[88%] whitespace-pre-wrap break-words rounded-2xl rounded-tr-sm bg-accent px-3.5 py-2.5 text-white"
              >
                {m.content}
              </p>
            );
          }
          const arriving = typing && i === messages.length - 1;
          return (
            <div key={i} className="max-w-[88%]">
              <div className="break-words rounded-2xl rounded-tl-sm bg-white px-3.5 py-2.5 ring-1 ring-slate-200">
                <ChatText text={m.content} typing={arriving} />
              </div>
              {!arriving && <ProductCards text={m.content} onOpen={closeOnPhone} />}
            </div>
          );
        })}

        {waiting && (
          <div
            role="status"
            aria-label="Writing a reply"
            className="flex w-fit gap-1.5 rounded-2xl rounded-tl-sm bg-white px-4 py-3.5 ring-1 ring-slate-200"
          >
            {[0, 150, 300].map((delay) => (
              <span
                key={delay}
                style={{ animationDelay: `${delay}ms` }}
                className="h-2 w-2 animate-pulse rounded-full bg-slate-400"
              />
            ))}
          </div>
        )}

        {error && (
          <div role="alert" className="max-w-[88%] rounded-2xl bg-surface px-3.5 py-2.5 text-navy">
            <p>{t.errors[error]}</p>
            {(error === 'busy' || error === 'unavailable') && (
              <button
                type="button"
                onClick={() => void send(messages)}
                className="mt-1.5 font-bold text-accent underline underline-offset-2"
              >
                {t.retry}
              </button>
            )}
          </div>
        )}
      </div>

      <div className="border-t border-slate-200 bg-white p-3">
        <form onSubmit={submit} className="flex gap-2">
          <input
            ref={input}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            maxLength={MAX_QUESTION}
            placeholder={t.placeholder}
            aria-label={t.placeholder}
            enterKeyHint="send"
            className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-accent"
          />
          <button
            type="submit"
            disabled={!draft.trim() || typing}
            aria-label="Send"
            className="flex w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-white transition hover:bg-iblue disabled:opacity-40"
          >
            <SendHorizontal className="h-5 w-5" />
          </button>
        </form>
        <a
          href={handOff(messages)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#128C7E] px-3 py-2.5 text-sm font-bold text-white"
        >
          <MessageCircle className="h-4 w-4" />
          {t.whatsapp}
        </a>
        <p className="mt-2 text-center text-xs text-slate-600">{t.note}</p>
      </div>
    </div>
  );
}
