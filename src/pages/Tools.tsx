import { useSearchParams } from 'react-router-dom';
import { FlaskConical, Layers, Ruler, Search } from 'lucide-react';
import SizeFinder from '../components/SizeFinder';
import MaterialSelector from '../components/MaterialSelector';
import Cutaways from '../components/Cutaways';
import MeasureGuides from '../components/MeasureGuides';

const TABS = [
  {
    key: 'finder',
    label: 'Size Finder',
    icon: Search,
    title: 'Size Finder',
    desc: 'Type a size in mm — plain (35 x 52 x 7) or labelled (ID 45 CS 3.5). Matching products, materials and WhatsApp quote buttons appear instantly.',
  },
  {
    key: 'material',
    label: 'Material Selector',
    icon: FlaskConical,
    title: 'Material Selector',
    desc: 'Choose the fluid and the temperature range. Get NBR, EPDM, Viton, Silicone or PU with a one-line technical reason.',
  },
  {
    key: 'cutaways',
    label: 'Animated Cut-Aways',
    icon: Layers,
    title: 'Animated Cut-Aways',
    desc: 'Four animated cross-sections: O-ring, oil seal, U seal and wiper — how each one seals.',
  },
  {
    key: 'measure',
    label: 'Measure Guides',
    icon: Ruler,
    title: 'Measure Guides',
    desc: 'Illustrated step-by-step guides for O-ring, oil seal, U seal, flat ring and hose.',
  },
] as const;

type TabKey = (typeof TABS)[number]['key'];

export default function Tools() {
  const [params, setParams] = useSearchParams();
  const raw = params.get('tab');
  const tab: TabKey = TABS.some((t) => t.key === raw) ? (raw as TabKey) : 'finder';
  const q = params.get('q') ?? '';
  const current = TABS.find((t) => t.key === tab) ?? TABS[0];

  const select = (key: TabKey) => {
    const next = new URLSearchParams(params);
    next.set('tab', key);
    if (key !== 'finder') next.delete('q');
    setParams(next, { replace: true });
  };

  return (
    <>
      <section className="bg-navy py-8 text-white lg:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wide text-blue-300">Tools</p>
          <h1 className="mt-1 text-2xl font-extrabold sm:text-4xl">{current.title}</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">{current.desc}</p>

          <div className="mt-6 flex gap-1.5 overflow-x-auto pb-1" role="tablist" aria-label="Tools">
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = t.key === tab;
              return (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => select(t.key)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                    active
                      ? 'bg-white text-navy'
                      : 'bg-white/10 text-slate-200 hover:bg-white/20'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {tab === 'finder' && <SizeFinder variant="page" initialQuery={q} />}
        {tab === 'material' && <MaterialSelector />}
        {tab === 'cutaways' && <Cutaways />}
        {tab === 'measure' && <MeasureGuides />}
      </section>
    </>
  );
}