import { CATEGORIES, type Category, type DimKind, type SizeItem } from '../data/categories';

export type DimKey = 'id' | 'od' | 'cs' | 'w' | 't' | 'l';
export type DimSet = Partial<Record<DimKey, number>>;

export interface ParsedSize {
  raw: string;
  valid: boolean;
  numbers: number[];
  labelled: DimSet;
  candidates: DimSet[];
  slugs: string[];
  primary: DimSet;
}

export interface SizeMatch {
  category: Category;
  item: SizeItem;
  rank: 'exact' | 'close' | 'related';
  score: number;
  diffs: string[];
  partial: boolean;
}

const LABEL_MAP: Record<string, DimKey> = {
  id: 'id', inner: 'id', inside: 'id', bore: 'id', shaft: 'id', idia: 'id',
  od: 'od', outer: 'od', outside: 'od', odia: 'od',
  cs: 'cs', wire: 'cs', section: 'cs', cross: 'cs', cord: 'cs', dia: 'cs', d: 'cs',
  w: 'w', width: 'w', wid: 'w', height: 'w', h: 'w', ht: 'w',
  t: 't', thk: 't', thick: 't', thickness: 't', tk: 't',
  l: 'l', length: 'l', len: 'l', long: 'l', lg: 'l',
};

const DIM_LABEL: Record<DimKey, string> = {
  id: 'ID',
  od: 'OD',
  cs: 'CS',
  w: 'W',
  t: 'T',
  l: 'L',
};

const KEYWORD_MAP: [RegExp, string[]][] = [
  [/o[\s-]?rings?/, ['o-ring']],
  [/oil\s?seals?|oilseal/, ['oil-seal']],
  [/mech(anical)?\s?seals?/, ['mechanical-seal']],
  [/u[\s-]?(seal|cup)|wiper|rod seal|piston seal|hydraulic|pneumatic/, ['hydraulic-pneumatic-seal']],
  [/diaphragm/, ['diaphragm']],
  [/gasket|flange/, ['gasket']],
  [/sheet/, ['rubber-sheet']],
  [/bush|bushing/, ['rubber-bush', 'rubber-coupling']],
  [/tyre coupling/, ['tyre-coupling']],
  [/star coupling|spider/, ['star-coupling', 'rubber-coupling']],
  [/coupling/, ['rubber-coupling', 'tyre-coupling', 'star-coupling']],
  [/pad|mount|vibration|buffer/, ['anti-vibration-pad', 'metal-bonded-part']],
  [/ptfe|teflon/, ['ptfe-parts']],
  [/cord/, ['rubber-cord']],
  [/strip|tape|adhesive|foam/, ['self-adhesive-strip']],
  [/hose|pipe/, ['hose-pipe']],
  [/tube|sleeve/, ['tubes-rubber-sleeve']],
  [/metal bonded|bonded/, ['metal-bonded-part']],
  [/expansion/, ['expansion-bellows']],
  [/bellows|cover/, ['protection-bellows', 'expansion-bellows']],
  [/castor|caster|wheel/, ['castor']],
  [/seals?/, ['oil-seal', 'hydraulic-pneumatic-seal', 'mechanical-seal']],
];

const detectSlugs = (text: string): string[] => {
  const found: string[] = [];
  for (const [re, slugs] of KEYWORD_MAP) {
    if (re.test(text)) {
      for (const s of slugs) if (!found.includes(s)) found.push(s);
    }
  }
  return found;
};

