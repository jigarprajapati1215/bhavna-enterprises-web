import type { IndustryKey } from './industries';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
export type DimKind =
  | 'oring'
  | 'seal'
  | 'flat'
  | 'linear'
  | 'hose'
  | 'sheet'
  | 'cord'
  | 'castor'
  | 'free';

export interface SizeItem {
  label: string;
  kind: DimKind;
  id?: number | undefined;
  od?: number | undefined;
  cs?: number | undefined;
  w?: number | undefined;
  t?: number | undefined;
  l?: number | undefined;
  materials: string[];
  note?: string | undefined;
}

export interface MaterialSpec {
  name: string;
  range: string;
  use: string;
}

export interface SpecRow {
  label: string;
  value: string;
}

export interface Category {
  slug: string;
  name: string;
  short: string;
  tagline: string;
  summary: string;
  range: string;
  sizeFormat: string;
  specs: SpecRow[];
  materials: MaterialSpec[];
  sizes: SizeItem[];
  applications: string[];
  industries: IndustryKey[];
  custom: string;
}

// ---------------------------------------------------------------------------
// Size helpers (all dimensions in mm)
// ---------------------------------------------------------------------------
const OR = (id: number, cs: number, materials: string[], note?: string): SizeItem => ({
  label: `${id} × ${cs}`,
  kind: 'oring',
  id,
  cs,
  materials,
  note,
});
const OS = (id: number, od: number, w: number, materials: string[], note?: string): SizeItem => ({
  label: `${id} × ${od} × ${w}`,
  kind: 'seal',
  id,
  od,
  w,
  materials,
  note,
});
const MS = (id: number, materials: string[], note?: string): SizeItem => ({
  label: `Shaft Ø ${id}`,
  kind: 'seal',
  id,
  materials,
  note,
});
const FL = (id: number | null, od: number, t: number, materials: string[], note?: string): SizeItem => ({
  label: id === null ? `Ø ${od} × ${t}` : `${id} × ${od} × ${t}`,
  kind: 'flat',
  id: id ?? undefined,
  od,
  t,
  materials,
  note,
});
const LN = (id: number | null, od: number, l: number, materials: string[], note?: string): SizeItem => ({
  label: id === null ? `Ø ${od} × ${l}` : `${id} × ${od} × ${l}`,
  kind: 'linear',
  id: id ?? undefined,
  od,
  l,
  materials,
  note,
});
const BL = (id: number, l: number, materials: string[], note?: string): SizeItem => ({
  label: `ID ${id} × L ${l}`,
  kind: 'linear',
  id,
  l,
  materials,
  note,
});
const PL = (od: number, l: number, materials: string[], note?: string): SizeItem => ({
  label: `OD ${od} × L ${l}`,
  kind: 'linear',
  od,
  l,
  materials,
  note,
});
const HS = (id: number, od: number, materials: string[], note?: string): SizeItem => ({
  label: `${id} × ${od}`,
  kind: 'hose',
  id,
  od,
  materials,
  note,
});
const SH = (
  t: number,
  w: number,
  l: number,
  materials: string[],
  note?: string,
  unit = '',
): SizeItem => ({
  label: `${t} × ${w} × ${l}${unit}`,
  kind: 'sheet',
  t,
  w,
  l,
  materials,
  note,
});
const CD = (cs: number, materials: string[], note?: string): SizeItem => ({
  label: `Ø ${cs}`,
  kind: 'cord',
  cs,
  materials,
  note,
});
const CT = (od: number, w: number, l: number, materials: string[], note?: string): SizeItem => ({
  label: `${od} × ${w} × ${l}`,
  kind: 'castor',
  od,
  w,
  l,
  materials,
  note,
});
const FR = (label: string, materials: string[], note?: string): SizeItem => ({
  label,
  kind: 'free',
  materials,
  note,
});

// ---------------------------------------------------------------------------
// Material presets
// ---------------------------------------------------------------------------
const MAT = {
  nbr: { name: 'Nitrile (NBR)', range: '−40 °C to +120 °C', use: 'Mineral oil, hydraulic fluid, grease, diesel' },
  epdm: { name: 'EPDM', range: '−40 °C to +150 °C', use: 'Hot water, steam, glycol, ozone and weathering' },
  viton: { name: 'Viton (FKM)', range: '−20 °C to +200 °C', use: 'Fuels, aromatics, aggressive chemicals, high temperature' },
  silicone: { name: 'Silicone (VMQ)', range: '−50 °C to +200 °C', use: 'Food, pharma and extreme temperatures' },
  pu: { name: 'Polyurethane (PU)', range: '−30 °C to +80 °C', use: 'High pressure, abrasion and extrusion resistance' },
  nr: { name: 'Natural Rubber (NR)', range: '−20 °C to +70 °C', use: 'High resilience, vibration damping and shock' },
  neoprene: { name: 'Neoprene (CR)', range: '−30 °C to +110 °C', use: 'Weather, ozone, moderate oils and chemicals' },
  ptfe: { name: 'PTFE', range: '−200 °C to +260 °C', use: 'Almost universal chemical resistance; not elastic' },
  hnbr: { name: 'HNBR', range: '−30 °C to +150 °C', use: 'Hot oil, sour gas, ozone and abrasion' },
  butyl: { name: 'Butyl (IIR)', range: '−40 °C to +120 °C', use: 'Gas tightness, steam and polar solvents' },
  hypalon: { name: 'Hypalon (CSM)', range: '−30 °C to +130 °C', use: 'Acids, oxidising chemicals and weather' },
  food: { name: 'Food-grade compounds', range: 'Material dependent', use: 'FDA / IS 15653 grades in white, red or translucent' },
  fabric: { name: 'Fabric-reinforced rubber', range: 'Material dependent', use: 'Nylon / polyester reinforced for diaphragms and high pressure' },
};

// ---------------------------------------------------------------------------
// Size lists (ILLUSTRATIVE demo sizes)
// ---------------------------------------------------------------------------
const ORING_MATS = ['NBR', 'EPDM', 'Viton', 'Silicone', 'PU'];

const oRingMetric: [number, number][] = [
  [3, 1.5], [4, 1.5], [5, 1.5], [6, 1.5], [8, 1.5], [10, 1.5], [10, 2], [12, 2], [14, 2], [15, 2],
  [16, 2], [18, 2], [18, 2.5], [20, 2], [20, 2.5], [22, 2.5], [24, 3], [25, 3], [26, 3], [28, 3],
  [30, 3], [30, 3.5], [32, 3.5], [34, 3.5], [35, 3.5], [35, 5.3], [36, 3.5], [38, 3.5], [40, 3.5],
  [40, 5.3], [42, 3.5], [45, 3.5], [45, 5.3], [48, 3.5], [50, 3.5], [50, 5.3], [52, 5.3], [55, 5.3],
  [56, 5.3], [60, 5.3], [63, 5.3], [65, 5.3], [70, 5.3], [75, 5.3], [80, 5.3], [85, 5.3], [90, 5.3],
  [95, 5.3], [100, 5.3], [105, 5.3], [110, 5.3], [115, 5.3], [120, 5.3], [130, 5.3], [140, 5.3],
  [150, 5.3], [150, 7], [160, 7], [180, 7], [200, 7], [220, 7], [250, 7], [300, 7],
];

