'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { IconCornerDownLeft, IconTerminal2, IconX } from '@tabler/icons-react';
import { CV_PDF_URL } from '@/config/site';
import { contact } from '@/data/contact';
import { experience } from '@/data/experience';
import { getFallbackProjects } from '@/data/project_fallback';
import { skills } from '@/data/skills';
import { t, type Lang } from '@/lib/i18n';
import { MatrixScene } from './MatrixScene';
import s from './Terminal.module.css';

const menu = [
  ['projects', 'Projetos e código', 'Projects and code'],
  ['skills', 'Ferramentas e linguagens', 'Tools and languages'],
  ['experience', 'Onde trabalhei', 'Work history'],
  ['contact', 'E-mail e redes', 'Email and socials'],
  ['resume', 'Currículo e PDF', 'Résumé and PDF'],
  ['clear', 'Limpar a tela', 'Clear screen'],
  ['exit', 'Voltar ao site', 'Back to site'],
];
const aliases = new Map(
  Object.entries({
    projetos: 'projects',
    ls: 'projects',
    projeto: 'project',
    contato: 'contact',
    habilidades: 'skills',
    experiencia: 'experience',
    experiência: 'experience',
    cv: 'resume',
    currículo: 'resume',
    curriculo: 'resume',
    ajuda: 'help',
    sair: 'exit',
    limpar: 'clear',
    duck: 'pato',
  })
);
const commands = ['help', 'project', ...menu.map(([name]) => name)];
type Props = { lang: Lang };
type OutputProps = Props & {
  line: string;
  run: (line: string) => void;
  close: () => void;
  preview: (line: string) => void;
};

function parse(line: string) {
  const [word, ...args] = line.toLowerCase().split(/\s+/);
  const cmd = aliases.get(word) ?? word;
  const query = args.join(' ');
  return { cmd, query };
}

