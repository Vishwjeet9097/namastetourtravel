import React, { useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  InfoWindow,
  useMap,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import {
  Maximize2,
  Minimize2,
  MapPin,
  Navigation,
  ExternalLink,
  MessageCircle,
  ArrowRight,
  Layers,
} from 'lucide-react';
import { TOURS, Tour } from '../../data/tours';
import { SectionHeading } from '../ui/SectionHeading';
import { SafeImage } from '../ui/SafeImage';
import { Button } from '../ui/Button';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

interface InteractiveGlobe3DProps {
  onOpenTour: (tour: Tour) => void;
}

type MapMode = 'roadmap' | 'hybrid' | 'terrain';

const CIRCUIT_STOPS = [
  {
    id: 'mahabodhi-temple',
    label: 'Mahabodhi Temple',
    shortLabel: 'Bodh Gaya',
    order: 1,
    lat: 24.6961,
    lng: 84.9912,
    distance: 'Start · 0 km',
  },
  {
    id: 'great-buddha-monasteries',
    label: 'Great Buddha Statue',
    shortLabel: 'Great Buddha',
    order: 2,
    lat: 24.6904,
    lng: 84.9822,
    distance: '1.8 km from temple',
  },
  {
    id: 'rajgir-circuit',
    label: 'Rajgir & Shanti Stupa',
    shortLabel: 'Rajgir',
    order: 3,
    lat: 25.0029,
    lng: 85.4216,
    distance: '78 km · ~2 hrs',
  },
  {
    id: 'nalanda-vaishali',
    label: 'Nalanda University Ruins',
    shortLabel: 'Nalanda',
    order: 4,
    lat: 25.1357,
    lng: 85.4449,
    distance: '90 km · ~2.5 hrs',
  },
];

const DEFAULT_CENTER = { lat: 24.88, lng: 85.2 };
const DEFAULT_ZOOM = 9;

interface SacredRoutePolylineProps {
  path: Array<{ lat: number; lng: number }>;
}

const SacredRoutePolyline: React.FC<SacredRoutePolylineProps> = ({ path }) => {
  const map = useMap();
  const polylineRef = useRef<google.maps.Polyline | null>(null);

  useEffect(() => {
    if (!map) return;

    const line = new google.maps.Polyline({
      path,
      geodesic: true,
      strokeColor: '#C99622',
      strokeOpacity: 0.92,
      strokeWeight: 3.5,
      icons: [
        {
          icon: {
            path: 'M 0,-1 0,1',
            strokeOpacity: 1,
            strokeColor: '#063B40',
            scale: 2.4,
          },
          offset: '0',
          repeat: '18px',
        },
      ],
    });
    line.setMap(map);
    polylineRef.current = line;

    return () => {
      line.setMap(null);
      polylineRef.current = null;
    };
  }, [map, path]);

  return null;
};

interface MapCameraSyncProps {
  selectedTour: Tour | null;
  resetSignal: number;
}

const MapCameraSync: React.FC<MapCameraSyncProps> = ({
  selectedTour,
  resetSignal,
}) => {
  const map = useMap();

  useEffect(() => {
    if (!map || !selectedTour) return;
    map.panTo({
      lat: selectedTour.coordinates.lat,
      lng: selectedTour.coordinates.lng,
    });
    map.setZoom(14);
  }, [map, selectedTour]);

  useEffect(() => {
    if (!map || resetSignal === 0) return;
    map.panTo(DEFAULT_CENTER);
    map.setZoom(DEFAULT_ZOOM);
  }, [map, resetSignal]);

  return null;
};

interface SacredPinProps {
  tour: Tour;
  order: number;
  selected: boolean;
  onSelect: (tour: Tour) => void;
  onCloseInfo: () => void;
  onOpenTour: (tour: Tour) => void;
}

const SacredPin: React.FC<SacredPinProps> = ({
  tour,
  order,
  selected,
  onSelect,
  onCloseInfo,
  onOpenTour,
}) => {
  const [markerRef, marker] = useAdvancedMarkerRef();

  const googleMapsLink = `https://www.google.com/maps/search/?api=1&query=${tour.coordinates.lat},${tour.coordinates.lng}`;
  const carWaLink = buildWhatsAppUrl(
    `Namasté! I want to book a private car to visit ${tour.title} (${tour.location}). Please share fare.`,
  );

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={tour.coordinates}
        title={tour.title}
        onClick={() => onSelect(tour)}
        zIndex={selected ? 50 : 10 + order}
      >
        <div
          className={`flex items-center gap-1 sm:gap-1.5 px-1.5 py-1 sm:px-2.5 sm:py-1.5 rounded-full border sm:border-2 shadow-[0_6px_16px_rgba(4,40,44,0.34)] transition-transform cursor-pointer ${
            selected
              ? 'bg-gold text-primary-deep border-primary-deep scale-105 sm:scale-110'
              : 'bg-primary-deep text-gold-light border-gold hover:scale-105'
          }`}
        >
          <span
            className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full inline-flex items-center justify-center font-heading text-[9px] sm:text-[11px] font-extrabold shrink-0 ${
              selected
                ? 'bg-primary-deep text-gold'
                : 'bg-gold text-primary-deep'
            }`}
          >
            {order}
          </span>
          <span className="font-heading text-[9.5px] sm:text-[11px] font-extrabold uppercase tracking-[0.02em] sm:tracking-[0.03em] whitespace-nowrap pr-0.5">
            {CIRCUIT_STOPS.find((s) => s.id === tour.id)?.shortLabel ?? tour.title}
          </span>
        </div>
      </AdvancedMarker>

      {selected && marker && (
        <InfoWindow anchor={marker} maxWidth={256} onCloseClick={onCloseInfo}>
          <div className="w-[198px] sm:w-[238px] p-0.5 text-ink font-body overflow-hidden">
            <div className="w-full h-[76px] sm:h-[104px] rounded-[8px] sm:rounded-[10px] overflow-hidden mb-1.5 sm:mb-2 bg-sky-tint">
              <SafeImage
                src={tour.image}
                alt={tour.alt}
                fallbackTitle={tour.title}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="font-heading text-[9px] sm:text-[10px] font-extrabold uppercase tracking-[0.07em] text-[#C99622] leading-none mb-0.5">
              {tour.badgeLabel}
            </p>
            <h4 className="font-heading text-[11.5px] sm:text-[13px] font-extrabold uppercase text-[#063B40] leading-tight mb-0.5 sm:mb-1">
              {tour.title}
            </h4>
            <p className="text-[10px] sm:text-[11px] text-[#4C6366] mb-2 leading-snug">
              {tour.duration} · {tour.departure}
            </p>
            <div className="flex flex-wrap gap-1 sm:gap-1.5">
              <button
                type="button"
                onClick={() => onOpenTour(tour)}
                className="inline-flex items-center gap-1 px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-full bg-[#063B40] text-[#F7DF8C] text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.03em] cursor-pointer"
              >
                <span>Guide</span>
                <ArrowRight className="w-2.5 h-2.5 sm:w-3 sm:h-3" aria-hidden="true" />
              </button>
              <a
                href={carWaLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-full bg-[#1F8A5B] text-white text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.03em]"
              >
                <MessageCircle className="w-2.5 h-2.5 sm:w-3 sm:h-3" aria-hidden="true" />
                <span>Book Car</span>
              </a>
              <a
                href={googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-full bg-[#F4ECE0] text-[#063B40] border border-[#E0D3BC] text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.03em]"
              >
                <ExternalLink className="w-2.5 h-2.5 sm:w-3 sm:h-3" aria-hidden="true" />
                <span>Route</span>
              </a>
            </div>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

/**
 * Real interactive Google Map showcasing the Bihar Buddhist Pilgrimage Circuit
 * (Bodh Gaya, Great Buddha Statue, Rajgir, and Nalanda) with custom gold-and-teal
 * AdvancedMarker pins, route polyline, map/satellite/terrain modes, and site cards.
 */
export const InteractiveGlobe3D: React.FC<InteractiveGlobe3DProps> = ({
  onOpenTour,
}) => {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  const [selectedId, setSelectedId] = useState<string | null>('mahabodhi-temple');
  const [mapMode, setMapMode] = useState<MapMode>('roadmap');
  const [fullscreen, setFullscreen] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);

  const selectedTour = TOURS.find((t) => t.id === selectedId) || null;
  const routePath = CIRCUIT_STOPS.map((s) => ({ lat: s.lat, lng: s.lng }));

  useEffect(() => {
    if (!fullscreen) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullscreen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [fullscreen]);

  const handleResetOverview = () => {
    setSelectedId(null);
    setResetSignal((n) => n + 1);
  };

  return (
    <section
      id="globe"
      aria-label="Interactive Buddhist Circuit map of Bihar"
      className="bg-primary-deep text-ivory py-12 sm:py-16 border-y border-gold/25"
    >
      <div className="site-container">
        <SectionHeading
          eyebrow="INTERACTIVE CIRCUIT MAP"
          title="EXPLORE BIHAR'S SACRED SITES"
          dark
          className="mb-6"
          rightSlot={
            <button
              type="button"
              onClick={() => setFullscreen(true)}
              className="inline-flex items-center gap-1.5 sm:gap-2 font-heading text-[10.5px] sm:text-[12px] font-bold uppercase tracking-[0.05em] text-gold hover:text-gold-light transition-colors whitespace-nowrap cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
              <span>FULLSCREEN MAP</span>
            </button>
          }
        />

        <div
          className={
            fullscreen
              ? 'fixed inset-0 z-50 w-screen h-screen bg-primary-deep flex flex-col lg:flex-row p-3 sm:p-5 gap-3 sm:gap-4'
              : 'grid grid-cols-1 lg:grid-cols-[330px_1fr] gap-4 sm:gap-5 items-stretch'
          }
        >
          {/* Left Directory Sidebar (renders below map on mobile so map is immediately visible) */}
          <aside
            className={`order-2 lg:order-1 bg-primary-dark/95 rounded-[18px] sm:rounded-[20px] border border-gold/35 p-3.5 sm:p-4 flex flex-col gap-3 overflow-y-auto shrink-0 ${
              fullscreen ? 'max-h-[190px] lg:max-h-full lg:w-[320px]' : 'max-h-[420px] lg:max-h-full'
            }`}
          >
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-gold/20">
              <div>
                <p className="font-heading text-[10px] font-bold uppercase tracking-[0.12em] text-gold">
                  Pinned Stops
                </p>
                <p className="font-display text-[17px] font-bold text-ivory">
                  Sacred Route Map
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetOverview}
                className="px-2.5 py-1.5 rounded-full bg-primary border border-gold/35 text-gold-light hover:bg-gold hover:text-primary-deep font-heading text-[10px] font-bold uppercase tracking-[0.04em] transition-colors cursor-pointer"
              >
                Overview
              </button>
            </div>

            <div className="space-y-2.5 flex-1">
              {CIRCUIT_STOPS.map((stop) => {
                const tour = TOURS.find((t) => t.id === stop.id);
                if (!tour) return null;
                const active = selectedId === tour.id;
                return (
                  <button
                    key={stop.id}
                    type="button"
                    onClick={() => setSelectedId(tour.id)}
                    className={`w-full text-left p-2.5 rounded-[14px] border flex items-center gap-3 transition-all cursor-pointer ${
                      active
                        ? 'bg-primary border-gold shadow-md'
                        : 'bg-primary-deep/65 border-gold/15 hover:border-gold/50'
                    }`}
                  >
                    <div className="relative w-14 h-12 rounded-[10px] overflow-hidden shrink-0">
                      <SafeImage
                        src={tour.image}
                        alt={tour.alt}
                        fallbackTitle={tour.title}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-1 left-1 w-5 h-5 rounded-full bg-gold text-primary-deep font-heading text-[10px] font-extrabold inline-flex items-center justify-center shadow">
                        {stop.order}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-heading text-[12px] font-extrabold uppercase text-ivory leading-tight truncate">
                        {stop.label}
                      </p>
                      <p className="text-[11px] text-gold-light/85 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-gold shrink-0" aria-hidden="true" />
                        <span className="truncate">{stop.distance}</span>
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <a
              href={buildWhatsAppUrl(
                'Namasté! I want to book a private car covering Bodh Gaya, Great Buddha Statue, Rajgir & Nalanda.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-gold hover:bg-gold-light text-primary-deep font-heading text-[11px] font-extrabold uppercase tracking-[0.04em] transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Book Full Circuit Car</span>
            </a>
          </aside>

          {/* Right Live Google Map Frame */}
          <div
            className={`order-1 lg:order-2 relative rounded-[18px] sm:rounded-[20px] overflow-hidden border border-gold/45 shadow-2xl bg-primary-dark ${
              fullscreen ? 'flex-1 h-full min-h-[300px]' : 'h-[395px] sm:h-[480px] lg:h-[520px] w-full'
            }`}
          >
            {/* Top-Right Controls: Map Type Switcher + Exit Fullscreen */}
            <div className="absolute top-2 right-2 sm:top-3.5 sm:right-3.5 z-10 flex flex-wrap justify-end items-center gap-1.5 sm:gap-2">
              <div className="inline-flex items-center bg-primary-deep/92 border border-gold/45 rounded-full p-0.5 sm:p-1 shadow-lg">
                <Layers className="w-3.5 h-3.5 text-gold mx-2 hidden sm:block" aria-hidden="true" />
                {(['roadmap', 'hybrid', 'terrain'] as MapMode[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setMapMode(mode)}
                    className={`px-2 sm:px-3 py-0.5 sm:py-1 rounded-full font-heading text-[9px] sm:text-[10.5px] font-bold uppercase tracking-[0.03em] sm:tracking-[0.04em] transition-colors cursor-pointer ${
                      mapMode === mode
                        ? 'bg-gold text-primary-deep'
                        : 'text-ivory/85 hover:text-gold-light'
                    }`}
                  >
                    {mode === 'roadmap' ? 'Map' : mode === 'hybrid' ? 'Satellite' : 'Terrain'}
                  </button>
                ))}
              </div>

              {fullscreen && (
                <Button
                  variant="gold"
                  size="xs"
                  onClick={() => setFullscreen(false)}
                  className="sm:px-4 sm:py-2 sm:text-[11px]"
                >
                  <Minimize2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                  <span>EXIT</span>
                </Button>
              )}
            </div>

            {apiKey ? (
              <APIProvider apiKey={apiKey} language="en" region="IN" libraries={['marker']}>
                <GoogleMap
                  mapId="DEMO_MAP_ID"
                  internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                  defaultCenter={DEFAULT_CENTER}
                  defaultZoom={DEFAULT_ZOOM}
                  mapTypeId={mapMode}
                  gestureHandling="greedy"
                  disableDefaultUI
                  zoomControl
                  className="w-full h-full"
                >
                  <SacredRoutePolyline path={routePath} />
                  <MapCameraSync
                    selectedTour={selectedTour}
                    resetSignal={resetSignal}
                  />
                  {CIRCUIT_STOPS.map((stop) => {
                    const tour = TOURS.find((t) => t.id === stop.id);
                    if (!tour) return null;
                    return (
                      <SacredPin
                        key={tour.id}
                        tour={tour}
                        order={stop.order}
                        selected={selectedId === tour.id}
                        onSelect={(t) => setSelectedId(t.id)}
                        onCloseInfo={() => setSelectedId(null)}
                        onOpenTour={onOpenTour}
                      />
                    );
                  })}
                </GoogleMap>
              </APIProvider>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-ivory/85 gap-3">
                <Navigation className="w-10 h-10 text-gold" aria-hidden="true" />
                <p className="font-heading text-[14px] font-bold uppercase text-gold-light">
                  Google Maps Key Pending
                </p>
                <p className="text-[13px] max-w-[360px] text-ivory/75">
                  Configure <code>VITE_GOOGLE_MAPS_API_KEY</code> to display the interactive Bihar pilgrimage circuit map.
                </p>
              </div>
            )}

            {/* Bottom Coordinate Strip */}
            <div className="absolute bottom-7 left-2.5 sm:bottom-3.5 sm:left-3.5 z-10 inline-flex items-center gap-1 sm:gap-2 px-2.5 sm:px-3.5 py-1 sm:py-2 rounded-full bg-primary-deep/92 border border-gold/40 text-[9px] sm:text-[11px] font-medium text-ivory/90 shadow-lg pointer-events-none max-w-[calc(100%-64px)]">
              <Navigation className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-gold shrink-0" aria-hidden="true" />
              <span className="truncate">Bodh Gaya → Rajgir → Nalanda · 90 km</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
