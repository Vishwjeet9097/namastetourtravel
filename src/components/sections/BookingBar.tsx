import React, { useState } from 'react';
import {
  Compass,
  UserRound,
  CarFront,
  BedDouble,
  IdCard,
  Send,
  Calendar,
  ChevronDown,
  ArrowRight,
} from 'lucide-react';
import { VEHICLE_OPTIONS } from '../../data/fleet';
import { BookingPrefill } from '../../utils/whatsapp';

interface BookingBarProps {
  onContinue: (prefill: BookingPrefill) => void;
}

type BookingTab = BookingPrefill['category'];

const TABS: {
  id: BookingTab;
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}[] = [
  { id: 'Tour Packages', label: 'Tour Packages', icon: Compass },
  { id: 'Tour Guide', label: 'Tour Guide', icon: UserRound },
  { id: 'Transport', label: 'Transport', icon: CarFront },
  { id: 'Hotel', label: 'Hotel', icon: BedDouble },
  { id: 'Visa', label: 'Visa', icon: IdCard },
  { id: 'Air Ticket', label: 'Air Ticket', icon: Send },
];

/**
 * Tabbed Quick Booking Bar overlapping the Hero banner's bottom border,
 * styled in deep sacred teal, burnished temple gold, and crisp white
 * following the user's reference layout.
 */
