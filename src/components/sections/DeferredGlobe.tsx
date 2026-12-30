import React, { useEffect, useRef, useState, Suspense } from 'react';
import { Tour } from '../../data/tours';
import { SacredLoader } from '../ui/SacredLoader';

const LazyInteractiveGlobe3D = React.lazy(() =>
  import('./InteractiveGlobe3D').then((m) => ({ default: m.InteractiveGlobe3D })),
);

interface DeferredGlobeProps {
  onOpenTour: (tour: Tour) => void;
}

/**
 * Defers loading the interactive circuit map bundle until the visitor scrolls
 * near the section, displaying the Sacred Teal & Gold loader meanwhile.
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
            <SacredLoader
              variant="section"
              label="Loading Sacred Circuit Map"
              sublabel="Bodh Gaya · Rajgir · Nalanda"
            />
          }
        >
          <LazyInteractiveGlobe3D onOpenTour={onOpenTour} />
        </Suspense>
      ) : (
        <SacredLoader
          variant="section"
          label="Bihar Pilgrimage Circuit Map"
          sublabel="Scroll to explore sacred sites"
        />
      )}
    </div>
  );
};
