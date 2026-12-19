import Link from 'next/link';
import { IconArrowUpRight } from '@tabler/icons-react';
import { contact } from '@/data/contact';
import type { Lang } from '@/lib/i18n';
import { Pond } from './Pond';
import { ProjectIndex } from './ProjectIndex';
import styles from './HomePage.module.css';

export type HomePageProps = { lang: Lang };

export function HomePage({ lang }: HomePageProps) {
  const en = lang === 'en';
  const base = en ? '/en' : '';
  return (
    <main>
      <div className={styles.spread}>
        <header className={styles.profile}>
          <h1>Leonardo Briquezi</h1>
          <div className={styles.role}>
            {en ? 'Full stack developer' : 'Desenvolvedor full stack'} <span>/</span> Florianópolis,
            BR
          </div>
          <p>
            {en
              ? 'I work mostly on the backend. At InfityWorks I built services that transcribe audio and connect WhatsApp to calendars. After hours, I write software for a slightly smaller audience. Sometimes just me.'
              : 'Trabalho principalmente com backend. Na InfityWorks, criei serviços para transcrever áudios e integrar o WhatsApp a calendários. Fora do expediente, faço software pra um público um pouco menor. Às vezes, só eu.'}
          </p>
          <div className={styles.socials}>
            <a href={`https://github.com/${contact.github}`}>
              GitHub <IconArrowUpRight />
            </a>
            <a href={`https://linkedin.com/in/${contact.linkedin}`}>
              LinkedIn <IconArrowUpRight />
            </a>
            <a href={`mailto:${contact.email}`}>
              Email <IconArrowUpRight />
            </a>
            <Pond lang={lang} />
          </div>
        </header>
        <ProjectIndex lang={lang} />
      </div>
      <section className={styles.about} id="about">
        <div>
          <h2>{en ? 'Experience' : 'Experiência'}</h2>
          <Link href={`${base}/resume`}>
            {en ? 'Full résumé' : 'Currículo completo'} <IconArrowUpRight />
          </Link>
        </div>
        <div>
          <article>
            <h3>InfityWorks</h3>
            <small>Full Stack & AI Engineer</small>
            <p>
              {en
                ? 'I worked on a workflow automation platform and self-hosted audio transcription with WhisperX. Changes to the architecture cut response times by up to 86% for critical operations.'
                : 'Desenvolvi uma plataforma de automação de fluxos de trabalho e um serviço de transcrição com WhisperX em infraestrutura própria. Com mudanças na arquitetura, reduzi em até 86% o tempo de resposta de operações críticas.'}
            </p>
          </article>
          <article>
            <h3>Techstars Startup Weekend</h3>
            <small>{en ? '2nd place · May 2026' : '2º lugar · Maio de 2026'}</small>
            <p>
              {en
                ? 'In Florianópolis, I led development on a platform for hiring local home service professionals. Our team had 56 hours to validate the idea and get it working.'
                : 'Em Florianópolis, liderei o desenvolvimento de uma plataforma para contratar profissionais de serviços residenciais. Nosso time teve 56 horas para validar a ideia e colocar o produto de pé.'}
            </p>
          </article>
        </div>
      </section>
      <section className={styles.about}>
        <div>
          <h2>{en ? 'Off the clock' : 'Fora do teclado'}</h2>
          <Link href={`${base}/contact`}>
            {en ? 'Get in touch' : 'Entrar em contato'} <IconArrowUpRight />
          </Link>
        </div>
        <p>
          {en
            ? 'I study Computer Science. I also garden, cook and go hiking. What’s playing in the kitchen depends on the day. Sometimes Adriana Calcanhotto, sometimes $uicideboy$.'
            : 'Estudo Ciência da Computação, cuido de plantas, cozinho e faço trilha. A trilha sonora da cozinha depende do dia. Às vezes é Adriana Calcanhotto, às vezes é $uicideboy$.'}
        </p>
      </section>
    </main>
  );
}
