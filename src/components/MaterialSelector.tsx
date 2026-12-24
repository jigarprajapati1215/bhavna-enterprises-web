import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Cloud,
  Droplet,
  Flame,
  FlaskConical,
  Fuel,
  MessageCircle,
  Milk,
  Thermometer,
  Waves,
} from 'lucide-react';
import {
  FLUIDS,
  MATERIALS,
  MATERIAL_ORDER,
  recommendMaterial,
  type FluidKey,
  type MaterialKey,
} from '../data/materials';
import { CATEGORIES } from '../data/categories';
import { waLink } from '../data/contact';

const FLUID_ICON: Record<FluidKey, typeof Droplet> = {
  oil: Droplet,
  water: Waves,
  steam: Cloud,
  fuel: Fuel,
  chemical: FlaskConical,
  food: Milk,
};

const PRESETS: [number, number][] = [
  [-20, 80],
  [-20, 120],
  [-40, 150],
  [-20, 200],
  [-50, 250],
];

const Dots = ({ value }: { value: number }) => (
  <span className="inline-flex items-center gap-1" aria-label={`${value} out of 3`}>
    {[1, 2, 3].map((i) => (
      <span
        key={i}
        className={`h-2 w-2 rounded-full ${i <= value ? 'bg-accent' : 'bg-slate-200'}`}
      />
    ))}
  </span>
);

