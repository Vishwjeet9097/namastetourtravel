import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  Maximize2,
  Minimize2,
  MapPin,
  Navigation,
  ExternalLink,
  MessageCircle,
  ArrowRight,
  Layers,
  X,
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

const DEFAULT_CENTER: [number, number] = [24.88, 85.2];
const DEFAULT_ZOOM = 9;
const ROUTE_COORDS: [number, number][] = CIRCUIT_STOPS.map((s) => [s.lat, s.lng]);

function createTileLayers(mode: MapMode): L.TileLayer[] {
  if (mode === 'hybrid') {
    return [
      L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        {
          attribution: 'Tiles &copy; Esri',
          maxZoom: 19,
        },
      ),
      L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
        {
          attribution: '',
          maxZoom: 19,
        },
      ),
    ];
  }

  if (mode === 'terrain') {
    return [
      L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
        {
          attribution: 'Tiles &copy; Esri &mdash; World Topo',
          className: 'sacred-map-tiles',
          maxZoom: 19,
        },
      ),
    ];
  }

  // Default "Map": permanently free Esri World Street Map (works on localhost & production, zero API key)
  return [
    L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
      {
        attribution: 'Tiles &copy; Esri &mdash; World Street Map',
        className: 'sacred-map-tiles',
        maxZoom: 19,
      },
    ),
  ];
}

function buildPinIcon(
  order: number,
  label: string,
  selected: boolean,
  showLabel: boolean,
): L.DivIcon {
  if (!showLabel) {
    const html = `
      <div class="w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 border-gold bg-primary-deep text-gold-light inline-flex items-center justify-center font-heading text-[10px] sm:text-[11px] font-extrabold shadow-[0_6px_14px_rgba(4,40,44,0.42)] hover:scale-110 hover:bg-gold hover:text-primary-deep hover:border-primary-deep transition-all cursor-pointer">${order}</div>
    `;
    return L.divIcon({
      className: 'sacred-pin-icon',
      html,
      iconSize: [28, 28],
      iconAnchor: [14, 14],
    });
  }

  const pillClass = selected
    ? 'bg-gold text-primary-deep border-primary-deep scale-105'
    : 'bg-primary-deep text-gold-light border-gold hover:scale-105';
  const badgeClass = selected
    ? 'bg-primary-deep text-gold'
    : 'bg-gold text-primary-deep';

  const html = `
    <div class="inline-flex items-center gap-1 sm:gap-1.5 px-1.5 py-1 sm:px-2.5 sm:py-1.5 rounded-full border sm:border-2 shadow-[0_6px_16px_rgba(4,40,44,0.34)] transition-transform cursor-pointer whitespace-nowrap ${pillClass}">
      <span class="w-4 h-4 sm:w-5 sm:h-5 rounded-full inline-flex items-center justify-center font-heading text-[9px] sm:text-[11px] font-extrabold shrink-0 ${badgeClass}">${order}</span>
      <span class="font-heading text-[9.5px] sm:text-[11px] font-extrabold uppercase tracking-[0.02em] sm:tracking-[0.03em] pr-0.5">${label}</span>
    </div>
  `;

  return L.divIcon({
    className: 'sacred-pin-icon',
    html,
    iconSize: undefined,
    iconAnchor: [52, 16],
  });
}

/**
 * Free, zero-API-key interactive Leaflet map showcasing the Bihar Buddhist
 * Pilgrimage Circuit (Bodh Gaya, Great Buddha Statue, Rajgir, and Nalanda)
 * using Esri World Street Map, World Imagery (Satellite), and World Topo Map.
 */