const as568: [number, number, string][] = [
  [6.07, 1.78, '010'], [9.25, 1.78, '012'], [12.42, 1.78, '014'], [14, 1.78, '015'],
  [17.17, 1.78, '017'], [21.95, 1.78, '020'], [28.3, 1.78, '023'], [31.47, 2.62, '027'],
  [37.77, 2.62, '030'], [44.17, 2.62, '032'], [50.47, 2.62, '035'], [37.47, 5.33, '325'],
  [40.64, 5.33, '326'], [43.82, 5.33, '327'], [46.99, 5.33, '328'], [50.47, 5.33, '329'],
  [53.64, 5.33, '330'], [59.92, 5.33, '332'], [66.04, 5.33, '334'], [72.62, 5.33, '336'],
  [78.97, 5.33, '338'], [85.09, 5.33, '340'], [91.67, 5.33, '342'], [98.02, 5.33, '344'],
  [104.14, 5.33, '346'], [110.49, 5.33, '348'], [116.84, 5.33, '350'],
];

const OILSEAL_MATS = ['NBR', 'Viton', 'Silicone', 'PTFE'];
const oilSealSingle: [number, number, number][] = [
  [12, 22, 7], [14, 24, 7], [15, 24, 7], [16, 28, 7], [17, 28, 7], [18, 30, 7], [20, 32, 7],
  [20, 35, 7], [20, 40, 7], [22, 40, 7], [25, 40, 7], [25, 42, 7], [25, 47, 7], [28, 47, 7],
  [30, 42, 7], [30, 47, 7], [30, 52, 7], [32, 52, 7], [35, 52, 7], [35, 55, 7], [35, 62, 7],
  [38, 58, 7], [40, 55, 7], [40, 62, 8], [40, 68, 8], [42, 60, 8], [45, 62, 8], [45, 65, 8],
  [45, 72, 8], [48, 65, 8], [50, 65, 8], [50, 72, 8], [50, 80, 10], [55, 72, 8], [55, 80, 10],
  [60, 80, 10], [60, 85, 10], [65, 85, 10], [65, 90, 10], [70, 90, 10], [75, 95, 10],
  [75, 100, 10], [80, 100, 10], [85, 105, 12], [90, 110, 12], [90, 120, 12], [100, 120, 12],
  [100, 125, 12], [110, 130, 12], [110, 140, 12], [120, 150, 12], [130, 160, 12], [140, 170, 12],
  [150, 180, 12], [160, 190, 12], [170, 200, 12], [180, 210, 15], [200, 230, 15], [220, 250, 15],
  [240, 270, 15], [260, 300, 18], [300, 340, 20],
];
const oilSealDouble: [number, number, number][] = [
  [25, 42, 7], [35, 52, 7], [40, 62, 8], [50, 72, 8], [60, 85, 10], [80, 100, 10], [100, 125, 12],
];

const uSealSizes: [number, number, number][] = [
  [20, 28, 6], [25, 33, 6], [30, 40, 8], [32, 42, 8], [35, 45, 8], [40, 50, 8], [45, 55, 8],
  [50, 60, 10], [55, 65, 10], [60, 70, 10], [63, 75, 10], [65, 80, 12], [70, 85, 12],
  [75, 90, 12], [80, 95, 12], [90, 105, 12], [100, 120, 12], [110, 130, 14], [125, 145, 14],
  [140, 160, 14], [160, 180, 14], [180, 200, 14], [200, 220, 14],
];
const wiperSizes: [number, number, number][] = [
  [20, 28, 5], [25, 33, 5], [30, 40, 6], [35, 45, 6], [40, 50, 6], [50, 60, 7], [63, 75, 7],
  [80, 95, 8], [100, 120, 8], [125, 145, 9], [160, 180, 10],
];
const rodSealSizes: [number, number, number][] = [
  [25, 35, 8], [32, 42, 8], [40, 50, 10], [50, 60, 10], [63, 73, 10], [80, 90, 10],
  [100, 115, 12], [125, 140, 12], [160, 180, 14],
];
const pistonSealSizes: [number, number, number][] = [
  [48, 63, 8], [55, 70, 8], [60, 80, 10], [70, 90, 10], [85, 100, 10], [100, 125, 12], [120, 140, 12],
];

const diaphragmSizes: [number, number, number][] = [
  [12, 40, 1.5], [15, 50, 2], [20, 65, 2], [25, 80, 2.5], [30, 100, 3], [40, 125, 3],
  [50, 150, 3], [65, 200, 4], [85, 250, 4], [100, 300, 5], [120, 350, 5], [150, 400, 6],
];

const flangeGaskets: [number, number, number][] = [
  [22, 50, 3], [27, 70, 3], [34, 82, 3], [40, 90, 3], [48, 100, 3], [60, 110, 3], [76, 120, 3],
  [89, 130, 3], [108, 150, 3], [133, 170, 3], [159, 200, 3], [219, 260, 3], [273, 320, 3],
  [324, 375, 3], [406, 460, 3],
];
const flatRingGaskets: [number, number, number][] = [
  [6, 18, 2], [10, 22, 2], [12, 24, 2], [16, 28, 2], [20, 32, 2], [25, 40, 2], [32, 48, 2],
  [40, 60, 3], [50, 70, 3], [65, 90, 3], [80, 110, 3], [100, 130, 3],
];

const sheetSizes: [number, number, number][] = [
  [2, 1000, 2000], [3, 1000, 2000], [5, 1000, 2000], [6, 1000, 2000], [8, 1000, 2000],
  [10, 1000, 2000], [12, 1000, 2000], [15, 1000, 2000], [20, 1000, 2000], [25, 1000, 2000],
];
const sheetRolls: [number, number, number][] = [
  [3, 1200, 10000], [5, 1200, 10000], [10, 1200, 10000],
];

const bushSizes: [number, number, number][] = [
  [8, 16, 20], [10, 20, 25], [12, 24, 30], [14, 28, 35], [16, 32, 40], [20, 40, 50],
  [25, 50, 60], [30, 60, 70], [35, 70, 80], [40, 80, 90], [50, 100, 100], [60, 120, 120],
];

const jawSpiders: [number, number][] = [
  [40, 12], [48, 14], [60, 16], [70, 18], [85, 20], [95, 22], [110, 25], [120, 28],
  [140, 32], [165, 38], [190, 45],
];
const pinBushSizes: [number, number, number][] = [
  [8, 20, 25], [10, 22, 30], [12, 26, 35], [16, 32, 40], [20, 40, 50], [25, 50, 60],
];

const tyreCouplings: [string, number, number][] = [
  ['F40', 100, 40], ['F50', 125, 50], ['F60', 150, 60], ['F70', 175, 70], ['F80', 200, 80],
  ['F90', 225, 90], ['F100', 250, 100], ['F110', 275, 110], ['F120', 300, 120], ['F140', 350, 140],
  ['F160', 400, 160], ['F180', 450, 180], ['F200', 500, 200], ['F220', 550, 220], ['F250', 625, 250],
];

const starCouplings: [string, number, number][] = [
  ['19/24', 24, 12], ['24/28', 28, 14], ['28/32', 32, 16], ['32/38', 38, 18], ['38/45', 45, 20],
  ['42/50', 50, 22], ['48/60', 60, 24], ['55/70', 70, 28], ['65/75', 75, 30], ['75/90', 90, 32],
  ['85/100', 100, 35], ['100/110', 110, 40], ['110/125', 125, 45], ['125/145', 145, 50],
  ['145/160', 160, 55], ['160/185', 185, 60], ['180/200', 200, 65], ['200/230', 230, 70],
  ['230/260', 260, 80], ['260/290', 290, 90],
];

const cordSizes = [2, 2.5, 3, 3.5, 4, 4.5, 5, 5.3, 6, 7, 8, 10, 12, 15, 20, 25];