export default function MaterialSelector() {
  const [fluid, setFluid] = useState<FluidKey>('oil');
  const [minT, setMinT] = useState(-20);
  const [maxT, setMaxT] = useState(100);
  const [wear, setWear] = useState(false);

  const rec = useMemo(() => recommendMaterial(fluid, minT, maxT, wear), [fluid, minT, maxT, wear]);
  const info = MATERIALS[rec.key];
  const fluidLabel = FLUIDS.find((f) => f.key === fluid)?.label ?? '';

  const usedIn = useMemo(
    () =>
      CATEGORIES.filter((c) => c.sizes.some((s) => s.materials.includes(rec.key)))
        .slice(0, 8),
    [rec.key],
  );

  const message = `Hello Bhavna Group, I need a rubber part for ${fluidLabel.toLowerCase()} service at ${minT} to ${maxT} °C${
    wear ? ' with high pressure / heavy wear' : ''
  }. Your material selector suggested ${info.name}. Please confirm the material and share a quote.`;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Inputs */}
        <div className="min-w-0 space-y-5 lg:col-span-6">
          <div>
            <h3 className="text-sm font-bold text-navy">1. Which fluid touches the rubber?</h3>
            <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-2">
              {FLUIDS.map((f) => {
                const Icon = FLUID_ICON[f.key];
                const active = f.key === fluid;
                return (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => setFluid(f.key)}
                    aria-pressed={active}
                    className={`flex items-start gap-2 rounded-xl border p-3 text-left transition ${
                      active
                        ? 'border-accent bg-blue-50 ring-1 ring-accent'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${active ? 'text-accent' : 'text-slate-400'}`} />
                    <span>
                      <span className="block text-sm font-bold text-navy">{f.label}</span>
                      <span className="block text-[11px] leading-snug text-slate-500">{f.hint}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="flex items-center gap-1.5 text-sm font-bold text-navy">
              <Thermometer className="h-4 w-4 text-accent" />
              2. Operating temperature range
            </h3>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="flex items-center justify-between text-xs font-medium text-slate-600">
                  Minimum
                  <span className="rounded bg-slate-100 px-1.5 py-0.5 font-bold text-navy">{minT} °C</span>
                </span>
                <input
                  type="range"
                  min={-60}
                  max={0}
                  step={10}
                  value={minT}
                  onChange={(e) => setMinT(Number(e.target.value))}
                  className="mt-2 w-full accent-[#2563EB]"
                />
              </label>
              <label className="block">
                <span className="flex items-center justify-between text-xs font-medium text-slate-600">
                  Maximum
                  <span className="rounded bg-slate-100 px-1.5 py-0.5 font-bold text-navy">{maxT} °C</span>
                </span>
                <input
                  type="range"
                  min={40}
                  max={300}
                  step={10}
                  value={maxT}
                  onChange={(e) => setMaxT(Number(e.target.value))}
                  className="mt-2 w-full accent-[#2563EB]"
                />
              </label>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {PRESETS.map(([lo, hi]) => (
                <button
                  key={`${lo}-${hi}`}
                  type="button"
                  onClick={() => {
                    setMinT(lo);
                    setMaxT(hi);
                  }}
                  className={`rounded-full px-2.5 py-1 pointer-coarse:px-3 pointer-coarse:py-2.5 text-xs font-semibold ring-1 transition ${
                    minT === lo && maxT === hi
                      ? 'bg-accent text-white ring-accent'
                      : 'bg-slate-50 text-slate-700 ring-slate-200 hover:bg-blue-50 hover:text-accent'
                  }`}
                >
                  {lo} to {hi} °C
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-navy">3. High pressure or heavy wear?</h3>
            <label className="mt-2 flex cursor-pointer items-start gap-2.5 rounded-xl border border-slate-200 p-3">
              <input
                type="checkbox"
                checked={wear}
                onChange={(e) => setWear(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#2563EB]"
              />
              <span className="text-sm text-slate-700">
                <span className="font-semibold text-navy">Yes — high pressure, abrasion or moving parts</span>
                <span className="block text-xs text-slate-500">
                  Hydraulic cylinders, pistons, wipers, rollers and sliding seals.
                </span>
              </span>
            </label>
          </div>
        </div>

        {/* Result */}
        <div className="min-w-0 lg:col-span-6">
          <div className="rounded-2xl bg-navy p-5 text-white">
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-300">
              Recommended material
            </p>
            <h3 className="mt-1 text-2xl sm:text-3xl font-extrabold">{info.name}</h3>
            <p className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold text-blue-100">
              <Flame className="h-3.5 w-3.5" />
              {info.range}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-200">{rec.reason}</p>
            {rec.caveat && (
              <p className="mt-2 rounded-lg bg-amber-400/15 px-3 py-2 text-xs leading-relaxed text-amber-200">
                {rec.caveat}
              </p>
            )}
            <a
              href={waLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-bold text-slate-900 hover:bg-[#20bd5a]"
            >
              <MessageCircle className="h-4 w-4" />
              Confirm {info.short} on WhatsApp
            </a>
          </div>

          <div className="mt-4">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Alternatives</p>
            <ul className="mt-2 space-y-2">
              {rec.alternates.map((a) => (
                <li key={a.key} className="flex items-start gap-2 rounded-xl border border-slate-200 p-3">
                  <span className="mt-0.5 rounded bg-slate-100 px-1.5 py-0.5 text-xs font-bold text-navy">
                    {MATERIALS[a.key].short}
                  </span>
                  <span className="text-sm text-slate-600">{a.why}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
              {info.short} is used in these categories
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {usedIn.map((c) => (
                <Link
                  key={c.slug}
                  to={`/products/${c.slug}`}
                  className="rounded-full bg-slate-100 px-2.5 py-1 pointer-coarse:px-3 pointer-coarse:py-2.5 text-xs font-semibold text-navy hover:bg-blue-50 hover:text-accent"
                >
                  {c.short}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Comparison */}
      <div className="mt-6 border-t border-slate-200 pt-5">
        <h3 className="text-sm font-bold text-navy">How the five rubbers compare</h3>
        <div className="mt-2 overflow-x-auto">
          <table className="w-full text-left text-sm sm:min-w-[520px]">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
                <th className="py-2 pr-3">Rubber</th>
                <th className="py-2 pr-3">Temperature</th>
                <th className="py-2 pr-3">{fluidLabel}</th>
                <th className="py-2 pr-3">Wear</th>
                <th className="hidden py-2 sm:table-cell">Best for</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MATERIAL_ORDER.map((k: MaterialKey) => {
                const m = MATERIALS[k];
                const active = k === rec.key;
                return (
                  <tr key={k} className={active ? 'bg-blue-50/60' : ''}>
                    <td className="py-2.5 pr-3 font-bold text-navy">
                      {m.name}
                      {active && (
                        <span className="ml-2 rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                          Pick
                        </span>
                      )}
                    </td>
                    <td className="whitespace-nowrap py-2.5 pr-3 text-xs text-slate-600 sm:text-sm">{m.range}</td>
                    <td className="py-2.5 pr-3">
                      <Dots value={m.ratings[fluid]} />
                    </td>
                    <td className="py-2.5 pr-3">
                      <Dots value={m.ratings.wear} />
                    </td>
                    <td className="hidden py-2.5 text-xs text-slate-500 sm:table-cell">{m.summary}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-slate-500">
          General guidance for illustrative purposes. Chemical compatibility depends on the exact
          fluid, concentration, pressure and temperature — always confirm with our team before
          moulding.
        </p>
      </div>
    </div>
  );
}