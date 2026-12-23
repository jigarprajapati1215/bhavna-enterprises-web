export type FluidKey = 'oil' | 'water' | 'steam' | 'fuel' | 'chemical' | 'food';

export interface Fluid {
  key: FluidKey;
  label: string;
  hint: string;
}

export const FLUIDS: Fluid[] = [
  { key: 'oil', label: 'Oil', hint: 'Hydraulic, mineral, gear and compressor oil' },
  { key: 'water', label: 'Water', hint: 'Cold / hot water, glycol, coolant' },
  { key: 'steam', label: 'Steam', hint: 'Steam lines, sterilisation, SIP' },
  { key: 'fuel', label: 'Fuel', hint: 'Petrol, diesel, kerosene, biofuels' },
  { key: 'chemical', label: 'Chemical', hint: 'Acids, alkalis, solvents, CIP' },
  { key: 'food', label: 'Food', hint: 'Milk, edible oil, beverages, food contact' },
];

export type MaterialKey = 'NBR' | 'EPDM' | 'Viton' | 'Silicone' | 'PU';

export interface MaterialInfo {
  key: MaterialKey;
  name: string;
  short: string;
  range: string;
  min: number;
  max: number;
  summary: string;
  ratings: Record<FluidKey | 'wear', 0 | 1 | 2 | 3>;
}

export const MATERIALS: Record<MaterialKey, MaterialInfo> = {
  NBR: {
    key: 'NBR',
    name: 'Nitrile (NBR)',
    short: 'NBR',
    range: '−40 °C to +120 °C',
    min: -40,
    max: 120,
    summary: 'The economical general-purpose oil rubber.',
    ratings: { oil: 3, water: 2, steam: 1, fuel: 2, chemical: 1, food: 2, wear: 2 },
  },
  EPDM: {
    key: 'EPDM',
    name: 'EPDM',
    short: 'EPDM',
    range: '−40 °C to +150 °C',
    min: -40,
    max: 150,
    summary: 'Water, steam and weather rubber; not for mineral oil.',
    ratings: { oil: 0, water: 3, steam: 3, fuel: 0, chemical: 2, food: 3, wear: 2 },
  },
  Viton: {
    key: 'Viton',
    name: 'Viton (FKM)',
    short: 'Viton',
    range: '−20 °C to +200 °C',
    min: -20,
    max: 200,
    summary: 'High-temperature oil, fuel and chemical rubber.',
    ratings: { oil: 3, water: 2, steam: 2, fuel: 3, chemical: 3, food: 1, wear: 2 },
  },
  Silicone: {
    key: 'Silicone',
    name: 'Silicone (VMQ)',
    short: 'Silicone',
    range: '−50 °C to +200 °C',
    min: -50,
    max: 200,
    summary: 'Wide temperature range, food and pharma grade.',
    ratings: { oil: 1, water: 3, steam: 3, fuel: 0, chemical: 1, food: 3, wear: 1 },
  },
  PU: {
    key: 'PU',
    name: 'Polyurethane (PU)',
    short: 'PU',
    range: '−30 °C to +80 °C',
    min: -30,
    max: 80,
    summary: 'Tough, abrasion-resistant rubber for high pressure.',
    ratings: { oil: 3, water: 2, steam: 0, fuel: 1, chemical: 1, food: 1, wear: 3 },
  },
};

export const MATERIAL_ORDER: MaterialKey[] = ['NBR', 'EPDM', 'Viton', 'Silicone', 'PU'];

export interface MaterialRec {
  key: MaterialKey;
  reason: string;
  caveat?: string;
  alternates: { key: MaterialKey; why: string }[];
}

