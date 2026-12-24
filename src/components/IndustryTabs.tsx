import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, MessageCircle } from 'lucide-react';
import { INDUSTRIES, type IndustryKey } from '../data/industries';
import { waLink } from '../data/contact';

export default function IndustryTabs({ initial }: { initial?: IndustryKey }) {
  const [active, setActive] = useState<IndustryKey>(initial ?? 'earthmoving');
  const ind = INDUSTRIES.find((i) => i.key === active) ?? INDUSTRIES[0];

  const tabs = useRef<HTMLDivElement>(null);

  // On narrow screens the row scrolls sideways; bring the chosen tab to the middle.
  useEffect(() => {
    const row = tabs.current;
    const tab = row?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!row || !tab) return;
    row.scrollLeft = tab.offsetLeft - row.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2;
  }, [active]);

  return (
    <div>
      <div
        ref={tabs}
        className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-2"
        role="tablist"
        aria-label="Industries"
      >
        {INDUSTRIES.map((i) => (
          <button
            key={i.key}
            type="button"
            role="tab"
            aria-selected={i.key === active}
            onClick={() => setActive(i.key)}
            className={`shrink-0 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
              i.key === active
                ? 'bg-navy text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {i.name}
          </button>
        ))}
      </div>

      <div className="mt-3 overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="grid lg:grid-cols-12">
          <div className="relative min-h-[200px] lg:col-span-5">
            <img
              src={ind.image}
              alt={ind.name}
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/25 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <p className="text-xs font-semibold uppercase tracking-wide text-blue-200">
                Industry view
              </p>
              <h3 className="text-xl font-extrabold">{ind.name}</h3>
            </div>
          </div>

          <div className="p-4 sm:p-6 lg:col-span-7">
            <h4 className="text-lg font-bold text-navy">{ind.headline}</h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{ind.description}</p>

            <h5 className="mt-5 text-xs font-bold uppercase tracking-wide text-slate-500">
              Rubber parts this industry buys from us
            </h5>
            <ul className="mt-2 divide-y divide-slate-100">
              {ind.parts.map((p) => (
                <li
                  key={p.part}
                  className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <Link
                      to={`/products/${p.slug}`}
                      className="text-sm font-semibold text-navy hover:text-accent"
                    >
                      {p.part}
                    </Link>
                    <p className="text-xs text-slate-500">
                      {p.sizes} · {p.materials}
                    </p>
                  </div>
                  <Link
                    to={`/products/${p.slug}`}
                    className="shrink-0 text-xs font-semibold text-accent hover:underline"
                  >
                    View sizes →
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-4 grid gap-2 sm:grid-cols-3">
              {ind.why.map((w) => (
                <p
                  key={w}
                  className="flex items-start gap-2 rounded-lg bg-slate-50 p-2.5 text-xs leading-relaxed text-slate-700"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  {w}
                </p>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={waLink(
                  `Hello Bhavna Group, I need rubber parts for the ${ind.name} industry. Please share available sizes and a quote.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#128C7E] px-3.5 py-2.5 text-sm font-semibold text-white hover:bg-[#0f7a6e]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp about {ind.short} parts
              </a>
              <Link
                to={`/products?industry=${ind.key}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm font-semibold text-navy hover:border-accent hover:text-accent"
              >
                Browse these categories
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}