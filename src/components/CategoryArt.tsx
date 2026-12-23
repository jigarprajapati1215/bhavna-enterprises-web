const IMAGE_MAP: Record<string, string> = {
  'o-ring': '/images/products/o-ring.jpg',
  'oil-seal': '/images/products/oilseal.jpg',
  'hydraulic-pneumatic-seal': '/images/products/hydraulic.jpg',
  diaphragm: '/images/products/diaphragm.jpg',
  gasket: '/images/products/gasket.jpg',
  'rubber-sheet': '/images/products/rubbersheet.jpg',
  'rubber-bush': '/images/products/rubber.jpg',
  'rubber-coupling': '/images/products/rubbercoupling.jpg',
  'anti-vibration-pad': '/images/products/anti-vibration.jpg',
  'ptfe-parts': '/images/products/ptfe.jpg',
  'tyre-coupling': '/images/products/tyre.jpg',
  'star-coupling': '/images/products/star-coupling.jpg',
  'rubber-cord': '/images/products/rubber-cord.jpg',
  'self-adhesive-strip': '/images/products/stript.jpg',
  'hose-pipe': '/images/products/hose-pipe.jpg',
  'tubes-rubber-sleeve': '/images/products/sleeve.jpg',
  'mechanical-seal': '/images/products/mechnical.jpg',
  'metal-bonded-part': '/images/products/mental.jpg',
  'expansion-bellows': '/images/products/expension.jpg',
  'protection-bellows': '/images/products/protection.jpg',
  castor: '/images/products/castor.jpg',
};

interface CategoryArtProps {
  slug: string;
  className?: string;
}

/** Real product photograph for each category. */
export default function CategoryArt({ slug, className = '' }: CategoryArtProps) {
  const src = IMAGE_MAP[slug] ?? '/images/products/o-ring.jpg';
  return (
    <img
      src={src}
      alt={slug.replace(/-/g, ' ')}
      className={`object-contain bg-white ${className}`}
      loading="lazy"
    />
  );
}