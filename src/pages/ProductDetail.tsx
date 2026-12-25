import { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  Camera,
  Download,
  Info,
  MessageCircle,
  Plus,
  Search,
  Wrench,
  X,
} from 'lucide-react';
import CategoryArt from '../components/CategoryArt';
import ProductCard from '../components/ProductCard';
import ProductTypeCard from '../components/ProductTypeCard';
import Reveal from '../components/Reveal';
import { CATEGORIES, getCategory } from '../data/categories';
import { typesOf } from '../data/productTypes';
import { INDUSTRIES } from '../data/industries';
import { waLink } from '../data/contact';
import { useEnquiry } from '../lib/enquiry';

export default function ProductDetail() {
  const { slug = '' } = useParams();
  const [params] = useSearchParams();
  const category = getCategory(slug);
  const { add } = useEnquiry();
  const [filter, setFilter] = useState(params.get('size') ?? '');
  const [selectedSizeIdx, setSelectedSizeIdx] = useState(0);
  const [selectedMaterial, setSelectedMaterial] = useState('');
  const [qty, setQty] = useState(10);

  // Reset dropdowns when navigating between products
  useEffect(() => {
    setSelectedSizeIdx(0);
    const first = category?.sizes[0];
    setSelectedMaterial(first?.materials[0] ?? '');
    setQty(10);
  }, [slug, category]);

  const currentSize = category?.sizes[selectedSizeIdx] ?? category?.sizes[0];
  const currentMaterial =
    selectedMaterial && currentSize?.materials.includes(selectedMaterial)
      ? selectedMaterial
      : currentSize?.materials[0] ?? '';

  const sizes = useMemo(() => {
    if (!category) return [];
    const f = filter.trim().toLowerCase();
    if (!f) return category.sizes;
    return category.sizes.filter(
      (s) =>
        s.label.toLowerCase().includes(f) ||
        (s.note ?? '').toLowerCase().includes(f) ||
        s.materials.join(' ').toLowerCase().includes(f),
    );
  }, [category, filter]);

  if (!category) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="heading text-4xl text-navy">Category not found</h1>
        <p className="mt-2 text-sm text-slate-600">
          We may still make it — browse all {CATEGORIES.length} categories or message us.
        </p>
        <Link
          to="/products"
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-bold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to products
        </Link>
      </div>
    );
  }

  const types = typesOf(category.slug);
  const related = CATEGORIES.filter(
    (c) => c.slug !== category.slug && c.industries.some((i) => category.industries.includes(i)),
  ).slice(0, 4);

  const quote = (size?: string, material?: string, quantity?: number) =>
    waLink(
      `Hello Bhavna Group, I need a quote for:\n${category.name}${
        size ? `\nSize: ${size} mm` : ''
      }${material ? `\nMaterial: ${material}` : ''}${
        quantity ? `\nQty: ${quantity} pcs` : ''
      }\nPlease share price and availability.`,
    );

  return (
    <>
      {/* Header */}
      <section className="hero-light border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
          <nav className="flex items-center gap-2 text-xs text-slate-500" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-accent">
              Home
            </Link>
            <span>/</span>
            <Link to="/products" className="hover:text-accent">
              Products
            </Link>
            <span>/</span>
            <span className="font-semibold text-navy">{category.name}</span>
          </nav>

          <div className="mt-4 grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-photo">
                <CategoryArt slug={category.slug} className="aspect-[5/4] h-auto w-full" />
              </div>
            </div>
            <div className="lg:col-span-7">
              <h1 className="heading text-4xl text-navy sm:text-5xl lg:text-6xl">{category.name}</h1>
              <p className="mt-1 text-sm font-semibold text-accent sm:text-base">{category.tagline}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {category.summary}
              </p>
              {types.length === 1 && (
                <p className="mt-3 text-sm text-slate-600">
                  <strong className="text-navy">{types[0].name}: </strong>
                  {types[0].specs.join(' · ')}
                </p>
              )}
              <dl className="mt-4 grid gap-2 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-3">
                  <dt className="text-xs font-bold uppercase tracking-wide text-slate-400">
                    Size range
                  </dt>
                  <dd className="mt-0.5 text-sm font-bold text-navy">{category.range}</dd>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-3">
                  <dt className="text-xs font-bold uppercase tracking-wide text-slate-400">
                    How sizes are written
                  </dt>
                  <dd className="mt-0.5 text-sm font-bold text-navy">{category.sizeFormat}</dd>
                </div>
              </dl>
              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  href={quote()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#128C7E] px-4 py-3 text-sm font-bold text-white hover:bg-[#0f7a6e]"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp quote for {category.short}
                </a>
                <Link
                  to={`/contact?product=${encodeURIComponent(category.name)}#photo`}
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-3 text-sm font-bold text-white hover:bg-blue-700"
                >
                  <Camera className="h-4 w-4" />
                  Send a photo
                </Link>
                <Link
                  to="/catalogue?print=1"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-navy hover:border-accent hover:text-accent"
                >
                  <Download className="h-4 w-4" />
                  PDF Catalogue
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {/* Types */}
        {types.length > 1 && (
          <section className="mb-12">
            <h2 className="heading text-3xl text-navy sm:text-5xl">
              Choose from <em>{types.length} types</em>
            </h2>
            {/* Five or three cards fill one row instead of leaving one on its own. */}
            <div
              className={`mt-5 grid gap-4 sm:grid-cols-2 ${
                { 3: 'lg:grid-cols-3', 5: 'lg:grid-cols-5' }[types.length] ?? 'lg:grid-cols-4'
              }`}
            >
              {types.map((t, i) => (
                <Reveal key={t.slug} delay={(i % 4) * 70}>
                  <ProductTypeCard type={t} categorySlug={category.slug} />
                </Reveal>
              ))}
            </div>
          </section>
        )}

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="min-w-0 space-y-8 lg:col-span-8">
            {/* Clean Size & Material Dropdown Selector */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg font-extrabold text-navy sm:text-xl">
                    Select Size & Material
                  </h2>
                  <p className="text-xs text-slate-500">
                    {category.sizeFormat} · all in mm · {category.sizes.length} standard sizes
                  </p>
                </div>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {/* Size Dropdown */}
                <div className="sm:col-span-1">
                  <label
                    htmlFor="size-select"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-500"
                  >
                    Size (mm)
                  </label>
                  <select
                    id="size-select"
                    value={selectedSizeIdx}
                    onChange={(e) => {
                      const idx = Number(e.target.value);
                      setSelectedSizeIdx(idx);
                      const next = category.sizes[idx];
                      if (next && !next.materials.includes(selectedMaterial)) {
                        setSelectedMaterial(next.materials[0] ?? '');
                      }
                    }}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-navy focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                  >
                    {category.sizes.map((s, idx) => (
                      <option key={`${s.label}-${s.note ?? ''}-${idx}`} value={idx}>
                        {s.label} {s.note ? `(${s.note})` : ''}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Material Dropdown */}
                <div>
                  <label
                    htmlFor="material-select"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-500"
                  >
                    Material
                  </label>
                  <select
                    id="material-select"
                    value={currentMaterial}
                    onChange={(e) => setSelectedMaterial(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-navy focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                  >
                    {(currentSize?.materials ?? []).map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Quantity */}
                <div>
                  <label
                    htmlFor="qty-input"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-500"
                  >
                    Quantity (pcs)
                  </label>
                  <input
                    id="qty-input"
                    type="number"
                    min={1}
                    value={qty}
                    onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-navy focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                  />
                </div>
              </div>

              {/* Single Action Bar */}
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={quote(currentSize?.label, currentMaterial, qty)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#128C7E] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0f7a6e]"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Quote
                </a>
                <button
                  type="button"
                  onClick={() => {
                    if (!currentSize) return;
                    add({
                      slug: category.slug,
                      name: category.short,
                      size: currentSize.label,
                      material: currentMaterial,
                      qty,
                    });
                  }}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-navy hover:border-accent hover:text-accent"
                >
                  <Plus className="h-4 w-4" />
                  Add to Enquiry
                </button>
              </div>

              {/* Optional Collapsible Full Size Chart */}
              <details className="mt-5 border-t border-slate-100 pt-4">
                <summary className="cursor-pointer text-xs font-bold text-accent hover:underline">
                  View full size chart ({category.sizes.length} sizes)
                </summary>

                <div className="mt-3">
                  <div className="relative mb-3 w-full sm:w-64">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={filter}
                      onChange={(e) => setFilter(e.target.value)}
                      placeholder="Filter sizes or materials"
                      aria-label="Filter sizes"
                      className="w-full rounded-xl border border-slate-300 py-2 pl-9 pr-8 text-sm text-navy placeholder:text-slate-400 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    />
                    {filter && (
                      <button
                        type="button"
                        onClick={() => setFilter('')}
                        aria-label="Clear size filter"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  <div className="max-h-80 overflow-y-auto rounded-xl border border-slate-200">
                    <ul className="divide-y divide-slate-100 text-sm">
                      {sizes.map((s, idx) => (
                        <li
                          key={`${s.label}-${s.note ?? ''}-${idx}`}
                          className="flex flex-wrap items-center justify-between gap-2 px-3 py-2"
                        >
                          <div>
                            <span className="font-bold text-navy">{s.label}</span>
                            <span className="ml-2 text-xs text-slate-500">
                              {s.note ?? 'Standard'}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              const origIdx = category.sizes.indexOf(s);
                              if (origIdx >= 0) setSelectedSizeIdx(origIdx);
                            }}
                            className="text-xs font-semibold text-accent hover:underline pointer-coarse:-mr-3 pointer-coarse:px-3 pointer-coarse:py-2.5"
                          >
                            Select
                          </button>
                        </li>
                      ))}
                      {sizes.length === 0 && (
                        <li className="px-4 py-4 text-center text-xs text-slate-500">
                          No size matches “{filter}”.
                        </li>
                      )}
                    </ul>
                  </div>
                </div>
              </details>
            </section>

            {/* Technical Specifications */}
            <section>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-extrabold text-navy sm:text-xl">
                  Technical Specifications
                </h2>
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-800 ring-1 ring-amber-200">
                  <Info className="h-3 w-3" />
                  Illustrative values
                </span>
              </div>
              <div className="mt-3 overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <table className="w-full text-left text-sm">
                  <tbody className="divide-y divide-slate-100">
                    {category.specs.map((s) => (
                      <tr key={s.label} className="hover:bg-slate-50">
                        <th scope="row" className="w-2/5 px-4 py-3 font-semibold text-navy">
                          {s.label}
                        </th>
                        <td className="px-4 py-3 text-slate-600">{s.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Materials */}
            <section>
              <h2 className="text-lg font-extrabold text-navy sm:text-xl">Materials</h2>
              <div className="mt-3 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                    <tr>
                      <th className="px-4 py-3">Material</th>
                      <th className="px-4 py-3">Temperature</th>
                      <th className="hidden px-4 py-3 sm:table-cell">Typical use</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {category.materials.map((m) => (
                      <tr key={m.name} className="hover:bg-slate-50">
                        <td className="px-4 py-3 font-bold text-navy">
                          {m.name}
                          <span className="mt-0.5 block text-xs font-normal text-slate-600 sm:hidden">
                            {m.use}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-xs text-slate-600 sm:text-sm">
                          {m.range}
                        </td>
                        <td className="hidden px-4 py-3 text-slate-600 sm:table-cell">{m.use}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-xs text-slate-500">
                Not sure which compound? Use the{' '}
                <Link to="/tools?tab=material" className="font-semibold text-accent hover:underline">
                  Material Selector
                </Link>
                .
              </p>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="min-w-0 space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-4 sm:p-5">
              <div className="flex items-start gap-2.5">
                <Wrench className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <div>
                  <h2 className="text-base font-extrabold text-navy">Custom sizes</h2>
                  <p className="mt-1 text-sm text-slate-700">{category.custom}</p>
                  <a
                    href={waLink(
                      `Hello Bhavna Group, I need a custom ${category.name}. My size / details: `,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Ask for a custom size
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
              <h2 className="text-base font-extrabold text-navy">Applications</h2>
              <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
                {category.applications.map((a) => (
                  <li key={a} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
              <h2 className="text-base font-extrabold text-navy">Industries served</h2>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {category.industries.map((key) => {
                  const ind = INDUSTRIES.find((i) => i.key === key);
                  if (!ind) return null;
                  return (
                    <Link
                      key={key}
                      to={`/industries?industry=${key}`}
                      className="rounded-full bg-slate-100 px-2.5 py-1 pointer-coarse:px-3 pointer-coarse:py-2.5 text-xs font-semibold text-navy hover:bg-blue-50 hover:text-accent"
                    >
                      {ind.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-12">
            <h2 className="text-lg font-extrabold text-navy sm:text-xl">Related categories</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((c) => (
                <ProductCard key={c.slug} category={c} />
              ))}
            </div>
          </section>
        )}

        <p className="mt-8 text-xs leading-relaxed text-slate-500">
          <strong>Illustrative data:</strong> sizes, technical specifications and material ranges
          shown here are dummy examples for demonstration. Confirm actual sizes, tolerances and
          compounds with Bhavna Enterprises before ordering.
        </p>
      </div>
    </>
  );
}