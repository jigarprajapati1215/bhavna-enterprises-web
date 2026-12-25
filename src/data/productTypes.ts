/** One product inside a category, for example "Viton O-Rings" inside "O Ring". */
export interface ProductType {
  /** Also the photo name: /images/types/<slug>.webp (5:4). */
  slug: string;
  name: string;
  text: string;
  specs: string[];
  materials: string[];
}

/** Every product, by category slug. The first one supplies the category's cover photo. */
const TYPES: Record<string, ProductType[]> = {
  'o-ring': [
    {
      slug: 'nbr-o-rings',
      name: 'NBR O-Rings',
      text: 'Nitrile O-rings in Indian and imported quality, the standard choice for oil and hydraulic service.',
      specs: ['ID 1 mm to 500 mm', 'Cross-section 1 mm to 10 mm', 'Indian & imported ranges'],
      materials: ['Nitrile'],
    },
    {
      slug: 'silicone-o-rings',
      name: 'Silicone O-Rings',
      text: 'Silicone O-rings for high and low temperatures, food, pharma and water-treatment duty.',
      specs: ['ID 1 mm to 500 mm', 'Cross-section 1 mm to 10 mm'],
      materials: ['Silicone'],
    },
    {
      slug: 'viton-o-rings',
      name: 'Viton O-Rings',
      text: 'Fluoroelastomer O-rings for heat, fuels and aggressive chemicals.',
      specs: ['ID 1 mm to 500 mm', 'Cross-section 1 mm to 10 mm'],
      materials: ['FKM (Viton)'],
    },
    {
      slug: 'x-rings-quad-rings',
      name: 'X-Rings (Quad Rings)',
      text: 'Four-lobe seals with lower friction and better stability than O-rings in dynamic service.',
      specs: ['AS568 standard sizes', 'NBR'],
      materials: ['Nitrile'],
    },
    {
      slug: 'o-ring-kits',
      name: 'O-Ring Kits',
      text: 'Ready maintenance boxes of the most-used sizes for workshops and plant stores.',
      specs: ['30 sizes, approx. 380–390 pcs per kit', 'AS568, Metric & JIS kits', '70 Shore hardness'],
      materials: ['Nitrile', 'FKM (Viton)'],
    },
  ],
  'oil-seal': [
    {
      slug: 'oil-seals',
      name: 'Oil Seals',
      text: 'Spring-loaded rotary lip seals that keep lubricant in and dirt out, in leading Indian brands.',
      specs: ['Neelkamal / Rajhans & Binbow ranges', 'Sizes by shaft × OD × width', 'Single & double lip'],
      materials: ['Nitrile', 'FKM (Viton)', 'Silicone'],
    },
    {
      slug: 'imported-viton-oil-seals',
      name: 'Imported Viton Oil Seals',
      text: 'High-temperature, chemical-resistant imported oil seals for critical rotating equipment.',
      specs: ['Sizes by OD, from 20 mm upward'],
      materials: ['FKM (Viton)'],
    },
    {
      slug: 'gearbox-oil-seals-metal-ground',
      name: 'Gearbox Oil Seals (Metal-Ground)',
      text: 'Metal-cased, ground oil seals made to fit industrial gearboxes, including Elecon units.',
      specs: ['Gearbox-specific sizes', 'Metal-ground OD for a press fit'],
      materials: ['Nitrile', 'FKM (Viton)'],
    },
    {
      slug: 'vacuum-pump-tube-well-seals',
      name: 'Vacuum Pump & Tube-Well Seals',
      text: 'Oil seals selected for vacuum pumps and submersible and tube-well pumps.',
      specs: ['e.g. 35×45×7, 70×90×10 and upward', 'Nitrile (Binbow) & silicone options'],
      materials: ['Nitrile', 'Silicone'],
    },
    {
      slug: 'hub-seals',
      name: 'Hub Seals',
      text: 'Heavy-section hub and wheel seals for axles, with quantity-slab pricing.',
      specs: ['e.g. 85×110×13/14.5 mm', 'Price slabs by MOQ'],
      materials: ['Nitrile'],
    },
  ],
  'hydraulic-pneumatic-seal': [
    {
      slug: 'rubber-u-seals',
      name: 'Rubber U-Seals',
      text: 'U-cup seals for piston and rod sealing in hydraulic and pneumatic cylinders.',
      specs: ['ID from 4 mm upward', 'NBR & PU; rubber U-seals in TS series'],
      materials: ['Nitrile', 'Polyurethane'],
    },
    {
      slug: 'chevron-packing-sets',
      name: 'Chevron Packing Sets',
      text: 'Multi-ring V-packing stacks for heavy-duty rams, presses and plungers.',
      specs: ['Indian sets from 10×20 mm', 'Imported sets from 10×27×20 mm', 'Full mould list available'],
      materials: ['Nitrile', 'FKM (Viton)'],
    },
    {
      slug: 'pu-v-seals-wipers',
      name: 'PU V-Seals & Wipers',
      text: 'Polyurethane V-seals and wipers for long life under abrasion and pressure.',
      specs: ['Large catalogue by housing size', 'Profile-wise wiper range'],
      materials: ['Polyurethane', 'Nitrile'],
    },
    {
      slug: 'rod-step-seals',
      name: 'Rod Step Seals',
      text: 'Low-friction step seals for hydraulic rods, in imported and Indian makes.',
      specs: ['Rod d (h9) from 4 mm upward', 'Imported & Indian'],
      materials: ['PTFE (Teflon)', 'Nitrile'],
    },
    {
      slug: 'rubber-wiper-seals',
      name: 'Rubber Wiper Seals',
      text: 'Scraper seals that keep dirt out of cylinders and protect the rod seals.',
      specs: ['G-series codes', 'NBR'],
      materials: ['Nitrile', 'Polyurethane'],
    },
    {
      slug: 'hydraulic-wear-guide-rings',
      name: 'Hydraulic Wear & Guide Rings',
      text: 'Wear and guide rings that keep pistons and rods centred in hydraulic cylinders and prevent metal-to-metal contact.',
      specs: ['PH-series codes by dimension'],
      materials: ['Phenolic resin'],
    },
    {
      slug: 'pneumatic-piston-seals',
      name: 'Pneumatic Piston Seals',
      text: 'Piston seals and short-stroke seals for pneumatic actuators and cylinders.',
      specs: ['e.g. 20×8×5.2 (A-801) upward', 'Compact piston seals'],
      materials: ['Nitrile', 'Polyurethane'],
    },
    {
      slug: 'cup-seals',
      name: 'Cup Seals',
      text: 'Moulded cup seals for pumps, pistons and plungers.',
      specs: ['Size-wise with material of construction'],
      materials: ['Nitrile', 'Polyurethane'],
    },
    {
      slug: 'bonded-dowty-seals',
      name: 'Bonded (Dowty) Seals',
      text: 'Metal washers with a bonded rubber ring for leak-free hydraulic port and fitting seals.',
      specs: ['BSP from 1/8" upward', 'Inch & metric sizes', 'NBR 90 blue'],
      materials: ['Nitrile', 'FKM (Viton)'],
    },
    {
      slug: 'ed-seals',
      name: 'ED Seals',
      text: 'Elastomer seals for threaded hydraulic port connections.',
      specs: ['ED08 upward', 'M10×1, G1/8 and larger'],
      materials: ['Nitrile', 'FKM (Viton)'],
    },
    {
      slug: 'blind-seals',
      name: 'Blind Seals',
      text: 'Closed-face sealing caps that blank off housings and bores.',
      specs: ['OD 25 mm to 100 mm', 'Thickness 6–10 mm'],
      materials: ['Nitrile'],
    },
  ],
  diaphragm: [
    {
      slug: 'rubber-diaphragms',
      name: 'Rubber Diaphragms',
      text: 'Flat and moulded diaphragms for valves, pumps, regulators and sound applications.',
      specs: ['Size-wise range'],
      materials: ['Natural', 'Neoprene', 'EPDM'],
    },
  ],
  gasket: [
    {
      slug: 'flanges',
      name: 'Flanges',
      text: 'Full-face rubber flange gaskets with bolt holes, cut to standard pipe flange sizes.',
      specs: ['1/2" and upward'],
      materials: ['Natural', 'Nitrile', 'EPDM', 'Neoprene'],
    },
    {
      slug: 'tc-gaskets',
      name: 'TC Gaskets',
      text: 'Tri-clover (TC) clamp gaskets for hygienic dairy, food and pharma pipelines.',
      specs: ['Standard TC ferrule sizes'],
      materials: ['PTFE (Teflon)', 'Silicone', 'Nitrile', 'EPDM'],
    },
    {
      slug: 'ready-cut-gaskets-asa-150',
      name: 'Ready-Cut Gaskets ASA 150#',
      text: 'Ready-cut flange gaskets to ASA 150# dimensions, ready to fit from stock.',
      specs: ['3/4" and upward'],
      materials: ['Natural', 'Nitrile', 'EPDM', 'PTFE (Teflon)'],
    },
    {
      slug: 'ms-ss-insert-ring-gaskets',
      name: 'MS / SS Insert Ring Gaskets',
      text: 'Gaskets with a mild-steel or stainless insert ring for higher pressure and better blow-out resistance.',
      specs: ['1/2" and upward'],
      materials: ['Nitrile', 'EPDM'],
    },
  ],
  'rubber-sheet': [
    {
      slug: 'rubber-sheets',
      name: 'Rubber Sheets',
      text: 'Industrial natural rubber sheet for cutting gaskets, lining and flooring.',
      specs: ['Standard roll 1200 mm × 10 mtr', 'Thickness 3 mm upward', 'Sold by weight'],
      materials: ['Natural', 'Nitrile', 'EPDM', 'Neoprene'],
    },
  ],
  'rubber-bush': [
    {
      slug: 'bunk-rubber',
      name: 'Bunk Rubber',
      text: 'Rubber bushes for pin-bush couplings, replaceable without moving the drive.',
      specs: ['Size by OD'],
      materials: ['Nitrile', 'Natural'],
    },
  ],
  'rubber-coupling': [
    {
      slug: 'rubber-couplings',
      name: 'Rubber Couplings',
      text: 'Flexible rubber coupling elements, including bonded-insert and pin-bush types, that absorb shock and vibration in drives.',
      specs: ['Bonded-insert & pin-bush types', 'Made to drawing'],
      materials: ['Natural', 'Nitrile', 'Neoprene'],
    },
    {
      slug: 'nylon-gear-couplings',
      name: 'Nylon Gear Couplings',
      text: 'Nylon sleeve gear couplings with optional metal gear hubs: quiet, lubrication-free and corrosion-proof.',
      specs: ['M19 to M65 (20T–54T)', 'Nylon sleeve or with metal gears'],
      materials: ['Nylon'],
    },
  ],
  'anti-vibration-pad': [
    {
      slug: 'anti-vibration-mountings',
      name: 'Anti-Vibration Mountings',
      text: 'Bonded rubber mounts that isolate generators, compressors and machines from vibration, noise and shock.',
      specs: ['Stud, plate & cup type', 'Load-rated to your machine'],
      materials: ['Natural', 'Neoprene', 'Nitrile'],
    },
    {
      slug: 'rubber-pads-anti-vibration',
      name: 'Rubber Pads (Anti-Vibration)',
      text: 'Rubber pads that isolate machines from vibration and noise.',
      specs: ['From 3×3×1 and upward', 'Packs of 100'],
      materials: ['Natural', 'Neoprene'],
    },
  ],
  'ptfe-parts': [
    {
      slug: 'ptfe-bushes',
      name: 'PTFE Bushes',
      text: 'Machined PTFE bushes for low-friction, chemical-resistant guiding and insulation.',
      specs: ['OD × ID from 12.5×6 mm to 108×76 mm'],
      materials: ['PTFE (Teflon)'],
    },
    {
      slug: 'ptfe-rods',
      name: 'PTFE Rods',
      text: 'Extruded PTFE rods for machining seals, valve seats and components.',
      specs: ['Diameter from 12.5 mm upward'],
      materials: ['PTFE (Teflon)'],
    },
    {
      slug: 'ptfe-sheets',
      name: 'PTFE Sheets',
      text: 'Moulded PTFE sheets for gaskets, liners and slide plates.',
      specs: ['Thickness from 1.5 mm upward', 'Multiple sheet sizes'],
      materials: ['PTFE (Teflon)'],
    },
    {
      slug: 'ptfe-skived-sheet',
      name: 'PTFE Skived Sheet',
      text: 'Thin skived PTFE film for insulation, release and lining.',
      specs: ['Thickness 0.1 mm upward', 'Widths 300, 450 & 600 mm'],
      materials: ['PTFE (Teflon)'],
    },
  ],
  'tyre-coupling': [
    {
      slug: 'hypron-tyre-couplings',
      name: 'Hypron Tyre Couplings',
      text: '"Hypron" tyre-type flexible cushion couplings and spare tyres that absorb shock and misalignment.',
      specs: ['Standard sizes A-1, A-1.5, A-2 and upward', 'Complete coupling or spare tyre'],
      materials: ['Natural', 'Neoprene'],
    },
  ],
  'star-coupling': [
    {
      slug: 'star-couplings-spiders',
      name: 'Star Couplings & Spiders',
      text: 'Jaw-coupling spiders that dampen vibration in pump and motor drives.',
      specs: ['HRC & CW series', 'Multiple hardness options'],
      materials: ['Polyurethane', 'Natural', 'Nitrile'],
    },
    {
      slug: 'gr-elastic-spiders',
      name: 'GR Elastic Spiders',
      text: 'Elastic spiders for GR-type shaft couplings.',
      specs: ['GR-14, GR-19, GR-24, GR-28 and upward'],
      materials: ['Polyurethane'],
    },
  ],
  'rubber-cord': [
    {
      slug: 'round-rubber-pu-cord',
      name: 'Round Rubber & PU Cord',
      text: 'Round O-ring cord for joining large seals on site.',
      specs: ['Cross-section from 1 mm upward'],
      materials: ['Nitrile', 'Silicone', 'FKM (Viton)', 'Polyurethane'],
    },
    {
      slug: 'square-rubber-cord',
      name: 'Square Rubber Cord',
      text: 'Square-section synthetic rubber cord, sold by the metre.',
      specs: ['3×3 mm, 4×4 mm and upward'],
      materials: ['Nitrile', 'Neoprene', 'EPDM'],
    },
    {
      slug: 'rubber-strips-extruded-profiles',
      name: 'Rubber Strips & Extruded Profiles',
      text: 'Extruded D, P, U, square and custom profiles made to your drawing, for doors, panels and enclosures.',
      specs: ['Standard & custom profiles', 'Cut to length or in coils'],
      materials: ['Natural', 'EPDM', 'Neoprene', 'Silicone'],
    },
  ],
  'self-adhesive-strip': [
    {
      slug: 'self-adhesive-gaskets',
      name: 'Self-Adhesive Gaskets',
      text: 'Rubber and sponge strip with adhesive backing for panels, doors and enclosures.',
      specs: ['Thickness 3, 5 & 6 mm', 'Widths from 10 mm'],
      materials: ['EPDM', 'Neoprene'],
    },
  ],
  'hose-pipe': [
    {
      slug: 'hose-pipes',
      name: 'Hose Pipes',
      text: 'Flexible hoses for water, air, oil and general industrial service.',
      specs: ['Range of bore sizes', 'Water, air & oil grades'],
      materials: ['Natural', 'Nitrile', 'EPDM', 'Neoprene'],
    },
  ],
  'tubes-rubber-sleeve': [
    {
      slug: 'rubber-tubes-sleeves',
      name: 'Rubber Tubes & Sleeves',
      text: 'Rubber tubing and protective sleeves for fluid transfer, roller covers and cable or bar protection.',
      specs: ['Size by ID × OD', 'Custom lengths'],
      materials: ['Natural', 'Nitrile', 'EPDM', 'Silicone'],
    },
    {
      slug: 'pu-tubes-coiled-tubes',
      name: 'PU Tubes & Coiled Tubes',
      text: 'Flexible polyurethane air tubing, straight or coiled, for pneumatic lines.',
      specs: ['OD 4 mm to 12 mm', 'Straight & coiled'],
      materials: ['Polyurethane'],
    },
  ],
  'mechanical-seal': [
    {
      slug: 'mechanical-seals',
      name: 'Mechanical Seals',
      text: 'Rotary seals for pumps and agitators in open, closed and bellow types.',
      specs: ['Shaft sizes from 8 mm upward', 'Open, close & bellow type'],
      materials: ['Nitrile', 'FKM (Viton)', 'EPDM'],
    },
  ],
  'metal-bonded-part': [
    {
      slug: 'metal-bonded-parts',
      name: 'Metal Bonded Parts',
      text: 'Rubber bonded to metal inserts for parts that need both strength and flexibility, such as mounts, rollers and bushes.',
      specs: ['Made to drawing or sample', 'Import substitutes developed'],
      materials: ['Natural', 'Nitrile', 'Neoprene', 'Polyurethane'],
    },
  ],
  'expansion-bellows': [
    {
      slug: 'expansion-bellows',
      name: 'Expansion Bellows',
      text: 'Flanged rubber expansion joints that absorb pipe movement, vibration and thermal expansion.',
      specs: ['1" to 10" NB', '150–200 mm length', 'With flanges; control units optional'],
      materials: ['EPDM', 'Neoprene', 'Natural', 'Nitrile'],
    },
  ],
  'protection-bellows': [
    {
      slug: 'protection-bellows',
      name: 'Protection Bellows',
      text: 'Moulded convoluted bellows that keep dust, swarf and fluid away from moving shafts, slides and screws.',
      specs: ['Round & square bellows', 'Made to stroke & size'],
      materials: ['Nitrile', 'Neoprene', 'Silicone'],
    },
  ],
  castor: [
    {
      slug: 'hod-castors',
      name: 'Hod Castors',
      text: 'Castor wheels for trolleys and equipment in fixed, swivel and braked versions.',
      specs: ['Load from 55 kg upward', 'Wheel sizes from 2"', 'Fixed, plate, thread & brake types'],
      materials: ['Polypropylene', 'Polyurethane', 'Natural'],
    },
  ],
  'moulded-parts-fittings': [
    {
      slug: 'custom-moulded-rubber-parts',
      name: 'Custom Moulded Rubber Parts',
      text: 'Any rubber part moulded to your drawing or sample on our hydraulic and automatic presses at Bhavna Polymers.',
      specs: ['Developed from drawing or sample', 'Complex items & import substitutes'],
      materials: ['Natural', 'Nitrile', 'EPDM', 'Neoprene', 'Silicone', 'FKM (Viton)', 'Polyurethane'],
    },
    {
      slug: 'circlips',
      name: 'Circlips',
      text: 'Retaining rings for shafts and bores.',
      specs: ['External, internal & E-type', 'From 4 mm'],
      materials: ['Spring steel'],
    },
    {
      slug: 'pvc-grommets',
      name: 'PVC Grommets',
      text: 'Open and closed grommets that protect cables and close panel holes.',
      specs: ['Open & close types', '3 mm to 30 mm', 'Packs of 100'],
      materials: ['PVC'],
    },
    {
      slug: 'blind-caps-for-pipes',
      name: 'Blind Caps for Pipes',
      text: 'Push-fit end caps for square and round pipes and tubes.',
      specs: ['19, 25, 32 & 38 mm'],
      materials: ['Rubber / PVC'],
    },
  ],
};

export const typesOf = (categorySlug: string): ProductType[] => TYPES[categorySlug] ?? [];

export const PRODUCT_COUNT = Object.values(TYPES).reduce((n, list) => n + list.length, 0);
