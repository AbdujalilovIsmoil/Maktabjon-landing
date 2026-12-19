import type { MetadataRoute } from 'next';

const BASE = 'https://www.maktabjon.app';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { path: '', priority: 1 },
    { path: '/about', priority: 0.8 },
    { path: '/privacy', priority: 0.5 },
    { path: '/terms', priority: 0.5 },
    { path: '/delete-account', priority: 0.3 },
  ].map(({ path, priority }) => ({ url: `${BASE}${path}`, changeFrequency: 'monthly', priority }));
}
