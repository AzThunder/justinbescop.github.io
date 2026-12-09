export interface Profile {
  name: string;
  siteDescription: string;
  academicTitle: string;
  links: readonly { label: string; href?: string; pdf?: string }[];
  biography: readonly string[];
  portrait?: { src: string; alt: string };
  researchInterests: readonly string[];
  teachingAndSupervision: string;
}

export const profile: Profile = {
  name: 'Justin Bescop',
  siteDescription: 'Justin Bescop, postdoctoral researcher at IMT Nord Europe working on computer vision and railway risk assessment.',
  academicTitle: 'Postdoctoral Researcher at IMT Nord Europe',
  links: [
    { label: 'Email', href: 'mailto:justin.bescop@imt-nord-europe.fr' },
    { label: 'CV', pdf: 'FR-CV académique - Justin Bescop.pdf' },
    { label: 'ORCID', href: 'https://orcid.org/0000-0003-3816-2104' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/justin-bescop-53801b2ab/' },
  ],
  biography: [
    'I am a postdoctoral researcher at CERI Systèmes Numériques, IMT Nord Europe, in Villeneuve-d’Ascq, France. I use computer vision, scene graphs, and ontologies to understand how interactions between people, infrastructure, and the environment affect railway risk.',
    'I received my PhD in Computer Science and Applications from IMT Nord Europe in 2025. My dissertation focused on computer vision for railway risk identification and assessment within the ECOTRAIN project. I also hold a master’s degree in computer science from the University of Lille, with a specialisation in virtual and augmented reality.',
  ],
  portrait: { src: '/media/portraitLowRes.png', alt: 'Portrait of Justin Bescop' },
  researchInterests: [
    'Computer vision',
    'Self-supervised learning',
    'Scene graphs and ontologies',
    'Railway risk assessment',
    'Simulation and synthetic data',
  ],
  teachingAndSupervision: 'From 2023 to 2026, I taught 138 contact hours at IMT Nord Europe in first- and second-year undergraduate courses on computing, database management systems, and algorithms and programming. I have also co-supervised undergraduate and master’s internships and projects, mainly on deep learning, scene understanding, and risk assessment for autonomous driving.',
};
