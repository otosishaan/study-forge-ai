import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/dashboard/',
        '/login/',
        '/signup/',
        '/forgot-password/',
        '/reset-password/',
        '/notes/',
        '/tutor/',
        '/study-guides/',
        '/slides/',
        '/resources/',
        '/api/',
      ],
    },
    sitemap: 'https://study-forge-ai-gamma.vercel.app/sitemap.xml',
  };
}