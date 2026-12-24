import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://study-forge-ai-gamma.vercel.app';

  const pages = [
    '',
    '/features',
    '/how-it-works',
    '/subjects',
    '/pricing',
    '/about',
    '/faq',
    '/contact',
    '/blog',
  ];

  return pages.map((page) => ({
    url: `${baseUrl}${page}`,
    lastModified: new Date(),
    changeFrequency: page === '' ? 'weekly' : 'monthly',
    priority: page === '' ? 1 : 0.7,
  }));
}