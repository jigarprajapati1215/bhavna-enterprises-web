import { Link } from 'react-router-dom';
import { ArrowRight, Camera } from 'lucide-react';
import QualitySteps from '../components/QualitySteps';
import Reveal from '../components/Reveal';
import { OWNERS, STORY, TIMELINE } from '../data/about';

export default function About() {
  return (
    <>
      <section className="hero-light border-b border-slate-200 py-10 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wide text-accent">Our story</p>
          <h1 className="heading mt-1 max-w-3xl text-4xl text-navy sm:text-5xl lg:text-7xl">
            A trading desk in 1970. A <em>manufacturer</em> today.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {STORY}
          </p>
        </div>
      </section>

      {/* Timeline and owners */}
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8 lg:py-16">
        <div>
          <h2 className="heading text-4xl text-navy sm:text-5xl">
            How we <em>got here</em>
          </h2>
          <ol className="ml-2 mt-8 border-l-2 border-blue-100">
            {TIMELINE.map((t) => (
              <li key={t.year} className="relative pb-9 pl-8 last:pb-0">
                <span className="absolute -left-[9px] top-2.5 h-4 w-4 rounded-full border-4 border-accent bg-white" />
                <Reveal>
                  <p className="font-display text-5xl leading-none text-navy">{t.year}</p>
                  <h3 className="mt-2 text-lg font-extrabold text-navy">{t.title}</h3>
                  <p className="mt-1 max-w-md text-sm text-slate-600 sm:text-base">{t.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <div>
          <h2 className="heading text-4xl text-navy sm:text-5xl">
            The people <em>behind it</em>
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {OWNERS.map((o) => (
              <Reveal
                key={o.name}
                className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
              >
                <span
                  aria-hidden="true"
                  className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-accent to-navy font-display text-2xl text-white"
                >
                  {o.initials}
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-navy">{o.name}</h3>
                <p className="text-xs font-extrabold uppercase tracking-wide text-accent">
                  {o.role}
                </p>
                <p className="mt-2 text-sm text-slate-600">{o.text}</p>
              </Reveal>
            ))}
          </div>
          <img
            src="/images/moulding-shop.jpg"
            alt="Rubber moulding press with steel moulds and trays of moulded rubber parts"
            loading="lazy"
            className="mt-4 w-full rounded-2xl ring-1 ring-slate-200"
          />
          <p className="mt-2 text-xs text-slate-500">Illustrative image of a rubber moulding shop.</p>
        </div>
      </section>

      {/* Quality */}
      <section className="border-t border-slate-200 bg-surface py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wide text-accent">
            Quality, step by step
          </p>
          <h2 className="heading mt-1 max-w-3xl text-4xl text-navy sm:text-5xl lg:text-6xl">
            Quality is the <em>backbone</em> of our company
          </h2>
          <p className="mb-6 mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            Our quality policy is simple: understand what the customer needs, then deliver it. Every
            order follows the same four steps.
          </p>
          <QualitySteps />
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-white hover:bg-blue-700"
            >
              Browse our products
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact#photo"
              className="inline-flex items-center gap-2 rounded-xl border border-blue-100 bg-white px-5 py-3 text-sm font-bold text-navy hover:border-accent"
            >
              <Camera className="h-4 w-4" />
              Send a photo enquiry
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
