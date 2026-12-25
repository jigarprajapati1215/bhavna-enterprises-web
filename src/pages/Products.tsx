import { useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import SizeFinder from '../components/SizeFinder';
import ProductCard from '../components/ProductCard';
import Reveal from '../components/Reveal';
import { CATEGORIES } from '../data/categories';
import { PRODUCT_COUNT, typesOf } from '../data/productTypes';
import { INDUSTRIES } from '../data/industries';

const MATERIAL_FILTER = ['NBR', 'EPDM', 'Viton', 'Silicone', 'PU', 'NR', 'Neoprene', 'PTFE'];

export default function Products() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const industry = params.get('industry') ?? 'all';
  const material = params.get('material') ?? 'all';
  const search = params.get('search') ?? '';

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (!value || value === 'all') next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const filtered = CATEGORIES.filter((c) => {
    if (industry !== 'all' && !c.industries.includes(industry as never)) return false;
    if (material !== 'all' && !c.sizes.some((s) => s.materials.includes(material))) return false;
    if (search.trim()) {
      const hay = `${c.name} ${c.tagline} ${c.summary} ${c.applications.join(' ')} ${typesOf(c.slug)
        .map((t) => `${t.name} ${t.text}`)
        .join(' ')}`.toLowerCase();
      if (!hay.includes(search.trim().toLowerCase())) return false;
    }
    return true;
  });

  const hasFilters = industry !== 'all' || material !== 'all' || search.trim() !== '';

  return (
    <>
      <section className="hero-light border-b border-slate-200 py-8 lg:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wide text-accent">Products</p>
          <h1 className="heading mt-1 text-4xl text-navy sm:text-5xl lg:text-6xl">
            {PRODUCT_COUNT} products in {CATEGORIES.length} categories
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            Search by size, product name, industry or material. Open a category to
            see all its types, sizes and materials, with a WhatsApp quote button on each one.
          </p>
          <div className="mt-6">
            <SizeFinder variant="page" initialQuery={q} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {/* Filters */}
        <div className="rounded-2xl border border-slate-200 bg-surface p-4">
          <div className="grid gap-3 md:grid-cols-12">
            <div className="relative md:col-span-6">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => update('search', e.target.value)}
                placeholder="Search products (e.g. X-ring, circlip, food)"
                aria-label="Filter categories"
                className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-9 pr-9 text-sm text-navy placeholder:text-slate-400 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => update('search', '')}
                  aria-label="Clear filter"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <div className="md:col-span-3">
              <select
                value={industry}
                onChange={(e) => update('industry', e.target.value)}
                aria-label="Filter by industry"
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
              >
                <option value="all">All industries</option>
                {INDUSTRIES.map((i) => (
                  <option key={i.key} value={i.key}>
                    {i.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-3">
              <select
                value={material}
                onChange={(e) => update('material', e.target.value)}
                aria-label="Filter by material"
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
              >
                <option value="all">All materials</option>
                {MATERIAL_FILTER.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <span>
              Showing <strong className="text-navy">{filtered.length}</strong> of {CATEGORIES.length}{' '}
              categories
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={() => {
                  const next = new URLSearchParams(params);
                  next.delete('search');
                  next.delete('industry');
                  next.delete('material');
                  setParams(next, { replace: true });
                }}
                className="font-semibold text-accent hover:underline"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((c, i) => (
              <Reveal key={c.slug} delay={(i % 4) * 70} className="grid">
                <ProductCard category={c} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-8 text-center">
            <p className="text-base font-bold text-navy">No category matches these filters</p>
            <p className="mt-1 text-sm text-slate-600">
              We make custom parts — send your requirement on WhatsApp.
            </p>
          </div>
        )}

        <p className="mt-8 text-xs leading-relaxed text-slate-500">
          <strong>Illustrative data:</strong> sizes, technical specifications and material ranges
          shown here are dummy examples for demonstration. Actual availability, tolerances and
          compounds are confirmed at quotation.
        </p>
      </section>
    </>
  );
}