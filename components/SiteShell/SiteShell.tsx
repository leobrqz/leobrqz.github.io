'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { IconArrowUp, IconArrowUpRight, IconWorld } from '@tabler/icons-react';
import { Terminal } from '@/components/Terminal/Terminal';
import { ParticleField } from './ParticleField';
import styles from './SiteShell.module.css';

export type SiteShellProps = { children: React.ReactNode; lang: 'pt' | 'en' };

export function SiteShell({ children, lang }: SiteShellProps) {
  const en = lang === 'en';
  const base = en ? '/en' : '';
  const path = usePathname() || '/';

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const home = base || '/';
  const links = [
    [home, en ? 'Home' : 'Início'],
    [`${base}/projects`, en ? 'Projects' : 'Projetos'],
    [`${base}/resume`, en ? 'Resume' : 'Currículo'],
  ];
  const other = en ? path.slice(3) || '/' : path === '/' ? '/en' : `/en${path}`;
  return (
    <div className={styles.shell} id="top">
      <ParticleField />
      <a href="#content" className={styles.skip}>
        {en ? 'Skip to content' : 'Pular para o conteúdo'}
      </a>
      <header className={styles.header}>
        <Link href={home} className={styles.logo} aria-label="Leonardo Briquezi">
          <img src="/imgs/lb.svg" width="42" height="28" alt="" />
          leobrqz
        </Link>
        <nav className={styles.nav} aria-label={en ? 'Main' : 'Principal'}>
          {links.map(([url, label]) => (
            <Link key={url} href={url} aria-current={url === path ? 'page' : undefined}>
              {label}
            </Link>
          ))}
          <a href="https://gitidle.leobrqz.com">
            GitIdle <IconArrowUpRight size={16} aria-hidden />
          </a>
        </nav>
        <div className={styles.actions}>
          <Terminal lang={lang} />
          <a
            className={styles.language}
            href={other}
            onClick={(event) => {
              event.currentTarget.href = other + location.search + location.hash;
            }}
            aria-label={en ? 'Mudar para português' : 'Switch to English'}
          >
            <IconWorld size={19} stroke={1.7} />
            {en ? 'PT' : 'EN'}
          </a>
          <Link className={styles.contact} href={`${base}/contact`}>
            {en ? 'Get in touch' : 'Contato'}
            <IconArrowUpRight size={18} />
          </Link>
        </div>
      </header>
      <div id="content">{children}</div>
      <footer className={styles.footer}>
        <span>© {new Date().getFullYear()} Leonardo Briquezi</span>
        <a href="#top">
          {en ? 'Back to top' : 'Voltar ao topo'} <IconArrowUp size={16} />
        </a>
      </footer>
    </div>
  );
}
