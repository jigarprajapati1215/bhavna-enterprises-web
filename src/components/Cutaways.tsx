import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { CUTAWAYS, type CutKey } from '../data/cutaways';
import { prefersReducedMotion } from '../lib/motion';

/** Looping, silent clip that downloads and plays only while it is on screen. */
function CutawayVideo({
  src,
  poster,
  label,
  paused,
}: {
  src: string;
  poster: string;
  label: string;
  paused: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || paused) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        // play() rejects if the browser blocks autoplay; the poster stays visible.
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [paused]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      width={1024}
      height={576}
      className="block h-auto w-full"
      aria-label={label}
      muted
      loop
      playsInline
      preload="none"
    />
  );
}

export default function Cutaways({ initial }: { initial?: CutKey }) {
  const [active, setActive] = useState<CutKey>(initial ?? 'oring');
  const [paused, setPaused] = useState(prefersReducedMotion);
  const current = CUTAWAYS.find((c) => c.key === active) ?? CUTAWAYS[0];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Animated cut-aways">
          {CUTAWAYS.map((c) => (
            <button
              key={c.key}
              type="button"
              role="tab"
              aria-selected={c.key === active}
              onClick={() => setActive(c.key)}
              className={`rounded-xl px-3.5 py-2 pointer-coarse:py-2.5 text-sm font-semibold transition ${
                c.key === active
                  ? 'bg-navy text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 pointer-coarse:py-2.5 text-xs font-semibold text-navy hover:border-accent hover:text-accent"
        >
          {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
          {paused ? 'Play animation' : 'Pause'}
        </button>
      </div>

      <div className="mt-4 grid gap-6 lg:grid-cols-12 items-start">
        <div className="overflow-hidden rounded-xl border border-slate-200 lg:col-span-7">
          <CutawayVideo
            key={active}
            src={current.video}
            poster={current.poster}
            label={current.label}
            paused={paused}
          />
        </div>
        <div key={active} className="anim-rise lg:col-span-5">
          <p className="text-xs font-bold uppercase tracking-wide text-accent">How it works</p>
          <h3 className="mt-1 text-xl font-extrabold text-navy">{current.name}</h3>
          <p className="text-sm font-medium text-slate-500">{current.subtitle}</p>
          <ol className="mt-4 space-y-3">
            {current.points.map((p, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-accent ring-1 ring-blue-200">
                  {i + 1}
                </span>
                <span className="text-sm leading-relaxed text-slate-700">{p}</span>
              </li>
            ))}
          </ol>
          <Link
            to={`/products/${current.slug}`}
            className="group mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-accent hover:underline"
          >
            View {current.name} sizes
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <p className="mt-4 text-xs text-slate-500">
            Simplified schematic for illustration. Actual dimensions and profiles depend on the
            application — share your drawing or sample for a recommendation.
          </p>
        </div>
      </div>
    </div>
  );
}
