export type PageId = 'home' | 'tours' | 'about' | 'guide' | 'contact';

export interface TourPackage {
  id: string;
  title: string;
  subtitle: string;
  category: 'buddhist-circuit' | 'short-pilgrimage' | 'heritage-culture';
  categoryLabel: string;
  duration: string;
  route: string;
  priceFrom: string;
  bestSeason: string;
  languages: string[];
  image: string;
  alt: string;
  summary: string;
  highlights: string[];
  inclusions: string[];
  featured?: boolean;
}

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: 'classic-buddhist-circuit',
    title: 'Classic Buddhist Circuit',
    subtitle: 'Eight Great Holy Places of the Buddha',
    category: 'buddhist-circuit',
    categoryLabel: 'Buddhist Circuit',
    duration: '8 Days / 7 Nights',
    route: 'Bodh Gaya → Rajgir → Nalanda → Vaishali → Kushinagar → Lumbini → Sarnath',
    priceFrom: 'On Request · Private & Group',
    bestSeason: 'Oct – Mar',
    languages: ['English', 'Japanese', 'Hindi', 'Tibetan'],
    image: '/src/assets/images/site_mahabodhi_1797867023114.jpg',
    alt: 'Mahabodhi Temple spire rising above sandstone railings in Bodh Gaya',
    summary:
      'Follow the complete footsteps of Lord Buddha from his birthplace in Lumbini to his awakening beneath the Bodhi Tree, his first teaching at Sarnath, and his Mahaparinirvana in Kushinagar—led by knowledgeable heritage guides.',
    highlights: [
      'Sunrise meditation at Mahabodhi Temple & Vajrasana Throne',
      'Vulture Peak (Gridhrakuta) climb & Vishwa Shanti Stupa ropeway',
      'UNESCO ruins of ancient Nalanda Mahavihara University',
      'Mayadevi Temple (Lumbini), Dhamek Stupa (Sarnath) & Parinirvana Stupa',
    ],
    inclusions: [
      'Private AC vehicle with dedicated pilgrimage chauffeur',
      'Scholar-led English or multilingual tour guide',
      'Handpicked heritage hotels & vegetarian meal options',
      'Entry assistance, mineral water & temple locker guidance',
    ],
    featured: true,
  },
  {
    id: 'bodhgaya-awakening',
    title: 'Bodh Gaya Awakening Immersion',
    subtitle: 'Mahabodhi, Seven Weeks & Global Monasteries',
    category: 'short-pilgrimage',
    categoryLabel: 'Short Pilgrimage',
    duration: '2 Days / 1 Night',
    route: 'Bodh Gaya → Dungeshwari Caves → Sujata Garh → Monastery Quarter',
    priceFrom: 'Custom Private Quote',
    bestSeason: 'Year-round (Best Oct–Mar)',
    languages: ['English', 'Japanese', 'Thai', 'Hindi'],
    image: '/src/assets/images/site_great_buddha_1797867024192.jpg',
    alt: 'Monumental 80-foot Great Buddha Statue seated in meditation in Bodh Gaya',
    summary:
      'A calm, unhurried two-day immersion for pilgrims and mindful travelers wanting deep context on the Seven Sacred Weeks (Sattasattaha), the pre-enlightenment austerity trail, and Bodh Gaya’s 45+ international temples.',
    highlights: [
      'Guided walk through all Seven Sacred Weeks inside Mahabodhi',
      'Morning visit to Dungeshwari (Mahakala) meditation caves',
      'Cross Niranjana River to Sujata Garh & offering stupa',
      'Architecture walk: Great Buddha Statue, Wat Thai, Bhutan & Japanese temples',
    ],
    inclusions: [
      'Dedicated licensed local Bodh Gaya specialist guide',
      'Private sedan or SUV for Dungeshwari & Sujata Garh',
      'Flexible dawn chanting & evening butter-lamp timing',
      'Curated monastery etiquette & photography briefing',
    ],
    featured: true,
  },
  {
    id: 'rajgir-nalanda-scholar-loop',
    title: 'Rajgir & Nalanda Scholar Loop',
    subtitle: 'Ancient Magadha Hills & Monastic University',
    category: 'short-pilgrimage',
    categoryLabel: 'Short Pilgrimage',
    duration: '1 Full Day (10 hrs)',
    route: 'Bodh Gaya → Rajgir → Vulture Peak → Nalanda Ruins → Bodh Gaya',
    priceFrom: 'Day Excursion · Private AC Cab',
    bestSeason: 'Oct – Mar',
    languages: ['English', 'Japanese', 'Hindi'],
    image: '/src/assets/images/site_rajgir_shanti_stupa_1797867023820.jpg',
    alt: 'White Vishwa Shanti Stupa glowing atop green hills of Rajgir',
    summary:
      'Journey through the forested five-hill valley of ancient Rajagriha, where the Lotus Sutra was taught, before stepping into the awe-inspiring red-brick courtyards of Nalanda University—home to 10,000 scholars a millennium ago.',
    highlights: [
      'Ratnagiri Hill ropeway to Vishwa Shanti Stupa (World Peace Pagoda)',
      'Scenic stone path to Vulture Peak & Bimbisara meditation ledges',
      'Venuvana Bamboo Grove & Saptaparni First Council site',
      'Guided walk of Sariputta Stupa, Nalanda Museum & Xuanzang Memorial',
    ],
    inclusions: [
      'Comfortable AC car with experienced hill-route driver',
      'Ropeway ticket coordination & monument timing',
      'Archaeological storytelling covering Xuanzang & Faxian records',
      'Clean vegetarian lunch stop recommendation in Rajgir',
    ],
  },
  {
    id: 'sacred-bihar-heritage',
    title: 'Sacred Bihar Heritage Trail',
    subtitle: 'Bodh Gaya, Rajgir, Nalanda & Vaishali',
    category: 'buddhist-circuit',
    categoryLabel: 'Buddhist Circuit',
    duration: '4 Days / 3 Nights',
    route: 'Bodh Gaya → Rajgir → Nalanda → Patna → Vaishali',
    priceFrom: 'Custom Private Quote',
    bestSeason: 'Oct – Mar',
    languages: ['English', 'Japanese', 'Hindi'],
    image: '/src/assets/images/site_nalanda_ruins_1797867024145.jpg',
    alt: 'Red-brick ancient monastic ruins at Nalanda Mahavihara University',
    summary:
      'Ideal for travelers flying into Gaya or Patna who want to experience the complete heartland of early Buddhism in Bihar—including Vaishali’s Ashoka Lion Pillar and Relic Stupa.',
    highlights: [
      'Complete Mahabodhi Complex & Seven Sacred Weeks walk',
      'Two days covering Rajgir hills, hot springs & Nalanda ruins',
      'Bihar Museum Buddhist Galleries & Patna riverside evening',
      'Vaishali Relic Stupa, Ashoka Pillar & Kutagarasala Vihara',
    ],
    inclusions: [
      'Airport/railway transfers (Gaya or Patna)',
      '3 nights boutique stay with daily breakfast',
      'Private AC transport & licensed scholar guide',
      '24/7 local pilgrim support desk',
    ],
  },
  {
    id: 'golden-triangle-sarnath',
    title: 'Heritage India & Taj Extension',
    subtitle: 'Delhi, Agra Taj Mahal, Varanasi & Bodh Gaya',
    category: 'heritage-culture',
    categoryLabel: 'Heritage & Culture',
    duration: '6 Days / 5 Nights',
    route: 'Delhi → Agra (Taj Mahal) → Varanasi & Sarnath → Bodh Gaya',
    priceFrom: 'Tailor-Made Private Tour',
    bestSeason: 'Oct – Mar',
    languages: ['English', 'Japanese', 'Hindi'],
    image: '/src/assets/images/hero_mahabodhi_temple_1797867022233.jpg',
    alt: 'Sunrise over sacred temple reflection pool and pilgrims walking',
    summary:
      'Inspired by classic scholar-led Indian journeys: pair the timeless beauty of the Taj Mahal at sunrise with Varanasi’s Ganga Aarti, Sarnath’s Dhamek Stupa, and peaceful days in Bodh Gaya.',
    highlights: [
      'Sunrise visit to the Taj Mahal & Agra Fort heritage tour',
      'Evening Ganga Aarti boat ride & morning Sarnath excursion',
      'Seamless rail or flight link from Varanasi to Gaya/Bodh Gaya',
      'Evening butter-lamp prayer offering at Mahabodhi Temple',
    ],
    inclusions: [
      'Domestic flight or express rail coordination',
      'Curated 4-star heritage & boutique accommodations',
      'City-specific certified guides across Delhi, Agra, Varanasi & Gaya',
      'End-to-end luggage, driver & concierge support',
    ],
  },
  {
    id: 'mindful-retreat-package',
    title: 'Mindful Retreat & Chanting Stay',
    subtitle: 'Quiet Days, Meditation & Local Craft',
    category: 'heritage-culture',
    categoryLabel: 'Heritage & Culture',
    duration: '5 Days / 4 Nights',
    route: 'Bodh Gaya Sanctuary → Quiet Temples → Sujata Village → Root Institute Area',
    priceFrom: 'Small Group / Solo Friendly',
    bestSeason: 'Nov – Feb',
    languages: ['English', 'Tibetan', 'Hindi'],
    image: '/src/assets/images/guide_bodhi_lotus_1797867027114.jpg',
    alt: 'Tibetan singing bowl, prayer beads, pink lotus and Bodhi leaves',
    summary:
      'Designed for solo pilgrims, wellness seekers, and small sanghas looking to slow down—blending unhurried temple sitting hours, guided sutra reading, singing-bowl sound calm, and respectful village walks.',
    highlights: [
      'Reserved quiet mornings beneath the Bodhi Tree gardens',
      'Optional group meditation & monastery chanting attendance',
      'Guided singing-bowl, prayer-flag & butter-lamp cultural session',
      'Slow vegetarian dining & peaceful garden accommodation',
    ],
    inclusions: [
      'Serene sanctuary guesthouse or boutique hotel near the temple',
      'Daily wholesome vegetarian breakfast & herbal tea',
      'Local cultural host & flexible daily schedule',
      'Gaya Airport pick-up and drop-off',
    ],
  },
];

