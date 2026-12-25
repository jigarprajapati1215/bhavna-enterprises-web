import { MessageCircle, Plus } from 'lucide-react';
import { waLink } from '../data/contact';
import type { ProductType } from '../data/productTypes';
import { useEnquiry } from '../lib/enquiry';

interface ProductTypeCardProps {
  type: ProductType;
  categorySlug: string;
}

/** One product type on its category page, with its own quote and enquiry buttons. */
export default function ProductTypeCard({ type, categorySlug }: ProductTypeCardProps) {
  const { add } = useEnquiry();

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-lg">
      <div className="overflow-hidden bg-photo">
        <img
          src={`/images/types/${type.slug}.webp`}
          alt={type.name}
          width={1000}
          height={800}
          loading="lazy"
          className="aspect-[5/4] h-auto w-full object-cover transition duration-500 group-hover:scale-[1.06]"
        />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-base font-extrabold text-navy">{type.name}</h3>
        <p className="mt-1 text-sm text-slate-600">{type.text}</p>
        <ul className="mt-3 space-y-1 text-xs font-semibold text-navy">
          {type.specs.map((s) => (
            <li key={s} className="rounded-lg bg-surface px-2.5 py-1.5">
              {s}
            </li>
          ))}
        </ul>
        <p className="mb-4 mt-3 text-xs text-slate-600">
          <span className="font-semibold text-slate-700">Materials: </span>
          {type.materials.join(', ')}
        </p>
        <div className="mt-auto grid gap-2 border-t border-slate-100 pt-3">
          <a
            href={waLink(
              `Hello Bhavna Group, I need a quote for ${type.name}. Please share available sizes, materials and price.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`WhatsApp quote for ${type.name}`}
            className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-emerald-600 px-3 py-2.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp quote
          </a>
          <button
            type="button"
            aria-label={`Add ${type.name} to enquiry`}
            onClick={() =>
              add({
                key: `${categorySlug}|type|${type.slug}`,
                slug: categorySlug,
                name: type.name,
                size: '',
                material: type.materials.length === 1 ? type.materials[0] : '',
                qty: 10,
              })
            }
            className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-semibold text-navy transition hover:border-accent hover:text-accent"
          >
            <Plus className="h-4 w-4" />
            Add to enquiry
          </button>
        </div>
      </div>
    </article>
  );
}
