'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import {
  IconArrowLeft,
  IconArrowRight,
  IconArrowUpRight,
  IconMaximize,
  IconPlus,
  IconX,
} from '@tabler/icons-react';
import { projects_meta } from '@/data/projects_meta';
import type { Lang } from '@/lib/i18n';
import styles from './HomePage.module.css';

const selection = [
  {
    repo: 'Mallard',
    color: '#e1ff4f',
    stack: 'Python / Svelte',
    pt: 'Um painel em Python e Svelte pra hospedar e administrar um servidor de Minecraft entre amigos.',
    en: 'A self-hosted Python and Svelte panel for running a Minecraft server with friends.',
  },
  {
    repo: 'LyricsExtension',
    color: '#ff926f',
    stack: 'JavaScript / Firefox',
    pt: 'Marco um verso no Firefox e a extensão busca a letra inteira. Dá pra traduzir e salvar as favoritas.',
    en: 'Select a line in Firefox to find the lyrics, translate them and save favorites.',
  },
  {
    repo: 'Windfull',
    color: '#a0c6ff',
    stack: 'Dart / Flutter',
    pt: 'Um app Android que controla o ar-condicionado pelo PC na rede local. O caminho mais longo até o botão de ligar.',
    en: 'An Android app to control the AC through a Windows PC on the local network. The scenic route to the power button.',
  },
  {
    repo: 'Homie',
    color: '#ffb8ce',
    stack: 'TypeScript / React',
    pt: 'Um app pra quem divide a casa. Lista de compras, tarefas e despesas no mesmo lugar. Ainda em desenvolvimento.',
    en: 'An app to share chores, shopping lists and bills. Currently in development.',
  },
];
function title(repo: string) {
  return projects_meta[repo].displayName ?? repo;
}
export function ProjectIndex({ lang }: { lang: Lang }) {
  const en = lang === 'en';
  const dialog = useRef<HTMLDialogElement>(null);
  const [screen, setScreen] = useState(true);
  const [index, setIndex] = useState(0);
  const item = selection[index];
  const path = `${en ? '/en' : ''}/projects`;
  const project = title(item.repo);
  const source = `/imgs/projects/${item.repo}-screen.png`;
  const description =
    index === 3
      ? en
        ? 'Homie website with an illustrative activity feed'
        : 'Site do Homie com uma demonstração do histórico'
      : project + (en ? ' interface' : ' — interface');
  return (
    <>
      <section className={styles.index} aria-labelledby="selection">
        <div className={styles.caption}>
          <h2 id="selection">{en ? 'Selected projects' : 'Projetos selecionados'}</h2>
          <Link href={path}>
            {en ? 'View all' : 'Ver todos'} <IconArrowUpRight size={16} />
          </Link>
        </div>
        <div className={styles.switcher}>
          <button
            type="button"
            aria-label={en ? 'Previous project' : 'Projeto anterior'}
            onClick={() => setIndex((index + selection.length - 1) % selection.length)}
          >
            <IconArrowLeft />
          </button>
          <span>
            0{index + 1} / 0{selection.length}
          </span>
          <button
            type="button"
            aria-label={en ? 'Next project' : 'Próximo projeto'}
            onClick={() => setIndex((index + 1) % selection.length)}
          >
            <IconArrowRight />
          </button>
        </div>
        {selection.map(({ repo, stack, color }, i) => (
          <button
            type="button"
            key={repo}
            data-field-project={repo}
            aria-pressed={i === index}
            aria-controls="cover"
            style={{ color: i === index ? color : undefined }}
            onClick={() => setIndex(i)}
          >
            <small>0{i + 1}</small>
            <strong>{title(repo)}</strong>
            <span>{stack}</span>
            <IconArrowRight size={21} />
          </button>
        ))}
      </section>
      <div id="cover" className={styles.feature} aria-live="polite" aria-atomic="true">
        <div className={styles.art} style={{ backgroundColor: item.color }}>
          <div className={styles.edition}>
            <IconPlus size={18} /> LB–00{index + 1}
            <i />
            <IconPlus size={18} />
          </div>
          {screen ? (
            <button
              type="button"
              className={styles.screen}
              onClick={() => dialog.current?.showModal()}
              aria-label={(en ? 'Enlarge ' : 'Ampliar ') + description}
            >
              <img src={source} alt={description} />
            </button>
          ) : (
            <img
              className={styles.print}
              style={{ scale: index === 3 ? 0.81 : index === 2 ? 0.92 : 1 }}
              src={`/imgs/projects/${item.repo}-print.png`}
              width="840"
              height="840"
              alt=""
            />
          )}
          <div className={styles.title}>
            <strong style={{ fontSize: index === 1 ? '12cqw' : '17cqw' }}>{project}</strong>
            {screen ? (
              <button
                type="button"
                aria-label={en ? 'Enlarge screenshot' : 'Ampliar captura'}
                onClick={() => dialog.current?.showModal()}
              >
                <IconMaximize stroke={1.5} />
              </button>
            ) : (
              <Link href={`${path}#project-${item.repo}`} aria-label={project}>
                <IconArrowUpRight stroke={1.6} />
              </Link>
            )}
          </div>
        </div>
        <div className={styles.modes}>
          <button type="button" aria-pressed={screen} onClick={() => setScreen(true)}>
            {index === 3 ? (en ? 'Demo' : 'Demonstração') : 'Interface'}
          </button>
          <button type="button" aria-pressed={!screen} onClick={() => setScreen(false)}>
            {en ? 'Cover art' : 'Capa'}
          </button>
          <span>{item.stack}</span>
        </div>
        <dialog className={styles.zoom} ref={dialog} aria-label={description}>
          <div>
            <span>{description}</span>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label={en ? 'Close' : 'Fechar'}
            >
              <IconX />
            </button>
          </div>
          <a href={source} target="_blank" rel="noreferrer">
            <img src={source} alt={description} />
          </a>
        </dialog>
        <div className={styles.note}>
          <p>{item[lang]}</p>
          <Link href={`${path}#project-${item.repo}`}>
            {en ? 'Open project' : 'Ver projeto'} <IconArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </>
  );
}