export const BookingBar: React.FC<BookingBarProps> = ({ onContinue }) => {
  const [activeTab, setActiveTab] = useState<BookingTab>('Transport');

  // Shared / tab-specific fields
  const [pickupCity, setPickupCity] = useState('');
  const [dropCity, setDropCity] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [vehicle, setVehicle] = useState(VEHICLE_OPTIONS[0]);
  const [guests, setGuests] = useState('2');
  const [language, setLanguage] = useState('English');
  const [duration, setDuration] = useState('2 Days / 1 Night');
  const [roomCategory, setRoomCategory] = useState('Boutique Hotel');
  const [visaType, setVisaType] = useState('Tourist e-Visa');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (activeTab === 'Transport') {
      const from = pickupCity.trim() || 'Gaya / Bodh Gaya';
      const to = dropCity.trim() || 'Rajgir & Nalanda';
      onContinue({
        category: 'Transport',
        subject: `${from} → ${to}`,
        pickupCity: from,
        dropCity: to,
        travelDate: travelDate || undefined,
        vehicle,
        guests,
      });
      return;
    }

    if (activeTab === 'Tour Packages') {
      const route = pickupCity.trim() || 'Bodh Gaya · Rajgir · Nalanda';
      onContinue({
        category: 'Tour Packages',
        subject: `${route} (${duration})`,
        pickupCity: route,
        travelDate: travelDate || undefined,
        guests,
      });
      return;
    }

    if (activeTab === 'Tour Guide') {
      const site = pickupCity.trim() || 'Mahabodhi Temple & Bodh Gaya';
      onContinue({
        category: 'Tour Guide',
        subject: `${language} Guide — ${site}`,
        pickupCity: site,
        travelDate: travelDate || undefined,
        language,
        guests,
      });
      return;
    }

    if (activeTab === 'Hotel') {
      const city = pickupCity.trim() || 'Bodh Gaya';
      onContinue({
        category: 'Hotel',
        subject: `${roomCategory} Stay in ${city}`,
        pickupCity: city,
        travelDate: travelDate || undefined,
        guests,
        notes: `Preferred stay: ${roomCategory}`,
      });
      return;
    }

    if (activeTab === 'Visa') {
      const nat = pickupCity.trim() || 'International Pilgrim';
      onContinue({
        category: 'Visa',
        subject: `${visaType} Assistance (${nat})`,
        pickupCity: nat,
        travelDate: travelDate || undefined,
        guests,
        notes: `Visa category: ${visaType}`,
      });
      return;
    }

    // Air Ticket
    const from = pickupCity.trim() || 'Delhi (DEL)';
    const to = dropCity.trim() || 'Gaya (GAY)';
    onContinue({
      category: 'Air Ticket',
      subject: `Flight ${from} → ${to}`,
      pickupCity: from,
      dropCity: to,
      travelDate: travelDate || undefined,
      guests,
    });
  };

  const inputBase =
    'w-full h-[46px] px-3.5 rounded-[12px] border border-[#cfd8d7] bg-white text-[13.5px] text-ink placeholder:text-muted/75 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all';
  const labelBase =
    'block font-heading text-[11px] font-bold tracking-[0.02em] text-primary-dark mb-1.5';

  return (
    <section
      id="quick-booking"
      aria-label="Quick booking and car enquiry bar"
      className="relative z-30 -mt-8 sm:-mt-[78px] mb-6 sm:mb-8"
    >
      <div className="site-container">
        <div className="text-center mb-3 hidden sm:block">
          <p className="font-heading text-[13px] font-extrabold tracking-[0.03em] text-gold drop-shadow-[0_2px_6px_rgba(4,40,44,0.85)]">
            What would you like to book?
          </p>
        </div>

        <div className="bg-white rounded-[22px] border border-gold/50 shadow-[0_22px_50px_rgba(4,40,44,0.20)] overflow-hidden">
          {/* 6-Tab Header Strip */}
          <div
            role="tablist"
            aria-label="Booking categories"
            className="grid grid-cols-3 sm:grid-cols-6 bg-[#F2F5F4] border-b border-line/80"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex flex-col items-center justify-center gap-1.5 sm:gap-2 py-3 sm:py-5 px-1 sm:px-2 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-white text-primary-deep'
                      : 'text-primary-dark/80 hover:bg-white/60 hover:text-primary-deep'
                  }`}
                >
                  <span
                    className={`w-9 h-9 sm:w-12 sm:h-12 rounded-full inline-flex items-center justify-center transition-all ${
                      isActive
                        ? 'bg-primary-dark text-gold shadow-[0_6px_16px_rgba(6,59,64,0.28)] ring-2 ring-gold/40'
                        : 'bg-gold text-primary-deep shadow-sm'
                    }`}
                  >
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="font-heading text-[10px] min-[400px]:text-[10.5px] sm:text-[12px] font-extrabold leading-tight text-center sm:whitespace-nowrap">
                    {tab.label}
                  </span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-[3px] bg-gold"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Inline Fields Row */}
          <form
            onSubmit={handleSubmit}
            className="p-4 sm:p-6 bg-white grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.05fr_1.05fr_0.95fr_1.15fr_auto] gap-3.5 sm:gap-4 items-end"
          >
            {activeTab === 'Transport' && (
              <>
                <div>
                  <label htmlFor="bk-pickup" className={labelBase}>
                    Pickup city
                  </label>
                  <input
                    id="bk-pickup"
                    type="text"
                    value={pickupCity}
                    onChange={(e) => setPickupCity(e.target.value)}
                    placeholder="e.g. Gaya / Bodh Gaya"
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="bk-drop" className={labelBase}>
                    Drop city
                  </label>
                  <input
                    id="bk-drop"
                    type="text"
                    value={dropCity}
                    onChange={(e) => setDropCity(e.target.value)}
                    placeholder="e.g. Varanasi / Rajgir"
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="bk-date" className={labelBase}>
                    Date
                  </label>
                  <div className="relative">
                    <input
                      id="bk-date"
                      type="date"
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      className={`${inputBase} pr-3`}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="bk-vehicle" className={labelBase}>
                    Vehicle
                  </label>
                  <div className="relative">
                    <select
                      id="bk-vehicle"
                      value={vehicle}
                      onChange={(e) => setVehicle(e.target.value)}
                      className={`${inputBase} appearance-none pr-9`}
                    >
                      {VEHICLE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="w-4 h-4 text-primary-dark/70 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </>
            )}

            {activeTab === 'Tour Packages' && (
              <>
                <div>
                  <label htmlFor="bk-circuit" className={labelBase}>
                    Circuit / Site
                  </label>
                  <input
                    id="bk-circuit"
                    type="text"
                    value={pickupCity}
                    onChange={(e) => setPickupCity(e.target.value)}
                    placeholder="e.g. Bodh Gaya & Rajgir"
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="bk-duration" className={labelBase}>
                    Duration
                  </label>
                  <div className="relative">
                    <select
                      id="bk-duration"
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      className={`${inputBase} appearance-none pr-9`}
                    >
                      <option value="1 Full Day">1 Full Day</option>
                      <option value="2 Days / 1 Night">2 Days / 1 Night</option>
                      <option value="4 Days / 3 Nights">4 Days / 3 Nights</option>
                      <option value="8 Days / 7 Nights">8 Days / 7 Nights</option>
                    </select>
                    <ChevronDown
                      className="w-4 h-4 text-primary-dark/70 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="bk-pkg-date" className={labelBase}>
                    Travel Date
                  </label>
                  <input
                    id="bk-pkg-date"
                    type="date"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="bk-pkg-guests" className={labelBase}>
                    Travelers
                  </label>
                  <input
                    id="bk-pkg-guests"
                    type="number"
                    min={1}
                    max={80}
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className={`${inputBase} tabular-nums`}
                  />
                </div>
              </>
            )}

            {activeTab === 'Tour Guide' && (
              <>
                <div>
                  <label htmlFor="bk-site" className={labelBase}>
                    Sacred Site
                  </label>
                  <input
                    id="bk-site"
                    type="text"
                    value={pickupCity}
                    onChange={(e) => setPickupCity(e.target.value)}
                    placeholder="e.g. Mahabodhi Temple"
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="bk-lang" className={labelBase}>
                    Guide Language
                  </label>
                  <div className="relative">
                    <select
                      id="bk-lang"
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                      className={`${inputBase} appearance-none pr-9`}
                    >
                      <option value="English">English</option>
                      <option value="Japanese">Japanese</option>
                      <option value="Hindi">Hindi</option>
                      <option value="Tibetan">Tibetan</option>
                      <option value="Thai">Thai</option>
                    </select>
                    <ChevronDown
                      className="w-4 h-4 text-primary-dark/70 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="bk-guide-date" className={labelBase}>
                    Date
                  </label>
                  <input
                    id="bk-guide-date"
                    type="date"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="bk-guide-guests" className={labelBase}>
                    Group Size
                  </label>
                  <input
                    id="bk-guide-guests"
                    type="number"
                    min={1}
                    max={80}
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className={`${inputBase} tabular-nums`}
                  />
                </div>
              </>
            )}

            {activeTab === 'Hotel' && (
              <>
                <div>
                  <label htmlFor="bk-hotel-city" className={labelBase}>
                    City
                  </label>
                  <input
                    id="bk-hotel-city"
                    type="text"
                    value={pickupCity}
                    onChange={(e) => setPickupCity(e.target.value)}
                    placeholder="e.g. Bodh Gaya / Rajgir"
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="bk-room-cat" className={labelBase}>
                    Stay Category
                  </label>
                  <div className="relative">
                    <select
                      id="bk-room-cat"
                      value={roomCategory}
                      onChange={(e) => setRoomCategory(e.target.value)}
                      className={`${inputBase} appearance-none pr-9`}
                    >
                      <option value="Sanctuary Guesthouse">Sanctuary Guesthouse</option>
                      <option value="Boutique Hotel">Boutique Hotel</option>
                      <option value="4-Star Heritage">4-Star Heritage</option>
                      <option value="Luxury Resort">Luxury Resort</option>
                    </select>
                    <ChevronDown
                      className="w-4 h-4 text-primary-dark/70 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="bk-checkin" className={labelBase}>
                    Check-in
                  </label>
                  <input
                    id="bk-checkin"
                    type="date"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="bk-hotel-guests" className={labelBase}>
                    Guests
                  </label>
                  <input
                    id="bk-hotel-guests"
                    type="number"
                    min={1}
                    max={80}
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className={`${inputBase} tabular-nums`}
                  />
                </div>
              </>
            )}

            {activeTab === 'Visa' && (
              <>
                <div>
                  <label htmlFor="bk-nationality" className={labelBase}>
                    Passport Country
                  </label>
                  <input
                    id="bk-nationality"
                    type="text"
                    value={pickupCity}
                    onChange={(e) => setPickupCity(e.target.value)}
                    placeholder="e.g. Japan / Thailand / USA"
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="bk-visa-type" className={labelBase}>
                    Visa Type
                  </label>
                  <div className="relative">
                    <select
                      id="bk-visa-type"
                      value={visaType}
                      onChange={(e) => setVisaType(e.target.value)}
                      className={`${inputBase} appearance-none pr-9`}
                    >
                      <option value="Tourist e-Visa">Tourist e-Visa</option>
                      <option value="Pilgrimage Group Visa">Pilgrimage Group</option>
                      <option value="India-Nepal Re-entry">India–Nepal Re-entry</option>
                    </select>
                    <ChevronDown
                      className="w-4 h-4 text-primary-dark/70 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="bk-visa-date" className={labelBase}>
                    Arrival Date
                  </label>
                  <input
                    id="bk-visa-date"
                    type="date"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="bk-visa-guests" className={labelBase}>
                    Applicants
                  </label>
                  <input
                    id="bk-visa-guests"
                    type="number"
                    min={1}
                    max={80}
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className={`${inputBase} tabular-nums`}
                  />
                </div>
              </>
            )}

            {activeTab === 'Air Ticket' && (
              <>
                <div>
                  <label htmlFor="bk-from" className={labelBase}>
                    From Airport
                  </label>
                  <input
                    id="bk-from"
                    type="text"
                    value={pickupCity}
                    onChange={(e) => setPickupCity(e.target.value)}
                    placeholder="e.g. Delhi (DEL)"
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="bk-to" className={labelBase}>
                    To Airport
                  </label>
                  <input
                    id="bk-to"
                    type="text"
                    value={dropCity}
                    onChange={(e) => setDropCity(e.target.value)}
                    placeholder="e.g. Gaya (GAY)"
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="bk-air-date" className={labelBase}>
                    Departure Date
                  </label>
                  <div className="relative">
                    <input
                      id="bk-air-date"
                      type="date"
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      className={inputBase}
                    />
                    <Calendar className="hidden" aria-hidden="true" />
                  </div>
                </div>
                <div>
                  <label htmlFor="bk-air-guests" className={labelBase}>
                    Passengers
                  </label>
                  <input
                    id="bk-air-guests"
                    type="number"
                    min={1}
                    max={80}
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className={`${inputBase} tabular-nums`}
                  />
                </div>
              </>
            )}

            {/* Primary Golden Continue Button */}
            <button
              type="submit"
              className="w-full sm:col-span-2 lg:col-span-1 lg:w-auto h-[46px] px-7 sm:px-8 rounded-full bg-gold hover:bg-gold-light text-primary-deep font-heading text-[13px] font-extrabold tracking-[0.02em] shadow-[0_10px_22px_rgba(201,150,34,0.32)] transition-all hover:-translate-y-0.5 inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
