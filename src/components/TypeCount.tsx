import { typesOf } from '../data/productTypes';

/** "5 types" tag for the corner of a category photo. Nothing for a category with a single product. */
export default function TypeCount({ slug }: { slug: string }) {
  const count = typesOf(slug).length;
  if (count < 2) return null;
  return (
    <span className="absolute right-3 top-3 z-10 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-extrabold text-accent">
      {count} types
    </span>
  );
}
