import { PageId } from './pages';

export interface NavDropdownItem {
  label: string;
  href: string;
  page?: PageId;
  tourId?: string;
}

export interface NavLink {
  id: string;
  label: string;
  href: string;
  page: PageId;
  dropdown?: NavDropdownItem[];
}

export const TOP_BAR_INFO = {
  address: 'Near Birla Dharmshala, Bodh Gaya, Bihar 824231, India',
  hours: 'Temple Hours: 05:00 – 21:00 Daily',
  hotlineLabel: 'Pilgrim Desk:',
  hotlineNumber: '+91 6205 146 060',
  hotlineHref: 'tel:+916205146060',
  email: 'namastetourtrav@gmail.com',
  website: 'UNESCO Site ID #1056',
};

export const NAV_LINKS: NavLink[] = [
  { id: 'home', label: 'Home', href: '#home', page: 'home' },
  {
    id: 'tours',
    label: 'Tours & Packages',
    href: '#tours',
    page: 'tours',
    dropdown: [
      { label: 'All Tour Packages', href: '#tours', page: 'tours' },
      { label: 'Mahabodhi Temple Complex', href: '#tours', tourId: 'mahabodhi-temple' },
      { label: 'Rajgir: Vulture Peak & Stupa', href: '#tours', tourId: 'rajgir-circuit' },
      { label: 'Great Buddha & Monasteries', href: '#tours', tourId: 'great-buddha-monasteries' },
      { label: 'Nalanda University & Vaishali', href: '#tours', tourId: 'nalanda-vaishali' },
    ],
  },
  { id: 'about', label: 'About Us', href: '#about', page: 'about' },
  { id: 'guide', label: 'Travel Guide', href: '#guide', page: 'guide' },
  { id: 'contact', label: 'Contact Us', href: '#contact', page: 'contact' },
];
