import type { Thumbnail } from './thumbnail';

export interface Publication {
  title: string;
  thumbnail?: Thumbnail;
  authors?: readonly string[];
  venue?: string;
  year?: number;
  note?: string;
  links?: readonly { label: string; href: string }[];
}

export const publications: readonly Publication[] = [
  {
    title: 'Survey on Vision-Based Risk Assessment for Automated Very Light Rail Transportation',
    authors: ['Justin Bescop', 'Benjamin Allaert', 'Jean-Philippe Vandeborre'],
    venue: 'IEEE Transactions on Intelligent Transportation Systems, 27(4), 3894–3917',
    year: 2026,
    thumbnail: {
      kind: 'image',
      src: '/media/publication1.png',
      alt: 'Diagram of sensing, perception, planning, and control for trains.',
    },
    links: [{ label: 'Paper', href: 'https://doi.org/10.1109/TITS.2026.3655146' }],
  },
  {
    title: 'SMART-RD: Towards a Risk Assessment Framework for Autonomous Railway Driving',
    authors: ['Justin Bescop', 'Nicolas Goeman', 'Amel Aissaoui', 'Benjamin Allaert', 'Jean-Philippe Vandeborre'],
    venue: 'International Conference on Computer Vision Theory and Applications (VISAPP), 804–811',
    year: 2024,
    thumbnail: {
      kind: 'image',
      src: '/media/publication2.png',
      alt: 'Railway risk annotation diagram with expert scores and examples of three risk levels.',
    },
    links: [{ label: 'Paper', href: 'https://doi.org/10.5220/0012474300003660' }],
  },
];
