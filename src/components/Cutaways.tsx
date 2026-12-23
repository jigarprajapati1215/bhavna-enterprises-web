import { useEffect, useId, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

type CutKey = 'oring' | 'oilseal' | 'useal' | 'wiper';

const CUTAWAYS: {
  key: CutKey;
  name: string;
  subtitle: string;
  points: string[];
}[] = [
  {
    key: 'oring',
    name: 'O-Ring',
    subtitle: 'Squeezed in a groove',
    points: [
      'The O-ring sits in a groove that is slightly smaller than its cross-section.',
      'Closing the cover squeezes the ring by about 15–25 %, creating a sealing line at the top and bottom.',
      'Fluid pressure pushes the ring against the low-pressure side, so the seal tightens as pressure rises.',
    ],
  },
  {
    key: 'oilseal',
    name: 'Oil Seal',
    subtitle: 'Spring-loaded lip on a rotating shaft',
    points: [
      'The garter spring keeps the sealing lip in contact with the shaft as the rubber wears.',
      'The lip faces the oil side; a thin film of oil lubricates it while the oil is held back.',
      'A second dust lip keeps dirt and water out on the air side.',
    ],
  },
  {
    key: 'useal',
    name: 'U Seal',
    subtitle: 'Pressure-energised lips',
    points: [
      'The U-shaped profile opens towards the pressure side.',
      'Fluid enters the U and pushes both lips outwards against the rod and the cylinder bore.',
      'The higher the pressure, the harder the lips press — ideal for hydraulic cylinders.',
    ],
  },
  {
    key: 'wiper',
    name: 'Wiper',
    subtitle: 'Scrapes dirt off the rod',
    points: [
      'The wiper sits at the outer end of the cylinder, ahead of the rod seal.',
      'As the rod retracts, the angled lip scrapes mud, dust and water off the rod surface.',
      'This keeps abrasive dirt away from the rod seal and gland, so the cylinder lasts longer.',
    ],
  },
];

function Defs({ uid }: { uid: string }) {
  return (
    <defs>
      <linearGradient id={`metal-${uid}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#E2E8F0" />
        <stop offset="1" stopColor="#CBD5E1" />
      </linearGradient>
      <pattern
        id={`hatch-${uid}`}
        width="8"
        height="8"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(45)"
      >
        <line x1="0" y1="0" x2="0" y2="8" stroke="#64748B" strokeWidth="1" strokeOpacity="0.3" />
      </pattern>
      <filter id={`glow-${uid}`} x="-50%" y="-200%" width="200%" height="500%">
        <feGaussianBlur stdDeviation="3" />
      </filter>
    </defs>
  );
}

interface LabelProps {
  x: number;
  y: number;
  children: React.ReactNode;
  anchor?: 'start' | 'middle' | 'end';
  weight?: number;
  fill?: string;
  size?: number;
}

const T = ({ x, y, children, anchor = 'start', weight = 500, fill = '#334155', size = 13 }: LabelProps) => (
  <text
    x={x}
    y={y}
    textAnchor={anchor}
    fontSize={size}
    fontWeight={weight}
    fill={fill}
    fontFamily="Inter, system-ui, sans-serif"
  >
    {children}
  </text>
);

const Leader = ({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) => (
  <g>
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#64748B" strokeWidth="1" />
    <circle cx={x2} cy={y2} r="2" fill="#64748B" />
  </g>
);

const Metal = ({ uid, x, y, w, h }: { uid: string; x: number; y: number; w: number; h: number }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={`url(#metal-${uid})`} stroke="#475569" strokeWidth="2" />
    <rect x={x} y={y} width={w} height={h} fill={`url(#hatch-${uid})`} />
  </g>
);

const VIDEOS: Partial<Record<CutKey, { src: string; poster: string; label: string }>> = {
  oring: {
    src: '/videos/cutaway-oring.mp4',
    poster: '/videos/cutaway-oring-poster.jpg',
    label: 'Animated cut-away of an O-ring squeezed in the groove between two pipe flanges',
  },
  oilseal: {
    src: '/videos/cutaway-oilseal.mp4',
    poster: '/videos/cutaway-oilseal-poster.jpg',
    label: 'Animated cut-away of a spring-loaded oil seal on a rotating shaft, keeping oil in and dust out',
  },
  useal: {
    src: '/videos/cutaway-useal.mp4',
    poster: '/videos/cutaway-useal-poster.jpg',
    label: 'Animated cut-away of PU U seals on a hydraulic piston, with pressure opening the lips',
  },
};

/** Looping, silent clip that downloads and plays only while it is on screen. */
function CutawayVideo({ src, poster, label, paused }: { src: string; poster: string; label: string; paused: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || paused) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        // play() rejects if the browser blocks autoplay; the poster stays visible.
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [paused]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      width={1024}
      height={576}
      className="block h-auto w-full"
      aria-label={label}
      muted
      loop
      playsInline
      preload="none"
    />
  );
}

function WiperCutaway({ uid }: { uid: string }) {
  return (
    <svg viewBox="0 0 480 300" className="w-full h-auto" role="img" aria-label="Animated cross-section of a wiper scraping dirt off a rod">
      <Defs uid={uid} />
      <clipPath id={`clip-${uid}`}>
        <rect x="0" y="120" width="226" height="60" />
      </clipPath>
      <rect width="480" height="300" fill="#F8FAFC" />
      <rect x="20" y="96" width="206" height="54" fill="#B45309" opacity="0.12" />
      <rect x="226" y="96" width="234" height="54" fill="#2563EB" opacity="0.06" />
      <Metal uid={uid} x={20} y={40} w={440} h={56} />
      {/* wiper */}
      <rect x="228" y="96" width="64" height="16" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
      <path
        d="M232 112 H288 V138 H262 L236 150 H226 L236 128 H232 Z"
        fill="#0F172A"
        stroke="#0F172A"
        strokeWidth="2"
        strokeLinejoin="round"
        className="anim-wiper-lip"
        style={{ transformOrigin: '250px 138px' }}
      />
      {/* rod */}
      <g className="anim-rod">
        <rect x="-60" y="150" width="600" height="40" fill={`url(#metal-${uid})`} stroke="#475569" strokeWidth="2" />
        <rect x="-60" y="150" width="600" height="40" fill={`url(#hatch-${uid})`} />
      </g>
      {/* dirt on the rod, clipped at the lip */}
      <g clipPath={`url(#clip-${uid})`}>
        <g className="anim-rod">
          <g className="anim-dirt">
            {[60, 90, 120, 150, 180, 210].map((x) => (
              <circle key={x} cx={x} cy="146" r="3.5" fill="#92400E" />
            ))}
          </g>
        </g>
      </g>
      {/* scraped dirt falling */}
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          cx={220 - i * 4}
          cy={146}
          r="3.5"
          fill="#92400E"
          className="anim-dirt-drop"
          style={{ animationDelay: `${i * 0.7}s` }}
        />
      ))}
      {/* labels */}
      <T x={40} y={74} weight={600}>
        Housing
      </T>
      <T x={30} y={112} weight={700} fill="#92400E" size={12}>
        Dirt / dust outside
      </T>
      <T x={300} y={122} weight={700} fill="#1D4ED8">
        Wiper lip
      </T>
      <Leader x1={296} y1={118} x2={240} y2={146} />
      <T x={300} y={142} fill="#475569" size={12}>
        Clean side inside the cylinder
      </T>
      <T x={240} y={218} anchor="middle" weight={600}>
        Rod moves in and out
      </T>
      <T x={240} y={238} anchor="middle" fill="#64748B" size={12}>
        ← →
      </T>
    </svg>
  );
}

