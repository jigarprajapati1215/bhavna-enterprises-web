import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { waLink } from '../data/contact';
import type { Category } from '../data/categories';

/** Photo-led home page card: the name sits on the photo, with only the two actions below it. */
export default function HomeProductCard({ category }: { category: Category }) {
  const to = `/products/${category.slug}`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-xl">
      <Link to={to} className="relative block aspect-[22/15] overflow-hidden bg-slate-200">
        <img
          src={`/images/featured/${category.slug}.jpg`}
          alt=""
          width={880}
          height={600}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-navy/90 via-navy/40 to-transparent" />
        <h3 className="absolute inset-x-3 bottom-2.5 text-sm font-extrabold leading-tight text-white sm:inset-x-4 sm:bottom-3 sm:text-lg">
          {category.name}
        </h3>
      </Link>
      <div className="mt-auto grid gap-2 p-2.5 sm:p-3">
        <Link
          to={to}
          aria-label={`View sizes for ${category.name}`}
          className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-navy px-2 py-3 text-xs font-semibold text-white transition hover:bg-accent sm:text-sm"
        >
          View sizes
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
