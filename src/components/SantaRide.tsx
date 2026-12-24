import { useEffect, useRef } from 'react';
import { CHRISTMAS } from '../lib/season';
import { prefersReducedMotion } from '../lib/motion';
import { SnowEdge } from './Christmas';

const GOLD = '#f2b632';

function Deer({ x, lead = false }: { x: number; lead?: boolean }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <g stroke="#d6961c" strokeWidth="3" strokeLinecap="round">
        <path className="deer-leg" d="M-11 36 -15 58" />
        <path className="deer-leg deer-leg-b" d="M-8 36 -5 58" />
        <path className="deer-leg" d="M8 36 5 58" />
        <path className="deer-leg deer-leg-b" d="M11 36 16 58" />
      </g>
      <path d="M-15 27q-6-3-5 4l5 3Z" fill="#fff3d0" />
      <path
        d="M-16 32c0-7 6-8 13-8 6 0 9-1 11-6l3-7 9 4-4 15c-2 8-7 10-15 10h-8c-6 0-9-3-9-8Z"
        fill={GOLD}
      />
      <path d="M10 8c4-4 9-3 12 0l6 4c2 2 0 5-3 5h-8c-5 0-9-4-7-9Z" fill={GOLD} />
      <path d="M12 9 5 7l5 6Z" fill="#d6961c" />
      <path
        d="M13 7 9-3M11 2 5 0M16 6l2-10M17 1l6-3"
        fill="none"
        stroke="#8a5a2b"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="19" cy="10.5" r="1.3" fill="#1e293b" />
      <circle cx="28" cy="13.5" r={lead ? 2.8 : 1.8} fill={lead ? '#ef4444' : '#1e293b'} />
      <path d="m8 20 9 5" stroke="#dc2626" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

function Sleigh() {
  return (
    <svg viewBox="0 -8 212 70" className="block h-full w-auto overflow-visible">
      {/* Gift sack */}
      <path d="M15 27C10 14 17 6 25 7c9 0 15 9 12 23Z" fill="#a16207" />
      <path d="m19 8 6-5 5 5Z" fill="#a16207" />
      <path d="M20 8h10" stroke="#fde68a" strokeWidth="2" strokeLinecap="round" />
      {/* Santa */}
      <path d="M38 40c-2-13 3-21 12-21s14 8 13 21Z" fill="#dc2626" />
      <circle cx="52" cy="13" r="7" fill="#f8c9a4" />
      <path d="M46 14c-1 9 3 13 8 13s8-5 6-11c-4 2-9 1-14-2Z" fill="#fff" />
      <path
        d="M44 9C43 0 48-5 54-4c-5 1-9-1-14 6l-4 2c1-7 5-12 12-12 7-1 12 6 12 15Z"
        fill="#dc2626"
      />
      <path d="M45 9.5 60 8" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <circle cx="36" cy="5" r="3" fill="#fff" />
      <circle cx="56" cy="13" r="1.1" fill="#1e293b" />
      <path d="m50 27 15 3" stroke="#b91c1c" strokeWidth="6" strokeLinecap="round" />
      <circle cx="67" cy="30" r="3.2" fill="#fff" />
      {/* Reins */}
      <path d="M67 30q25 8 50-6M67 30q56 14 109-6" fill="none" stroke="#fde68a" strokeWidth="1.3" />
      {/* Sleigh */}
      <path d="M22 48v9M62 48v9" stroke={GOLD} strokeWidth="2.5" />
      <path
        d="M8 58h66c9 0 13-5 11-11-1-4-7-3-6 1"
        fill="none"
        stroke={GOLD}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M5 20c9-1 10 13 21 14h34c9 0 12-4 20-5-1 12-6 21-17 21H24C10 50 8 34 5 20Z"
        fill="#c81e1e"
      />
      <path
        d="M5 20c9-1 10 13 21 14h34c9 0 12-4 20-5"
        fill="none"
        stroke={GOLD}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <Deer x={122} />
      <Deer x={180} lead />
    </svg>
  );
}

/** Runs the ride once: the sleigh follows `line` from left to right, then disappears. */
function ride(sleigh: HTMLElement, line: SVGPathElement) {
  const box = line.ownerSVGElement?.getBoundingClientRect();
  if (!box) return () => {};

  const w = sleigh.offsetWidth;
  const total = line.getTotalLength();
  const steps = 40;
  // Only the wavy top of the path is needed: the first part of its length, one point per step.
  const heights: number[] = [];
  for (let i = 0, d = 0; i <= steps; i++) {
    const target = (i / steps) * 1440;
    while (d < total && line.getPointAtLength(d).x < target) d += 6;
    heights.push((line.getPointAtLength(d).y / 40) * box.height);
  }
  const heightAt = (x: number) =>
    heights[Math.round(Math.min(1, Math.max(0, x / box.width)) * steps)];

  // It is parked just outside the left edge and leaves completely past the right edge.
  const distance = box.width + w;
  const frames = Array.from({ length: steps + 1 }, (_, i) => {
    const x = (distance * i) / steps;
    // The sleigh's box ends at the bottom of the snow; lift it onto the surface.
    const y = heightAt(x - w / 2) - box.height + 3;
    return { transform: `translate3d(${x}px, ${y}px, 0)` };
  });
  const duration = Math.min(8500, Math.max(5000, distance * 4.2));
  const run = sleigh.animate(frames, { duration, fill: 'both' });
  run.onfinish = () => {
    sleigh.style.display = 'none';
  };
  return () => run.cancel();
}

/** Santa rides once per page load, not again each time the visitor returns to the home page. */
let hasRidden = false;

/**
 * Snow line at the bottom of the hero with Santa's sleigh riding along it. It starts when the line
 * is on screen, so visitors with small screens see it when they scroll down to it.
 */
export default function SantaRide() {
  const track = useRef<HTMLDivElement>(null);
  const sleigh = useRef<HTMLDivElement>(null);
  const line = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (!CHRISTMAS || hasRidden || prefersReducedMotion() || !track.current) return;
    let timer = 0;
    let stop: (() => void) | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(timer);
        if (!entry.isIntersecting) return;
        timer = window.setTimeout(() => {
          if (!sleigh.current || !line.current) return;
          observer.disconnect();
          hasRidden = true;
          stop = ride(sleigh.current, line.current);
        }, 700);
      },
      // Phones have a contact bar over the bottom of the screen.
      { threshold: 0.9, rootMargin: window.innerWidth < 768 ? '0px 0px -64px' : '0px' },
    );
    observer.observe(track.current);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
      stop?.();
    };
  }, []);

  if (!CHRISTMAS) return null;
  return (
    <div aria-hidden="true">
      <div ref={track} className="pointer-events-none absolute inset-x-0 bottom-0 h-10 sm:h-13">
        <div ref={sleigh} className="absolute right-full bottom-0 h-full">
          <Sleigh />
        </div>
      </div>
      <SnowEdge side="bottom" line={line} />
    </div>
  );
}
