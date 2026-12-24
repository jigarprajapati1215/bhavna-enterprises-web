import { useEffect, useRef, type RefObject } from 'react';

interface PartsBackgroundProps {
  /** Empty hero element the assembly is drawn over. */
  slot: RefObject<HTMLDivElement | null>;
  /** Called when 3D is unavailable or too slow, so the page can show a photo instead. */
  onFail: () => void;
}

/**
 * Decorative 3D shaft assembly in the home page hero. Must be the last child of a `.parts-backdrop`
 * wrapper (see index.css). The 3D library loads separately, after the page itself.
 */
export default function PartsBackground({ slot, onFail }: PartsBackgroundProps) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    let unmount: (() => void) | undefined;
    const show = () => {
      if (host.current) host.current.style.opacity = '1';
    };
    import('../three/partsScene')
      .then(({ mountPartsScene }) => {
        if (cancelled || !host.current || !slot.current) return;
        unmount = mountPartsScene(host.current, slot.current, show, onFail);
      })
      .catch(() => {
        if (!cancelled) onFail();
      });
    return () => {
      cancelled = true;
      unmount?.();
    };
  }, [slot, onFail]);

  return (
    <div aria-hidden="true" className="no-print pointer-events-none absolute inset-0">
      <div
        ref={host}
        className="sticky top-0 h-screen w-full overflow-hidden opacity-0 transition-opacity duration-1000"
      />
    </div>
  );
}
