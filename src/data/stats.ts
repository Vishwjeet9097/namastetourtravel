export interface StatItem {
  id: string;
  target: number;
  suffix: string;
  staticDisplay?: string;
  lines: [string, string];
  icon: 'users' | 'plane' | 'thumbsUp' | 'headset';
}

export const STATS: StatItem[] = [
  {
    id: 'heritage',
    target: 2500,
    suffix: '+',
    lines: ['YEARS OF LIVING', 'HERITAGE'],
    icon: 'users',
  },
  {
    id: 'unesco',
    target: 2002,
    suffix: '',
    staticDisplay: '2002',
    lines: ['UNESCO WORLD', 'HERITAGE SITE'],
    icon: 'thumbsUp',
  },
  {
    id: 'monasteries',
    target: 45,
    suffix: '+',
    lines: ['INTERNATIONAL', 'MONASTERIES'],
    icon: 'plane',
  },
  {
    id: 'hours',
    target: 16,
    suffix: ' hrs',
    staticDisplay: '5 AM – 9 PM',
    lines: ['DAILY TEMPLE', 'DARSHAN HOURS'],
    icon: 'headset',
  },
];
