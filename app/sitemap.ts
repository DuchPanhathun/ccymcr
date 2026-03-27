import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://ccymcr.org';
  
  const routes = [
    '',
    '/about',
    '/programs',
    '/mission',
    '/impact',
    '/events',
    '/news',
    '/gallery',
    '/volunteer',
    '/donate',
    '/contact',
    '/partners',
    '/network',
    '/faq',
    '/reports',
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'daily' : route === '/news' || route === '/events' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : route === '/programs' || route === '/contact' ? 0.9 : 0.8,
  }));
}
