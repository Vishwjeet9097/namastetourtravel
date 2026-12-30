export interface Tour {
  id: string;
  title: string;
  duration: string;
  price: string;
  departure: string;
  category: 'domestic' | 'international';
  badgeLabel: string;
  image: string;
  alt: string;
  location: string;
  coordinates: { lat: number; lng: number };
  highlights: string[];
  itinerary: string[];
  summary: string;
  rating: string;
  groupSize: string;
}

export const SITE_ASSETS = {
  hero: '/src/assets/images/hero_mahabodhi_temple_1797867022233.jpg',
  servicesSuitcase: '/src/assets/images/guide_bodhi_lotus_1797867027114.jpg',
  newsletterCoast: '/src/assets/images/site_rajgir_shanti_stupa_1797867023820.jpg',
};

export const ORIGIN_HUB = {
  name: 'Bodh Gaya',
  subtitle: 'Mahabodhi Temple Complex (UNESCO)',
  coordinates: { lat: 24.6961, lng: 84.9912 },
};

export const TOURS: Tour[] = [
  {
    id: 'mahabodhi-temple',
    title: 'Mahabodhi Temple Complex',
    duration: 'UNESCO Site · Est. 3rd C. BCE',
    price: '55m Shikhara Spire',
    departure: 'Open 5:00 AM – 9:00 PM',
    category: 'domestic',
    badgeLabel: 'BODH GAYA CORE',
    image: '/src/assets/images/site_mahabodhi_1797867023114.jpg',
    alt: 'Mahabodhi Temple pyramidal brick spire and carved sandstone railings in Bodh Gaya',
    location: 'Bodh Gaya, Bihar, India',
    coordinates: { lat: 24.6961, lng: 84.9912 },
    summary:
      'Inscribed as a UNESCO World Heritage Site in 2002, the Mahabodhi Temple marks the sacred spot where Prince Siddhartha Gautama attained supreme enlightenment (Bodhi) and became the Buddha. Originally founded by Emperor Ashoka (~260 BCE) and rebuilt during the Gupta period (5th–6th C. CE), it is one of India’s oldest surviving brick temples.',
    highlights: [
      'Sacred Bodhi Tree (descendant of the original Pipal tree)',
      'Vajrasana (Diamond Throne) placed by Emperor Ashoka',
      'Gilded Buddha inside the sanctum in Bhumisparsha Mudra',
      'Seven Sacred Weeks shrines & Mucalinda Lotus Lake',
    ],
    itinerary: [
      'Origin: First shrine and polished sandstone Vajrasana erected by Emperor Ashoka around 260 BCE.',
      'Architecture: 50–55m straight-sided pyramidal shikhara flanked by four smaller corner towers.',
      'Visiting Rule: Mobile phones and cameras are strictly prohibited inside the core complex; free lockers sit outside the gate.',
      'Best Darshan: Early sunrise chanting (5:30–7:00 AM) or tranquil twilight circumambulation.',
    ],
    rating: 'UNESCO 2002',
    groupSize: 'ID #1056',
  },
  {
    id: 'rajgir-circuit',
    title: 'Rajgir: Vulture Peak & Shanti Stupa',
    duration: '78 km · 2–2.5 hrs from Bodh Gaya',
    price: 'Ancient Magadha Capital',
    departure: 'First Council · Lotus Sutra',
    category: 'international',
    badgeLabel: 'NEARBY CIRCUIT',
    image: '/src/assets/images/site_rajgir_shanti_stupa_1797867023820.jpg',
    alt: 'Gleaming white Vishwa Shanti Stupa peace pagoda atop forested Ratnagiri Hill in Rajgir',
    location: 'Rajgir, Nalanda District, Bihar',
    coordinates: { lat: 25.0029, lng: 85.4216 },
    summary:
      'Encircled by five forested hills, ancient Rajagriha was the Buddha’s most beloved retreat. Atop Vulture Peak (Gridhrakuta) he delivered the Lotus and Heart Sutras; at Saptaparni Cave 500 monks convened the First Buddhist Council shortly after his Parinirvana.',
    highlights: [
      'Vulture Peak (Gridhrakuta) meditation caves & stone trail',
      'Vishwa Shanti Stupa (World Peace Pagoda) via ropeway chairlift',
      'Venuvana Bamboo Grove — first land gifted by King Bimbisara',
      'Saptaparni Cave — site of the First Buddhist Council',
    ],
    itinerary: [
      'Morning: Depart Bodh Gaya early (6:30 AM) along the scenic 78 km road toward Rajgir.',
      'Late Morning: Ride the Ratnagiri chairlift to Vishwa Shanti Stupa, then walk up to Vulture Peak.',
      'Afternoon: Visit peaceful Venuvana Bamboo Grove and pond, plus Saptaparni Cave trail on Vaibhara Hill.',
      'Extension: Continue just 12–15 km north (30 min) to pair with Nalanda University ruins.',
    ],
    rating: '5 Hills Valley',
    groupSize: 'Half / Full Day',
  },
  {
    id: 'great-buddha-monasteries',
    title: 'Great Buddha Statue & Monasteries',
    duration: '80 ft (24m) Sandstone & Granite',
    price: 'Consecrated Nov 1989',
    departure: '45+ International Temples',
    category: 'domestic',
    badgeLabel: 'BODH GAYA CORE',
    image: '/src/assets/images/site_great_buddha_1797867024192.jpg',
    alt: 'Monumental 80-foot seated Great Buddha Statue on a pink lotus pedestal in Bodh Gaya',
    location: 'Bodh Gaya Monastery Quarter',
    coordinates: { lat: 24.6904, lng: 84.9822 },
    summary:
      'Standing 80 feet (24 meters) tall in deep Dhyana Mudra upon a carved lotus pedestal, the Great Buddha Statue was the first monumental Buddha built in modern India, consecrated by the 14th Dalai Lama in 1989. Surrounding lanes host over 45 national monasteries reflecting global Buddhist artistry.',
    highlights: [
      'Hollow interior housing thousands of small bronze Buddha images',
      'Wat Thai Buddhagaya with ornate tiered golden roofs',
      'Indosan Nipponji Japanese wooden pagoda temple',
      'Royal Bhutan, Tibetan Karma, Burmese & Vietnamese temples',
    ],
    itinerary: [
      'Start: Morning stillness at the Great Buddha Statue gardens (open 7:00 AM–12:00 PM & 2:00–5:30 PM).',
      'Walk East: Explore the gilded Royal Bhutan Monastery and intricate clay wall reliefs.',
      'Midday: Admire the soaring traditional architecture of Wat Thai and Tibetan Karma Temple.',
      'Afternoon: Quiet tea and reflection near Indosan Nipponji before crossing to Sujata Garh.',
    ],
    rating: 'Dhyana Mudra',
    groupSize: '45+ Traditions',
  },
  {
    id: 'nalanda-vaishali',
    title: 'Nalanda University & Vaishali',
    duration: '90 km · 5th–12th C. CE Ruins',
    price: 'UNESCO World Heritage',
    departure: 'Sariputta Stupa & Ashoka Pillar',
    category: 'international',
    badgeLabel: 'NEARBY CIRCUIT',
    image: '/src/assets/images/site_nalanda_ruins_1797867024145.jpg',
    alt: 'Red-brick ancient monastery courtyards and Sariputta Stupa at Nalanda Mahavihara ruins',
    location: 'Nalanda & Vaishali, Bihar',
    coordinates: { lat: 25.1357, lng: 85.4449 },
    summary:
      'Nalanda Mahavihara flourished from the 5th to 12th century CE as the world’s premier residential university, hosting 10,000+ scholars from across Asia. Further north, Vaishali marks where the Buddha gave his final sermon, founded the order of nuns (Bhikkhuni Sangha), and hosted the Second Buddhist Council.',
    highlights: [
      'Great Stupa of Sariputta & red-brick monastic courtyards',
      'Nalanda Archaeological Museum & Xuanzang Memorial Hall',
      'Vaishali Ashoka Lion Pillar at Kolhua (monolithic sandstone)',
      'Buddha’s Relic Stupa I & Kutagarasala Vihara pond',
    ],
    itinerary: [
      'Nalanda Ruins: Walk the 11 excavated red-brick monasteries and ancient lecture halls (2–3 hrs).',
      'Museum: View rare bronze sculptures, seals, and manuscripts documenting Xuanzang’s 7th-century stay.',
      'Vaishali Loop: Visit the polished red sandstone Ashoka Pillar marking the Buddha’s last sermon.',
      'Sacred Relic: Pause at the brick Relic Stupa holding one of the eight original portions of ashes.',
    ],
    rating: '10,000+ Scholars',
    groupSize: 'UNESCO #1502',
  },
];
