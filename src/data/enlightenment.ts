export interface EnlightenmentWeek {
  week: number;
  title: string;
  paliName: string;
  location: string;
  description: string;
}

export interface PreEnlightenmentStop {
  id: string;
  title: string;
  distance: string;
  summary: string;
}

export interface MonasteryHighlight {
  country: string;
  name: string;
  style: string;
}

export const SEVEN_WEEKS: EnlightenmentWeek[] = [
  {
    week: 1,
    title: 'Bodhi Tree & Vajrasana',
    paliName: 'Bodhipallanka',
    location: 'Directly west of the main sanctum',
    description:
      'Seated unmoving on the Diamond Throne (Vajrasana) beneath the sacred Pipal tree, the Buddha experienced the serene bliss of complete liberation and contemplated the twelve links of Dependent Origination.',
  },
  {
    week: 2,
    title: 'Animeshlochan Chaitya',
    paliName: 'Animisa',
    location: 'Northeast shrine on raised terrace',
    description:
      'In deep gratitude toward the tree that sheltered his awakening, the Buddha stood here gazing unblinkingly at the Bodhi Tree for seven consecutive days.',
  },
  {
    week: 3,
    title: 'The Jewel Walkway',
    paliName: 'Cankamana',
    location: 'North wall of the main temple',
    description:
      'Walking mindfully back and forth along this raised lotus-carved cloister, legend holds that golden lotus blossoms sprang up beneath every step the Buddha took.',
  },
  {
    week: 4,
    title: 'Ratnaghar Chaitya',
    paliName: 'Ratanaghara',
    location: 'Northwest chamber of the complex',
    description:
      'Contemplating the profound Abhidharma (higher philosophical teachings), radiant five-colored light emanated from the Buddha’s body — the inspiration behind today’s international Buddhist flag.',
  },
  {
    week: 5,
    title: 'Ajapala Nigrodha Tree',
    paliName: 'Ajapala',
    location: 'East side of the courtyard',
    description:
      'Seated under the Goatherd’s Banyan Tree, the Buddha answered inquiring Brahmins that true nobility arises from ethical conduct and wisdom rather than birth alone.',
  },
  {
    week: 6,
    title: 'Mucalinda Lake',
    paliName: 'Mucalinda',
    location: 'South lotus pond inside complex',
    description:
      'During a sudden seven-day monsoon storm, the multi-headed serpent king Mucalinda coiled warmly around the meditating Buddha and spread his great hood overhead as a shelter.',
  },
  {
    week: 7,
    title: 'Rajayatana Tree',
    paliName: 'Rajayatana',
    location: 'South-east corner of the grounds',
    description:
      'Two traveling merchant brothers, Tapassu and Bhallika, offered the Buddha honey cakes and rice — his very first meal after enlightenment — becoming the first lay disciples taking refuge.',
  },
];

export const PRE_ENLIGHTENMENT_TRAIL: PreEnlightenmentStop[] = [
  {
    id: 'dungeshwari',
    title: 'Dungeshwari (Mahakala) Caves',
    distance: '12–13 km NE of Bodh Gaya',
    summary:
      'Hillside cave shrines where Siddhartha practiced six years of severe fasting and asceticism before realizing extreme austerity cannot yield awakening.',
  },
  {
    id: 'niranjana',
    title: 'Niranjana (Falgu) River',
    distance: 'Flows east of Mahabodhi',
    summary:
      'Sacred wide river bank where the exhausted ascetic bathed to regain strength, turning decisively toward the balanced Middle Way.',
  },
  {
    id: 'sujata-garh',
    title: 'Sujata Garh Stupa (Bakraur)',
    distance: 'Across river in Bakraur village',
    summary:
      'Ancient brick stupa honoring Sujata, who offered a golden bowl of sweet rice-milk (kheer) that nourished Siddhartha on the eve of enlightenment.',
  },
];

export const INTERNATIONAL_MONASTERIES: MonasteryHighlight[] = [
  { country: 'Thailand', name: 'Wat Thai Buddhagaya', style: 'Tiered golden roofs & ornate eaves' },
  { country: 'Japan', name: 'Indosan Nipponji', style: 'Minimal wooden pagoda & calm garden' },
  { country: 'Tibet', name: 'Karma Temple', style: 'Vibrant murals, prayer wheels & butter lamps' },
  { country: 'Bhutan', name: 'Royal Bhutan Monastery', style: 'Carved clay narratives of the Buddha’s life' },
  { country: 'Myanmar', name: 'Burmese Vihara', style: 'Serene meditation hall & tranquil grounds' },
  { country: 'Vietnam', name: 'Vietnam Phat Quoc Tu', style: 'Traditional arched pavilion & peaceful pond' },
];