function Output({ lang, line, run, close, preview }: OutputProps) {
  const en = lang === 'en';
  const base = en ? '/en' : '';
  const { cmd, query } = parse(line);
  const open = (path: string, label: string) => (
    <Link href={base + path} onClick={close}>
      {label} ↗
    </Link>
  );
  const action = (name: string) => (
    <button type="button" onClick={() => run(name)}>
      {name}
    </button>
  );
  if (cmd === 'help') {
    return (
      <>
        <div className={s.banner}>
          <div className={s.wordmark} aria-hidden="true">
            LEOBRQZ
          </div>
          <div>
            {contact.name}
            <br />
            <span>Full stack / Florianópolis, BR</span>
          </div>
        </div>
        <p>{en ? 'Type a command or pick a row.' : 'Digite um comando ou escolha uma linha.'}</p>
        <div className={s.table}>
          {menu.map(([name, pt, english]) => (
            <button key={name} type="button" onClick={() => run(name)}>
              <strong>{name}</strong>
              <span>{en ? english : pt}</span>
              <span>↵</span>
            </button>
          ))}
        </div>
      </>
    );
  }
  if (cmd === 'projects' || cmd === 'project') {
    const list = getFallbackProjects(lang);
    if (!query) {
      return (
        <>
          <p>
            {en ? 'Select a project or type' : 'Escolha um projeto ou digite'} {action('project 1')}
          </p>
          <div className={s.table} data-projects="">
            {list.map((project, i) => (
              <button
                key={project.name}
                type="button"
                onPointerEnter={() => preview(`project ${project.name}`)}
                onFocus={() => preview(`project ${project.name}`)}
                onPointerLeave={() => preview('')}
                onBlur={() => preview('')}
                onClick={() => run(`project ${project.name}`)}
              >
                <strong>
                  {String(i + 1).padStart(2, '0')} / {project.displayName || project.name}
                </strong>
                <span>{project.language}</span>
                <span>↵</span>
              </button>
            ))}
          </div>
          <p>{open('/projects', en ? 'All projects' : 'Todos os projetos')}</p>
        </>
      );
    }
    const item = list.find(
      (project, i) =>
        Number(query) === i + 1 ||
        project.name.toLowerCase() === query ||
        project.displayName?.toLowerCase() === query
    );
    if (!item) {
      return (
        <p>
          {en ? 'Project not found. Try' : 'Projeto não encontrado. Tente'} {action('projects')}
        </p>
      );
    }
    return (
      <div className={s.detail}>
        <div>
          <strong>{item.displayName || item.name}</strong>
          <p>{item.description?.replaceAll('**', '')}</p>
          <span>
            {Array.from(new Set([...item.languages, ...item.libraries, ...item.tools])).join(' · ')}
          </span>
          <p>
            {open(`/projects#project-${item.name}`, en ? 'Details' : 'Detalhes')}
            {'  '}
            <a href={item.html_url} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          </p>
        </div>
        {['Mallard', 'Windfull', 'Homie', 'LyricsExtension'].includes(item.name) && (
          <img alt={item.name} src={`/imgs/projects/${item.name}-screen.png`} />
        )}
      </div>
    );
  }
  if (cmd === 'skills') {
    return (
      <>
        {Object.entries(skills).map(([key, items]) => (
          <p key={key}>
            <strong>{t(lang, `skills.${key}`)}</strong>
            <br />
            {items.map(({ name }: { name: string }) => name).join(' · ')}
          </p>
        ))}
        {open(`${base ? '' : '/'}#skills`, en ? 'Skills' : 'Habilidades')}
      </>
    );
  }
  if (cmd === 'experience') {
    return (
      <>
        {experience.map((job) => (
          <p key={job.company}>
            <strong>{job.company}</strong> / {job.title[lang]}
            <br />
            <span>{job.period?.[lang]}</span>
            <br />
            {job.description[lang].split('\n')[0].slice(2).replaceAll('**', '')}
          </p>
        ))}
        {open('/resume', en ? 'Full history' : 'Histórico completo')}
      </>
    );
  }
  if (cmd === 'contact') {
    return (
      <>
        <strong>{contact.name}</strong> / {contact.location}
        <p>
          <a href={`mailto:${contact.email}`}>{contact.email} ↗</a>
        </p>
        <p>
          <a href={`https://github.com/${contact.github}`}>GitHub / {contact.github} ↗</a>
        </p>
        <p>
          <a href={`https://linkedin.com/in/${contact.linkedin}`}>
            LinkedIn / {contact.linkedin} ↗
          </a>
        </p>
        {open('/contact', en ? 'Contact page' : 'Página de contato')}
      </>
    );
  }
  if (cmd === 'resume') {
    return (
      <>
        <strong>{contact.name}</strong>
        <p>
          {open('/resume', en ? 'Read résumé' : 'Ver currículo')}
          {'  '}
          <a href={CV_PDF_URL} target="_blank" rel="noreferrer">
            PDF ↗
          </a>
        </p>
      </>
    );
  }
  if (cmd === 'pato') {
    return <pre>{`  __\n<(o )___   ${en ? 'quack.' : 'quá.'}\n ( ._> /\n  ~~~~~`}</pre>;
  }
  return (
    <p>
      {en ? 'Unknown command. Try' : 'Comando desconhecido. Tente'} {action('help')}
    </p>
  );
}

