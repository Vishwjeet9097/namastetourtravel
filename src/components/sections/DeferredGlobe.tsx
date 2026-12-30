import React, { useEffect, useRef, useState, Suspense } from 'react';
import { Tour } from '../../data/tours';

const LazyInteractiveGlobe3D = React.lazy(() =>
  import('./InteractiveGlobe3D').then((m) => ({ default: m.InteractiveGlobe3D })),
);

interface DeferredGlobeProps {
  onOpenTour: (tour: Tour) => void;
}

/**
 * Defers loading the Three.js 3D globe bundle and its procedural scene modules
 * until the visitor scrolls near the section, dramatically reducing initial
 * dev-mode HTTP request bursts.
 */
export const DeferredGlobe: React.FC<DeferredGlobeProps> = ({ onOpenTour }) => {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || shouldLoad) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '280px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <div ref={sentinelRef}>
      {shouldLoad ? (
        <Suspense
          fallback={
            <section
              id="explore-globe"
              className="bg-primary-deep py-20 text-center text-gold-light font-heading text-[12px] uppercase tracking-[0.12em]"
            >
              Loading Interactive Pilgrimage Circuit Map...
            </section>
          }
        >
          <LazyInteractiveGlobe3D onOpenTour={onOpenTour} />
        </Suspense>
      ) : (
        <section
          id="explore-globe"
          aria-label="Interactive pilgrimage circuit map"
          className="bg-primary-deep py-24 text-center text-gold-light/80 font-heading text-[12px] uppercase tracking-[0.12em]"
        >
          Scroll to explore Bihar&apos;s Interactive Pilgrimage Circuit Map
        </section>
      )}
    </div>
  );
};