export function recommendMaterial(
  fluid: FluidKey,
  minT: number,
  maxT: number,
  heavyWear: boolean,
): MaterialRec {
  const subZero = minT < -40;

  switch (fluid) {
    case 'oil': {
      if (maxT > 200)
        return {
          key: 'Silicone',
          reason:
            'Silicone keeps its elasticity up to about 250 °C, where every other rubber in this list hardens.',
          caveat:
            'Silicone swells in mineral oil — confirm the oil grade. Above 200 °C in oil, PTFE or FKM is usually safer.',
          alternates: [
            { key: 'Viton', why: 'Better oil resistance up to 200 °C' },
            { key: 'NBR', why: 'Only if the oil stays below 120 °C' },
          ],
        };
      if (maxT > 120)
        return {
          key: 'Viton',
          reason:
            'Viton (FKM) holds its sealing force in mineral and synthetic oil up to 200 °C, where NBR hardens and starts to leak.',
          alternates: [
            { key: 'NBR', why: 'Lower cost if the oil stays below 120 °C' },
            { key: 'Silicone', why: 'For sub-zero service below −40 °C' },
          ],
        };
      if (subZero)
        return {
          key: 'Silicone',
          reason:
            'Below −40 °C NBR stiffens; silicone stays flexible down to −50 °C and works with light oils and greases.',
          alternates: [
            { key: 'NBR', why: 'Better oil resistance above −40 °C' },
            { key: 'Viton', why: 'For aggressive oils up to 200 °C' },
          ],
        };
      if (heavyWear && maxT <= 90)
        return {
          key: 'PU',
          reason:
            'Polyurethane gives the best extrusion and abrasion resistance in high-pressure hydraulic oil service up to 80–90 °C.',
          alternates: [
            { key: 'NBR', why: 'If the temperature exceeds 90 °C' },
            { key: 'Viton', why: 'For hot oil above 120 °C' },
          ],
        };
      return {
        key: 'NBR',
        reason:
          'NBR (Nitrile) is the economical standard for mineral oil, hydraulic fluid and grease from −40 to +120 °C.',
        alternates: [
          { key: 'PU', why: 'High pressure and abrasion up to 80 °C' },
          { key: 'Viton', why: 'Above 120 °C or with synthetic oils' },
        ],
      };
    }
    case 'water': {
      if (maxT > 200)
        return {
          key: 'Silicone',
          reason:
            'Silicone is the only one of the five that stays stable in hot water above 200 °C (to about 250 °C).',
          caveat: 'Above 250 °C no standard elastomer is suitable — ask for PTFE or metal seals.',
          alternates: [
            { key: 'EPDM', why: 'Better strength if the water stays below 150 °C' },
            { key: 'Viton', why: 'When hot oil or chemicals are also present' },
          ],
        };
      if (maxT > 150)
        return {
          key: 'Silicone',
          reason:
            'Above 150 °C EPDM ages faster; silicone handles hot water and steam to 200 °C without swelling.',
          alternates: [
            { key: 'EPDM', why: 'Better mechanical strength below 150 °C' },
            { key: 'Viton', why: 'If oil or solvents are also present' },
          ],
        };
      if (heavyWear && maxT <= 80)
        return {
          key: 'PU',
          reason:
            'PU resists water-glycol hydraulic fluids and abrasion up to 80 °C — a good choice for water-based hydraulic systems.',
          alternates: [
            { key: 'EPDM', why: 'For hot water above 80 °C' },
            { key: 'NBR', why: 'If mineral oil is also present' },
          ],
        };
      return {
        key: 'EPDM',
        reason:
          'EPDM is the first choice for hot and cold water, glycol and weathering (−40 to +150 °C); it is not compatible with mineral oil.',
        alternates: [
          { key: 'Silicone', why: 'For temperatures above 150 °C' },
          { key: 'NBR', why: 'Only if oil is present — EPDM swells in oil' },
        ],
      };
    }
    case 'steam': {
      if (maxT > 200)
        return {
          key: 'Silicone',
          reason: 'Silicone survives steam to about 250 °C, beyond the limit of EPDM and NBR.',
          caveat: 'Above 250 °C use PTFE, graphite or metal seals — rubber cannot hold.',
          alternates: [
            { key: 'EPDM', why: 'Stronger and cheaper below 150 °C' },
            { key: 'Viton', why: 'If oil or chemicals are also present' },
          ],
        };
      if (maxT > 150)
        return {
          key: 'Silicone',
          reason:
            'Silicone resists steam up to about 200 °C, where EPDM (limit ≈ 150 °C) hardens and cracks.',
          alternates: [
            { key: 'EPDM', why: 'Better tear strength below 150 °C' },
            { key: 'Viton', why: 'For steam mixed with oil or solvents' },
          ],
        };
      return {
        key: 'EPDM',
        reason:
          'EPDM is the standard elastomer for steam and hot water up to 150 °C; a peroxide-cured grade lasts longer.',
        alternates: [
          { key: 'Silicone', why: 'Above 150 °C' },
          { key: 'Viton', why: 'If oil or chemicals are also present' },
        ],
      };
    }
    case 'fuel': {
      if (maxT > 200)
        return {
          key: 'Silicone',
          reason: 'Silicone is the only one of the five that survives above 200 °C.',
          caveat:
            'Silicone swells in hydrocarbons — confirm the fuel. PTFE or FKM is normally specified for hot fuel.',
          alternates: [
            { key: 'Viton', why: 'Best fuel resistance up to 200 °C' },
            { key: 'NBR', why: 'For diesel below 100 °C' },
          ],
        };
      if (maxT > 100)
        return {
          key: 'Viton',
          reason:
            'Viton (FKM) is the standard for petrol, diesel, aromatics and oxygenated fuels up to 200 °C.',
          alternates: [
            { key: 'NBR', why: 'Lower cost for diesel below 100 °C' },
            { key: 'Silicone', why: 'Only for sub-zero (−50 °C) fuel lines' },
          ],
        };
      return {
        key: 'NBR',
        reason:
          'NBR handles diesel, kerosene and mineral-based fuels up to about 100 °C at the lowest cost.',
        alternates: [
          { key: 'Viton', why: 'For petrol, blends and temperatures above 100 °C' },
          { key: 'PU', why: 'For abrasion in fuel-handling equipment' },
        ],
      };
    }
    case 'chemical': {
      if (maxT > 200)
        return {
          key: 'Silicone',
          reason: 'Silicone handles the temperature, but its chemical resistance is limited.',
          caveat:
            'Compatibility depends on the chemical and its concentration. Above 200 °C, PTFE is usually specified.',
          alternates: [
            { key: 'Viton', why: 'Broad chemical resistance up to 200 °C' },
            { key: 'EPDM', why: 'For polar chemicals below 150 °C' },
          ],
        };
      if (maxT > 150)
        return {
          key: 'Viton',
          reason:
            'Viton (FKM) resists aromatics, chlorinated solvents, concentrated acids and many aggressive chemicals up to 200 °C.',
          caveat: 'Always confirm with the actual chemical and concentration before moulding.',
          alternates: [
            { key: 'EPDM', why: 'For dilute acids, alkalis and glycols below 150 °C' },
            { key: 'Silicone', why: 'For sub-zero service' },
          ],
        };
      return {
        key: 'EPDM',
        reason:
          'EPDM resists dilute acids, alkalis, glycols, amines and many polar chemicals up to 150 °C; avoid hydrocarbons.',
        caveat: 'Always confirm with the actual chemical and concentration before moulding.',
        alternates: [
          { key: 'Viton', why: 'For solvents, aromatics and concentrated acids' },
          { key: 'Silicone', why: 'For food-contact and extreme temperatures' },
        ],
      };
    }
    case 'food': {
      if (maxT > 150)
        return {
          key: 'Silicone',
          reason:
            'Food-grade silicone is odourless and tasteless and handles oven, steam and sterilisation temperatures to 200–250 °C.',
          alternates: [
            { key: 'EPDM', why: 'Food-grade, for washdown and water-based foods below 150 °C' },
            { key: 'Viton', why: 'For oily or fatty products at high temperature' },
          ],
        };
      if (heavyWear && maxT <= 80)
        return {
          key: 'PU',
          reason:
            'Food-grade PU resists abrasion and edible oils in dairy and food-handling equipment at moderate temperature.',
          alternates: [
            { key: 'EPDM', why: 'For hot washdown and steam cleaning' },
            { key: 'Silicone', why: 'For oven and sterilisation temperatures' },
          ],
        };
      return {
        key: 'EPDM',
        reason:
          'Food-grade EPDM suits water-based foods, milk, CIP and SIP washdown up to 150 °C (FDA / IS 15653 grades on request).',
        alternates: [
          { key: 'NBR', why: 'Food-grade NBR for oily and fatty foods up to 120 °C' },
          { key: 'Silicone', why: 'Above 150 °C or for odour-sensitive products' },
        ],
      };
    }
  }
}