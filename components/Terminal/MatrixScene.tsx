import { useEffect, useRef } from 'react';
import { PROJECT_LOGOS } from '@/components/Projects/ProjectLogo';
import { contact } from '@/data/contact';
import { experience } from '@/data/experience';
import { getFallbackProjects } from '@/data/project_fallback';
import { skills, type SkillItem } from '@/data/skills';
import type { Lang } from '@/lib/i18n';
import s from './Terminal.module.css';

type Props = { cmd: string; query: string; lang: Lang; paused: boolean };
type Frame = { mark: string; title: string; detail: string; image?: string };

function frames(cmd: string, query: string, lang: Lang): Frame[] {
  const en = lang === 'en';
  switch (cmd) {
    case 'clear':
      return [];
    case 'help':
      return [
        { mark: 'LB', image: '/imgs/lb.svg', title: contact.name, detail: `@${contact.github}` },
      ];
    case 'project':
    case 'projects': {
      const items = getFallbackProjects(lang).flatMap((p, i) => {
        if (
          query &&
          Number(query) !== i + 1 &&
          p.name.toLowerCase() !== query &&
          p.displayName?.toLowerCase() !== query
        ) {
          return [];
        }
        const stack = Array.from(new Set([...p.languages, ...p.libraries, ...p.tools]));
        return [
          {
            mark: p.name.slice(0, 2).toUpperCase(),
            image: PROJECT_LOGOS[p.name],
            title: `${String(i + 1).padStart(2, '0')} / ${p.displayName || p.name}`,
            detail: stack.slice(0, 4).join(' + ') || p.name,
          },
        ];
      });
      if (items.length) {
        return items;
      }
      break;
    }
    case 'skills': {
      const projects = getFallbackProjects(lang);
      const selected =
        query &&
        projects.find(
          (p, i) =>
            Number(query) === i + 1 ||
            p.name.toLowerCase() === query ||
            p.displayName?.toLowerCase() === query
        );
      if (selected) {
        const stack = Array.from(
          new Set([...selected.languages, ...selected.libraries, ...selected.tools])
        );
        if (stack.length) {
          return stack.map((mark, i) => ({
            mark,
            title: selected.displayName || selected.name,
            detail: `[ ${i + 1} / ${stack.length} ]  ${mark}`,
          }));
        }
      }
      return Object.values(skills).flatMap((group: SkillItem[]) =>
        group.map(({ name }) => {
          const used = projects.filter((p) =>
            [...p.languages, ...p.libraries, ...p.tools].some(
              (t) => t.toLowerCase() === name.toLowerCase()
            )
          );
          return {
            mark: name,
            title: used.length ? (en ? 'Used in' : 'Usado em') : name,
            detail: used.length
              ? used
                  .slice(0, 3)
                  .map((p) => p.displayName || p.name)
                  .join(' / ')
              : group
                  .map((item) => item.name)
                  .slice(0, 4)
                  .join(' · '),
          };
        })
      );
    }
    case 'experience':
      return experience.map((job) => ({
        mark: job.company,
        title: job.title[lang],
        detail: job.period?.[lang] || job.location,
      }));
    case 'resume':
      return [
        {
          mark: 'CV',
          title: contact.name,
          detail: experience.map((job) => job.company).join(' / '),
        },
      ];
    case 'contact':
      return [
        { mark: '@', title: 'E-mail', detail: contact.email },
        { mark: 'git', title: 'GitHub', detail: `github.com/${contact.github}` },
        { mark: 'in', title: 'LinkedIn', detail: `linkedin.com/in/${contact.linkedin}` },
      ];
    case 'pato':
      return [{ mark: '<(o )___', title: '( ._> /', detail: en ? 'quack.' : 'quá.' }];
  }
  return [
    { mark: '?', title: query || cmd, detail: en ? 'Not found / help' : 'Não encontrado / help' },
  ];
}

const columns = 76;
const rows = 46;
const alphabet = '01<>/{}+*#=ﾊﾐﾋｰｳｼﾅﾓﾆｻﾜﾂｵﾘﾈ';
const seed = (n: number) => Math.abs(Math.sin(n * 712.34) * 43758.5453) % 1;

// Sample the actual project artwork into a grid of glyph brightness values.
function raster(frame: Frame, image?: HTMLImageElement) {
  const buffer = document.createElement('canvas');
  buffer.width = columns;
  buffer.height = rows;
  const pen = buffer.getContext('2d');
  if (!pen) {
    return [];
  }
  pen.fillStyle = 'white';
  if (image) {
    const width = frame.mark === 'LB' ? 66 : 46;
    pen.drawImage(image, (columns - width) / 2, 0, width, rows);
  } else {
    pen.textAlign = 'center';
    pen.textBaseline = 'middle';
    pen.font = `bold ${Math.min(46, 114 / frame.mark.length)}px monospace`;
    pen.fillText(frame.mark, 38, 24, 74);
  }
  const pixels = pen.getImageData(0, 0, columns, rows).data;
  return Array.from({ length: columns * rows }, (_, i) => {
    const j = i * 4;
    return (
      (pixels[j + 3] / 255) * (0.28 + (0.72 * (pixels[j] + pixels[j + 1] + pixels[j + 2])) / 765)
    );
  });
}

