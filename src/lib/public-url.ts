const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function publicUrl(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  return `${base}${path}`;
}
