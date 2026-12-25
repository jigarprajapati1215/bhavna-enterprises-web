import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Download, MessageCircle } from 'lucide-react';
import IndustryTabs from '../components/IndustryTabs';
import { CATEGORIES } from '../data/categories';
import { INDUSTRIES, type IndustryKey } from '../data/industries';
import { waLink } from '../data/contact';

export default function Industries() {
  const [params] = useSearchParams();
  const raw = params.get('industry');
  const initial = INDUSTRIES.some((i) => i.key === raw) ? (raw as IndustryKey) : 'earthmoving';

  return (
    <>
      <section className="hero-light border-b border-slate-200 py-8 lg:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wide text-accent">Industries</p>
          <h1 className="heading mt-1 text-4xl text-navy sm:text-5xl lg:text-6xl">
            Rubber parts by industry
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            Earthmoving, pumps and water, dairy and food, pharma, sugar, steel and automobile —
            each with the specific rubber parts, typical sizes and materials that industry buys.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <IndustryTabs key={initial} initial={initial} />

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-surface p-5">
            <h2 className="text-lg font-extrabold text-navy">Need a part for your machine?</h2>
            <p className="mt-1 text-sm text-slate-600">
              Send the machine make, a photo of the old part or the size — we identify the seal and
              quote it.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={waLink(
                  'Hello Bhavna Group, I need rubber parts for my machine. I will share a photo / size.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#128C7E] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#0f7a6e]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp us
              </a>
              <Link
                to="/contact#photo"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-navy hover:border-accent hover:text-accent"
              >
                Send a photo enquiry
              </Link>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-surface p-5">
            <h2 className="text-lg font-extrabold text-navy">Share the catalogue with your team</h2>
            <p className="mt-1 text-sm text-slate-600">
              All {CATEGORIES.length} categories with sizes and materials, no prices — print or save as PDF.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                to="/catalogue?print=1"
                className="inline-flex items-center gap-1.5 rounded-xl bg-navy px-4 py-2.5 text-sm font-bold text-white hover:bg-iblue"
              >
                <Download className="h-4 w-4" />
                Download PDF Catalogue
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-navy hover:border-accent hover:text-accent"
              >
                Browse products
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}