import type { MetadataRoute } from 'next';

// Required for `output: 'export'`: generate /sitemap.xml once at build time.
export const dynamic = 'force-static';

const SITE = 'https://earthlinkbroadband.com.pk';

// Trailing slashes match `trailingSlash: true` in next.config.mjs.
// /speed-test/ is the speed-test hub served by nginx alongside this site.
const pages: { path: string; changeFrequency: 'weekly' | 'monthly' | 'yearly'; priority: number }[] = [
  { path: '/', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/services/', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/contact/', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/speed-test/', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/why-choose-us/', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/about/', changeFrequency: 'yearly', priority: 0.6 },
  { path: '/careers/', changeFrequency: 'monthly', priority: 0.5 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return pages.map(({ path, changeFrequency, priority }) => ({
    url: `${SITE}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
