export interface ServiceItem {
  id: string;
  titleLines: [string, string];
  icon: 'plane' | 'building' | 'passport' | 'bus' | 'ticket' | 'beach';
  description: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'airport',
    titleLines: ['GAYA AIRPORT', '9 KM · 20 MIN'],
    icon: 'plane',
    description:
      'Bodh Gaya / Gaya International Airport (GAY) sits 8–9 km north with domestic links and seasonal pilgrim charters from Thailand, Vietnam, Bhutan, and Sri Lanka. Patna Airport (PAT) is 105 km away.',
  },
  {
    id: 'rail',
    titleLines: ['GAYA JUNCTION', '14 KM RAIL HUB'],
    icon: 'bus',
    description:
      'Major express and Rajdhani trains connect Gaya Junction to Delhi, Kolkata, Varanasi, Patna, and Mumbai. Taxis and e-rickshaws reach Mahabodhi Temple in 30–45 minutes.',
  },
  {
    id: 'season',
    titleLines: ['BEST SEASON', 'OCT TO MARCH'],
    icon: 'beach',
    description:
      'Pleasant daytime weather (22–24°C) and cool nights (8–10°C) align with major international monastic chanting festivals. Summers (May–June) routinely exceed 40–45°C.',
  },
  {
    id: 'rules',
    titleLines: ['NO-PHONE', 'SECURITY RULE'],
    icon: 'passport',
    description:
      'Mobile phones, cameras, and recording electronics are strictly prohibited inside the Mahabodhi Temple core zone. Free deposit lockers and shoe racks sit just outside security gates.',
  },
  {
    id: 'monasteries',
    titleLines: ['45+ GLOBAL', 'MONASTERIES'],
    icon: 'building',
    description:
      'Explore architectural treasures from Thailand (Wat Thai), Japan (Indosan Nipponji), Tibet (Karma Temple), Bhutan, Myanmar, Vietnam, and Taiwan within walking distance.',
  },
  {
    id: 'daytrip',
    titleLines: ['RAJGIR–NALANDA', 'DAY LOOP'],
    icon: 'ticket',
    description:
      'Hire a private AC cab from Bodh Gaya to Rajgir (78 km / 2–2.5 hrs) for Vulture Peak and Shanti Stupa, then drive 30 minutes north to Nalanda University’s UNESCO brick ruins.',
  },
];