const stripSizes: [number, number][] = [
  [3, 10], [5, 15], [5, 20], [8, 25], [10, 30], [12, 40], [15, 50], [20, 50], [25, 75],
];

const hoseSizes: [number, number][] = [
  [6, 12], [8, 14], [10, 17], [12, 19], [16, 24], [19, 27], [25, 35], [32, 42], [38, 48],
  [51, 62], [63, 75], [76, 90], [102, 118], [150, 170],
];

const tubeSizes: [number, number, number][] = [
  [10, 14, 100], [12, 16, 100], [16, 20, 100], [20, 26, 100], [25, 32, 100], [32, 40, 100],
  [40, 50, 100], [50, 60, 100], [63, 75, 100], [76, 88, 100], [100, 114, 100],
];

const mechSealShafts = [
  12, 14, 16, 18, 20, 22, 25, 28, 30, 32, 35, 38, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 100, 110, 120,
];

const bondedSeals: [number, number, number][] = [
  [12, 22, 2], [16, 26, 2.5], [20, 32, 3], [24, 38, 3], [30, 46, 3], [36, 54, 3.5],
  [42, 60, 3.5], [48, 65, 4],
];

const bufferSizes: [number, number][] = [
  [25, 20], [40, 30], [50, 40], [60, 50], [75, 60], [100, 80], [150, 100],
];

const expansionSizes: [number, number][] = [
  [25, 200], [32, 200], [40, 250], [50, 250], [65, 300], [80, 300], [100, 350], [125, 400],
  [150, 450], [200, 500], [250, 550], [300, 600],
];

const protectionSizes: [number, number][] = [
  [30, 100], [40, 150], [50, 200], [60, 250], [75, 300], [90, 400], [110, 500], [130, 600],
  [150, 700], [200, 800],
];

const castorSizes: [number, number, number][] = [
  [50, 25, 70], [75, 32, 100], [100, 38, 130], [125, 38, 160], [150, 50, 190], [200, 50, 240],
];

