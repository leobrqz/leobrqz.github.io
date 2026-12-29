import type { Metadata } from 'next';
import { SITE_TITLE, SITE_URL } from '@/config/site';

export type Locale = 'pt' | 'en';
export type PathKey = 'home' | 'projects' | 'resume' | 'contact';

const PATH_KEY_TO_SEGMENT: Record<PathKey, string> = {
  home: '',
  projects: '/projects',
  resume: '/resume',
  contact: '/contact',
};

const OG_IMAGES: Record<Locale, Record<PathKey, string>> = {
  pt: {
    home: '/og/og-home-pt.png',
    projects: '/og/og-projects-pt.png',
    resume: '/og/og-resume-pt.png',
    contact: '/og/og-contact-pt.png',
  },
  en: {
    home: '/og/og-home-en.png',
    projects: '/og/og-projects-en.png',
    resume: '/og/og-resume-en.png',
    contact: '/og/og-contact-en.png',
  },
};

export const DEFAULT_OG_IMAGE = '/og/og-home-pt.png';
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

export const SITE_ROBOTS: NonNullable<Metadata['robots']> = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },
};

export function getAlternates(
  locale: Locale,
  pathKey: PathKey
): { canonical: string; languages: Record<string, string> } {
  const path = PATH_KEY_TO_SEGMENT[pathKey];
  const ptUrl = `${SITE_URL}${path || '/'}`;
  const enUrl = `${SITE_URL}/en${path || ''}`;
  const canonical = locale === 'pt' ? ptUrl : enUrl;
  return {
    canonical,
    languages: {
      'pt-BR': ptUrl,
      en: enUrl,
      'x-default': ptUrl,
    },
  };
}

export function createPageMetadata({
  locale,
  pathKey,
  title,
  description,
  absoluteTitle,
}: {
  locale: Locale;
  pathKey: PathKey;
  title: string;
  description: string;
  absoluteTitle?: string;
}): Metadata {
  const en = locale === 'en';
  const alternates = getAlternates(locale, pathKey);
  const fullTitle = absoluteTitle ?? `${title} — ${SITE_TITLE}`;
  const image = OG_IMAGES[locale][pathKey];

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates,
    openGraph: {
      type: 'website',
      url: alternates.canonical,
      siteName: SITE_TITLE,
      title: fullTitle,
      description,
      locale: en ? 'en_US' : 'pt_BR',
      alternateLocale: en ? ['pt_BR'] : ['en_US'],
      images: [
        {
          url: image,
          width: OG_IMAGE_WIDTH,
          height: OG_IMAGE_HEIGHT,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [{ url: image, alt: fullTitle }],
    },
    robots: SITE_ROBOTS,
  };
}