const buildCandidates = (nums: number[], labelled: DimSet): DimSet[] => {
  const out: DimSet[] = [];
  const add = (d: DimSet) => {
    if (d.id !== undefined && d.od !== undefined && d.od <= d.id) return;
    const key = JSON.stringify(d);
    if (!out.some((o) => JSON.stringify(o) === key)) out.push(d);
  };
  const fill = (order: DimKey[]): DimSet => {
    const d: DimSet = { ...labelled };
    let i = 0;
    for (const k of order) {
      if (i >= nums.length) break;
      if (d[k] === undefined) d[k] = nums[i++];
    }
    return d;
  };

  const n = nums.length;
  if (n === 0) {
    add({ ...labelled });
    return out;
  }
  if (n === 1) {
    const [a] = nums;
    add(fill(['id', 'od', 'w', 'l']));
    if (labelled.id === undefined && labelled.od === undefined) {
      add({ cs: a });
      add({ od: a });
    }
    return out;
  }
  if (n === 2) {
    const [a, b] = nums;
    add(fill(['id', 'od', 'w']));
    add(fill(['id', 'l']));
    add(fill(['od', 'l']));
    if (a > b) {
      if (b <= 12) add(fill(['id', 'cs']));
      add(fill(['od', 't']));
    } else {
      // e.g. coupling sizes written as "75 x 90" (spider OD = 90)
      add({ ...labelled, od: labelled.od ?? b });
    }
    return out;
  }
  add(fill(['id', 'od', 'w', 'l']));
  add(fill(['od', 'w', 'l']));
  const sorted = [...nums].sort((x, y) => x - y);
  if (sorted.length >= 3 && sorted[0] <= 60 && sorted[1] >= 100) {
    add({
      ...labelled,
      t: labelled.t ?? sorted[0],
      w: labelled.w ?? sorted[1],
      l: labelled.l ?? sorted[2],
    });
  }
  return out;
};

export function parseSize(raw: string): ParsedSize {
  const text = raw.trim();
  const slugs = detectSlugs(text.toLowerCase());
  const labelled: DimSet = {};
  let rest = text;
  const re = /([a-zA-Z]+)\s*[:=]?\s*(\d+(?:\.\d+)?)|(\d+(?:\.\d+)?)\s*([a-zA-Z]+)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    const word = (m[1] ?? m[4] ?? '').toLowerCase();
    const num = parseFloat(m[2] ?? m[3] ?? '');
    const key = LABEL_MAP[word];
    if (key && Number.isFinite(num) && labelled[key] === undefined) {
      labelled[key] = num;
      rest = rest.replace(m[0], ' ');
    }
  }
  const numbers = (rest.match(/\d+(?:\.\d+)?/g) ?? [])
    .map(Number)
    .filter((n) => n > 0 && n < 100000);
  const candidates = buildCandidates(numbers, labelled);
  const valid = numbers.length > 0 || Object.keys(labelled).length > 0 || slugs.length > 0;
  return {
    raw: text,
    valid,
    numbers,
    labelled,
    candidates,
    slugs,
    primary: candidates[0] ?? labelled,
  };
}

export function describeDims(d: DimSet): string {
  const parts: string[] = [];
  (['id', 'od', 'cs', 'w', 't', 'l'] as DimKey[]).forEach((k) => {
    const v = d[k];
    if (v !== undefined) parts.push(`${DIM_LABEL[k]} ${v}`);
  });
  return parts.join(' × ');
}

const mapDims = (kind: DimKind, q: DimSet): DimSet => {
  switch (kind) {
    case 'oring':
      return {
        id: q.id,
        cs:
          q.cs ??
          (q.id !== undefined && q.od !== undefined
            ? Math.round(((q.od - q.id) / 2) * 100) / 100
            : undefined),
      };
    case 'seal':
      return { id: q.id, od: q.od, w: q.w ?? q.t };
    case 'flat':
      return { id: q.id, od: q.od, t: q.t ?? q.w };
    case 'linear':
      return { id: q.id, od: q.od, l: q.l ?? q.w };
    case 'hose':
      return { id: q.id, od: q.od, l: q.l };
    case 'sheet':
      return { t: q.t ?? q.id, w: q.w ?? q.od, l: q.l ?? q.w };
    case 'cord':
      return { cs: q.cs };
    case 'castor':
      return { od: q.od ?? q.id, w: q.w ?? q.t, l: q.l };
    default:
      return {};
  }
};

const tolerance = (k: DimKey, v: number): number => {
  switch (k) {
    case 'id':
    case 'od':
      return Math.max(0.6, v * 0.02);
    case 'cs':
      return 0.3;
    case 'w':
      return Math.max(0.5, v * 0.05);
    case 't':
      return 0.35;
    case 'l':
      return Math.max(1, v * 0.05);
  }
};

