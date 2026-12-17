import Link from 'next/link';
import {
  IconArrowDown,
  IconArrowRight,
  IconArrowUpRight,
  IconBrandGithub,
  IconBrandLinkedin,
  IconMail,
} from '@tabler/icons-react';
import { contact } from '@/data/contact';
import { projects_meta } from '@/data/projects_meta';
import type { Lang } from '@/lib/i18n';
import { ExperienceSection } from './ExperienceSection';
import { LocalTime } from './LocalTime';
import { SkillsSection } from './SkillsSection';
import styles from './HomePage.module.css';

export type HomePageProps = { lang: Lang };

export function HomePage({ lang }: HomePageProps) {
  const en = lang === 'en';
  const base = en ? '/en' : '';
  return (
    <main>
      <section className={styles.hero}>
        <div className={styles.intro}>
          <div className={styles.role}>
            <span aria-hidden="true">&gt;_</span>
            {en ? 'Full Stack Developer' : 'Desenvolvedor Full Stack'}
          </div>
          <h1>
            Leonardo
            <br />
            <span>Briquezi</span>
          </h1>
          <p>
            {en
              ? 'I specialize in backend development and build APIs, web apps and AI automations.'
              : 'Meu foco é o backend. Crio APIs, aplicações web e automações com IA.'}
          </p>
          <div className={styles.links}>
            <a href="#projects" className={styles.cta}>
              {en ? 'View projects' : 'Ver projetos'}
              <IconArrowDown size={19} />
            </a>
            <a href={`https://github.com/${contact.github}`} aria-label="GitHub">
              <IconBrandGithub />
            </a>
            <a href={`https://linkedin.com/in/${contact.linkedin}`} aria-label="LinkedIn">
              <IconBrandLinkedin />
            </a>
            <a href={`mailto:${contact.email}`} aria-label="Email">
              <IconMail />
            </a>
          </div>
        </div>
        <LocalTime />
      </section>
      <section className={styles.section} id="projects">
        <div className={styles.sectionHead}>
          <h2>
            <span aria-hidden="true">{'// '}</span>
            {en ? 'Selected projects' : 'Projetos em destaque'}
          </h2>
          <Link href={`${base}/projects`}>
            {en ? 'All projects' : 'Ver todos'} <IconArrowRight size={19} />
          </Link>
        </div>
        <div className={styles.grid}>
          {['Mallard', 'Windfull', 'LyricsExtension'].map((name) => {
            const project = projects_meta[name];
            return (
              <Link key={name} className={styles.card} href={`${base}/projects#project-${name}`}>
                <div
                  className={styles.cover}
                  style={{ backgroundImage: `url(/imgs/projects/${name}-night.png)` }}
                />
                <h3>
                  {project.displayName || name}
                  <IconArrowUpRight />
                </h3>
                <p>{project.description?.[lang]}</p>
                <small>
                  {project.language} /{' '}
                  {name === 'LyricsExtension' ? 'Firefox' : project.libraries[0]}
                </small>
              </Link>
            );
          })}
        </div>
      </section>
      <section className={styles.section} id="about">
        <div className={styles.sectionHead}>
          <h2>{en ? 'About me' : 'Sobre mim'}</h2>
          <Link href={`${base}/resume`}>
            {en ? 'Resume' : 'Currículo'} <IconArrowRight size={19} />
          </Link>
        </div>
        <div className={styles.bio}>
          <img
            src="/imgs/profile.jpg"
            alt="Leonardo Briquezi"
            width="156"
            height="156"
            loading="lazy"
          />
          <p>
            {en
              ? 'I study Computer Science and work across the stack, with a focus on backend development. I’ve built microservices for audio transcription, connected messaging apps to calendars and spent a weekend building a home services platform with a team in Florianópolis.'
              : 'Estudo Ciência da Computação e trabalho com desenvolvimento full stack, com foco no backend. Já criei microsserviços de transcrição de áudio, integrei aplicativos de mensagens a calendários e passei um fim de semana construindo uma plataforma de serviços residenciais em equipe em Florianópolis.'}
          </p>
        </div>
      </section>
      <ExperienceSection lang={lang} />
      <SkillsSection lang={lang} />
      <Link className={styles.invite} href={`${base}/contact`}>
        {en ? 'Let’s talk' : 'Vamos conversar'} <IconArrowUpRight size="1em" />
      </Link>
    </main>
  );
}
