import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import CategoryArt from './CategoryArt';
import TypeCount from './TypeCount';
import { waLink } from '../data/contact';
import type { Category } from '../data/categories';

export default function ProductCard({ category }: { category: Category }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-lg">
      <Link
        to={`/products/${category.slug}`}
        className="relative block overflow-hidden bg-photo"
        aria-label={`${category.name} sizes and specifications`}
      >
        <TypeCount slug={category.slug} />
        <CategoryArt slug={category.slug} className="aspect-[5/4] h-auto w-full transition duration-500 group-hover:scale-[1.06]" />
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-base font-bold text-navy">
          <Link to={`/products/${category.slug}`} className="hover:text-accent">
            {category.name}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-slate-600">{category.tagline}</p>
        <dl className="mb-4 mt-3 space-y-1 text-xs text-slate-600">
          <div>
            <dt className="inline font-semibold text-slate-700">Sizes: </dt>
            <dd className="inline">{category.range}</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-slate-700">Materials: </dt>
            <dd className="inline">
              {category.materials
                .slice(0, 3)
                .map((m) => m.name)
                .join(', ')}
            </dd>
          </div>
        </dl>
        <div className="mt-auto grid gap-2 border-t border-slate-100 pt-3">
          <Link
            to={`/products/${category.slug}`}
            className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-navy px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-iblue"
          >
            View types &amp; sizes
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={waLink(
              `Hello Bhavna Group, I need a quote for ${category.name}. Please share available sizes, materials and price.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`WhatsApp quote for ${category.name}`}
            className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-emerald-600 px-3 py-2.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp quote
          </a>
        </div>
      </div>
    </article>
  );
}