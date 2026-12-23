export type IndustryKey =
  | 'earthmoving'
  | 'pumps'
  | 'dairy'
  | 'pharma'
  | 'sugar'
  | 'steel'
  | 'auto';

export interface IndustryPart {
  part: string;
  slug: string;
  sizes: string;
  materials: string;
}

export interface Industry {
  key: IndustryKey;
  name: string;
  short: string;
  image: string;
  headline: string;
  description: string;
  parts: IndustryPart[];
  why: string[];
}

export const INDUSTRIES: Industry[] = [
  {
    key: 'earthmoving',
    name: 'Earthmoving',
    short: 'Earthmoving',
    image: '/images/ind-earthmoving.jpg',
    headline: 'Seals and bushes that survive dust, mud and high-pressure hydraulics',
    description:
      'Excavators, loaders, backhoes, compactors, cranes and rock breakers run on hydraulic cylinders that work at 200–350 bar in abrasive site conditions. We supply the sealing parts that keep them running.',
    parts: [
      { part: 'Hydraulic cylinder U seals', slug: 'hydraulic-pneumatic-seal', sizes: 'ID 40 – 200 mm', materials: 'PU, NBR' },
      { part: 'Rod wipers for dust and mud', slug: 'hydraulic-pneumatic-seal', sizes: 'ID 30 – 160 mm', materials: 'PU, NBR' },
      { part: 'O rings for control valves and pumps', slug: 'o-ring', sizes: 'ID 10 – 120 × CS 2 – 5.3 mm', materials: 'NBR, Viton' },
      { part: 'Bucket pivot and linkage bushes', slug: 'rubber-bush', sizes: 'ID 20 – 60 mm', materials: 'NR, PU' },
      { part: 'Engine and gearbox oil seals', slug: 'oil-seal', sizes: 'ID 25 – 120 mm', materials: 'NBR, Viton, Silicone' },
      { part: 'Anti vibration mounts and pads', slug: 'anti-vibration-pad', sizes: 'Pads 100 – 400 mm; mounts M8 – M16', materials: 'NR, Neoprene' },
      { part: 'Rubber pads and liners for breakers', slug: 'rubber-sheet', sizes: '12 – 25 mm thick', materials: 'NR, PU' },
    ],
    why: [
      'PU seals that resist extrusion at high pressure',
      'Wipers and dust lips for abrasive, dusty sites',
      'Custom sizes made from your sample for imported machines',
    ],
  },
  {
    key: 'pumps',
    name: 'Pumps & Water',
    short: 'Pumps & Water',
    image: '/images/ind-pumps.jpg',
    headline: 'Mechanical seals, O rings and bellows for pumps and water treatment',
    description:
      'Centrifugal, mono-block, submersible, vacuum and dosing pumps — and the water treatment plants around them — depend on a handful of rubber parts that must not leak.',
    parts: [
      { part: 'Mechanical seals', slug: 'mechanical-seal', sizes: 'Shaft Ø 12 – 120 mm', materials: 'Carbon / SiC faces; NBR, EPDM, Viton' },
      { part: 'O rings for casings and flanges', slug: 'o-ring', sizes: 'ID 20 – 200 mm', materials: 'EPDM, NBR, Viton' },
      { part: 'Oil seals for bearing housings', slug: 'oil-seal', sizes: 'ID 20 – 80 mm', materials: 'NBR, Viton' },
      { part: 'Expansion bellows for pipelines', slug: 'expansion-bellows', sizes: 'ID 50 – 300 mm', materials: 'EPDM, NBR' },
      { part: 'Anti vibration pads under pump skids', slug: 'anti-vibration-pad', sizes: '100 – 400 mm', materials: 'NR, Neoprene' },
      { part: 'Dosing pump diaphragms', slug: 'diaphragm', sizes: 'OD 40 – 150 mm', materials: 'EPDM, PTFE-faced' },
      { part: 'Suction and discharge hoses', slug: 'hose-pipe', sizes: 'ID 25 – 150 mm', materials: 'NR, EPDM, food-grade' },
      { part: 'Rubber sheets for tank lining', slug: 'rubber-sheet', sizes: '3 – 12 mm thick', materials: 'EPDM, NR' },
    ],
    why: [
      'EPDM and food-grade compounds for water service',
      'Bellows and pads that cut vibration and noise',
      'Sizes matched to standard pump shaft and flange dimensions',
    ],
  },
  {
    key: 'dairy',
    name: 'Dairy & Food',
    short: 'Dairy & Food',
    image: '/images/ind-dairy.jpg',
    headline: 'Food-grade rubber for dairy, beverage and food processing lines',
    description:
      'Dairy plants, food processors, beverage bottlers and packaging lines need rubber that can handle milk, oil, sugar, CIP chemicals and hot washdown — without odour or taste.',
    parts: [
      { part: 'Food-grade O rings', slug: 'o-ring', sizes: 'ID 6 – 200 mm', materials: 'EPDM, Silicone (white / red)' },
      { part: 'Valve diaphragms', slug: 'diaphragm', sizes: 'OD 40 – 200 mm', materials: 'EPDM, PTFE-faced' },
      { part: 'Heat exchanger and flange gaskets', slug: 'gasket', sizes: 'ID 22 – 406 mm', materials: 'EPDM, Silicone, PTFE' },
      { part: 'Star coupling spiders for drives', slug: 'star-coupling', sizes: 'OD 24 – 145 mm', materials: 'PU (food-grade)' },
      { part: 'Food-grade hoses', slug: 'hose-pipe', sizes: 'ID 12 – 100 mm', materials: 'EPDM, NR (food-grade)' },
      { part: 'Anti vibration pads', slug: 'anti-vibration-pad', sizes: '100 – 300 mm', materials: 'NR, EPDM' },
      { part: 'White food-grade rubber sheets', slug: 'rubber-sheet', sizes: '2 – 10 mm thick', materials: 'EPDM, NBR' },
      { part: 'Mechanical seals', slug: 'mechanical-seal', sizes: 'Shaft Ø 20 – 80 mm', materials: 'SiC / carbon faces; EPDM' },
    ],
    why: [
      'Food-grade compounds in white, red and translucent',
      'Parts that handle CIP / SIP washdown temperatures',
      'Colour-coded seals for easy inspection and changeover',
    ],
  },
  {
    key: 'pharma',
    name: 'Pharma',
    short: 'Pharma',
    image: '/images/ind-pharma.jpg',
    headline: 'PTFE and silicone parts for pharma machinery and utilities',
    description:
      'Formulation, API and clean-room equipment needs inert, easy-to-clean sealing — PTFE, silicone and PTFE-lined rubber parts that handle aggressive solvents and sterilisation.',
    parts: [
      { part: 'PTFE rings, bushes and bellows', slug: 'ptfe-parts', sizes: 'ID 6 – 200 mm', materials: 'Virgin / glass-filled PTFE' },
      { part: 'Silicone O rings and gaskets', slug: 'o-ring', sizes: 'ID 6 – 150 mm', materials: 'Silicone (FDA / USP grades)' },
      { part: 'Sterile valve diaphragms', slug: 'diaphragm', sizes: 'OD 40 – 150 mm', materials: 'PTFE-faced EPDM, Silicone' },
      { part: 'PTFE-lined expansion bellows', slug: 'expansion-bellows', sizes: 'ID 50 – 200 mm', materials: 'PTFE / EPDM' },
      { part: 'Mechanical seals', slug: 'mechanical-seal', sizes: 'Shaft Ø 20 – 100 mm', materials: 'SiC faces; EPDM, Viton' },
      { part: 'White rubber sheets', slug: 'rubber-sheet', sizes: '2 – 6 mm thick', materials: 'EPDM, Silicone' },
      { part: 'Self adhesive strips for clean-room doors', slug: 'self-adhesive-strip', sizes: '3 – 12 mm thick', materials: 'EPDM, PU foam' },
    ],
    why: [
      'PTFE and silicone for aggressive solvents and sterilisation',
      'Clean, burr-free parts with consistent dimensions',
      'Small batches and repeat orders from the same mould',
    ],
  },
  {
    key: 'sugar',
    name: 'Sugar',
    short: 'Sugar',
    image: '/images/ind-sugar.jpg',
    headline: 'Heavy-duty rubber for sugar mills, refineries and distilleries',
    description:
      'Sugar mills run continuously through the crushing season. Gearboxes, cane carriers, steam lines and couplings need rubber parts that handle heat, load and shock.',
    parts: [
      { part: 'Oil seals for mill gearboxes', slug: 'oil-seal', sizes: 'ID 60 – 300 mm', materials: 'NBR, Viton' },
      { part: 'Cane carrier coupling bushes', slug: 'rubber-bush', sizes: 'ID 16 – 50 mm', materials: 'NR, NBR' },
      { part: 'Tyre coupling elements', slug: 'tyre-coupling', sizes: 'F80 – F200', materials: 'NR, NBR, Neoprene' },
      { part: 'Star coupling spiders', slug: 'star-coupling', sizes: 'OD 60 – 200 mm', materials: 'PU, NBR' },
      { part: 'Expansion bellows for steam lines', slug: 'expansion-bellows', sizes: 'ID 50 – 300 mm', materials: 'EPDM' },
      { part: 'Steam and hot water hoses', slug: 'hose-pipe', sizes: 'ID 12 – 100 mm', materials: 'EPDM' },
      { part: 'Anti vibration pads', slug: 'anti-vibration-pad', sizes: '150 – 400 mm', materials: 'NR, Neoprene' },
      { part: 'Wear liner rubber sheets', slug: 'rubber-sheet', sizes: '10 – 25 mm thick', materials: 'NR' },
      { part: 'O rings for hot water and steam', slug: 'o-ring', sizes: 'ID 20 – 150 mm', materials: 'EPDM' },
    ],
    why: [
      'EPDM for steam and hot water, NR for shock and wear',
      'Coupling elements for heavy, reversing loads',
      'Ready stock of common sizes for season-critical breakdowns',
    ],
  },
  {
    key: 'steel',
    name: 'Steel',
    short: 'Steel',
    image: '/images/ind-steel.jpg',
    headline: 'Bellows, seals and buffers for rolling mills and foundries',
    description:
      'Rolling mills, furnaces, foundries and their material-handling systems expose rubber to heat, scale, oil and impact. We supply the protection and sealing parts that keep the line moving.',
    parts: [
      { part: 'Protection bellows for guides and screws', slug: 'protection-bellows', sizes: 'OD 50 – 300 mm', materials: 'Neoprene, PU-coated fabric' },
      { part: 'Expansion bellows for exhaust ducts', slug: 'expansion-bellows', sizes: 'ID 100 – 600 mm', materials: 'EPDM, Hypalon' },
      { part: 'Oil seals for gearboxes', slug: 'oil-seal', sizes: 'ID 80 – 300 mm', materials: 'NBR, Viton' },
      { part: 'Crane buffers and pads', slug: 'metal-bonded-part', sizes: 'Ø 50 – 150 mm', materials: 'NR, PU' },
      { part: 'Tyre coupling elements', slug: 'tyre-coupling', sizes: 'F140 – F250', materials: 'NR, NBR' },
      { part: 'Impact and wear liner sheets', slug: 'rubber-sheet', sizes: '10 – 25 mm thick', materials: 'NR' },
      { part: 'Cooling water hoses', slug: 'hose-pipe', sizes: 'ID 25 – 150 mm', materials: 'EPDM, NR' },
      { part: 'Metal bonded rollers and buffers', slug: 'metal-bonded-part', sizes: 'Custom to drawing', materials: 'NBR, NR, EPDM' },
    ],
    why: [
      'Bellows and covers that protect precision guides from scale',
      'Large oil seals for mill gearboxes',
      'Custom bonded parts made from your drawing or sample',
    ],
  },
  {
    key: 'auto',
    name: 'Automobile',
    short: 'Automobile',
    image: '/images/ind-auto.jpg',
    headline: 'O rings, oil seals and mounts for auto components and workshops',
    description:
      'Auto component manufacturers, Tier-2/3 suppliers, fleet maintenance and garages need small, accurate rubber parts — in standard sizes and in compounds that handle oil, fuel and heat.',
    parts: [
      { part: 'O rings — AS568 and metric', slug: 'o-ring', sizes: 'ID 6 – 120 mm', materials: 'NBR, Viton, Silicone, EPDM' },
      { part: 'Oil seals', slug: 'oil-seal', sizes: 'ID 12 – 120 mm', materials: 'NBR, Viton, PTFE lip' },
      { part: 'Rubber bushes and engine mounts', slug: 'rubber-bush', sizes: 'ID 8 – 60 mm', materials: 'NR, NBR, PU' },
      { part: 'Metal bonded parts', slug: 'metal-bonded-part', sizes: 'Custom to drawing', materials: 'NBR, NR, EPDM' },
      { part: 'Diaphragms', slug: 'diaphragm', sizes: 'OD 40 – 150 mm', materials: 'EPDM, NBR' },
      { part: 'Rubber cords and profiles', slug: 'rubber-cord', sizes: 'Ø 3 – 25 mm', materials: 'EPDM, NBR, Silicone' },
      { part: 'Gaskets', slug: 'gasket', sizes: 'ID 10 – 130 mm', materials: 'Silicone, EPDM, NBR' },
      { part: 'Anti vibration mounts', slug: 'anti-vibration-pad', sizes: 'M8 – M16 studs', materials: 'NR, NBR' },
    ],
    why: [
      'Standard AS568 and metric sizes in stock',
      'Viton and silicone for fuel, turbo and exhaust heat',
      'Small lots for workshops, repeat lots for production',
    ],
  },
];

export const industryByKey = (key: string): Industry | undefined =>
  INDUSTRIES.find((i) => i.key === key);