export const InteractiveGlobe3D: React.FC<InteractiveGlobe3DProps> = ({
  onOpenTour,
}) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileLayerGroupRef = useRef<L.LayerGroup | null>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});
  const hasInteractedRef = useRef(false);

  const [selectedId, setSelectedId] = useState<string | null>('mahabodhi-temple');
  const [mapMode, setMapMode] = useState<MapMode>('roadmap');
  const [fullscreen, setFullscreen] = useState(false);
  const [currentZoom, setCurrentZoom] = useState<number>(DEFAULT_ZOOM);

  const selectedTour = TOURS.find((t) => t.id === selectedId) || null;
  const selectedStop = CIRCUIT_STOPS.find((s) => s.id === selectedId) || null;

  // Initialize Leaflet map once
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: DEFAULT_CENTER,
      zoom: DEFAULT_ZOOM,
      zoomControl: false,
      scrollWheelZoom: true,
      attributionControl: true,
    });

    L.control.zoom({ position: 'bottomright' }).addTo(map);
    map.attributionControl.setPrefix(false);

    const tileGroup = L.layerGroup(createTileLayers('roadmap')).addTo(map);
    tileLayerGroupRef.current = tileGroup;

    // Sacred teal under-stroke + burnished gold dashed pilgrimage route
    L.polyline(ROUTE_COORDS, {
      color: '#063B40',
      weight: 5.5,
      opacity: 0.42,
      lineCap: 'round',
      lineJoin: 'round',
    }).addTo(map);

    L.polyline(ROUTE_COORDS, {
      color: '#C99622',
      weight: 3.2,
      opacity: 0.96,
      dashArray: '8 8',
      lineCap: 'round',
      lineJoin: 'round',
    }).addTo(map);

    // Pinned sacred stops
    CIRCUIT_STOPS.forEach((stop) => {
      const marker = L.marker([stop.lat, stop.lng], {
        icon: buildPinIcon(
          stop.order,
          stop.shortLabel,
          stop.id === 'mahabodhi-temple',
          stop.id === 'mahabodhi-temple',
        ),
        title: stop.label,
        zIndexOffset: stop.id === 'mahabodhi-temple' ? 500 : stop.order * 10,
      }).addTo(map);

      marker.on('click', () => {
        hasInteractedRef.current = true;
        setSelectedId(stop.id);
      });

      markersRef.current[stop.id] = marker;
    });

    const isWide = window.innerWidth >= 640;
    // Fit full circuit cleanly on initial load, offsetting away from the left site card on desktop
    map.fitBounds(L.latLngBounds(ROUTE_COORDS), {
      paddingTopLeft: isWide ? [290, 64] : [36, 175],
      paddingBottomRight: [48, 56],
      maxZoom: 10,
    });
    setCurrentZoom(map.getZoom());

    map.on('zoomend', () => {
      setCurrentZoom(map.getZoom());
    });

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      tileLayerGroupRef.current = null;
      markersRef.current = {};
    };
  }, []);

  // Swap tile layers when mode changes (Map / Satellite / Terrain)
  useEffect(() => {
    const group = tileLayerGroupRef.current;
    if (!group) return;
    group.clearLayers();
    createTileLayers(mapMode).forEach((layer) => layer.addTo(group));
  }, [mapMode]);

  // Update pin highlight states & compact/expanded labels based on zoom
  useEffect(() => {
    CIRCUIT_STOPS.forEach((stop) => {
      const marker = markersRef.current[stop.id];
      if (!marker) return;
      const isSelected = stop.id === selectedId;
      const showLabel = isSelected || currentZoom >= 13;
      marker.setIcon(buildPinIcon(stop.order, stop.shortLabel, isSelected, showLabel));
      marker.setZIndexOffset(isSelected ? 500 : stop.order * 10);
    });
  }, [selectedId, currentZoom]);

  // Smoothly fly camera only when the user selects a different stop
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !selectedStop || !hasInteractedRef.current) return;
    map.flyTo([selectedStop.lat, selectedStop.lng], 13, {
      duration: 0.75,
    });
  }, [selectedId, selectedStop]);

  // Keep Leaflet viewport synced when toggling fullscreen
  useEffect(() => {
    if (!fullscreen) {
      document.body.style.overflow = '';
    } else {
      document.body.style.overflow = 'hidden';
    }

    const timer = window.setTimeout(() => {
      mapRef.current?.invalidateSize();
    }, 80);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && fullscreen) setFullscreen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
      if (fullscreen) document.body.style.overflow = '';
    };
  }, [fullscreen]);

  const handleResetOverview = () => {
    setSelectedId(null);
    const map = mapRef.current;
    if (!map) return;
    map.flyToBounds(L.latLngBounds(ROUTE_COORDS), {
      padding: [56, 56],
      maxZoom: 10,
      duration: 0.75,
    });
  };

  const googleMapsLink = selectedTour
    ? `https://www.google.com/maps/search/?api=1&query=${selectedTour.coordinates.lat},${selectedTour.coordinates.lng}`
    : '';
  const carWaLink = selectedTour
    ? buildWhatsAppUrl(
        `Namasté! I want to book a private car to visit ${selectedTour.title} (${selectedTour.location}). Please share fare.`,
      )
    : '';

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
                    onClick={() => {
                      hasInteractedRef.current = true;
                      setSelectedId(tour.id);
                    }}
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

          {/* Right Live Free Map Frame (Leaflet — isolated stacking context) */}
          <div
            className={`order-1 lg:order-2 relative isolate rounded-[18px] sm:rounded-[20px] overflow-hidden border border-gold/45 shadow-2xl bg-primary-dark ${
              fullscreen ? 'flex-1 h-full min-h-[300px]' : 'h-[410px] sm:h-[480px] lg:h-[520px] w-full'
            }`}
          >
            {/* Top-Right Controls: Map Type Switcher + Exit Fullscreen */}
            <div className="absolute top-2 right-2 sm:top-3.5 sm:right-3.5 z-[1000] flex flex-wrap justify-end items-center gap-1.5 sm:gap-2">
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

            {/* Leaflet Map Mount */}
            <div ref={mapContainerRef} className="w-full h-full z-0" />

            {/* Floating Selected Site Card */}
            {selectedTour && selectedStop && (
              <div className="absolute top-11 left-2.5 sm:top-3.5 sm:left-3.5 z-[1000] w-[212px] sm:w-[258px] bg-ivory/97 backdrop-blur-md rounded-[14px] sm:rounded-[16px] border border-gold/60 shadow-[0_18px_40px_rgba(4,40,44,0.42)] overflow-hidden text-ink">
                <div className="relative h-[78px] sm:h-[108px] bg-sky-tint overflow-hidden">
                  <SafeImage
                    src={selectedTour.image}
                    alt={selectedTour.alt}
                    fallbackTitle={selectedTour.title}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setSelectedId(null)}
                    aria-label="Close site card"
                    className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-primary-deep/85 border border-gold/55 text-gold-light hover:bg-gold hover:text-primary-deep inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <span className="absolute bottom-1.5 left-1.5 px-2 py-0.5 rounded-full bg-primary-deep/90 border border-gold/55 text-gold font-heading text-[8.5px] sm:text-[9.5px] font-extrabold uppercase tracking-[0.06em]">
                    Stop {selectedStop.order} · {selectedTour.badgeLabel}
                  </span>
                </div>

                <div className="p-2.5 sm:p-3">
                  <h4 className="font-heading text-[11.5px] sm:text-[13px] font-extrabold uppercase text-primary-deep leading-tight mb-0.5">
                    {selectedTour.title}
                  </h4>
                  <p className="text-[10px] sm:text-[11px] text-muted mb-2 leading-snug">
                    {selectedTour.duration} · {selectedTour.departure}
                  </p>
                  <div className="flex flex-wrap gap-1 sm:gap-1.5">
                    <button
                      type="button"
                      onClick={() => onOpenTour(selectedTour)}
                      className="inline-flex items-center gap-1 px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-full bg-primary-deep text-gold-light hover:bg-primary text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.03em] transition-colors cursor-pointer"
                    >
                      <span>Guide</span>
                      <ArrowRight className="w-2.5 h-2.5 sm:w-3 sm:h-3" aria-hidden="true" />
                    </button>
                    <a
                      href={carWaLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-full bg-[#1F8A5B] hover:bg-[#18704A] text-white text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.03em] transition-colors"
                    >
                      <MessageCircle className="w-2.5 h-2.5 sm:w-3 sm:h-3" aria-hidden="true" />
                      <span>Book Car</span>
                    </a>
                    <a
                      href={googleMapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-full bg-sky-tint hover:bg-ivory-deep text-primary-deep border border-line text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.03em] transition-colors"
                    >
                      <ExternalLink className="w-2.5 h-2.5 sm:w-3 sm:h-3" aria-hidden="true" />
                      <span>Route</span>
                    </a>
                  </div>
                </div>
              </div>
            )}

            {/* Bottom Coordinate Strip */}
            <div className="absolute bottom-7 left-2.5 sm:bottom-3.5 sm:left-3.5 z-[1000] inline-flex items-center gap-1 sm:gap-2 px-2.5 sm:px-3.5 py-1 sm:py-2 rounded-full bg-primary-deep/92 border border-gold/40 text-[9px] sm:text-[11px] font-medium text-ivory/90 shadow-lg pointer-events-none max-w-[calc(100%-64px)]">
              <Navigation className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-gold shrink-0" aria-hidden="true" />
              <span className="truncate">Bodh Gaya → Rajgir → Nalanda · 90 km</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
