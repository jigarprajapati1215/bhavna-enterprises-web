import { useId } from 'react';

const NAVY = '#0F172A';
const BLUE = '#1E3A8A';
const ACCENT = '#2563EB';
const LIGHT = '#DBEAFE';
const METAL = '#E2E8F0';
const MUTED = '#94A3B8';

const starPath = (cx: number, cy: number, R: number, r: number, n: number): string => {
  const pts: string[] = [];
  for (let i = 0; i < n * 2; i++) {
    const rad = i % 2 === 0 ? R : r;
    const a = (Math.PI * i) / n - Math.PI / 2;
    pts.push(`${(cx + rad * Math.cos(a)).toFixed(1)},${(cy + rad * Math.sin(a)).toFixed(1)}`);
  }
  return `M${pts.join(' L')} Z`;
};

const holes = (cx: number, cy: number, r: number, n: number, holeR: number) =>
  Array.from({ length: n }, (_, i) => {
    const a = (2 * Math.PI * i) / n;
    return (
      <circle
        key={i}
        cx={cx + r * Math.cos(a)}
        cy={cy + r * Math.sin(a)}
        r={holeR}
        fill="#FFFFFF"
        stroke={BLUE}
        strokeWidth="1.5"
      />
    );
  });

const centreLines = (
  <>
    <path d="M40 70h120M100 10v120" stroke={MUTED} strokeWidth="1" strokeDasharray="10 4 2 4" />
  </>
);