const KEYS: DimKey[] = ['id', 'od', 'cs', 'w', 't', 'l'];

interface Verdict {
  rank: 'exact' | 'close' | 'related';
  score: number;
  diffs: string[];
  partial: boolean;
}

const compare = (item: SizeItem, q: DimSet): Verdict | null => {
  if (item.kind === 'free') {
    const qn = KEYS.map((k) => q[k]).filter((v): v is number => v !== undefined);
    if (!qn.length) return null;
    const labelNums = (item.label.match(/\d+(?:\.\d+)?/g) ?? []).map(Number);
    if (!labelNums.length) return null;
    if (!qn.every((n) => labelNums.includes(n))) return null;
    if (labelNums.length === qn.length)
      return { rank: 'exact', score: 0, diffs: [], partial: false };
    return { rank: 'related', score: 30, diffs: [], partial: false };
  }

  const m = mapDims(item.kind, q);
  let compared = 0;
  let equal = 0;
  let within = 0;
  let totalDiff = 0;
  let itemDims = 0;
  const diffs: string[] = [];

  for (const k of KEYS) {
    const iv = item[k];
    if (iv === undefined) continue;
    itemDims++;
    const qv = m[k];
    if (qv === undefined) continue;
    compared++;
    const d = Math.abs(iv - qv);
    if (d < 0.005) equal++;
    else diffs.push(`${DIM_LABEL[k]} ${iv} (you entered ${qv})`);
    if (d <= tolerance(k, qv)) within++;
    totalDiff += d / Math.max(0.5, tolerance(k, qv));
  }
  const candDims = KEYS.filter((k) => q[k] !== undefined).length;
  if (compared === 0 || compared < candDims) return null;

  const full = compared === itemDims && compared === candDims;
  const minWithin = candDims >= 3 ? 2 : 1;

  if (equal === compared && full) return { rank: 'exact', score: 0, diffs: [], partial: false };
  if (within === compared && full)
    return { rank: 'close', score: totalDiff, diffs, partial: false };
  if (within < minWithin) return null;
  if (equal === compared)
    return {
      rank: 'related',
      score: 10 + (itemDims - compared) + (candDims - compared),
      diffs: [],
      partial: true,
    };
  if (equal >= 1) return { rank: 'related', score: 20 + totalDiff, diffs, partial: false };
  return null;
};

const RANK_ORDER = { exact: 0, close: 1, related: 2 } as const;

export function findMatches(
  parsed: ParsedSize,
  limit = 80,
): { results: SizeMatch[]; fallback: boolean } {
  if (!parsed.valid) return { results: [], fallback: false };

  const run = (cats: Category[]): SizeMatch[] => {
    const out: SizeMatch[] = [];
    for (const category of cats) {
      for (const item of category.sizes) {
        if (parsed.candidates.length === 0) {
          out.push({
            category,
            item,
            rank: 'related',
            score: 50,
            diffs: [],
            partial: true,
          });
          continue;
        }
        let best: Verdict | null = null;
        for (const cand of parsed.candidates) {
          const r = compare(item, cand);
          if (!r) continue;
          if (
            !best ||
            RANK_ORDER[r.rank] < RANK_ORDER[best.rank] ||
            (r.rank === best.rank && r.score < best.score)
          ) {
            best = r;
          }
        }
        if (best) out.push({ category, item, ...best });
      }
    }
    return out;
  };

  const pools = parsed.slugs.length
    ? CATEGORIES.filter((c) => parsed.slugs.includes(c.slug))
    : CATEGORIES;
  let results = run(pools);
  let fallback = false;
  if (!results.length && parsed.slugs.length) {
    results = run(CATEGORIES);
    fallback = true;
  }

  const seen = new Set<string>();
  results = results.filter((r) => {
    const key = `${r.category.slug}|${r.item.label}|${r.item.note ?? ''}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  results.sort(
    (a, b) =>
      RANK_ORDER[a.rank] - RANK_ORDER[b.rank] ||
      a.score - b.score ||
      a.category.name.localeCompare(b.category.name),
  );
  return { results: results.slice(0, limit), fallback };
}