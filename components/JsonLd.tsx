import { SITE_TITLE, SITE_URL } from '@/config/site';
import { contact } from '@/data/contact';
import { education } from '@/data/education';
import { experience } from '@/data/experience';
import { skills } from '@/data/skills';

const personId = `${SITE_URL}/#person`;
const websiteId = `${SITE_URL}/#website`;

const knowsAbout = Array.from(
  new Set(
    Object.values(skills).flatMap((items: { name: string }[]) => items.map(({ name }) => name))
  )
);

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': personId,
      name: contact.name,
      alternateName: 'leobrqz',
      url: SITE_URL,
      image: `${SITE_URL}/og/og-home-pt.png`,
      jobTitle: 'Full Stack Developer',
      description:
        'Desenvolvedor full stack com foco em backend, APIs, automações e integrações com IA. Estudante de Ciência da Computação em Florianópolis.',
      email: `mailto:${contact.email}`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Florianópolis',
        addressRegion: 'SC',
        addressCountry: 'BR',
      },
      sameAs: [
        `https://github.com/${contact.github}`,
        `https://linkedin.com/in/${contact.linkedin}`,
      ],
      knowsAbout,
      knowsLanguage: ['pt-BR', 'en'],
      worksFor: {
        '@type': 'Organization',
        name: experience[0].company,
      },
      affiliation: {
        '@type': 'CollegeOrUniversity',
        name: education[0].institution,
      },
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: SITE_URL,
      name: SITE_TITLE,
      description:
        'Site pessoal bilíngue de Leonardo Briquezi, desenvolvedor full stack em Florianópolis.',
      inLanguage: ['pt-BR', 'en'],
      publisher: { '@id': personId },
    },
  ],
};

export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
