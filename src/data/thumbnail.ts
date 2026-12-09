export type Thumbnail =
  | { kind: 'image'; src: string; alt: string }
  | { kind: 'video'; src: string; label: string; poster?: string };
