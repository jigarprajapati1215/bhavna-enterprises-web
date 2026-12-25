import { ClipboardList, FlaskConical, Hand, Layers } from 'lucide-react';
import Reveal from './Reveal';
import { QUALITY_STEPS } from '../data/about';

/** One icon per step, in the same order as QUALITY_STEPS. */
const ICONS = [ClipboardList, FlaskConical, Layers, Hand];

/** The four quality steps every order goes through. */
export default function QualitySteps() {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {QUALITY_STEPS.map((s, i) => {
        const Icon = ICONS[i];
        return (
          <li key={s.title}>
            <Reveal
              delay={i * 80}
              className="h-full rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
            >
              <div className="flex items-start justify-between">
                <span className="font-display text-5xl leading-none text-accent">0{i + 1}</span>
                <Icon className="h-8 w-8 text-navy" strokeWidth={1.5} />
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-navy">{s.title}</h3>
              <p className="mt-1.5 text-sm text-slate-600">{s.text}</p>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}
