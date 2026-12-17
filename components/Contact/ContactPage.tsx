'use client';

import Link from 'next/link';
import { IconArrowUpRight, IconBrandGithub, IconBrandLinkedin } from '@tabler/icons-react';
import { Anchor, Box, Container } from '@mantine/core';
import { Reveal } from '@/components/Design/Reveal';
import { Computer } from '@/components/Home/Computer';
import { contact } from '@/data';
import { trackEvent } from '@/lib/analytics';
import { t, type Lang } from '@/lib/i18n';
import { ContactGame } from './ContactGame';
import styles from './ContactPage.module.css';

export type ContactPageProps = { lang: Lang };

const LINKS = [
  {
    key: 'github',
    label: 'GitHub',
    value: `github.com/${contact.github}`,
    href: `https://github.com/${contact.github}`,
    icon: IconBrandGithub,
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    value: `linkedin.com/in/${contact.linkedin}`,
    href: `https://linkedin.com/in/${contact.linkedin}`,
    icon: IconBrandLinkedin,
  },
] as const;

export function ContactPage({ lang }: ContactPageProps) {
  const homeHref = lang === 'en' ? '/en' : '/';

  return (
    <Box component="main" className={styles.contactPage}>
      <Container className={styles.contactContainer}>
        <Reveal>
          <header className={styles.contactIntro}>
            <div>
              <h1>{lang === 'en' ? 'Contact' : 'Contato'}</h1>
              <p>
                {lang === 'en'
                  ? "Have a project, opportunity or idea to discuss? I'd be glad to hear from you."
                  : 'Para falar sobre um projeto, uma oportunidade ou c\u00f3digo, me encontre por aqui.'}
              </p>
              <Anchor
                className={styles.emailFeature}
                href={`mailto:${contact.email}`}
                onClick={() => trackEvent('email')}
              >
                {contact.email}
                <IconArrowUpRight size={21} />
              </Anchor>
            </div>
            <Computer lang={lang} />
          </header>
        </Reveal>
        <div className={styles.contactRule}>
          <span>{lang === 'en' ? 'ELSEWHERE ON THE WEB' : 'TAMB\u00c9M NA WEB'}</span>
        </div>
        <nav className={styles.contactLinks} aria-label={t(lang, 'contact.connect_with_me')}>
          {LINKS.map(({ key, label, value, href, icon: Icon }, index) => (
            <Anchor
              key={key}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactLink}
              onClick={() => trackEvent(key)}
            >
              <span className={styles.linkIndex}>{String(index + 1).padStart(2, '0')}</span>
              <Icon className={styles.linkIcon} size={20} stroke={1.5} />
              <span className={styles.linkCopy}>
                <strong>{label}</strong>
                <small>{value}</small>
              </span>
              <IconArrowUpRight className={styles.linkArrow} size={19} />
            </Anchor>
          ))}
        </nav>
        <ContactGame lang={lang} />
        <div className={styles.contactFooter}>
          <Anchor component={Link} href={homeHref} underline="never">
            {lang === 'en' ? 'Back home' : 'Voltar ao in\u00edcio'}
          </Anchor>
        </div>
      </Container>
    </Box>
  );
}
