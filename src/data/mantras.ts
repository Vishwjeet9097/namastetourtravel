export interface SacredMantra {
  id: string;
  script: string;
  scriptFont: 'tibetan' | 'devanagari';
  transliteration: string;
  translation: string;
  origin: string;
  reflection: string;
}

export const SACRED_MANTRAS: SacredMantra[] = [
  {
    id: 'om-mani',
    script: 'ཨོཾ་མ་ཎི་པདྨེ་ཧཱུྃ',
    scriptFont: 'tibetan',
    transliteration: 'Om Mani Padme Hum',
    translation: 'The jewel is in the lotus',
    origin: 'Tibetan Buddhist Tradition · Bodh Gaya Chants',
    reflection:
      'Invokes boundless compassion (Avalokiteshvara). Spoken softly while circumambulating the Mahabodhi Temple and turning prayer wheels.',
  },
  {
    id: 'refuge',
    script: 'बुद्धं शरणं गच्छामि',
    scriptFont: 'devanagari',
    transliteration: 'Buddham Saranam Gacchami',
    translation: 'I take refuge in the Buddha',
    origin: 'Pali Triple Gem (Tiratana)',
    reflection:
      'Chanted daily at dawn beneath the sacred Bodhi Tree alongside Dharma (teachings) and Sangha (the awakened community).',
  },
  {
    id: 'lamp',
    script: 'अप्प दीपो भव',
    scriptFont: 'devanagari',
    transliteration: 'Appa Dipo Bhava',
    translation: 'Be a lamp unto yourself',
    origin: 'Mahaparinibbana Sutta · Final Guidance',
    reflection:
      'Encourages every pilgrim walking from Bodh Gaya to Rajgir and Vaishali to cultivate clarity, mindfulness, and inner peace.',
  },
  {
    id: 'peace',
    script: 'सर्वे भवन्तु सुखिनः',
    scriptFont: 'devanagari',
    transliteration: 'Sabbe Satta Sukhi Hontu',
    translation: 'May all beings be peaceful and happy',
    origin: 'Metta Bhavana · Loving-Kindness Blessing',
    reflection:
      'Offered silently across international monasteries—from Wat Thai to Indosan Nipponji—for harmony throughout the world.',
  },
];
