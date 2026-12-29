import React from 'react';
import type { Metadata, Viewport } from 'next';
import { ColorSchemeScript, mantineHtmlProps, MantineProvider } from '@mantine/core';
import { AnalyticsTracker } from '@/components/AnalyticsTracker';

import '@/components/Design/global.css';

import { JsonLd } from '@/components/JsonLd';
import { DEFAULT_OG_IMAGE, OG_IMAGE_HEIGHT, OG_IMAGE_WIDTH, SITE_ROBOTS } from '@/config/seo';
import { GOOGLE_ANALYTICS_ID, SITE_TITLE, SITE_URL } from '@/config/site';
import { theme } from '@/theme';

const DEFAULT_TITLE = 'Leonardo Briquezi — Desenvolvedor Full Stack';
const DEFAULT_DESCRIPTION =
  'Leonardo Briquezi é desenvolvedor full stack em Florianópolis, com foco em backend, APIs, automações e integrações com IA. Conheça projetos, experiência, formação e stack.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s — ${SITE_TITLE}`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_TITLE,
  authors: [{ name: SITE_TITLE, url: SITE_URL }],
  creator: SITE_TITLE,
  publisher: SITE_TITLE,
  category: 'technology',
  referrer: 'origin-when-cross-origin',
  formatDetection: { email: false, address: false, telephone: false },
  icons: {
    icon: [{ url: '/imgs/lb.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/assets/favicons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/site.webmanifest',
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: SITE_TITLE,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    locale: 'pt_BR',
    alternateLocale: ['en_US'],
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: OG_IMAGE_WIDTH,
        height: OG_IMAGE_HEIGHT,
        alt: DEFAULT_TITLE,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [{ url: DEFAULT_OG_IMAGE, alt: DEFAULT_TITLE }],
  },
  robots: SITE_ROBOTS,
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#10110f',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // SiteShell synchronizes lang from the static locale route after mount.
  return (
    <html lang="pt" {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript forceColorScheme="dark" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.lang = location.pathname.startsWith('/en') ? 'en' : 'pt';",
          }}
        />
        {/* Google Analytics — plain script tags required for static export */}
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ANALYTICS_ID}`} />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GOOGLE_ANALYTICS_ID}');
            `,
          }}
        />
      </head>
      <body>
        <MantineProvider theme={theme} forceColorScheme="dark">
          {children}
        </MantineProvider>
        <JsonLd />
        <AnalyticsTracker />
      </body>
    </html>
  );
}
