import { typesOf } from '../data/productTypes';

interface CategoryArtProps {
  slug: string;
  className?: string;
}

/** Cover photo of a category: the photo of its first product type. */
export default function CategoryArt({ slug, className = '' }: CategoryArtProps) {
  return (
    <img
      src={`/images/types/${typesOf(slug)[0]?.slug}.webp`}
      alt={slug.replace(/-/g, ' ')}
      width={1000}
      height={800}
      className={`bg-photo object-cover ${className}`}
      loading="lazy"
    />
  );
}
