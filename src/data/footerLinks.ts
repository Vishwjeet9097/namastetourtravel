import { PageId } from './pages';

export interface FooterColumn {
  title: string;
  links: { label: string; href: string; page: PageId }[];
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: 'PAGES',
    links: [
      { label: 'Home', href: '#home', page: 'home' },
      { label: 'Tours & Packages', href: '#tours', page: 'tours' },
      { label: 'About Us', href: '#about', page: 'about' },
      { label: 'Travel Guide & FAQ', href: '#guide', page: 'guide' },
      { label: 'Contact Us', href: '#contact', page: 'contact' },
    ],
  },
  {
    title: 'SACRED CIRCUIT',
    links: [
      { label: 'Classic Buddhist Circuit', href: '#tours', page: 'tours' },
      { label: 'Bodh Gaya Awakening', href: '#tours', page: 'tours' },
      { label: 'Rajgir & Nalanda Loop', href: '#tours', page: 'tours' },
      { label: 'Sacred Bihar Heritage', href: '#tours', page: 'tours' },
      { label: 'Taj & Sarnath Extension', href: '#tours', page: 'tours' },
    ],
  },
  {
    title: 'PILGRIM INFO',
    links: [
      { label: 'Best Season (Oct–Mar)', href: '#guide', page: 'guide' },
      { label: 'Temple Rules & Lockers', href: '#guide', page: 'guide' },
      { label: 'Gaya Airport & Rail', href: '#guide', page: 'guide' },
      { label: 'Road Distance Chart', href: '#guide', page: 'guide' },
      { label: 'Custom Inquiry Desk', href: '#contact', page: 'contact' },
    ],
  },
];

export const FOOTER_COPYRIGHT =
  '© 2026 Namasté Tour & Travels · Bodh Gaya Sacred Circuit.';
export const FOOTER_TAGLINE = [
  'Walking the path of awakening across Bihar.',
  'Bodh Gaya · Rajgir · Nalanda · Vaishali.',
];
