export interface FleetVehicle {
  id: string;
  name: string;
  models: string;
  category: string;
  seats: string;
  luggage: string;
  idealFor: string;
  routes: string;
  features: string[];
  accentTag?: string;
}

export const VEHICLE_OPTIONS = [
  'Sedan (Swift Dzire / Etios)',
  'SUV (Innova Crysta / Ertiga)',
  'Tempo Traveller (12–17 Seater)',
  'Luxury AC Coach (27–45 Seater)',
];

export const FLEET_VEHICLES: FleetVehicle[] = [
  {
    id: 'executive-sedan',
    name: 'Executive Sedan',
    models: 'Swift Dzire · Toyota Etios',
    category: 'Car',
    seats: 'Up to 4 Pax',
    luggage: '2–3 Bags',
    idealFor: 'Solo pilgrims, couples & airport pickups',
    routes: 'Gaya Airport · Bodh Gaya · Rajgir · Nalanda',
    features: ['Chilled AC', 'Clean Pushback Seats', 'Local Verified Chauffeur'],
  },
  {
    id: 'pilgrimage-suv',
    name: 'Pilgrimage SUV',
    models: 'Innova Crysta · Maruti Ertiga',
    category: 'SUV',
    seats: '6 – 7 Pax',
    luggage: '4–5 Bags',
    idealFor: 'Families, seniors & multi-day Buddhist Circuit',
    routes: 'Bodh Gaya · Varanasi · Patna · Kushinagar',
    features: ['Extra Legroom', 'Highway Comfort', 'Luggage Carrier'],
    accentTag: 'Most Booked',
  },
  {
    id: 'tempo-traveller',
    name: 'Tempo Traveller',
    models: 'Force Urbania / Deluxe 12–17S',
    category: 'Van',
    seats: '12 – 17 Pax',
    luggage: '12+ Bags',
    idealFor: 'Small sanghas, monk groups & large families',
    routes: 'Full 8-Site Buddhist Circuit & Lumbini',
    features: ['Reclining Seats', 'Dual AC Vents', 'Dedicated Sound System'],
  },
  {
    id: 'luxury-coach',
    name: 'Luxury AC Coach',
    models: 'Tourist Volvo / 27–45 Seater',
    category: 'Coach',
    seats: '27 – 45 Pax',
    luggage: 'Underbelly Hold',
    idealFor: 'International monastery delegations & retreats',
    routes: 'Delhi · Agra · Varanasi · Bodh Gaya · Nepal',
    features: ['Air Suspension', 'Onboard Mic', 'Senior-Easy Entry'],
  },
];