export interface AboutPillar {
  title: string;
  sanskritTerm: string;
  description: string;
}

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    title: 'Scholar-Led Insight',
    sanskritTerm: 'Prajñā · Wisdom',
    description:
      'Every itinerary is grounded in archaeological records, Pali texts, and travelogues of Xuanzang and Faxian—turning sightseeing into meaningful understanding.',
  },
  {
    title: 'Multilingual Guidance',
    sanskritTerm: 'Maitrī · Connection',
    description:
      'Communicate effortlessly with certified guides fluent in English, Japanese, Hindi, Tibetan, and Thai—welcoming pilgrims from across the globe.',
  },
  {
    title: 'Mindful & Punctual Care',
    sanskritTerm: 'Śīla · Integrity',
    description:
      'Transparent pricing, clean modern vehicles, realistic driving paces for seniors, and punctual airport/station meet-and-greets with zero hidden surprises.',
  },
  {
    title: 'Rooted in Bodh Gaya',
    sanskritTerm: 'Karuṇā · Service',
    description:
      'Based right near Birla Dharmshala in Bodh Gaya, our local team supports respectful temple etiquette and regional artisans.',
  },
];

export interface TeamSpecialist {
  name: string;
  role: string;
  languages: string[];
  experience: string;
  focus: string;
}