export default function Cutaways({ initial }: { initial?: CutKey }) {
  const [active, setActive] = useState<CutKey>(initial ?? 'oring');
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPaused(true);
    }
  }, []);

  const uid = useId().replace(/:/g, '');
  const current = CUTAWAYS.find((c) => c.key === active) ?? CUTAWAYS[0];
  const video = VIDEOS[active];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Animated cut-aways">
          {CUTAWAYS.map((c) => (
            <button
              key={c.key}
              type="button"
              role="tab"
              aria-selected={c.key === active}
              onClick={() => setActive(c.key)}
              className={`rounded-xl px-3.5 py-2 text-sm font-semibold transition ${
                c.key === active
                  ? 'bg-navy text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-navy hover:border-accent hover:text-accent"
        >
          {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
          {paused ? 'Play animation' : 'Pause'}
        </button>
      </div>

      <div className="mt-4 grid gap-6 lg:grid-cols-12 items-start">
        <div
          className={`lg:col-span-7 overflow-hidden rounded-xl border border-slate-200 ${
            paused ? 'anim-paused' : ''
          }`}
        >
          {video && <CutawayVideo key={active} {...video} paused={paused} />}
          {active === 'wiper' && <WiperCutaway uid={uid} />}
        </div>
        <div className="lg:col-span-5">
          <p className="text-xs font-bold uppercase tracking-wide text-accent">How it works</p>
          <h3 className="mt-1 text-xl font-extrabold text-navy">{current.name}</h3>
          <p className="text-sm font-medium text-slate-500">{current.subtitle}</p>
          <ol className="mt-4 space-y-3">
            {current.points.map((p, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-accent ring-1 ring-blue-200">
                  {i + 1}
                </span>
                <span className="text-sm leading-relaxed text-slate-700">{p}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-xs text-slate-500">
            Simplified schematic for illustration. Actual groove dimensions and seal profiles depend
            on the application — share your drawing or sample for a recommendation.
          </p>
        </div>
      </div>
    </div>
  );
}