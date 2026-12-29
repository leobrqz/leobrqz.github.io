import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/config/site';

export const dynamic = 'force-static';

const PT_PATHS = ['', '/projects', '/resume', '/contact'];
const EN_PATHS = ['/en', '/en/projects', '/en/resume', '/en/contact'];

const PRIORITIES: Record<string, number> = {
  '/': 1,
  '/projects': 0.9,
  '/resume': 0.8,
  '/contact': 0.6,
};

function toUrl(path: string): string {
  return `${SITE_URL}${path === '' ? '/' : path}`;
}

function priorityFor(path: string): number {
  const normalized = path.replace(/^\/en/, '') || '/';
  return PRIORITIES[normalized] ?? 0.5;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [...PT_PATHS, ...EN_PATHS].map((path) => ({
    url: toUrl(path),
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: priorityFor(path),
  }));
}