export function MatrixScene({ cmd, query, lang, paused }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const clock = useRef(0);
  const playback = useRef({ key: '', index: 0, elapsed: 0 });
  const field = useRef(new Float32Array(columns * rows));
  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext('2d');
    if (!el || !ctx) {
      return;
    }
    const slides = frames(cmd, query, lang);
    const noise = Float64Array.from({ length: columns * rows }, (_, i) => seed(i));
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const key = `${cmd} ${query}`;
    const position = playback.current;
    let current = position.key === key ? position.index : 0,
      elapsed = position.key === key ? position.elapsed : 0,
      raf = 0,
      last = 0,
      pointerX = -1000,
      pointerY = -1000;
    let target: number[] = [];
    let pending: HTMLImageElement | undefined;
    const select = () => {
      const slide = slides[current];
      if (pending) {
        pending.onload = null;
      }
      target = slide ? raster(slide) : [];
      if (slide?.image) {
        const image = new Image();
        pending = image;
        image.onload = () => {
          target = raster(slide, image);
          redraw();
        };
        image.src = slide.image;
      }
    };
    const draw = (now: number) => {
      const still = paused || reduced.matches;
      if (!still) {
        raf = requestAnimationFrame(draw);
      }
      if (!still && now - last < 33) {
        return;
      }
      const dt = still ? 0 : Math.min(0.06, (now - last) / 1000);
      last = now;
      clock.current += dt;
      elapsed += dt;
      if (slides.length > 1 && elapsed > 3.8) {
        current = (current + 1) % slides.length;
        elapsed = 0;
        select();
      }
      const slide = slides[current];
      const time = clock.current;
      const w = el.clientWidth,
        h = el.clientHeight,
        dpr = Math.min(devicePixelRatio, 1.5);
      if (el.width !== Math.round(w * dpr) || el.height !== Math.round(h * dpr)) {
        el.width = Math.round(w * dpr);
        el.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      const mobile = w <= 900;
      const x = mobile ? w / 2 : (w + Math.min(w * 0.57, 680 + w * 0.05)) / 2;
      const y = mobile ? 54 + Math.min(h * 0.105, 85) : h * 0.43;
      const step = mobile
        ? Math.min(w * 0.006, h * 0.0034, 2.8)
        : Math.min(((w - x) * 1.72) / columns, h * 0.009);
      ctx.fillStyle = '#030705';
      ctx.fillRect(0, 0, w, h);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const chars = (slide?.title.replace(/\s/g, '') || '') + alphabet;
      ctx.font = '12px monospace';
      for (let col = 0; col < w / 16; col++) {
        const px = col * 16 + 8;
        const head = (seed(col + 1) * 1800 + time * (24 + seed(col + 3) * 74)) % (h + 420);
        for (let k = 0; k < 26; k++) {
          const py = head - k * 15;
          if (py < 0 || py > h) {
            continue;
          }
          const dist = Math.hypot(px - x, py - y);
          ctx.globalAlpha =
            (1 - k / 26) * (k === 0 ? 0.73 : 0.29) * Math.min(1, dist / (step * 48));
          ctx.fillStyle = k === 0 ? '#dcffac' : '#72f78d';
          ctx.fillText(
            chars[Math.floor(seed(col * 133 + k + Math.floor(time * 3)) * chars.length)],
            px,
            py
          );
        }
      }
      ctx.font = `bold ${Math.max(3, step * 1.18)}px monospace`;
      const glyphs = slide?.mark.toUpperCase() || '01';
      for (let i = 0; i < field.current.length; i++) {
        const col = i % columns,
          row = Math.floor(i / columns);
        const glow =
          field.current[i] +
          ((target[i] || 0) - field.current[i]) *
            (still ? 1 : Math.min(1, dt * (5 + noise[i] * 12)));
        field.current[i] = glow;
        if (glow < 0.05) {
          continue;
        }
        const px = x + (col - 37.5) * step;
        const py = y + (row - 22.5) * step;
        const dx = px - pointerX;
        const dy = py - pointerY;
        const lift =
          still || Math.abs(dx) >= 85 || Math.abs(dy) >= 85
            ? 0
            : Math.max(0, 1 - Math.hypot(dx, dy) / 85);
        const scan = (row + time * 13) % 55 < 2;
        ctx.globalAlpha = Math.min(1, glow * (0.76 + noise[i] * 0.38) + lift);
        ctx.fillStyle = scan || lift > 0.3 ? '#f6ffe6' : glow > 0.7 ? '#dcff58' : '#79fa90';
        const glyph =
          noise[i] > 0.5
            ? glyphs[i % glyphs.length]
            : alphabet[(i + Math.floor(time * 4)) % alphabet.length];
        ctx.fillText(glyph, px, py - lift * 12 - (1 - glow) * step * 2);
      }
      ctx.globalAlpha = 1;
      if (!slide) {
        return;
      }
      const caption = y + step * 23 + (mobile ? 13 : 32);
      const maxWidth = mobile ? w * 0.88 : (w - x) * 1.8;
      ctx.fillStyle = '#efffe4';
      ctx.font = `bold ${mobile ? 12 : 17}px monospace`;
      ctx.fillText(slide.title, x, caption, maxWidth);
      ctx.font = `${mobile ? 10 : 13}px monospace`;
      ctx.fillStyle = '#beec91';
      ctx.fillText(slide.detail, x, caption + (mobile ? 16 : 25), maxWidth);
      if (!mobile && slides.length > 1) {
        ctx.fillStyle = '#cbff64';
        ctx.fillRect(x - 55, caption + 49, 110 * (still ? 1 : elapsed / 3.8), 1);
      }
    };
    function redraw() {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(draw);
    }
    function move(event: PointerEvent) {
      pointerX = event.clientX;
      pointerY = event.clientY;
    }
    select();
    redraw();
    window.addEventListener('pointermove', move);
    window.addEventListener('resize', redraw);
    reduced.addEventListener('change', redraw);
    return () => {
      playback.current = { key, index: current, elapsed };
      if (pending) {
        pending.onload = null;
      }
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('resize', redraw);
      reduced.removeEventListener('change', redraw);
    };
  }, [cmd, query, lang, paused]);
  return <canvas ref={canvas} className={s.landscape} aria-hidden="true" />;
}
