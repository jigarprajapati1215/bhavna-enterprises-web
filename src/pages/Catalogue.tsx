import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Printer } from 'lucide-react';
import Logo from '../components/Logo';
import { CATEGORIES } from '../data/categories';
import { PRODUCT_COUNT, typesOf } from '../data/productTypes';
import { CONTACT } from '../data/contact';

export default function Catalogue() {
  const [params] = useSearchParams();
  const auto = params.get('print') === '1';

  useEffect(() => {
    if (!auto) return;
    let cancelled = false;
    let timer = 0;
    const go = () => {
      if (!cancelled) timer = window.setTimeout(() => window.print(), 500);
    };
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(go);
    } else {
      go();
    }
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [auto]);

  return (
    <div className="bg-slate-100 py-6 print:bg-white print:py-0">
      {/* Toolbar (screen only) */}
      <div className="no-print mx-auto mb-4 flex max-w-[210mm] flex-wrap items-center justify-between gap-2 px-4">
        <Link
          to="/products"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-navy hover:border-accent hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to website
        </Link>
        <div className="flex items-center gap-2">
          <span className="hidden text-xs text-slate-500 sm:inline">
            Choose “Save as PDF” in the print dialog
          </span>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-bold text-white hover:bg-blue-700"
          >
            <Printer className="h-4 w-4" />
            Print / Save as PDF
          </button>
        </div>
      </div>

      {/* Sheet */}
      <div className="print-sheet mx-auto max-w-[210mm] bg-white px-5 py-8 shadow-sm sm:px-10">
        {/* Cover */}
        <header className="print-avoid border-b-2 border-navy pb-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between print:flex-col print:items-start">
            <div className="flex items-center gap-4">
              <Logo size={72} />
              <div>
                <h1 className="heading text-4xl text-navy">{CONTACT.legal}</h1>
                <p className="text-sm font-semibold text-iblue">
                  Industrial Rubber Products &amp; Seals — Product Catalogue
                </p>
                <p className="text-xs text-slate-500">
                  Established {CONTACT.est} · Manufacturing unit: {CONTACT.unit} (est.{' '}
                  {CONTACT.unitEst})
                </p>
              </div>
            </div>
            <div className="text-xs leading-relaxed text-slate-700 sm:text-right print:text-left">
              <p className="font-bold text-navy">{CONTACT.phoneDisplay}</p>
              <p>{CONTACT.email}</p>
              <p>Instagram {CONTACT.instagramHandle}</p>
            </div>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-slate-600">{CONTACT.address}</p>
          <div className="mt-3 rounded-lg border border-amber-300 bg-amber-50 p-2.5 text-[11px] leading-relaxed text-amber-900">
            <strong>Illustrative catalogue.</strong> Sizes, technical specifications and material
            ranges are dummy examples for demonstration. No prices are listed. Confirm actual
            sizes, tolerances and compounds with Bhavna Enterprises before ordering.
          </div>
        </header>

        {/* Contents */}
        <section className="print-avoid mt-5">
          <h2 className="text-sm font-extrabold uppercase tracking-wide text-navy">Contents</h2>
          <ol className="mt-2 grid grid-cols-2 gap-x-6 gap-y-1 text-xs text-slate-700 sm:grid-cols-3">
            {CATEGORIES.map((c, i) => (
              <li key={c.slug}>
                <span className="font-semibold text-navy">{i + 1}.</span> {c.name}
              </li>
            ))}
          </ol>
        </section>

        {/* Categories */}
        {CATEGORIES.map((c, i) => (
          <section key={c.slug} className="mt-6 border-t border-slate-200 pt-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-lg font-extrabold text-navy">
                {i + 1}. {c.name}
              </h2>
              <span className="text-[11px] text-slate-500">
                {c.sizeFormat} · {c.range}
              </span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-700">{c.summary}</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-700">
              <strong className="text-navy">Products: </strong>
              {typesOf(c.slug)
                .map((t) => t.name)
                .join(' · ')}
            </p>

            <div className="mt-3 grid gap-4 md:grid-cols-2">
              <div className="print-avoid">
                <h3 className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
                  Technical Specifications
                </h3>
                <table className="mt-1 w-full text-xs">
                  <tbody>
                    {c.specs.map((s) => (
                      <tr key={s.label} className="border-b border-slate-100 align-top">
                        <th scope="row" className="w-2/5 py-1 pr-2 text-left font-semibold text-navy">
                          {s.label}
                        </th>
                        <td className="py-1 text-slate-700">{s.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="print-avoid">
                <h3 className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
                  Materials
                </h3>
                <ul className="mt-1 space-y-1 text-xs">
                  {c.materials.map((m) => (
                    <li key={m.name} className="border-b border-slate-100 pb-1">
                      <span className="font-semibold text-navy">{m.name}</span>{' '}
                      <span className="text-slate-500">({m.range})</span> — {m.use}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-3">
              <h3 className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
                Sizes (mm) — illustrative
              </h3>
              <div className="mt-1 columns-2 gap-4 text-xs sm:columns-3">
                {c.sizes.map((s) => (
                  <div
                    key={`${s.label}-${s.note ?? ''}`}
                    className="break-inside-avoid py-0.5 leading-snug"
                  >
                    <span className="font-semibold text-navy">{s.label}</span>
                    <span className="text-slate-500"> · {s.materials.slice(0, 2).join(', ')}</span>
                    {s.note && <span className="text-slate-400"> · {s.note}</span>}
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-2 text-[11px] text-slate-600">
              <strong className="text-navy">Custom:</strong> {c.custom}
            </p>
          </section>
        ))}

        {/* Footer */}
        <footer className="print-avoid mt-8 border-t-2 border-navy pt-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between print:flex-col print:items-start">
            <div className="flex items-center gap-3">
              <Logo size={44} />
              <div className="text-xs">
                <p className="font-bold text-navy">{CONTACT.legal}</p>
                <p className="text-slate-600">{CONTACT.address}</p>
              </div>
            </div>
            <div className="text-xs text-slate-700 sm:text-right print:text-left">
              <p className="font-bold text-navy">
                {CONTACT.phoneDisplay} (Call &amp; WhatsApp)
              </p>
              <p>{CONTACT.email}</p>
              <p>Instagram {CONTACT.instagramHandle}</p>
            </div>
          </div>
          <p className="mt-3 text-[11px] text-slate-500">
            End of catalogue · {PRODUCT_COUNT} products in {CATEGORIES.length} categories · Sizes and specifications are illustrative · No prices.
          </p>
        </footer>
      </div>
    </div>
  );
}