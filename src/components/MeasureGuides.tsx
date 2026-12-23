import { createContext, useContext, useId, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { waLink } from '../data/contact';

type GuideKey = 'oring' | 'oilseal' | 'useal' | 'flat' | 'hose';

interface Step {
  title: string;
  text: string;
  tip: string;
  svg: React.ReactNode;
}

interface Guide {
  key: GuideKey;
  name: string;
  format: string;
  steps: Step[];
  example: string;
}

const MarkerContext = createContext<string>('mk');

const DimH = ({
  x1,
  x2,
  y,
  from,
  label,
}: {
  x1: number;
  x2: number;
  y: number;
  from: number;
  label: string;
}) => {
  const id = useContext(MarkerContext);
  return (
    <g>
      <line x1={x1} y1={from} x2={x1} y2={y} stroke="#93C5FD" strokeWidth="1" />
      <line x1={x2} y1={from} x2={x2} y2={y} stroke="#93C5FD" strokeWidth="1" />
      <line
        x1={x1}
        y1={y}
        x2={x2}
        y2={y}
        stroke="#2563EB"
        strokeWidth="1.6"
        markerStart={`url(#${id})`}
        markerEnd={`url(#${id})`}
      />
      <text
        x={(x1 + x2) / 2}
        y={y - 6}
        textAnchor="middle"
        fontSize="13"
        fontWeight="700"
        fill="#1D4ED8"
        fontFamily="Inter, system-ui, sans-serif"
      >
        {label}
      </text>
    </g>
  );
};

const DimV = ({
  y1,
  y2,
  x,
  from,
  label,
}: {
  y1: number;
  y2: number;
  x: number;
  from: number;
  label: string;
}) => {
  const id = useContext(MarkerContext);
  return (
    <g>
      <line x1={from} y1={y1} x2={x} y2={y1} stroke="#93C5FD" strokeWidth="1" />
      <line x1={from} y1={y2} x2={x} y2={y2} stroke="#93C5FD" strokeWidth="1" />
      <line
        x1={x}
        y1={y1}
        x2={x}
        y2={y2}
        stroke="#2563EB"
        strokeWidth="1.6"
        markerStart={`url(#${id})`}
        markerEnd={`url(#${id})`}
      />
      <text
        x={x + 8}
        y={(y1 + y2) / 2 + 4}
        fontSize="13"
        fontWeight="700"
        fill="#1D4ED8"
        fontFamily="Inter, system-ui, sans-serif"
      >
        {label}
      </text>
    </g>
  );
};

const Frame = ({ children, label }: { children: React.ReactNode; label: string }) => {
  const uid = useId().replace(/:/g, '');
  const id = `arrow-${uid}`;
  return (
    <MarkerContext.Provider value={id}>
      <svg viewBox="0 0 320 180" className="w-full h-auto" role="img" aria-label={label}>
        <defs>
          <marker
            id={id}
            viewBox="0 0 10 10"
            refX="5"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M0 0 L10 5 L0 10 z" fill="#2563EB" />
          </marker>
        </defs>
        <rect width="320" height="180" fill="#F8FAFC" />
        {children}
      </svg>
    </MarkerContext.Provider>
  );
};

const NAVY = '#0F172A';
const BLUE = '#1E3A8A';
const LIGHT = '#DBEAFE';
const METAL = '#CBD5E1';
const MUTED = '#94A3B8';

const ringTop = (r: number, sw: number) => (
  <>
    <circle cx="160" cy="92" r={r} fill="none" stroke={NAVY} strokeWidth={sw} />
    <path d={`M${160 - r - sw} 92h${(r + sw) * 2}M160 ${92 - r - sw}v${(r + sw) * 2}`} stroke={MUTED} strokeWidth="0.8" strokeDasharray="8 4 2 4" />
  </>
);

const sealFront = (
  <>
    <circle cx="160" cy="92" r="56" fill={LIGHT} stroke={BLUE} strokeWidth="2.5" />
    <circle cx="160" cy="92" r="46" fill="none" stroke={NAVY} strokeWidth="9" />
    <circle cx="160" cy="92" r="28" fill="#FFFFFF" stroke={BLUE} strokeWidth="2.5" />
    <circle cx="160" cy="92" r="34" stroke="#2563EB" strokeWidth="1.5" strokeDasharray="3 3" />
  </>
);

const flatFront = (
  <>
    <circle cx="160" cy="92" r="56" fill={LIGHT} stroke={BLUE} strokeWidth="2.5" />
    <circle cx="160" cy="92" r="26" fill="#FFFFFF" stroke={BLUE} strokeWidth="2.5" />
    {Array.from({ length: 8 }, (_, i) => {
      const a = (Math.PI * 2 * i) / 8;
      return (
        <circle
          key={i}
          cx={160 + 42 * Math.cos(a)}
          cy={92 + 42 * Math.sin(a)}
          r="5"
          fill="#FFFFFF"
          stroke={BLUE}
          strokeWidth="1.5"
        />
      );
    })}
  </>
);

const GUIDES: Guide[] = [
  {
    key: 'oring',
    name: 'O-Ring',
    format: 'ID × CS',
    example: 'ID 45 × CS 3.5',
    steps: [
      {
        title: 'Measure the inside diameter (ID)',
        text: 'Use the inside jaws of a vernier caliper across the centre of the ring. Measure in at least two directions and take the average.',
        tip: 'Do not measure across the outside — that gives the OD, not the ID.',
        svg: (
          <Frame label="Measuring the inside diameter of an O-ring">
            {ringTop(52, 14)}
            <DimH x1={115} x2={205} y={92} from={92} label="ID" />
          </Frame>
        ),
      },
      {
        title: 'Measure the cross-section (CS)',
        text: 'CS is the thickness of the rubber itself — the “wire” diameter. Close the outside jaws gently on the ring and read the thickness.',
        tip: 'Old rings can be worn flat or swollen; measure at three points.',
        svg: (
          <Frame label="Measuring the cross-section thickness of an O-ring">
            <path d="M126 40 H194 M126 40 V96 M194 40 V96" stroke="#64748B" strokeWidth="3" fill="none" />
            <circle cx="160" cy="92" r="34" fill={NAVY} />
            <circle cx="160" cy="92" r="34" fill="none" stroke="#3B82F6" strokeOpacity="0.6" strokeWidth="2" />
            <DimH x1={126} x2={194} y={148} from={96} label="CS" />
          </Frame>
        ),
      },
      {
        title: 'Note the fluid and temperature',
        text: 'Write down what the ring touches (oil, water, steam, fuel, chemical), the temperature and whether it is static or moving. A photo of the old part helps a lot.',
        tip: 'Send it as: “O ring ID 45 × CS 3.5, hydraulic oil, 80 °C”.',
        svg: (
          <Frame label="Noting the O-ring size, fluid and temperature">
            <circle cx="84" cy="90" r="42" fill="none" stroke={NAVY} strokeWidth="13" />
            <DimH x1={48} x2={120} y={90} from={90} label="ID" />
            <text x="150" y="62" fontSize="13" fontWeight="700" fill={NAVY} fontFamily="Inter, sans-serif">
              ID 45 × CS 3.5
            </text>
            <text x="150" y="84" fontSize="12" fill="#475569" fontFamily="Inter, sans-serif">
              Fluid: hydraulic oil
            </text>
            <text x="150" y="104" fontSize="12" fill="#475569" fontFamily="Inter, sans-serif">
              Temp: 80 °C
            </text>
            <text x="150" y="124" fontSize="12" fill="#475569" fontFamily="Inter, sans-serif">
              Static / moving
            </text>
            <text x="150" y="146" fontSize="12" fontWeight="700" fill="#1D4ED8" fontFamily="Inter, sans-serif">
              + photo of old part
            </text>
          </Frame>
        ),
      },
    ],
  },
  {
    key: 'oilseal',
    name: 'Oil Seal',
    format: 'ID × OD × W',
    example: '35 × 52 × 7',
    steps: [
      {
        title: 'Measure the shaft diameter (ID)',
        text: 'ID is the hole in the middle of the seal — it matches the shaft diameter. Measure the hole, or better, measure the shaft with a caliper.',
        tip: 'A worn seal can have a stretched hole; the shaft size is the safer number.',
        svg: (
          <Frame label="Measuring the inside diameter of an oil seal">
            {sealFront}
            <DimH x1={132} x2={188} y={92} from={92} label="ID" />
          </Frame>
        ),
      },
      {
        title: 'Measure the outside diameter (OD)',
        text: 'OD is the outer diameter of the seal, which fits into the housing bore. Measure across the widest point of the metal or rubber case.',
        tip: 'Do not include the rubber dust lip if it sits proud of the case.',
        svg: (
          <Frame label="Measuring the outside diameter of an oil seal">
            {sealFront}
            <DimH x1={104} x2={216} y={164} from={92} label="OD" />
          </Frame>
        ),
      },
      {
        title: 'Measure the width (W)',
        text: 'W is the axial width — how thick the seal is from front to back. Also note whether it has a single lip or a double (dust) lip and whether it is spring loaded.',
        tip: 'Send it as: “Oil seal 35 × 52 × 7, double lip”.',
        svg: (
          <Frame label="Measuring the width of an oil seal">
            <rect x="120" y="58" width="80" height="56" fill={LIGHT} stroke={BLUE} strokeWidth="2.5" />
            <path d="M120 114 H200 V100 H176 L160 114 H146 L134 100 H120 Z" fill={NAVY} />
            <circle cx="158" cy="96" r="5" fill="#F59E0B" />
            <rect x="100" y="114" width="120" height="16" fill={METAL} stroke="#475569" strokeWidth="1.5" />
            <DimH x1={120} x2={200} y={38} from={58} label="W" />
            <text x="160" y="152" textAnchor="middle" fontSize="12" fill="#475569" fontFamily="Inter, sans-serif">
              side view (section)
            </text>
          </Frame>
        ),
      },
    ],
  },
  {
    key: 'useal',
    name: 'U Seal',
    format: 'ID × OD × H',
    example: '40 × 50 × 8',
    steps: [
      {
        title: 'Measure the rod diameter (ID)',
        text: 'ID is the inner diameter of the U seal, which slides on the rod. Measure the rod, or the inside of the seal with inside jaws.',
        tip: 'Measure the rod at a clean, unworn section.',
        svg: (
          <Frame label="Measuring the inside diameter of a U seal">
            {sealFront}
            <DimH x1={132} x2={188} y={92} from={92} label="ID" />
          </Frame>
        ),
      },
      {
        title: 'Measure the groove diameter (OD)',
        text: 'OD is the outer diameter that fits the cylinder bore or the groove. Check the groove drawing if you have it — the groove diameter is often more accurate than the worn seal.',
        tip: 'Also note the groove width, which should match the seal height.',
        svg: (
          <Frame label="Measuring the outside diameter of a U seal">
            {sealFront}
            <DimH x1={104} x2={216} y={164} from={92} label="OD" />
          </Frame>
        ),
      },
      {
        title: 'Measure the height (H)',
        text: 'H is the axial height of the seal from one face to the other. Note whether it is a U cup, a wiper or a rod seal, and whether the lips face the pressure side.',
        tip: 'Send it as: “U seal 40 × 50 × 8 for hydraulic cylinder”.',
        svg: (
          <Frame label="Measuring the height of a U seal">
            <path
              d="M110 56 H196 Q206 56 206 66 V114 Q206 124 196 124 H110 V112 H188 Q194 112 194 106 V74 Q194 68 188 68 H110 Z"
              fill={NAVY}
            />
            <DimV y1={56} y2={124} x={228} from={206} label="H" />
            <text x="160" y="152" textAnchor="middle" fontSize="12" fill="#475569" fontFamily="Inter, sans-serif">
              side view (section)
            </text>
          </Frame>
        ),
      },
    ],
  },
  {
    key: 'flat',
    name: 'Flat Ring / Gasket',
    format: 'ID × OD × T',
    example: '60 × 110 × 3',
    steps: [
      {
        title: 'Measure the inside diameter (ID)',
        text: 'ID is the centre hole, which fits over the pipe or boss. Measure with inside jaws across the centre.',
        tip: 'For a full-face flange gasket, count the bolt holes as well.',
        svg: (
          <Frame label="Measuring the inside diameter of a flat ring">
            {flatFront}
            <DimH x1={134} x2={186} y={92} from={92} label="ID" />
          </Frame>
        ),
      },
      {
        title: 'Measure the outside diameter (OD)',
        text: 'OD is the outer edge of the ring. For a flange gasket, measure across the full face, and note the bolt circle (PCD) and hole size if there are bolt holes.',
        tip: 'Full-face gaskets follow the flange standard — tell us the flange size.',
        svg: (
          <Frame label="Measuring the outside diameter of a flat ring">
            {flatFront}
            <DimH x1={104} x2={216} y={164} from={92} label="OD" />
          </Frame>
        ),
      },
      {
        title: 'Measure the thickness (T)',
        text: 'T is the sheet thickness. Use outside jaws on the edge, or measure the sheet you cut it from. Also note the material and the fluid it seals.',
        tip: 'Send it as: “Gasket 60 × 110 × 3, EPDM, for water”.',
        svg: (
          <Frame label="Measuring the thickness of a flat ring">
            <rect x="100" y="84" width="110" height="12" fill={LIGHT} stroke={BLUE} strokeWidth="2.5" />
            <DimV y1={84} y2={96} x={226} from={210} label="T" />
            <text x="160" y="128" textAnchor="middle" fontSize="12" fill="#475569" fontFamily="Inter, sans-serif">
              side view
            </text>
          </Frame>
        ),
      },
    ],
  },
  {
    key: 'hose',
    name: 'Hose',
    format: 'ID × OD (+ length)',
    example: '25 × 35, length 1.2 m',
    steps: [
      {
        title: 'Measure the bore (ID)',
        text: 'ID is the inside diameter of the hose — the size of the fluid passage. Measure the opening with inside jaws, or read the size printed on the hose.',
        tip: 'Most hoses have the size printed along the cover, e.g. “25 mm WP 20 bar”.',
        svg: (
          <Frame label="Measuring the bore of a hose">
            <circle cx="160" cy="92" r="50" fill="none" stroke={NAVY} strokeWidth="18" />
            <circle cx="160" cy="92" r="50" fill="none" stroke="#2563EB" strokeWidth="8" strokeDasharray="3 6" opacity="0.7" />
            <DimH x1={125} x2={195} y={92} from={92} label="ID" />
          </Frame>
        ),
      },
      {
        title: 'Measure the outside diameter (OD)',
        text: 'OD is the outside of the hose. This matters when the hose passes through a clamp, a gland or a tight bend.',
        tip: 'The wall thickness is (OD − ID) ÷ 2.',
        svg: (
          <Frame label="Measuring the outside diameter of a hose">
            <circle cx="160" cy="92" r="50" fill="none" stroke={NAVY} strokeWidth="18" />
            <circle cx="160" cy="92" r="50" fill="none" stroke="#2563EB" strokeWidth="8" strokeDasharray="3 6" opacity="0.7" />
            <DimH x1={101} x2={219} y={164} from={92} label="OD" />
          </Frame>
        ),
      },
      {
        title: 'Note the length, pressure and fluid',
        text: 'Measure the length between the fittings. Then note the working pressure and what flows through it — air, water, oil, steam or chemical — so we can pick the right reinforcement.',
        tip: 'Send it as: “Hose 25 × 35, length 1.2 m, for air at 10 bar”.',
        svg: (
          <Frame label="Measuring the length of a hose and noting pressure">
            <rect x="40" y="74" width="240" height="32" fill={NAVY} />
            <rect x="40" y="74" width="240" height="32" fill="none" stroke="#2563EB" strokeWidth="14" strokeDasharray="3 6" opacity="0.7" />
            <rect x="40" y="70" width="26" height="40" fill={METAL} stroke="#475569" strokeWidth="1.5" />
            <rect x="254" y="70" width="26" height="40" fill={METAL} stroke="#475569" strokeWidth="1.5" />
            <DimH x1={66} x2={254} y={46} from={70} label="L" />
            <text x="160" y="140" textAnchor="middle" fontSize="12" fill="#475569" fontFamily="Inter, sans-serif">
              + working pressure and fluid
            </text>
            <text x="160" y="160" textAnchor="middle" fontSize="12" fill="#475569" fontFamily="Inter, sans-serif">
              + end fittings (plain, nipple, flange)
            </text>
          </Frame>
        ),
      },
    ],
  },
];

export default function MeasureGuides() {
  const [active, setActive] = useState<GuideKey>('oring');
  const guide = GUIDES.find((g) => g.key === active) ?? GUIDES[0];
  const message = `Hello Bhavna Group, I measured my ${guide.name} as ${guide.example} (${guide.format}). Please share a quote.`;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Measurement guides">
        {GUIDES.map((g) => (
          <button
            key={g.key}
            type="button"
            role="tab"
            aria-selected={g.key === active}
            onClick={() => setActive(g.key)}
            className={`rounded-xl px-3.5 py-2 text-sm font-semibold transition ${
              g.key === active ? 'bg-navy text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {g.name}
          </button>
        ))}
      </div>

      <p className="mt-3 text-sm text-slate-600">
        <span className="font-semibold text-navy">{guide.name}</span> sizes are written as{' '}
        <span className="font-semibold text-navy">{guide.format}</span>. All dimensions in mm.
      </p>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        {guide.steps.map((step, i) => (
          <div key={i} className="flex flex-col rounded-xl border border-slate-200 p-3">
            <div className="overflow-hidden rounded-lg border border-slate-100">
              {step.svg}
            </div>
            <div className="mt-3 flex items-start gap-2.5">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-accent ring-1 ring-blue-200">
                {i + 1}
              </span>
              <div>
                <h3 className="text-sm font-bold text-navy">{step.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{step.text}</p>
                <p className="mt-2 rounded-lg bg-slate-50 px-2.5 py-1.5 text-xs text-slate-600">
                  <span className="font-semibold text-navy">Tip: </span>
                  {step.tip}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-col gap-3 rounded-xl bg-blue-50/70 p-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-700">
          Measured it? Send the size as{' '}
          <span className="font-bold text-navy">{guide.example}</span> — or send a photo with the
          measurements on WhatsApp.
        </p>
        <a
          href={waLink(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#128C7E] px-3.5 py-2.5 text-sm font-semibold text-white hover:bg-[#0f7a6e]"
        >
          <MessageCircle className="h-4 w-4" />
          Send this size on WhatsApp
        </a>
      </div>
    </div>
  );
}