import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Plus, Search, Wrench, X } from 'lucide-react';
import { describeDims, findMatches, parseSize, type SizeMatch } from '../lib/sizeParser';
import { waLink } from '../data/contact';
import { useEnquiry } from '../lib/enquiry';

const QUICK_TRY = [
  '35 x 52 x 7',
  'ID 45 CS 3.5',
  '25 x 40 x 7',
  '60 x 80 x 10',
  '40 x 50 x 8',
  'ID 40 OD 55 W 8',
  '50 x 5.3',
  '3 x 1000 x 2000',
];

const RANK_STYLE: Record<SizeMatch['rank'], { label: string; cls: string }> = {
  exact: { label: 'Exact size', cls: 'bg-emerald-50 text-emerald-700 ring-emerald-200' },
  close: { label: 'Close match', cls: 'bg-amber-50 text-amber-700 ring-amber-200' },
  related: { label: 'Related', cls: 'bg-slate-100 text-slate-600 ring-slate-200' },
};

export function MatchRow({ match }: { match: SizeMatch }) {
  const { add } = useEnquiry();
  const { category, item } = match;
  const mats = item.materials.slice(0, 3).join(', ');
  const message = `Hello Bhavna Group, I need a quote for:\n${category.name} — Size: ${item.label} mm${
    item.note ? `\nType: ${item.note}` : ''
  }\nMaterial: ${mats}\nPlease share price and availability.`;
  const rank = RANK_STYLE[match.rank];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wide text-accent">
              {category.short}
            </span>
            <span
              className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ${rank.cls}`}
            >
              {rank.label}
            </span>
          </div>
          <p className="mt-0.5 text-lg font-extrabold text-navy">
            {item.label}
            {/^[0-9.\s×Ø]+$/.test(item.label) && (
              <span className="ml-1 text-xs font-medium text-slate-400">mm</span>
            )}
          </p>
          <p className="text-xs text-slate-600">
            <span className="font-semibold text-slate-700">Materials: </span>
            {item.materials.join(' · ')}
          </p>
          {item.note && <p className="text-xs text-slate-500">{item.note}</p>}
          {match.diffs.length > 0 && (
            <p className="mt-0.5 text-xs text-amber-700">Differs: {match.diffs.join(' · ')}</p>
          )}
          {match.partial && match.rank === 'related' && (
            <p className="mt-0.5 text-xs text-slate-500">Matches on the dimensions you entered.</p>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
          <a
            href={waLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#128C7E] px-3 py-2 pointer-coarse:py-3 text-xs sm:text-sm font-semibold text-white hover:bg-[#0f7a6e]"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp quote
          </a>
          <button
            type="button"
            onClick={() =>
              add({
                slug: category.slug,
                name: category.short,
                size: item.label,
                material: item.materials[0] ?? '',
                qty: 10,
              })
            }
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-2 pointer-coarse:py-3 text-xs sm:text-sm font-semibold text-navy hover:border-accent hover:text-accent"
          >
            <Plus className="h-4 w-4" />
            Add to enquiry
          </button>
          <Link
            to={`/products/${category.slug}?size=${encodeURIComponent(item.label)}`}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-2 pointer-coarse:py-3 text-xs sm:text-sm font-semibold text-accent hover:underline"
          >
            Details
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

interface SizeFinderProps {
  variant?: 'hero' | 'page';
  initialQuery?: string;
}

export default function SizeFinder({ variant = 'page', initialQuery = '' }: SizeFinderProps) {
  const [q, setQ] = useState(initialQuery);
  const [showAll, setShowAll] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setQ(initialQuery);
  }, [initialQuery]);

  const parsed = useMemo(() => parseSize(q), [q]);
  const { results, fallback } = useMemo(
    () => findMatches(parsed, variant === 'hero' ? 40 : 90),
    [parsed, variant],
  );

  const exact = results.filter((r) => r.rank === 'exact');
  const close = results.filter((r) => r.rank === 'close');
  const related = results.filter((r) => r.rank === 'related');
  const hasQuery = q.trim().length > 0;
  const isHero = variant === 'hero';
  const limit = isHero ? (showAll ? 12 : 3) : showAll ? 30 : 8;

  const groups = [
    { key: 'exact', title: 'Exact size', items: exact },
    { key: 'close', title: 'Close match — within tolerance', items: close },
    { key: 'related', title: 'Related sizes', items: related },
  ].filter((g) => g.items.length > 0);

  let summary: string;
  if (!parsed.valid) summary = 'Enter at least one dimension, for example 35 x 52 x 7.';
  else if (exact.length)
    summary = `${exact.length} exact ${exact.length === 1 ? 'match' : 'matches'}${
      close.length ? ` · ${close.length} close` : ''
    }${related.length ? ` · ${related.length} related` : ''}`;
  else if (close.length) summary = `No exact size in this demo list — ${close.length} close sizes found.`;
  else if (related.length) summary = `No exact size in this demo list — ${related.length} related sizes found.`;
  else summary = 'No standard size found in this demo list — we mould it to your size.';

  const customMessage = `Hello Bhavna Group, I need a quote for a custom size: ${q.trim()} mm. Please confirm if you can supply and share the price.`;

  return (
    <div
      className={
        isHero
          ? 'rounded-2xl bg-white p-4 sm:p-6 shadow-2xl ring-1 ring-slate-200'
          : 'rounded-2xl bg-white p-4 sm:p-6 ring-1 ring-slate-200 shadow-sm'
      }
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <label htmlFor={`size-finder-${variant}`} className="text-sm sm:text-base font-bold text-navy">
          Size Finder — type the size you need
        </label>
        <span className="text-xs text-slate-500">All dimensions in mm</span>
      </div>

      <div className="mt-2 flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input
            id={`size-finder-${variant}`}
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="e.g. 35 x 52 x 7   or   ID 45 CS 3.5"
            autoComplete="off"
            className="w-full rounded-xl border border-slate-300 py-3.5 pl-11 pr-10 text-base sm:text-lg font-medium text-navy placeholder:text-sm placeholder:font-normal placeholder:text-slate-400 sm:placeholder:text-lg focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
          />
          {hasQuery && (
            <button
              type="button"
              onClick={() => setQ('')}
              aria-label="Clear size"
              className="absolute right-1 top-1/2 -translate-y-1/2 p-2.5 text-slate-400 hover:text-slate-600"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>
        <button
          type="button"
          onClick={() => resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })}
          className="rounded-xl bg-accent px-6 py-3.5 text-base font-semibold text-white transition hover:bg-blue-700"
        >
          Find size
        </button>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <span className="mr-1 text-xs font-medium text-slate-500">Quick try:</span>
        {QUICK_TRY.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => setQ(chip)}
            className={`rounded-full px-2.5 py-1 pointer-coarse:px-3 pointer-coarse:py-2.5 text-xs font-semibold ring-1 transition ${
              q.trim().toLowerCase() === chip.toLowerCase()
                ? 'bg-accent text-white ring-accent'
                : 'bg-slate-50 text-slate-700 ring-slate-200 hover:bg-blue-50 hover:text-accent'
            }`}
          >
            {chip}
          </button>
        ))}
      </div>
      <p className="mt-2 text-xs text-slate-500">
        Works with plain sizes (35 x 52 x 7) and labelled sizes (ID 45 CS 3.5, ID 40 OD 55 W 8, OD
        60 thickness 3). Add a product name to narrow it, e.g. “oil seal 35 x 52 x 7”.
      </p>

      {hasQuery && (
        <div ref={resultsRef} className="mt-4 border-t border-slate-200 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-semibold text-navy" aria-live="polite">
              {summary}
            </p>
            {parsed.valid && parsed.candidates.length > 0 && (
              <p className="text-xs text-slate-500">
                Reading as: <span className="font-semibold text-slate-700">{describeDims(parsed.primary)}</span>
              </p>
            )}
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Matches are checked against illustrative demo sizes. We also mould custom sizes to your
            sample or drawing.
          </p>
          {fallback && (
            <p className="mt-1 text-xs text-slate-500">
              Nothing matched that product name, so we searched all 21 categories.
            </p>
          )}

          {groups.length > 0 && (
            <div className="mt-3 space-y-4">
              {groups.map((g) => (
                <div key={g.key}>
                  <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">
                    {g.title} ({g.items.length})
                  </h3>
                  <div className="space-y-2">
                    {g.items.slice(0, limit).map((m) => (
                      <MatchRow key={`${m.category.slug}-${m.item.label}-${m.item.note ?? ''}`} match={m} />
                    ))}
                  </div>
                  {g.items.length > limit && (
                    <p className="mt-1.5 text-xs text-slate-500">
                      + {g.items.length - limit} more in this group
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          {(results.length > limit || (isHero && results.length > 3)) && (
            <button
              type="button"
              onClick={() => setShowAll((s) => !s)}
              className="mt-3 text-sm font-semibold text-accent hover:underline"
            >
              {showAll ? 'Show fewer results' : 'Show more results'}
            </button>
          )}

          {/* Custom size card */}
          {parsed.valid && parsed.numbers.length > 0 && (
            <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50/70 p-3 sm:p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-2.5">
                  <Wrench className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <p className="text-sm font-bold text-navy">
                      Need {q.trim()} in another material or a non-standard size?
                    </p>
                    <p className="text-xs text-slate-600">
                      We mould custom sizes from your sample, drawing or dimensions. Send the size on
                      WhatsApp for a quote.
                    </p>
                  </div>
                </div>
                <a
                  href={waLink(customMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-accent px-3 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  Ask for custom size
                </a>
              </div>
            </div>
          )}

          {isHero && (
            <div className="mt-3">
              <Link
                to={`/tools?tab=finder&q=${encodeURIComponent(q.trim())}`}
                className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
              >
                Open the full Size Finder
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}