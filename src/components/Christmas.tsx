import type { CSSProperties, Ref } from 'react';
import { CHRISTMAS } from '../lib/season';

/** Santa cap drawn on top of the logo. Sized and placed by its parent. */
export function SantaCap({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 104 64" aria-hidden="true" className={className}>
      <path
        d="M14 50C15 25 32 5 55 5c20 0 33 13 37 31-8-7-15-9-21-7 6 6 9 13 9 21Z"
        fill="#dc2626"
      />
      <path d="M71 29c-7-6-16-8-25-5 13 2 22 11 25 26h9c0-8-3-15-9-21Z" fill="#b01c1c" />
      <g fill="#fff" stroke="#cbd5e1" strokeWidth="1.5">
        <circle cx="93" cy="39" r="8.5" />
        <rect x="6" y="44" width="82" height="16" rx="8" />
      </g>
    </svg>
  );
}

/* Fixed, spread-out values, so the snow looks random but stays light and never clumps. */
const FLAKES = Array.from({ length: 28 }, (_, i) => {
  const duration = 13 + ((i * 7) % 11);
  return {
    '--sway': `${((i * 5) % 9) * 9 - 36}px`,
    left: `${(i * 61.8 + 4) % 100}%`,
    width: 3 + ((i * 3) % 5),
    height: 3 + ((i * 3) % 5),
    opacity: 0.5 + ((i * 3) % 5) * 0.09,
    animationDuration: `${duration}s`,
    animationDelay: `-${(i * 4.7) % duration}s`,
  } as CSSProperties;
});

/** Light snowfall over the whole page. It never blocks clicks and is hidden for reduced motion. */
export function Snowfall() {
  if (!CHRISTMAS) return null;
  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {FLAKES.map((style, i) => (
        <span key={i} className="snowflake" style={style} />
      ))}
    </div>
  );
}

/** Soft line of settled snow along the top or bottom of a dark, `relative` section. */
export function SnowEdge({ side, line }: { side: 'top' | 'bottom'; line?: Ref<SVGPathElement> }) {
  if (!CHRISTMAS) return null;
  return (
    <svg
      viewBox="0 0 1440 40"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 h-4 w-full sm:h-6 ${
        side === 'top' ? '-top-px -scale-y-100' : '-bottom-px'
      }`}
    >
      <path
        d="M0 40V20C90 4 170 8 260 18s170 12 270-2 190-12 290 2 180 12 280 0 210-16 340 4v18Z"
        fill="#bfd3ea"
        opacity=".55"
      />
      <path
        ref={line}
        d="M0 40V28c110-14 200-8 300 0s190 6 290-4 190-6 290 4 190 6 290-4 170-6 270 4v12Z"
        fill="#fff"
      />
    </svg>
  );
}