// ---------------------------------------------------------------------------
// Categories
// ---------------------------------------------------------------------------
export const CATEGORIES: Category[] = [
  {
    slug: 'o-ring',
    name: 'O Ring',
    short: 'O Ring',
    tagline: 'Static and dynamic sealing in every standard and custom size',
    summary:
      'Moulded O rings in NBR, EPDM, Viton, Silicone and PU for hydraulic, pneumatic, automotive and process equipment. Metric, inch (AS568), BS and JIS sizes — plus custom moulding from your sample or drawing.',
    range: 'ID 3 – 600 mm · CS 1 – 12 mm',
    sizeFormat: 'ID × CS (inside diameter × cross-section)',
    specs: [
      { label: 'Size range', value: 'ID 3 – 600 mm; cross-section 1 – 12 mm' },
      { label: 'Hardness', value: '50 – 90 Shore A' },
      { label: 'Temperature', value: '−50 °C to +250 °C (material dependent)' },
      { label: 'Tolerance', value: 'IS 5189 / ISO 3302-1 (illustrative)' },
      { label: 'Colours', value: 'Black standard; red, green, white and blue on request' },
      { label: 'Grades', value: 'Food-grade, FDA and WRAS-approved compounds on request' },
    ],
    materials: [MAT.nbr, MAT.epdm, MAT.viton, MAT.silicone, MAT.pu],
    sizes: [
      ...oRingMetric.map(([id, cs]) => OR(id, cs, ORING_MATS, 'Metric')),
      ...as568.map(([id, cs, code]) => OR(id, cs, ORING_MATS, `AS568-${code} (inch series)`)),
    ],
    applications: [
      'Hydraulic and pneumatic cylinder glands',
      'Pump, valve and filter housings',
      'Automotive engines, gearboxes and fuel systems',
      'Food, dairy and pharma fittings',
      'Flange and cover sealing',
    ],
    industries: ['earthmoving', 'pumps', 'dairy', 'pharma', 'sugar', 'steel', 'auto'],
    custom: 'Custom O rings moulded from your sample, drawing or size — from 10 pieces.',
  },
  {
    slug: 'oil-seal',
    name: 'Oilseal (Oil Seal)',
    short: 'Oil Seal',
    tagline: 'Rotary shaft sealing with a spring-loaded lip',
    summary:
      'Spring-loaded rotary shaft seals in rubber-covered, metal-case and PTFE-lip designs. Single lip, double lip and dust-lip types for gearboxes, motors, pumps, axles and machine tools.',
    range: 'ID 6 – 500 mm · width 4 – 20 mm',
    sizeFormat: 'ID × OD × W (shaft × bore × width)',
    specs: [
      { label: 'Size range', value: 'ID 6 – 500 mm; OD up to 550 mm; width 4 – 20 mm' },
      { label: 'Types', value: 'Single lip (R), double lip (RD), dust lip, PTFE lip' },
      { label: 'Construction', value: 'Rubber covered (RCC), metal case (MS), external metal case' },
      { label: 'Temperature', value: '−40 °C to +200 °C (material dependent)' },
      { label: 'Shaft speed', value: 'Up to about 15 m/s peripheral speed (illustrative)' },
      { label: 'Reference standard', value: 'DIN 3760 / IS 5129 (illustrative)' },
    ],
    materials: [MAT.nbr, MAT.viton, MAT.silicone, MAT.ptfe, MAT.hnbr],
    sizes: [
      ...oilSealSingle.map(([id, od, w]) => OS(id, od, w, OILSEAL_MATS, 'Single lip, spring loaded')),
      ...oilSealDouble.map(([id, od, w]) => OS(id, od, w, OILSEAL_MATS, 'Double lip with dust lip')),
    ],
    applications: [
      'Gearboxes and transmission housings',
      'Electric motors, fans and pumps',
      'Axles, hubs and wheel bearings',
      'Machine tool spindles',
      'Compressors and engines',
    ],
    industries: ['earthmoving', 'pumps', 'sugar', 'steel', 'auto'],
    custom: 'Non-standard shaft sizes, special lips and PTFE-lip seals made to order.',
  },
  {
    slug: 'hydraulic-pneumatic-seal',
    name: 'Hydraulic / Pneumatic Seal',
    short: 'Hydraulic Seal',
    tagline: 'U seals, wipers, rod seals and piston seals',
    summary:
      'Sealing elements for hydraulic and pneumatic cylinders, presses and actuators: U seals (U cups), wipers, rod seals, piston seals, guide rings and wear rings in PU, NBR, PTFE and fabric-reinforced rubber.',
    range: 'ID 10 – 400 mm · up to 400 bar (PU)',
    sizeFormat: 'ID × OD × H (rod / bore × groove diameter × height)',
    specs: [
      { label: 'Types', value: 'U seal (U cup), wiper, rod seal, piston seal, guide ring, wear ring' },
      { label: 'Size range', value: 'ID 10 – 400 mm' },
      { label: 'Pressure', value: 'Up to about 400 bar (PU); 160 bar (NBR) — illustrative' },
      { label: 'Temperature', value: '−30 °C to +110 °C' },
      { label: 'Profiles', value: 'Standard lip profiles and custom profiles' },
      { label: 'Supply', value: 'Ready sizes, custom moulding and CNC-machined PTFE' },
    ],
    materials: [MAT.pu, MAT.nbr, MAT.ptfe, MAT.fabric, MAT.viton],
    sizes: [
      ...uSealSizes.map(([id, od, w]) => OS(id, od, w, ['PU', 'NBR'], 'U seal (U cup)')),
      ...wiperSizes.map(([id, od, w]) => OS(id, od, w, ['PU', 'NBR'], 'Wiper / dust seal')),
      ...rodSealSizes.map(([id, od, w]) => OS(id, od, w, ['PU', 'NBR', 'PTFE'], 'Rod seal')),
      ...pistonSealSizes.map(([id, od, w]) => OS(id, od, w, ['PU', 'NBR', 'PTFE'], 'Piston seal (OD = cylinder bore)')),
    ],
    applications: [
      'Excavator and loader cylinders',
      'Hydraulic presses and power packs',
      'Pneumatic actuators and cylinders',
      'Material-handling and tipper cylinders',
      'Injection moulding machines',
    ],
    industries: ['earthmoving', 'steel', 'auto', 'sugar'],
    custom: 'Seals made to your groove dimensions or from a worn sample — PU, NBR and PTFE.',
  },
  {
    slug: 'diaphragm',
    name: 'Diaphragm',
    short: 'Diaphragm',
    tagline: 'Flat, convoluted and rolling diaphragms',
    summary:
      'Moulded and fabric-reinforced diaphragms for valves, pumps, actuators, regulators and pressure switches. Available as flat, convoluted, rolling and dome types, with rubber-to-metal or PTFE bonding on request.',
    range: 'OD 20 – 600 mm · thickness 1 – 6 mm',
    sizeFormat: 'ID × OD × T (centre hole × outside diameter × thickness)',
    specs: [
      { label: 'Types', value: 'Flat, convoluted, rolling, dome, fabric reinforced' },
      { label: 'Size range', value: 'OD 20 – 600 mm; thickness 1 – 6 mm' },
      { label: 'Reinforcement', value: 'Nylon, polyester or cotton fabric' },
      { label: 'Temperature', value: '−40 °C to +200 °C (material dependent)' },
      { label: 'Bonding', value: 'Rubber-to-metal and rubber-to-PTFE on request' },
      { label: 'Edges', value: 'Beaded, clamped or flat' },
    ],
    materials: [MAT.nbr, MAT.epdm, MAT.viton, MAT.silicone, MAT.fabric],
    sizes: diaphragmSizes.map(([id, od, t]) =>
      FL(id, od, t, ['NBR', 'EPDM', 'Viton', 'Silicone', 'Fabric reinforced'], 'Valve / pump diaphragm'),
    ),
    applications: [
      'Dosing and metering pumps',
      'Solenoid and pneumatic valves',
      'Pressure regulators and switches',
      'Diaphragm valves in dairy and pharma lines',
      'Carburettors and fuel systems',
    ],
    industries: ['pumps', 'dairy', 'pharma', 'auto'],
    custom: 'Diaphragms moulded from your sample, with fabric reinforcement and PTFE facing.',
  },
  {
    slug: 'gasket',
    name: 'Gasket',
    short: 'Gasket',
    tagline: 'Flange, flat ring and custom-cut gaskets',
    summary:
      'Flat ring, full-face and custom-cut gaskets in rubber, rubberised cork, PTFE and fabric-reinforced rubber for flanges, covers, housings and heat exchangers.',
    range: 'ID 6 – 1200 mm · thickness 1 – 10 mm',
    sizeFormat: 'ID × OD × T (bore × outside diameter × thickness)',
    specs: [
      { label: 'Types', value: 'Flat ring, full face (with bolt holes), custom cut, moulded' },
      { label: 'Size range', value: 'ID 6 – 1200 mm; thickness 1 – 10 mm' },
      { label: 'Materials', value: 'NBR, EPDM, Viton, Silicone, Neoprene, cork, PTFE' },
      { label: 'Flange sizes', value: 'IS, DIN, ANSI and JIS patterns (illustrative)' },
      { label: 'Supply', value: 'Cut from sheet or moulded to shape' },
      { label: 'Temperature', value: '−50 °C to +250 °C (material dependent)' },
    ],
    materials: [MAT.nbr, MAT.epdm, MAT.viton, MAT.silicone, MAT.neoprene, MAT.ptfe],
    sizes: [
      ...flangeGaskets.map(([id, od, t]) =>
        FL(id, od, t, ['NBR', 'EPDM', 'Neoprene', 'PTFE'], 'Flange gasket'),
      ),
      ...flatRingGaskets.map(([id, od, t]) =>
        FL(id, od, t, ['NBR', 'EPDM', 'Viton', 'Silicone', 'Neoprene'], 'Flat ring'),
      ),
    ],
    applications: [
      'Pipe flanges and heat exchangers',
      'Pump and valve covers',
      'Tank and vessel manways',
      'Engine and gearbox housings',
      'Electrical enclosure doors',
    ],
    industries: ['pumps', 'dairy', 'pharma', 'sugar', 'steel', 'auto'],
    custom: 'Any shape cut or moulded from your drawing, sample or flange standard.',
  },
  {
    slug: 'rubber-sheet',
    name: 'Rubber Sheet',
    short: 'Rubber Sheet',
    tagline: 'Industrial rubber sheets in rolls and cut lengths',
    summary:
      'Calendered and moulded rubber sheets in natural, NBR, EPDM, Neoprene, Silicone, Viton and food-grade compounds. Plain, ribbed, checkered and fabric-finish surfaces in sheets or rolls.',
    range: '1 – 50 mm thick · up to 1200 mm wide',
    sizeFormat: 'Thickness × Width × Length (mm)',
    specs: [
      { label: 'Thickness', value: '1 – 50 mm' },
      { label: 'Width', value: 'Up to 1200 mm in rolls' },
      { label: 'Length', value: '2 m sheets; 10 – 20 m rolls' },
      { label: 'Hardness', value: '40 – 90 Shore A' },
      { label: 'Surface', value: 'Plain, ribbed, checkered, fabric impression' },
      { label: 'Grades', value: 'Commercial, industrial, food-grade, electrical' },
    ],
    materials: [MAT.nr, MAT.nbr, MAT.epdm, MAT.neoprene, MAT.silicone, MAT.viton, MAT.food],
    sizes: [
      ...sheetSizes.map(([t, w, l]) =>
        SH(t, w, l, ['NR', 'NBR', 'EPDM', 'Neoprene', 'Silicone'], 'Sheet'),
      ),
      ...sheetRolls.map(([t, w, l]) =>
        SH(t, w, l, ['NR', 'NBR', 'EPDM', 'Neoprene'], 'Roll'),
      ),
    ],
    applications: [
      'Gasket cutting and lining',
      'Wear and impact liners',
      'Floor mats and anti-slip surfaces',
      'Electrical insulation mats',
      'Food-grade and pharma surfaces',
    ],
    industries: ['pumps', 'dairy', 'pharma', 'sugar', 'steel'],
    custom: 'Cut to size, slit to width, or laminated with fabric — from one sheet upward.',
  },
  {
    slug: 'rubber-bush',
    name: 'Rubber Bush / Coupling Bush',
    short: 'Rubber Bush',
    tagline: 'Silent block bushes, suspension and coupling bushes',
    summary:
      'Moulded rubber bushes with and without metal sleeves for suspension, pivots, linkages, engine mounts and pin-bush couplings. Rubber-to-metal bonded on request.',
    range: 'ID 4 – 120 mm · length up to 300 mm',
    sizeFormat: 'ID × OD × L (bore × outside diameter × length)',
    specs: [
      { label: 'Size range', value: 'ID 4 – 120 mm; OD up to 200 mm; length up to 300 mm' },
      { label: 'Types', value: 'Plain, flanged, metal-sleeved, bonded' },
      { label: 'Hardness', value: '50 – 85 Shore A' },
      { label: 'Materials', value: 'NR, NBR, PU, Neoprene, EPDM' },
      { label: 'Duty', value: 'Static and dynamic loads (application dependent)' },
      { label: 'Finish', value: 'Moulded; flash trimmed' },
    ],
    materials: [MAT.nr, MAT.nbr, MAT.pu, MAT.neoprene, MAT.epdm],
    sizes: bushSizes.map(([id, od, l]) => LN(id, od, l, ['NR', 'NBR', 'PU', 'Neoprene'], 'Plain bush')),
    applications: [
      'Suspension and linkage pivots',
      'Engine and gearbox mounts',
      'Pin-bush couplings',
      'Conveyor idlers and rollers',
      'Vibration isolation',
    ],
    industries: ['earthmoving', 'sugar', 'auto', 'steel'],
    custom: 'Bushes with metal sleeves, flanges or bonding — made from your sample or drawing.',
  },
  {
    slug: 'rubber-coupling',
    name: 'Rubber Coupling',
    short: 'Rubber Coupling',
    tagline: 'Jaw coupling spiders and pin-bush elements',
    summary:
      'Elastomeric coupling elements — jaw coupling spiders and pin-bush coupling bushes — that absorb shock, vibration and misalignment between shafts.',
    range: 'Spider OD 40 – 250 mm · bush ID 6 – 40 mm',
    sizeFormat: 'Spider: Ø OD × thickness · Bush: ID × OD × L',
    specs: [
      { label: 'Types', value: 'Jaw coupling spider, pin-bush rubber bush, custom elements' },
      { label: 'Size range', value: 'Spider OD 40 – 250 mm; bushes ID 6 – 40 mm' },
      { label: 'Hardness', value: '80 – 95 Shore A' },
      { label: 'Materials', value: 'NBR, PU, NR, EPDM; Viton on request' },
      { label: 'Temperature', value: '−30 °C to +120 °C' },
      { label: 'Function', value: 'Shock absorption, vibration damping, misalignment' },
    ],
    materials: [MAT.nbr, MAT.pu, MAT.nr, MAT.epdm, MAT.viton],
    sizes: [
      ...jawSpiders.map(([od, t]) => FL(null, od, t, ['NBR', 'PU', 'NR'], 'Jaw coupling spider')),
      ...pinBushSizes.map(([id, od, l]) => LN(id, od, l, ['NR', 'NBR', 'PU'], 'Pin-bush coupling bush')),
    ],
    applications: [
      'Pump and motor drives',
      'Compressors and blowers',
      'Conveyors and material handling',
      'Machine tools and gearboxes',
      'Sugar mill cane carriers',
    ],
    industries: ['pumps', 'sugar', 'steel', 'auto'],
    custom: 'Spiders and bushes made to your hub dimensions or from a worn sample.',
  },
  {
    slug: 'anti-vibration-pad',
    name: 'Anti Vibration Pad / Mountings',
    short: 'Anti Vibration Pad',
    tagline: 'Pads, machine mounts and buffers',
    summary:
      'Anti vibration pads, ribbed pads, stud-type machine mounts, cylindrical mounts and rubber buffers for compressors, generators, pumps, HVAC equipment and presses.',
    range: 'Pads 100 – 400 mm · mounts M8 – M16',
    sizeFormat: 'Pad: thickness × width × length · Mount: thread × height',
    specs: [
      { label: 'Types', value: 'Ribbed pad, plain pad, stud mount, cylindrical mount, buffer, sandwich mount' },
      { label: 'Load range', value: 'About 20 – 2000 kg per mount (illustrative)' },
      { label: 'Hardness', value: '40 – 80 Shore A' },
      { label: 'Materials', value: 'NR, Neoprene, EPDM, NBR, PU' },
      { label: 'Metal inserts', value: 'Plated MS or SS 304 studs and plates' },
      { label: 'Temperature', value: '−30 °C to +110 °C' },
    ],
    materials: [MAT.nr, MAT.neoprene, MAT.epdm, MAT.nbr, MAT.pu],
    sizes: [
      ...([[10, 100, 100], [10, 150, 150], [12, 200, 200], [15, 300, 300], [20, 300, 300], [25, 400, 400]] as [number, number, number][]).map(
        ([t, w, l]) => SH(t, w, l, ['NR', 'Neoprene', 'EPDM'], 'Ribbed pad'),
      ),
      ...([[40, 30], [50, 40], [60, 50], [75, 60], [100, 80], [150, 100]] as [number, number][]).map(
        ([od, l]) => PL(od, l, ['NR', 'NBR', 'Neoprene'], 'Cylindrical mount'),
      ),
      FR('Stud mount M8 × 30', ['NR', 'NBR'], 'Male thread mount'),
      FR('Stud mount M10 × 40', ['NR', 'NBR'], 'Male thread mount'),
      FR('Stud mount M12 × 50', ['NR', 'NBR'], 'Male thread mount'),
      FR('Stud mount M16 × 60', ['NR', 'NBR'], 'Male thread mount'),
    ],
    applications: [
      'Compressors, generators and pumps',
      'HVAC units and chillers',
      'Presses and machine tools',
      'Engine and cab mounts',
      'Electrical panels and enclosures',
    ],
    industries: ['earthmoving', 'pumps', 'dairy', 'sugar', 'steel', 'auto'],
    custom: 'Mounts with your thread size, plate pattern or load requirement.',
  },
  {
    slug: 'ptfe-parts',
    name: 'PTFE Parts',
    short: 'PTFE Parts',
    tagline: 'PTFE rings, bushes, rods, bellows and lip seals',
    summary:
      'Machined and moulded PTFE (Teflon) components — rings, bushes, guide rings, rods, bellows, lip seals and custom parts — in virgin, glass-filled, carbon-filled and bronze-filled grades.',
    range: 'ID 3 – 600 mm · −200 °C to +260 °C',
    sizeFormat: 'Ring: ID × OD × T · Bush: ID × OD × L',
    specs: [
      { label: 'Grades', value: 'Virgin, 15 % glass filled, 25 % carbon filled, bronze filled' },
      { label: 'Temperature', value: '−200 °C to +260 °C' },
      { label: 'Size range', value: 'ID 3 – 600 mm' },
      { label: 'Manufacturing', value: 'Moulded, extruded and CNC machined' },
      { label: 'Chemical resistance', value: 'Almost universal; not affected by most solvents' },
      { label: 'Supply', value: 'One-off prototypes to production batches' },
    ],
    materials: [MAT.ptfe],
    sizes: [
      ...([[10, 14, 15], [12, 16, 20], [15, 20, 25], [20, 26, 30], [25, 32, 40], [30, 38, 50], [40, 50, 60], [50, 62, 80]] as [number, number, number][]).map(
        ([id, od, l]) => LN(id, od, l, ['PTFE'], 'PTFE bush'),
      ),
      ...([[20, 30, 2], [25, 35, 2], [30, 42, 2], [40, 52, 2], [50, 62, 3], [60, 75, 3], [80, 95, 3], [100, 120, 3]] as [number, number, number][]).map(
        ([id, od, t]) => FL(id, od, t, ['PTFE'], 'PTFE ring'),
      ),
      ...([[25, 40, 7], [35, 52, 7], [45, 62, 8], [60, 80, 10]] as [number, number, number][]).map(
        ([id, od, w]) => OS(id, od, w, ['PTFE'], 'PTFE lip seal'),
      ),
      ...[10, 12, 16, 20, 25, 30, 40, 50].map((d) => FR(`PTFE rod Ø ${d} × 300`, ['PTFE'], 'Virgin / filled rod')),
      FR('PTFE bellows ID 50 × L 200', ['PTFE'], 'For valves and pumps'),
    ],
    applications: [
      'Chemical and pharma equipment',
      'Guide rings and wear rings in cylinders',
      'Valve seats and bellows',
      'Bearings and bushes for corrosive media',
      'Food-grade and sterile lines',
    ],
    industries: ['pharma', 'dairy', 'pumps', 'steel'],
    custom: 'CNC-machined PTFE parts from your drawing — virgin or filled grades.',
  },
  {
    slug: 'tyre-coupling',
    name: 'Tyre Coupling',
    short: 'Tyre Coupling',
    tagline: 'Flexible tyre coupling elements',
    summary:
      'Rubber tyre coupling elements (F-type) for high-torque, shock-absorbing shaft connections in pumps, fans, compressors, crushers and conveyors.',
    range: 'F40 – F250 · tyre OD 100 – 625 mm',
    sizeFormat: 'Ø tyre OD × width (coupling size F40 … F250)',
    specs: [
      { label: 'Sizes', value: 'F40 to F250 tyre elements with clamping ring' },
      { label: 'Bore range', value: 'About 10 – 250 mm (hub dependent)' },
      { label: 'Materials', value: 'NR, NBR, Neoprene, EPDM; Viton on request' },
      { label: 'Misalignment', value: 'Angular up to about 4°; parallel up to 4 mm (illustrative)' },
      { label: 'Temperature', value: '−30 °C to +100 °C' },
      { label: 'Supply', value: 'Tyre element only, or with hubs and clamping rings' },
    ],
    materials: [MAT.nr, MAT.nbr, MAT.neoprene, MAT.epdm, MAT.viton],
    sizes: tyreCouplings.map(([code, od, w]) =>
      FL(null, od, w, ['NR', 'NBR', 'Neoprene'], `${code} tyre element`),
    ),
    applications: [
      'Pumps, fans and compressors',
      'Crushers, mills and conveyors',
      'Steel plant drives',
      'Sugar mill drives',
      'Marine and power plant auxiliaries',
    ],
    industries: ['pumps', 'sugar', 'steel'],
    custom: 'Tyre elements in special compounds and sizes for reversing or shock loads.',
  },
  {
    slug: 'star-coupling',
    name: 'Star Coupling',
    short: 'Star Coupling',
    tagline: 'Star (jaw) coupling elastomer spiders',
    summary:
      'Star coupling spiders — precision-moulded elastomer inserts with high damping and wear resistance for servo, pump, gearbox and compressor drives.',
    range: 'Spider OD 24 – 290 mm · thickness 12 – 90 mm',
    sizeFormat: 'Ø spider OD × thickness (coupling size)',
    specs: [
      { label: 'Hardness options', value: 'About 92 Shore A, 98 Shore A and 64 Shore A (illustrative)' },
      { label: 'Size range', value: 'Spider OD 24 – 290 mm; thickness 12 – 90 mm' },
      { label: 'Materials', value: 'PU, NBR, NR; polyester elastomer on request' },
      { label: 'Temperature', value: '−30 °C to +100 °C' },
      { label: 'Properties', value: 'Damping, wear resistance, backlash-free torque transfer' },
      { label: 'Supply', value: 'Spiders for standard jaw couplings' },
    ],
    materials: [MAT.pu, MAT.nbr, MAT.nr],
    sizes: starCouplings.map(([code, od, t]) =>
      FL(null, od, t, ['PU', 'NBR', 'NR'], `Size ${code} spider`),
    ),
    applications: [
      'Servo and stepper drives',
      'Pumps, compressors and blowers',
      'Gearboxes and conveyors',
      'Dairy and food processing lines',
      'Machine tools',
    ],
    industries: ['dairy', 'pumps', 'sugar', 'auto'],
    custom: 'Spiders made to your hub profile, hardness and colour.',
  },
  {
    slug: 'rubber-cord',
    name: 'Rubber Cord',
    short: 'Rubber Cord',
    tagline: 'Round, square and rectangular rubber cords',
    summary:
      'Extruded rubber cords in round, square, rectangular and custom profiles for door seals, gland packing, vibration damping and fabrication into rings and gaskets.',
    range: 'Ø 1.5 – 50 mm (round) · coils of 25 / 50 / 100 m',
    sizeFormat: 'Ø cord diameter (mm)',
    specs: [
      { label: 'Profiles', value: 'Round, square, rectangular, D, P and custom' },
      { label: 'Size range', value: 'Ø 1.5 – 50 mm round; custom sections on request' },
      { label: 'Supply', value: 'Coils of 25 / 50 / 100 m; cut lengths' },
      { label: 'Materials', value: 'NR, NBR, EPDM, Silicone, Viton, Neoprene' },
      { label: 'Temperature', value: '−50 °C to +200 °C (material dependent)' },
      { label: 'Use', value: 'Direct sealing or fabrication into rings and gaskets' },
    ],
    materials: [MAT.nr, MAT.nbr, MAT.epdm, MAT.silicone, MAT.viton, MAT.neoprene],
    sizes: [
      ...cordSizes.map((cs) => CD(cs, ['NR', 'NBR', 'EPDM', 'Silicone', 'Viton'], 'Round cord')),
      FR('Square 10 × 10', ['EPDM', 'NBR', 'Silicone'], 'Square cord'),
      FR('Rectangular 12 × 8', ['EPDM', 'NBR', 'Silicone'], 'Rectangular cord'),
      FR('D-profile 15 × 10', ['EPDM', 'Neoprene'], 'Door seal profile'),
    ],
    applications: [
      'Door and enclosure seals',
      'Gland packing and valve seats',
      'Vibration damping and bumpers',
      'Fabrication into O rings and gaskets',
      'Automotive weather strips',
    ],
    industries: ['auto', 'dairy', 'pharma', 'steel'],
    custom: 'Custom profiles extruded from your drawing or sample.',
  },
  {
    slug: 'self-adhesive-strip',
    name: 'Self Adhesive Strip',
    short: 'Self Adhesive Strip',
    tagline: 'EPDM, PU and neoprene foam tapes',
    summary:
      'Self-adhesive foam and solid rubber strips with acrylic adhesive — single or double sided — for sealing, cushioning, glazing, HVAC and enclosure doors.',
    range: '1.5 – 25 mm thick · 5 – 100 mm wide',
    sizeFormat: 'Thickness × width × roll length (m)',
    specs: [
      { label: 'Types', value: 'EPDM foam, PU foam, Neoprene foam, solid EPDM, silicone sponge' },
      { label: 'Thickness', value: '1.5 – 25 mm' },
      { label: 'Width', value: '5 – 100 mm (slit to size)' },
      { label: 'Adhesive', value: 'Acrylic, hot melt; 3M-grade on request' },
      { label: 'Roll length', value: '10 m standard; custom lengths on request' },
      { label: 'Sides', value: 'Single sided or double sided' },
    ],
    materials: [MAT.epdm, MAT.pu, MAT.neoprene, MAT.silicone],
    sizes: [
      ...stripSizes.map(([t, w]) =>
        SH(t, w, 10, ['EPDM', 'PU', 'Neoprene'], 'Roll, 10 m', ' m'),
      ),
    ],
    applications: [
      'Electrical panel and enclosure doors',
      'HVAC ducts and air-conditioning units',
      'Clean-room and cold-room doors',
      'Glazing and window sealing',
      'Cushioning and vibration damping',
    ],
    industries: ['pharma', 'dairy', 'auto', 'steel'],
    custom: 'Slit to your width, with the adhesive and liner you need.',
  },
  {
    slug: 'hose-pipe',
    name: 'Hose Pipe',
    short: 'Hose Pipe',
    tagline: 'Rubber hoses for air, water, oil, steam and chemicals',
    summary:
      'Rubber hose pipes — air, water, oil, steam, chemical, food-grade, hydraulic and suction hoses — with textile or wire reinforcement, supplied plain or with end fittings.',
    range: 'ID 6 – 150 mm · 10 – 400 bar (type dependent)',
    sizeFormat: 'ID × OD (bore × outside diameter)',
    specs: [
      { label: 'Types', value: 'Air / water, oil, steam, chemical, food-grade, hydraulic, suction' },
      { label: 'Size range', value: 'ID 6 – 150 mm' },
      { label: 'Working pressure', value: 'About 10 – 400 bar (type dependent, illustrative)' },
      { label: 'Reinforcement', value: 'Textile yarn, steel wire braid, helix wire' },
      { label: 'Temperature', value: '−40 °C to +200 °C (type dependent)' },
      { label: 'Ends', value: 'Plain, or with MS / SS nipples, flanges or clamps' },
    ],
    materials: [MAT.nr, MAT.nbr, MAT.epdm, MAT.hypalon, MAT.food],
    sizes: hoseSizes.map(([id, od]) =>
      HS(id, od, ['NR', 'NBR', 'EPDM'], 'Air / water / oil hose; other types on request'),
    ),
    applications: [
      'Air, water and coolant lines',
      'Hydraulic and oil transfer',
      'Steam and hot water service',
      'Chemical and food transfer',
      'Suction and discharge in pumps and tanks',
    ],
    industries: ['pumps', 'dairy', 'sugar', 'steel', 'earthmoving'],
    custom: 'Hoses cut to length with the fittings and clamps you specify.',
  },
  {
    slug: 'tubes-rubber-sleeve',
    name: 'Tubes / Rubber Sleeve',
    short: 'Tubes / Sleeve',
    tagline: 'Rubber tubes, sleeves and roller coverings',
    summary:
      'Extruded and moulded rubber tubes and sleeves for cable protection, roller covering, laboratory and medical use, pneumatic lines and dust covers.',
    range: 'ID 3 – 150 mm · wall 1 – 12 mm',
    sizeFormat: 'ID × OD × L (bore × outside diameter × length)',
    specs: [
      { label: 'Size range', value: 'ID 3 – 150 mm; wall thickness 1 – 12 mm' },
      { label: 'Length', value: '100 mm standard; up to 2 m on request' },
      { label: 'Materials', value: 'NR, NBR, EPDM, Silicone, Neoprene, food-grade' },
      { label: 'Types', value: 'Plain, ribbed, braided, fabric reinforced' },
      { label: 'Hardness', value: '40 – 80 Shore A' },
      { label: 'Finish', value: 'Cut square; ground finish for rollers on request' },
    ],
    materials: [MAT.nr, MAT.nbr, MAT.epdm, MAT.silicone, MAT.neoprene, MAT.food],
    sizes: tubeSizes.map(([id, od, l]) =>
      LN(id, od, l, ['NR', 'NBR', 'EPDM', 'Silicone', 'Neoprene'], 'Tube / sleeve'),
    ),
    applications: [
      'Cable and hose protection',
      'Roller and drum covering',
      'Pneumatic and vacuum lines',
      'Laboratory, medical and food use',
      'Dust covers and spacers',
    ],
    industries: ['dairy', 'pharma', 'auto', 'steel', 'pumps'],
    custom: 'Tubes and sleeves in your ID, wall thickness and length.',
  },
  {
    slug: 'mechanical-seal',
    name: 'Mechanical Seal',
    short: 'Mechanical Seal',
    tagline: 'Single spring, multi spring and cartridge seals',
    summary:
      'Mechanical seals for pumps, agitators and mixers — single spring, multi spring, rubber bellows, PTFE bellows and cartridge types with carbon, ceramic, silicon carbide and tungsten carbide faces.',
    range: 'Shaft Ø 12 – 120 mm',
    sizeFormat: 'Shaft diameter (mm)',
    specs: [
      { label: 'Types', value: 'Single spring, multi spring, rubber bellows, PTFE bellows, cartridge' },
      { label: 'Shaft size', value: 'Ø 12 – 120 mm' },
      { label: 'Face materials', value: 'Carbon, ceramic, silicon carbide, tungsten carbide' },
      { label: 'Elastomer', value: 'NBR, EPDM, Viton' },
      { label: 'Metal parts', value: 'SS 304 / SS 316' },
      { label: 'Temperature', value: '−20 °C to +180 °C (face and elastomer dependent)' },
    ],
    materials: [MAT.nbr, MAT.epdm, MAT.viton, MAT.ptfe],
    sizes: mechSealShafts.map((s) =>
      MS(s, ['NBR', 'EPDM', 'Viton'], 'Single spring; other types on request'),
    ),
    applications: [
      'Centrifugal and process pumps',
      'Agitators, mixers and reactors',
      'Dosing and vacuum pumps',
      'Dairy, food and pharma lines',
      'Cooling water and utility pumps',
    ],
    industries: ['pumps', 'dairy', 'pharma', 'sugar'],
    custom: 'Seals matched to your pump make, shaft size and fluid.',
  },
  {
    slug: 'metal-bonded-part',
    name: 'Metal Bonded Part',
    short: 'Metal Bonded Part',
    tagline: 'Rubber-to-metal bonded seals, buffers, mounts and rollers',
    summary:
      'Rubber-to-metal bonded parts — bonded seals, engine mounts, buffers, rubber-lined rollers and custom moulded inserts — chemically bonded for high shear and peel strength.',
    range: 'Bonded seals ID 6 – 100 mm · buffers Ø 25 – 200 mm',
    sizeFormat: 'Bonded seal: ID × OD × T · Buffer: Ø × height',
    specs: [
      { label: 'Bonding', value: 'Chemically bonded rubber to MS, SS, aluminium or brass' },
      { label: 'Size range', value: 'Bonded seals ID 6 – 100 mm; buffers up to Ø 200 mm' },
      { label: 'Materials', value: 'NBR, EPDM, NR, Neoprene, Silicone, Viton' },
      { label: 'Metal finish', value: 'Plated, phosphated or stainless' },
      { label: 'Checks', value: 'Visual, hardness and pull-off checks (illustrative)' },
      { label: 'Supply', value: 'Prototypes, small batches and repeat production' },
    ],
    materials: [MAT.nbr, MAT.epdm, MAT.nr, MAT.neoprene, MAT.silicone, MAT.viton],
    sizes: [
      ...bondedSeals.map(([id, od, t]) => FL(id, od, t, ['NBR', 'EPDM', 'Viton'], 'Bonded seal (metal + rubber)')),
      ...bufferSizes.map(([od, l]) => PL(od, l, ['NR', 'NBR', 'PU'], 'Rubber buffer with steel plate')),
      FR('Rubber lined roller Ø 100 × 600', ['NR', 'NBR', 'EPDM'], 'Roller covering'),
      FR('Engine mount M12 × 60', ['NR', 'NBR'], 'Bonded mount'),
    ],
    applications: [
      'Hydraulic and pneumatic fittings (bonded seals)',
      'Engine, gearbox and cab mounts',
      'Crane and conveyor buffers',
      'Rubber-lined rollers and drums',
      'Custom moulded inserts',
    ],
    industries: ['auto', 'earthmoving', 'steel', 'sugar'],
    custom: 'Bonded parts made from your drawing or sample — rubber on MS, SS or aluminium.',
  },
  {
    slug: 'expansion-bellows',
    name: 'Expansion Bellows',
    short: 'Expansion Bellows',
    tagline: 'Rubber expansion bellows for pipelines, pumps and ducts',
    summary:
      'Rubber expansion bellows with flanged or clamped ends for pipelines, pumps, chillers, ducts and exhausts — absorbing vibration, thermal movement and noise.',
    range: 'ID 25 – 600 mm · length 150 – 1000 mm',
    sizeFormat: 'ID × L (bore × installed length)',
    specs: [
      { label: 'Size range', value: 'ID 25 – 600 mm; length 150 – 1000 mm' },
      { label: 'Types', value: 'Single arch and double arch, with or without tie rods' },
      { label: 'Ends', value: 'Flanged (MS / SS) or clamped' },
      { label: 'Materials', value: 'EPDM, NBR, Neoprene, Hypalon, PTFE-lined' },
      { label: 'Pressure', value: 'Up to about 10 bar (illustrative)' },
      { label: 'Temperature', value: '−30 °C to +150 °C (material dependent)' },
    ],
    materials: [MAT.epdm, MAT.nbr, MAT.neoprene, MAT.hypalon, MAT.ptfe],
    sizes: expansionSizes.map(([id, l]) =>
      BL(id, l, ['EPDM', 'NBR', 'Neoprene'], 'Single arch, flanged'),
    ),
    applications: [
      'Pump suction and discharge lines',
      'Chiller and HVAC pipelines',
      'Steam and hot water lines',
      'Exhaust ducts and flue gas',
      'Vibration and noise isolation',
    ],
    industries: ['pumps', 'sugar', 'steel', 'pharma'],
    custom: 'Bellows built to your flange standard, length and movement.',
  },
  {
    slug: 'protection-bellows',
    name: 'Protection Bellows',
    short: 'Protection Bellows',
    tagline: 'Accordion covers for guides, screws and rods',
    summary:
      'Accordion-type protective bellows and way covers for machine tool guides, ball screws, hydraulic rods and precision instruments.',
    range: 'OD 20 – 400 mm · closed length 50 – 1000 mm',
    sizeFormat: 'OD × L (outside diameter × closed length)',
    specs: [
      { label: 'Types', value: 'Accordion, round, flat-folded, telescopic' },
      { label: 'Size range', value: 'OD 20 – 400 mm; closed length 50 – 1000 mm' },
      { label: 'Materials', value: 'Neoprene, PU-coated fabric, silicone-coated fabric, PVC' },
      { label: 'Construction', value: 'Stitched or vulcanised; with guide rings' },
      { label: 'Fittings', value: 'Flanges, Velcro or zip for easy removal' },
      { label: 'Use', value: 'Protection from dust, chips, coolant and scale' },
    ],
    materials: [MAT.neoprene, MAT.pu, MAT.silicone],
    sizes: protectionSizes.map(([od, l]) =>
      PL(od, l, ['Neoprene', 'PU-coated fabric', 'Silicone fabric'], 'Accordion cover, closed length'),
    ),
    applications: [
      'Machine tool guideways and ball screws',
      'Hydraulic press rods',
      'Rolling mill guides',
      'Precision instruments and optics',
      'Robotics and automation',
    ],
    industries: ['steel', 'auto', 'earthmoving'],
    custom: 'Bellows made to your machine dimensions, stroke and environment.',
  },
  {
    slug: 'castor',
    name: 'Castor',
    short: 'Castor',
    tagline: 'Industrial castors and wheels for trolleys and machines',
    summary:
      'Industrial castors and wheels — swivel, fixed and brake types — with rubber, PU, nylon and cast iron wheels for trolleys, machines and material handling.',
    range: 'Wheel Ø 50 – 250 mm · 50 – 1200 kg per wheel',
    sizeFormat: 'Wheel Ø × wheel width × overall height',
    specs: [
      { label: 'Wheel diameter', value: '50 – 250 mm' },
      { label: 'Wheel materials', value: 'Black rubber, grey rubber, PU, nylon, cast iron' },
      { label: 'Types', value: 'Swivel, fixed, swivel with brake; plate or stem fitting' },
      { label: 'Load capacity', value: 'About 50 – 1200 kg per wheel (illustrative)' },
      { label: 'Fittings', value: 'MS or SS; plate or threaded stem' },
      { label: 'Bearings', value: 'Ball bearing or plain bearing' },
    ],
    materials: [MAT.nr, MAT.pu, MAT.nbr, MAT.neoprene],
    sizes: castorSizes.map(([od, w, l]) =>
      CT(od, w, l, ['NR', 'PU', 'NBR'], 'Swivel or fixed; plate or stem fitting'),
    ),
    applications: [
      'Material-handling trolleys',
      'Machine and equipment skids',
      'Dairy, food and pharma carts',
      'Warehouse and factory floors',
      'Mobile generators and compressors',
    ],
    industries: ['dairy', 'pharma', 'steel', 'auto'],
    custom: 'Castors with your plate pattern, stem size, wheel material and load.',
  },
  {
    slug: 'moulded-parts-fittings',
    name: 'Moulded Parts & Fittings',
    short: 'Moulded Parts',
    tagline: 'Custom moulded parts, circlips, grommets and pipe caps',
    summary:
      'Rubber parts moulded to your drawing or sample at Bhavna Polymers, plus the small fittings that go with them: circlips for shafts and bores, PVC grommets for panel holes, and blind caps for round and square pipes.',
    range: 'Grommets 3 – 30 mm · pipe caps 19 – 38 mm',
    sizeFormat: 'Nominal size, or your drawing / sample',
    specs: [
      { label: 'Custom parts', value: 'Developed from your drawing or sample' },
      { label: 'Circlips', value: 'External, internal and E-type, from 4 mm' },
      { label: 'PVC grommets', value: 'Open and closed types, 3 – 30 mm, packs of 100' },
      { label: 'Blind caps', value: '19, 25, 32 and 38 mm, for square and round pipes' },
    ],
    materials: [
      MAT.nbr,
      MAT.epdm,
      MAT.viton,
      MAT.silicone,
      MAT.pu,
      MAT.nr,
      MAT.neoprene,
      { name: 'PVC', range: 'On request', use: 'Grommets and pipe caps' },
      { name: 'Spring steel', range: 'On request', use: 'Circlips' },
    ],
    sizes: [
      ...[19, 25, 32, 38].map((d) => FR(`Blind cap ${d}`, ['Rubber', 'PVC'], 'Round or square pipe')),
      FR('Grommet 3 – 30', ['PVC'], 'Open or closed type'),
      FR('Circlip from 4', ['Spring steel'], 'External, internal or E-type'),
    ],
    applications: [
      'Machine builders and maintenance spares',
      'Control panels and cable entries',
      'Shaft and bearing retention',
      'Pipe and tube furniture and frames',
      'Import substitutes',
    ],
    industries: ['earthmoving', 'pumps', 'dairy', 'pharma', 'sugar', 'steel', 'auto'],
    custom: 'Any rubber part moulded from your drawing, sample or worn-out part.',
  },
];

export const getCategory = (slug: string): Category | undefined =>
  CATEGORIES.find((c) => c.slug === slug);

export const MATERIAL_LABEL: Record<string, string> = {
  NBR: 'Nitrile (NBR)',
  EPDM: 'EPDM',
  Viton: 'Viton (FKM)',
  Silicone: 'Silicone',
  PU: 'Polyurethane (PU)',
  NR: 'Natural Rubber',
  Neoprene: 'Neoprene',
  PTFE: 'PTFE',
  HNBR: 'HNBR',
  Butyl: 'Butyl',
  Hypalon: 'Hypalon',
  'Food-grade': 'Food-grade',
  'Fabric reinforced': 'Fabric reinforced',
};