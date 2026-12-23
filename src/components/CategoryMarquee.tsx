import { Link } from 'react-router-dom';
import CategoryArt from './CategoryArt';
import type { Category } from '../data/categories';

/** Slow-moving strip of category links. Pauses on hover and keyboard focus. */
export default function CategoryMarquee({ categories }: { categories: Category[] }) {
  return (
    <div className="marquee" role="group" aria-label="More product categories">
      <div className="marquee-track">
        {/* The second copy only makes the loop seamless, so it is hidden from assistive tech. */}
        {[false, true].map((copy) => (
          <ul key={String(copy)} className="marquee-list" aria-hidden={copy || undefined}>
            {categories.map((c) => (
              <li key={c.slug}>
                <Link
                  to={`/products/${c.slug}`}
                  tabIndex={copy ? -1 : undefined}
                  className="group flex w-60 items-center gap-3 rounded-2xl border border-slate-200 bg-white p-2 pr-4 shadow-sm transition hover:border-accent hover:shadow-md"
                >
                  <CategoryArt
                    slug={c.slug}
                    className="h-16 w-20 shrink-0 rounded-xl transition duration-300 group-hover:scale-105"
                  />
                  <span className="text-sm font-bold leading-snug text-navy group-hover:text-accent">
                    {c.name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
