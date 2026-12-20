import { getServices } from '@/lib/data';
export const dynamic = 'force-dynamic';
export default function sitemap() {
  const base = process.env.SITE_URL || 'http://localhost:3000';
  const now = new Date();
  return [
    ...['', '/services', '/portfolio', '/about', '/contact'].map((p) => ({ url: base + p, lastModified: now, priority: p ? 0.8 : 1 })),
    ...getServices().map((s) => ({ url: `${base}/services/${encodeURIComponent(s.slug)}`, lastModified: now, priority: 0.7 })),
  ];
}