export const TEAM_SPECIALISTS: TeamSpecialist[] = [
  {
    name: 'Lead Buddhist Heritage Scholar',
    role: 'Founder & Senior Circuit Historian',
    languages: ['English', 'Japanese', 'Hindi'],
    experience: '12+ Years Guiding',
    focus: 'Specializing in Mauryan & Gupta temple iconography, Bodh Gaya excavations, and Japanese pilgrim groups.',
  },
  {
    name: 'Monastic & Cultural Liaison',
    role: 'Temple Etiquette & Chanting Host',
    languages: ['English', 'Tibetan', 'Hindi'],
    experience: '9+ Years Experience',
    focus: 'Coordinating monastery visits, morning butter-lamp offerings, and quiet retreat pacing across 45+ global temples.',
  },
  {
    name: 'Pilgrimage Operations Lead',
    role: 'Transport, Stays & Senior Care',
    languages: ['English', 'Hindi'],
    experience: '10+ Years Logistics',
    focus: 'Managing Gaya Airport transfers, Rajgir–Nalanda day loops, clean AC fleets, and seamless multi-city rail connections.',
  },
];

export interface TravelSeason {
  name: string;
  months: string;
  temp: string;
  badge: string;
  badgeTone: 'green' | 'gold' | 'teal';
  notes: string;
}

export const TRAVEL_SEASONS: TravelSeason[] = [
  {
    name: 'Winter Pilgrimage Season',
    months: 'October – March',
    temp: '22–24°C Day · 8–10°C Night',
    badge: 'Best Time to Visit',
    badgeTone: 'green',
    notes:
      'Crisp, sunny skies ideal for walking Vulture Peak and Nalanda ruins. Aligns with international chanting ceremonies, Kagyu Monlam, and Nyingma Monlam.',
  },
  {
    name: 'Spring & Vesak Season',
    months: 'April – May',
    temp: '34–42°C Day · 22–26°C Night',
    badge: 'Buddha Purnima',
    badgeTone: 'gold',
    notes:
      'Warm afternoons suited for early dawn temple darshan (5:00–8:00 AM) and tranquil twilight circumambulation. Celebrate Vesak under full moon light.',
  },
  {
    name: 'Monsoon Retreat Season',
    months: 'June – September',
    temp: '28–34°C · Lush Green Hills',
    badge: 'Peaceful & Quiet',
    badgeTone: 'teal',
    notes:
      'Verdant lotus ponds, quiet temple courtyards, and lush Rajgir valley hills—echoing the traditional Vassa rains retreat season for contemplative travelers.',
  },
];