const ART: Record<string, React.ReactNode> = {
  'o-ring': (
    <>
      {centreLines}
      <circle cx="100" cy="70" r="40" stroke={NAVY} strokeWidth="16" />
      <circle cx="100" cy="70" r="40" stroke={ACCENT} strokeWidth="2" strokeDasharray="2 7" opacity="0.7" />
    </>
  ),
  'oil-seal': (
    <>
      {centreLines}
      <circle cx="100" cy="70" r="46" fill={LIGHT} stroke={BLUE} strokeWidth="2.5" />
      <circle cx="100" cy="70" r="39" stroke={NAVY} strokeWidth="8" />
      <circle cx="100" cy="70" r="25" fill="#FFFFFF" stroke={BLUE} strokeWidth="2.5" />
      <circle cx="100" cy="70" r="30" stroke={ACCENT} strokeWidth="2" strokeDasharray="3 3" />
      <circle cx="100" cy="70" r="6" fill={METAL} stroke={BLUE} strokeWidth="1.5" />
    </>
  ),
  'hydraulic-pneumatic-seal': (
    <>
      <rect x="36" y="20" width="128" height="14" fill={METAL} stroke={BLUE} strokeWidth="2" />
      <rect x="36" y="106" width="128" height="14" fill={METAL} stroke={BLUE} strokeWidth="2" />
      <path
        d="M66 34 H134 Q142 34 142 42 V98 Q142 106 134 106 H66 V96 H128 Q132 96 132 92 V48 Q132 44 128 44 H66 Z"
        fill={NAVY}
        stroke={NAVY}
        strokeWidth="2"
      />
      <path d="M40 70h18m-6-6 6 6-6 6" stroke={ACCENT} strokeWidth="2.5" />
      <path d="M150 44h14M150 96h14" stroke={ACCENT} strokeWidth="2" />
    </>
  ),
  diaphragm: (
    <>
      <ellipse cx="100" cy="70" rx="58" ry="42" fill={LIGHT} stroke={BLUE} strokeWidth="2.5" />
      <ellipse cx="100" cy="70" rx="42" ry="30" stroke={ACCENT} strokeWidth="1.5" strokeDasharray="4 4" />
      <ellipse cx="100" cy="70" rx="26" ry="18" stroke={ACCENT} strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="100" cy="70" r="7" fill="#FFFFFF" stroke={BLUE} strokeWidth="2" />
    </>
  ),
  gasket: (
    <>
      <circle cx="100" cy="70" r="52" fill={LIGHT} stroke={BLUE} strokeWidth="2.5" />
      <circle cx="100" cy="70" r="26" fill="#FFFFFF" stroke={BLUE} strokeWidth="2.5" />
      {holes(100, 70, 40, 8, 5)}
    </>
  ),
  'rubber-sheet': (
    <>
      <path d="M36 88 L110 60 L164 86 L90 114 Z" fill={NAVY} />
      <path d="M36 78 L110 50 L164 76 L90 104 Z" fill={LIGHT} stroke={BLUE} strokeWidth="2.5" />
      <path d="M36 68 L110 40 L164 66 L90 94 Z" fill="#FFFFFF" stroke={BLUE} strokeWidth="2.5" />
      <path d="M62 60 L116 84 M84 52 L138 76" stroke={ACCENT} strokeWidth="1.5" />
    </>
  ),
  'rubber-bush': (
    <>
      <path d="M58 48 V92 A42 14 0 0 0 142 92 V48" fill={LIGHT} stroke={BLUE} strokeWidth="2.5" />
      <ellipse cx="100" cy="48" rx="42" ry="14" fill="#FFFFFF" stroke={BLUE} strokeWidth="2.5" />
      <ellipse cx="100" cy="48" rx="21" ry="7" fill={NAVY} />
      <path d="M79 48 V92" stroke={ACCENT} strokeWidth="1.5" strokeDasharray="4 4" />
      <path d="M58 66 A42 14 0 0 0 142 66" stroke={BLUE} strokeWidth="1.5" />
    </>
  ),
  'rubber-coupling': (
    <>
      <path d="M26 48 H62 V58 H74 V82 H62 V92 H26 Z" fill={METAL} stroke={BLUE} strokeWidth="2.5" />
      <path d="M174 48 H138 V58 H126 V82 H138 V92 H174 Z" fill={METAL} stroke={BLUE} strokeWidth="2.5" />
      <path d="M100 36 L112 58 H126 V82 H112 L100 104 L88 82 H74 V58 H88 Z" fill={NAVY} />
      <path d="M12 70h14M174 70h14" stroke={BLUE} strokeWidth="6" />
    </>
  ),
  'anti-vibration-pad': (
    <>
      <path d="M36 78 L100 52 L164 78 L100 104 Z" fill={LIGHT} stroke={BLUE} strokeWidth="2.5" />
      <path d="M36 78 V94 L100 120 L164 94 V78 L100 104 Z" fill={NAVY} stroke={NAVY} strokeWidth="2" />
      <path d="M58 74 L122 100 M78 66 L142 92 M98 58 L162 84" stroke={ACCENT} strokeWidth="1.5" />
      <rect x="92" y="24" width="16" height="30" rx="2" fill={METAL} stroke={BLUE} strokeWidth="2" />
      <path d="M92 34h16M92 42h16" stroke={BLUE} strokeWidth="1.5" />
    </>
  ),
  'ptfe-parts': (
    <>
      <circle cx="62" cy="52" r="28" fill="#FFFFFF" stroke={BLUE} strokeWidth="2.5" />
      <circle cx="62" cy="52" r="14" fill={LIGHT} stroke={BLUE} strokeWidth="2" />
      <path d="M106 42 V84 A24 8 0 0 0 154 84 V42" fill={LIGHT} stroke={BLUE} strokeWidth="2.5" />
      <ellipse cx="130" cy="42" rx="24" ry="8" fill="#FFFFFF" stroke={BLUE} strokeWidth="2.5" />
      <ellipse cx="130" cy="42" rx="12" ry="4" fill={NAVY} />
      <rect x="40" y="100" width="120" height="14" rx="7" fill="#FFFFFF" stroke={BLUE} strokeWidth="2.5" />
    </>
  ),
  'tyre-coupling': (
    <>
      <path d="M12 70h16M172 70h16" stroke={BLUE} strokeWidth="6" />
      <rect x="28" y="38" width="18" height="64" rx="2" fill={METAL} stroke={BLUE} strokeWidth="2.5" />
      <rect x="154" y="38" width="18" height="64" rx="2" fill={METAL} stroke={BLUE} strokeWidth="2.5" />
      <path d="M46 48 C70 28 130 28 154 48 V92 C130 112 70 112 46 92 Z" fill={NAVY} />
      <path d="M54 54 C76 40 124 40 146 54 M54 86 C76 100 124 100 146 86" stroke={ACCENT} strokeWidth="2" />
    </>
  ),
  'star-coupling': (
    <>
      <path d="M12 70h16M172 70h16" stroke={BLUE} strokeWidth="6" />
      <path d="M28 50 H72 V60 H84 V80 H72 V90 H28 Z" fill={METAL} stroke={BLUE} strokeWidth="2.5" />
      <path d="M172 50 H128 V60 H116 V80 H128 V90 H172 Z" fill={METAL} stroke={BLUE} strokeWidth="2.5" />
      <path d={starPath(100, 70, 34, 17, 8)} fill={NAVY} />
      <circle cx="100" cy="70" r="6" fill={LIGHT} />
    </>
  ),
  'rubber-cord': (
    <>
      {[0, 1, 2, 3, 4].map((i) => (
        <ellipse
          key={i}
          cx="92"
          cy={34 + i * 18}
          rx="48"
          ry="12"
          fill="#FFFFFF"
          stroke={NAVY}
          strokeWidth="9"
        />
      ))}
      <circle cx="164" cy="104" r="11" fill={NAVY} />
      <circle cx="164" cy="104" r="11" stroke={ACCENT} strokeWidth="1.5" />
    </>
  ),
  'self-adhesive-strip': (
    <>
      <circle cx="84" cy="66" r="36" fill={LIGHT} stroke={BLUE} strokeWidth="2.5" />
      <circle cx="84" cy="66" r="26" stroke={ACCENT} strokeWidth="1.5" />
      <circle cx="84" cy="66" r="15" fill="#FFFFFF" stroke={BLUE} strokeWidth="2" />
      <path d="M84 102 H172 L164 116 H84 Z" fill="#FFFFFF" stroke={BLUE} strokeWidth="2" />
      <path d="M88 110 H162" stroke={ACCENT} strokeWidth="2" strokeDasharray="4 3" />
    </>
  ),
  'hose-pipe': (
    <>
      <path d="M30 100 C60 30 120 110 150 44" stroke={NAVY} strokeWidth="20" />
      <path d="M30 100 C60 30 120 110 150 44" stroke={ACCENT} strokeWidth="12" strokeDasharray="3 6" opacity="0.75" />
      <rect x="-9" y="-13" width="18" height="26" rx="2" transform="translate(30 100) rotate(-66.8)" fill={METAL} stroke={BLUE} strokeWidth="2" />
      <rect x="-9" y="-13" width="18" height="26" rx="2" transform="translate(150 44) rotate(-65.6)" fill={METAL} stroke={BLUE} strokeWidth="2" />
    </>
  ),
  'tubes-rubber-sleeve': (
    <>
      <path d="M38 50 V90 A62 14 0 0 0 162 90 V50" fill={LIGHT} stroke={BLUE} strokeWidth="2.5" />
      <ellipse cx="100" cy="50" rx="62" ry="14" fill="#FFFFFF" stroke={BLUE} strokeWidth="2.5" />
      <ellipse cx="100" cy="50" rx="48" ry="9" fill={NAVY} />
      <path d="M38 64 A62 14 0 0 0 162 64 M38 78 A62 14 0 0 0 162 78" stroke={ACCENT} strokeWidth="1.5" />
    </>
  ),
  'mechanical-seal': (
    <>
      <path d="M24 70h152" stroke={MUTED} strokeWidth="1" strokeDasharray="10 4 2 4" />
      <rect x="46" y="42" width="24" height="56" rx="2" fill={METAL} stroke={BLUE} strokeWidth="2.5" />
      <rect x="72" y="48" width="14" height="44" fill={NAVY} />
      <rect x="88" y="42" width="18" height="56" fill={LIGHT} stroke={BLUE} strokeWidth="2.5" />
      <path d="M110 48 l8 6 l-8 6 l8 6 l-8 6 l8 6 l-8 6 l8 6 l-8 6" stroke={ACCENT} strokeWidth="3" />
      <rect x="132" y="42" width="18" height="56" rx="2" fill={METAL} stroke={BLUE} strokeWidth="2.5" />
    </>
  ),
  'metal-bonded-part': (
    <>
      <path d="M34 80 L100 54 L166 80 L100 106 Z" fill={METAL} stroke={BLUE} strokeWidth="2.5" />
      <path d="M34 80 V90 L100 116 L166 90 V80 L100 106 Z" fill={MUTED} stroke={BLUE} strokeWidth="2" />
      <path d="M34 72 L100 46 L166 72 L100 98 Z" fill={NAVY} />
      <circle cx="100" cy="72" r="10" fill="#FFFFFF" stroke={BLUE} strokeWidth="2" />
      <path d="M100 62v20M90 72h20" stroke={BLUE} strokeWidth="1.5" />
    </>
  ),
  'expansion-bellows': (
    <>
      <rect x="22" y="38" width="12" height="64" fill={METAL} stroke={BLUE} strokeWidth="2.5" />
      <rect x="166" y="38" width="12" height="64" fill={METAL} stroke={BLUE} strokeWidth="2.5" />
      <path
        d="M34 46 Q46 28 58 46 Q70 64 82 46 Q94 28 106 46 Q118 64 130 46 Q142 28 154 46 L154 94 Q142 112 130 94 Q118 76 106 94 Q94 112 82 94 Q70 76 58 94 Q46 112 34 94 Z"
        fill={NAVY}
        stroke={NAVY}
        strokeWidth="2"
      />
      <path d="M58 46 V94 M82 46 V94 M106 46 V94 M130 46 V94" stroke={ACCENT} strokeWidth="1.5" opacity="0.8" />
    </>
  ),
  'protection-bellows': (
    <>
      <rect x="18" y="64" width="164" height="12" fill={METAL} stroke={BLUE} strokeWidth="2" />
      <path
        d="M48 42 L60 98 L72 42 L84 98 L96 42 L108 98 L120 42 L132 98 L144 42 L156 98"
        stroke={NAVY}
        strokeWidth="10"
        fill="none"
      />
      <path
        d="M48 42 L60 98 L72 42 L84 98 L96 42 L108 98 L120 42 L132 98 L144 42 L156 98"
        stroke={ACCENT}
        strokeWidth="1.5"
        fill="none"
        opacity="0.8"
      />
    </>
  ),
  castor: (
    <>
      <rect x="64" y="22" width="72" height="10" rx="2" fill={METAL} stroke={BLUE} strokeWidth="2.5" />
      <path d="M84 32 L74 88 M116 32 L126 88" stroke={BLUE} strokeWidth="5" />
      <circle cx="100" cy="90" r="30" fill={NAVY} />
      <circle cx="100" cy="90" r="12" fill="#FFFFFF" stroke={BLUE} strokeWidth="2" />
      <circle cx="100" cy="90" r="3" fill={BLUE} />
    </>
  ),
};

interface CategoryArtProps {
  slug: string;
  className?: string;
}

/** Technical line drawing for each product category. */
export default function CategoryArt({ slug, className = '' }: CategoryArtProps) {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      viewBox="0 0 200 140"
      className={className}
      role="img"
      aria-label={`${slug.replace(/-/g, ' ')} illustration`}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <pattern id={`grid-${uid}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="#0F172A" strokeOpacity="0.06" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="200" height="140" fill={`url(#grid-${uid})`} />
      {ART[slug] ?? ART['o-ring']}
    </svg>
  );
}