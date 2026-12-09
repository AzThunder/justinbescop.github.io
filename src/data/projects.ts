import type { Thumbnail } from './thumbnail';

export interface ProjectVideo {
  id: string;
  title: string;
  file: string;
  subtitles?: { file: string; language: string; label: string };
}

export interface Project {
  title: string;
  description: string;
  thumbnail?: Thumbnail;
  link?: { label: string; href: string };
  links?: readonly { label: string; href: string }[];
  videos?: readonly ProjectVideo[];
}

export const projects: readonly Project[] = [
  {
    title: 'ECOTRAIN',
    thumbnail: { kind: 'image', src: '/media/ecotrain.jpeg', alt: 'ECOTRAIN shuttle on railway tracks' },
    description: 'An autonomous light rail shuttle designed for rural lines, supported by ADEME through France 2030. I contributed to sensor selection and placement and helped develop, integrate, and test the shuttle’s onboard visual perception system.',
    links: [{
      label: 'Project',
      href: 'https://research.imt-nord-europe.fr/news/ecotrain-project-executive-committee-steering-committee-and-demonstrations-at-imt-nord-europe/',
    }],
    videos: [
      {
        id: 'ecotrain-overview',
        title: 'ECOTRAIN project video',
        file: 'EcotrainENGsub.mp4',
      },
      {
        id: 'ecotrain-france-3',
        title: 'France 3 report on the autonomous shuttle',
        file: 'Une navette autonome fabriquée avec du lin pour désengorger Lille - France 3 Hauts-de-France (1080p).mp4',
        subtitles: {
          file: '[English] Une navette autonome fabriquée avec du lin pour désengorger Lille [DownSub.com].vtt',
          language: 'en',
          label: 'English',
        },
      },
    ],
  },
  {
    title: 'SAFETRACK',
    thumbnail: {
      kind: 'image',
      src: '/media/safetrack.png',
      alt: 'SAFETRACK railway simulation shown in RGB, semantic segmentation, depth, and LiDAR views',
    },
    description: 'A railway simulation environment I developed to reproduce hazardous situations and vary factors such as distance to the tracks, occlusion, weather, and lighting. It generates images, depth maps, LiDAR data, segmentation labels, and relational annotations for evaluating scene understanding methods.',
    videos: [{
      id: 'safetrack-presentation',
      title: 'SAFETRACK presentation video',
      file: 'safetrack-web.mp4',
    }],
  },
];
