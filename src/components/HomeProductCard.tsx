import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import CategoryArt from './CategoryArt';
import TypeCount from './TypeCount';
import { waLink } from '../data/contact';
import type { Category } from '../data/categories';

/** Photo-led home page card: the photo, the name and the two actions. */
export default function HomeProductCard({ category }: { category: Category }) {
  const to = `/products/${category.slug}`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-xl">
      <Link to={to} className="block">
        <span className="relative block overflow-hidden bg-photo">
          <TypeCount slug={category.slug} />
          <CategoryArt
            slug={category.slug}
            className="aspect-[5/4] h-auto w-full transition duration-700 ease-out group-hover:scale-[1.06]"
          />
        </span>
        <h3 className="px-3 pt-3 text-sm font-extrabold leading-tight text-navy group-hover:text-accent sm:px-4 sm:pt-4 sm:text-lg">
          {category.name}
        </h3>
      </Link>
      <div className="mt-auto grid gap-2 p-2.5 sm:p-3">
        <Link
          to={to}
          aria-label={`View types and sizes for ${category.name}`}
          className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-navy px-2 py-3 text-xs font-semibold text-white transition hover:bg-accent sm:text-sm"
        >
          View range
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
        <a
          href={waLink(
            `Hello Bhavna Group, I need a quote for ${category.name}. Please share available sizes, materials and price.`,
          )}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`WhatsApp quote for ${category.name}`}
          className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-emerald-600 px-2 py-3 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-600 hover:text-white sm:text-sm"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp quote
        </a>
      </div>
    </article>
  );
}
