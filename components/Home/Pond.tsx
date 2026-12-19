'use client';

import { useEffect, useRef, useState } from 'react';
import {
  IconArrowLeft,
  IconArrowRight,
  IconCube,
  IconMoon,
  IconPlayerPause,
  IconPlayerPlay,
  IconRotate,
  IconSun,
  IconX,
} from '@tabler/icons-react';
import type { Lang } from '@/lib/i18n';
import type { createPond } from './pondScene';
import styles from './Pond.module.css';

export function Pond({ lang }: { lang: Lang }) {
  const en = lang === 'en';
  const modal = useRef<HTMLDialogElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<ReturnType<typeof createPond> | null>(null);
  const [open, setOpen] = useState(false);
  const [night, setNight] = useState(false);
  const [paused, setPaused] = useState(false);
  const [status, setStatus] = useState('loading');
  const [found, setFound] = useState(false);
  useEffect(() => {
    if (!open) {return;}
    let active = true;
    import('./pondScene')
      .then(({ createPond: setup }) => {
        if (!active || !canvas.current) {return;}
        const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
        setPaused(still);
        scene.current = setup(
          canvas.current,
          still,
          () => setFound(true),
          () => setStatus('error')
        );
        setStatus('ready');
      })
      .catch(() => {
        if (active) {setStatus('error');}
      });
    return () => {
      active = false;
      scene.current?.dispose();
      scene.current = null;
    };
  }, [open]);
  const title = en ? 'Duck island' : 'Ilha do pato';
  const hint = en
    ? 'Drag to rotate. Tap the water to feed the duck.'
    : 'Arraste para girar. Toque na água para alimentar o pato.';
  return (
    <>
      <button
        type="button"
        className={styles.launch}
        onClick={() => {
          setNight(false);
          setStatus('loading');
          setFound(false);
          modal.current?.showModal();
          setOpen(true);
        }}
      >
        <IconCube size={17} />
        {en ? '3D island' : 'Ilha 3D'}
      </button>
      <dialog
        ref={modal}
        aria-label={title}
        className={styles.modal}
        onClose={() => setOpen(false)}
      >
        <header>
          <span>{title}</span>
          <button
            type="button"
            aria-label={en ? 'Close' : 'Fechar'}
            onClick={() => modal.current?.close()}
          >
            <IconX />
          </button>
        </header>
        <div className={styles.sky} data-night={night}>
          {open && <canvas tabIndex={0} ref={canvas} aria-label={hint} />}
          {status !== 'ready' && (
            <p role="status">
              {status === 'error'
                ? en
                  ? 'WebGL unavailable. Reopen to retry.'
                  : 'WebGL indisponível. Reabra para tentar de novo.'
                : en
                  ? 'Loading…'
                  : 'Carregando…'}
            </p>
          )}
          {found && (
            <span role="status">
              {en
                ? 'You found the orangutan and three ducklings!'
                : 'Você achou o orangotango e três patinhos!'}
            </span>
          )}
        </div>
        <footer>
          <span>{hint}</span>
          <div>
            <button type="button" onClick={() => scene.current?.feed()}>
              {en ? 'Feed' : 'Alimentar'}
            </button>
            <button
              type="button"
              aria-label={en ? 'Rotate left' : 'Girar à esquerda'}
              onClick={() => scene.current?.rotate(-0.65)}
            >
              <IconArrowLeft />
            </button>
            <button
              type="button"
              aria-label={en ? 'Rotate right' : 'Girar à direita'}
              onClick={() => scene.current?.rotate(0.65)}
            >
              <IconArrowRight />
            </button>
            <button
              type="button"
              aria-label={en ? 'Reset view' : 'Restaurar vista'}
              onClick={() => scene.current?.reset()}
            >
              <IconRotate />
            </button>
            <button
              type="button"
              aria-label={en ? 'Night' : 'Noite'}
              aria-pressed={night}
              onClick={() => {
                scene.current?.light(!night);
                setNight(!night);
              }}
            >
              {night ? <IconSun /> : <IconMoon />}
            </button>
            <button
              type="button"
              aria-label={en ? 'Pause' : 'Pausar'}
              aria-pressed={paused}
              onClick={() => {
                scene.current?.pause(!paused);
                setPaused(!paused);
              }}
            >
              {paused ? <IconPlayerPlay /> : <IconPlayerPause />}
            </button>
          </div>
        </footer>
      </dialog>
    </>
  );
}