export const DISTANCE_TABLE = [
  { place: 'Gaya International Airport (GAY)', distance: '9 km', time: '20 min' },
  { place: 'Gaya Junction Railway Station', distance: '14 km', time: '30–40 min' },
  { place: 'Dungeshwari (Mahakala) Caves', distance: '12 km', time: '30 min' },
  { place: 'Rajgir (Vulture Peak & Shanti Stupa)', distance: '78 km', time: '2 – 2.5 hrs' },
  { place: 'Nalanda University Ruins (UNESCO)', distance: '90 km', time: '2.5 – 3 hrs' },
  { place: 'Patna Airport & Bihar Museum', distance: '110 km', time: '3 – 3.5 hrs' },
  { place: 'Vaishali Relic Stupa & Ashoka Pillar', distance: '195 km', time: '5 hrs' },
  { place: 'Varanasi & Sarnath (Dhamek Stupa)', distance: '250 km', time: '5.5 – 6 hrs' },
];

export const TEMPLE_RULES = [
  {
    title: 'No Phones or Cameras Inside Core Zone',
    detail:
      'Mobile phones, smartwatches with cameras, and DSLR cameras are strictly not permitted inside the Mahabodhi Temple compound. Free staffed deposit lockers sit right beside the security gate.',
  },
  {
    title: 'Modest Dress & Footwear Etiquette',
    detail:
      'Wear clothing covering shoulders and knees. Shoes and sandals must be removed before entering the marble courtyard; free shoe counters are available—bring cotton socks in winter or summer heat.',
  },
  {
    title: 'Temple Timings & Free Entry',
    detail:
      'Open daily from 5:00 AM to 9:00 PM with free entry for pilgrims of all traditions. Dawn chanting (5:30–7:00 AM) and sunset lamp lighting offer the most serene atmosphere.',
  },
  {
    title: 'Clockwise Circumambulation (Parikrama)',
    detail:
      'Walk gently clockwise around the main temple and Bodhi Tree enclosure, keeping voices hushed inside meditation lawns and never picking leaves directly from the sacred tree.',
  },
];

export interface TravelFaq {
  question: string;
  answer: string;
}

export const TRAVEL_FAQS: TravelFaq[] = [
  {
    question: 'How many days do I need for Bodh Gaya, Rajgir, and Nalanda?',
    answer:
      'Three full days is ideal for a relaxed pace: 1.5–2 days in Bodh Gaya (Mahabodhi Temple, Seven Weeks, Great Buddha Statue, Dungeshwari Caves, Sujata Garh, and international monasteries) plus 1 full day covering Rajgir and Nalanda together.',
  },
  {
    question: 'Can I book a private tour with a Japanese or Tibetan-speaking guide?',
    answer:
      'Yes. Through our multilingual pilgrim desk, you can request licensed guides fluent in English, Japanese, Hindi, Tibetan, or Thai—matched to your itinerary focus and preferred pace.',
  },
  {
    question: 'Is the climb to Vulture Peak suitable for senior travelers?',
    answer:
      'The stone path up Vulture Peak has gentle inclines and resting benches, and Vishwa Shanti Stupa on neighboring Ratnagiri Hill is easily accessed via the chairlift ropeway. Optional palanquin (doli) assistance is also available locally.',
  },
  {
    question: 'What kind of meals are available during the pilgrimage?',
    answer:
      'Bodh Gaya offers wholesome vegetarian Indian, Tibetan, Thai, Japanese, and continental options at clean monastery cafes and hotel restaurants. We happily tailor stops for vegan, Jain, or gluten-free preferences.',
  },
  {
    question: 'Are international flights available directly into Gaya Airport?',
    answer:
      'Yes. Gaya International Airport (GAY), just 9 km from Mahabodhi Temple, receives regular domestic flights (Delhi, Kolkata, Varanasi) as well as seasonal pilgrim flights from Thailand, Vietnam, Bhutan, Myanmar, and Sri Lanka.',
  },
  {
    question: 'Can we customize an itinerary covering Varanasi, Sarnath, Kushinagar & Lumbini?',
    answer:
      'Absolutely. All multi-day Buddhist Circuit packages can be fully customized around your arrival city (Delhi, Varanasi, Gaya, or Patna), travel dates, preferred hotel category, and comfort pacing.',
  },
];

export const OFFICE_INFO = {
  brand: 'Namasté Tour & Travels',
  addressLine1: 'Near Birla Dharmshala',
  addressLine2: 'Bodh Gaya, Gaya, Bihar 824231, India',
  phone: '+91 6205 146 060',
  phoneHref: 'tel:+916205146060',
  whatsapp: '+91 6205 146 060',
  email: 'namastetourtrav@gmail.com',
  hours: 'Daily: 05:00 – 21:00 IST (Pilgrim Desk)',
  note: 'Licensed Buddhist Circuit & Heritage Tour Desk serving solo pilgrims, families, and monastic groups.',
};