export function Terminal({ lang }: Props) {
  const en = lang === 'en';
  const modal = useRef<HTMLDialogElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const history = useRef<string[]>([]);
  const cursor = useRef(0);
  const draft = useRef('');
  const [lines, setLines] = useState<string[]>([]);
  const close = () => modal.current?.close();
  const [active, setActive] = useState(false);
  const [paused, setPaused] = useState(false);
  const [preview, setPreview] = useState('');
  const scene = parse(preview || lines.at(-1) || 'clear');
  const previous = parse(lines.at(-2) || '');
  if (scene.cmd === 'skills' && ['project', 'projects'].includes(previous.cmd)) {
    scene.query = previous.query;
  }
  function showTerminal() {
    modal.current?.showModal();
    setActive(true);
    setLines((prev) => (prev.length ? prev : ['help']));
    if (window.matchMedia('(pointer:fine)').matches) {
      field.current?.focus({ preventScroll: true });
    }
  }
  useEffect(() => {
    if (location.hash === '#terminal') {
      showTerminal();
    }
  }, []);
  useLayoutEffect(() => {
    const area = log.current;
    if (area && area.lastElementChild instanceof HTMLElement) {
      const latestEntry = area.lastElementChild;
      area.scrollTop = latestEntry.offsetTop - parseFloat(getComputedStyle(latestEntry).marginTop);
    }
  }, [lines]);
  function run(raw: string) {
    setPreview('');
    const line = raw.trim();
    if (!line) {
      return;
    }
    history.current = [...history.current.slice(-99), line];
    cursor.current = history.current.length;
    if (field.current) {
      field.current.value = '';
    }
    const cmd = line.toLowerCase();
    if (['exit', 'sair'].includes(cmd)) {
      close();
      return;
    }
    setLines((prev) => (['clear', 'limpar'].includes(cmd) ? [] : [...prev.slice(-49), line]));
    if (window.matchMedia('(pointer:fine)').matches) {
      field.current?.focus({ preventScroll: true });
    }
  }
  return (
    <>
      <button className={s.trigger} type="button" aria-haspopup="dialog" onClick={showTerminal}>
        <IconTerminal2 size={18} />
        Terminal
      </button>
      <dialog
        ref={modal}
        data-matrix-terminal=""
        className={s.terminal}
        aria-label="Terminal"
        onClose={() => {
          setActive(false);
          setPreview('');
        }}
      >
        {active && <MatrixScene {...scene} lang={lang} paused={paused} />}
        <div className={s.bar}>
          <strong>
            <IconTerminal2 size={21} /> leobrqz@portfolio
          </strong>
          <button type="button" className={s.pause} onClick={() => setPaused(!paused)}>
            {paused ? (en ? 'Resume' : 'Animar') : en ? 'Pause' : 'Pausar'}
          </button>
          <button type="button" onClick={close}>
            {en ? 'Close' : 'Sair'} <kbd>Esc</kbd>
            <IconX size={18} />
          </button>
        </div>
        <div className={s.log} role="log" aria-label={en ? 'History' : 'Histórico'} ref={log}>
          {lines.map((line, index) => (
            <div className={s.entry} key={`${index}-${line}`}>
              <div className={s.echo}>
                <strong>~/portfolio ❯</strong> {line}
              </div>
              <Output lang={lang} line={line} run={run} close={close} preview={setPreview} />
            </div>
          ))}
        </div>
        <form
          className={s.form}
          onSubmit={(event) => {
            event.preventDefault();
            run(field.current?.value || '');
          }}
        >
          <div className={s.prompt}>
            <label htmlFor="command">~ ❯</label>
            <input
              id="command"
              aria-label={en ? 'Command' : 'Comando'}
              ref={field}
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              placeholder={en ? 'Type a command…' : 'Digite um comando…'}
              onKeyDown={(e) => {
                const input = e.currentTarget;
                if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
                  e.preventDefault();
                  const n = history.current.length;
                  if (cursor.current === n) {
                    draft.current = input.value;
                  }
                  cursor.current = Math.max(
                    0,
                    Math.min(n, cursor.current + (e.key === 'ArrowUp' ? -1 : 1))
                  );
                  input.value = history.current[cursor.current] ?? draft.current;
                } else if (e.key === 'Tab' && !e.shiftKey && input.value) {
                  const match = commands.find(
                    (c) => c.startsWith(input.value) && c !== input.value
                  );
                  if (match && !commands.includes(input.value)) {
                    e.preventDefault();
                    input.value = match;
                  }
                } else if (e.ctrlKey && e.key === 'l') {
                  e.preventDefault();
                  run('clear');
                }
              }}
            />
            <button type="submit" aria-label={en ? 'Run' : 'Executar'}>
              <IconCornerDownLeft size={20} />
            </button>
          </div>
          <div className={s.hints}>
            <button type="button" onClick={() => run('help')}>
              help
            </button>
            <button type="button" onClick={() => run('projects')}>
              projects
            </button>
            <button type="button" onClick={() => run('contact')}>
              contact
            </button>
            <span>
              ↑ ↓ {en ? 'history' : 'histórico'}
              {'  '} Tab {en ? 'complete' : 'completar'}
            </span>
          </div>
        </form>
      </dialog>
    </>
  );
}
