import { ArrowUpRight, Instagram, Play } from 'lucide-react';
import { REELS } from '../data/reels';
import { CONTACT } from '../data/contact';

export default function ReelsSection() {
  return (
    <div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {REELS.map((reel) => (
          <a
            key={reel.id}
            href={CONTACT.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative aspect-[9/16] overflow-hidden rounded-2xl bg-navy ring-1 ring-slate-200"
          >
            <img
              src={reel.image}
              alt={reel.title}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/35 to-transparent" />
            <span className="absolute left-2.5 top-2.5 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-navy">
              {reel.tag}
            </span>
            <span className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-navy transition group-hover:bg-accent group-hover:text-white">
              <Play className="h-3.5 w-3.5 fill-current" />
            </span>
            <div className="absolute inset-x-0 bottom-0 p-3 text-white">
              <p className="text-sm font-bold leading-snug">{reel.title}</p>
              <p className="mt-1 line-clamp-3 text-[11px] leading-snug text-slate-200">
                {reel.caption}
              </p>
              <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-blue-300">
                <Instagram className="h-3 w-3" />
                {CONTACT.instagramHandle}
                <ArrowUpRight className="h-3 w-3" />
              </span>
            </div>
          </a>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-slate-500">
          Promo reel cards open the {CONTACT.instagramHandle} Instagram profile.
        </p>
        <a
          href={CONTACT.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
        >
          <Instagram className="h-4 w-4" />
          Follow {CONTACT.instagramHandle} on Instagram
        </a>
      </div>
    </div>
  );
}