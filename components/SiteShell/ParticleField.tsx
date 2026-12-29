import { useEffect, useRef } from 'react';
import { PROJECT_LOGOS } from '@/components/Projects/ProjectLogo';
import styles from './SiteShell.module.css';

type Point = { x: number; y: number; light: number };
const glyphs = '01<>/{}+*#=ﾊﾐﾋｰｳｼﾅﾓﾆｻﾜﾂｵﾘﾈ';
const clamp = (n: number) => Math.max(0, Math.min(1, n));
const mix = (a: number, b: number, amount: number) => a + (b - a) * amount;

async function logoPoints(src: string) {
  const image = new Image();
  image.src = src;
  await image.decode();
  const mask = document.createElement('canvas');
  mask.width = 32;
  mask.height = 32;
  const ctx = mask.getContext('2d');
  if (!ctx) {
    return [];
  }
  ctx.drawImage(image, 0, 0, 32, 32);
  const pixels = ctx.getImageData(0, 0, 32, 32).data;
  const points: Point[] = [];
  for (let i = 0; i < pixels.length; i += 4) {
    if (pixels[i + 3] < 90) {
      continue;
    }
    const light = (pixels[i] + pixels[i + 1] + pixels[i + 2]) / 765;
    points.push({ x: ((i / 4) % 32) - 15.5, y: Math.floor(i / 128) - 15.5, light });
  }
  return points;
}

export function ParticleField() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) {
      return;
    }
    const terminal = document.querySelector<HTMLDialogElement>('[data-matrix-terminal]');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const cache = new Map<string, Point[]>();
    const particles = Array.from({ length: 4600 }, (_, i) => {
      const u = Math.random();
      const v = Math.random();
      const depth = Math.random();
      return {
        u,
        band: i % 3 ? (i % 2 ? 0.24 : 0.76) + (v - 0.5) ** 3 * 1.6 : v,
        offset: v * 3,
        speed: 0.009 + depth * 0.006,
        parallax: 0.03 + depth * 0.06,
        depth,
        phase: Math.random() * Math.PI * 2,
        dx: 0,
        dy: 0,
      };
    });
    let w = 0,
      h = 0,
      frame = 0,
      last = 0,
      time = 0,
      scroll = window.scrollY,
      wave = 0;
    let mx = -500,
      my = -500,
      px = mx,
      py = my,
      force = 0;
    let open = !!terminal?.open,
      blend = open ? 1 : 0;
    let selected: Element | null = null,
      points: Point[] = [],
      logoX = 0,
      logoY = 0,
      formation = 0,
      spacing = 3;

    function highlight(target: EventTarget | null) {
      const row =
        target instanceof Element ? target.closest<HTMLElement>('[data-field-project]') : null;
      if (row === selected) {
        return;
      }
      selected = row;
      const src = row && PROJECT_LOGOS[row.dataset.fieldProject || ''];
      if (!src || !row || w < 760) {
        selected = null;
        return;
      }
      const rect = row.getBoundingClientRect();
      const margin = Math.min(rect.left, 130);
      spacing = margin / 41;
      logoX = rect.left - margin / 2;
      logoY = Math.min(h - 65, Math.max(65, rect.top + rect.height / 2));
      points = cache.get(src) || [];
      formation = 0;
      if (!points.length) {
        logoPoints(src)
          .then((result) => {
            cache.set(src, result);
            if (selected === row) {
              points = result;
            }
          })
          .catch(() => {
            /* Keep the field interactive if artwork is unavailable. */
          });
      }
    }
    function pointer(e: PointerEvent) {
      mx = e.clientX;
      my = e.clientY;
      if (!force) {
        px = mx;
        py = my;
      }
      force = 1;
      highlight(e.target);
    }
    function focus(e: FocusEvent) {
      highlight(e.target);
    }
    function leave() {
      highlight(null);
      force = 0;
    }
    function onScroll() {
      wave = Math.max(-1, Math.min(1, wave + (window.scrollY - scroll) / 220));
      scroll = window.scrollY;
      highlight(null);
    }

    const draw = (now: number) => {
      if (document.hidden || (open && blend >= 1)) {
        return;
      }
      const still = reduced.matches;
      if (!still) {
        frame = requestAnimationFrame(draw);
      }
      if (!still && now - last < (open || blend > 0 ? 15 : 32)) {
        return;
      }
      const dt = still ? 0 : Math.min(0.05, (now - last) / 1000);
      last = now;
      time += dt;
      blend = clamp(blend + dt * (open ? 1.85 : -1.5));
      const transition = blend * blend * (3 - 2 * blend);
      const ease = 1 - Math.exp(-dt * 9);
      px = mix(px, mx, ease);
      py = mix(py, my, ease);
      force = Math.max(0, force - dt * 0.38);
      wave *= Math.exp(-dt * 3);
      formation = mix(formation, selected && points.length && !open ? 1 : 0, ease);
      ctx.clearRect(0, 0, w, h);
      ctx.font = '12px monospace';
      const count = Math.min(particles.length, Math.max(1100, Math.round((w * h) / 305)));
      const waveLight = Math.abs(wave) * 0.09;
      let fill = '';
      let stroke = '';
      for (let i = 0; i < count; i++) {
        const p = particles[i];
        const { depth, phase } = p;
        // Warp parallel streams into two slowly crossing ribbons.
        const u = (p.u + time * p.speed) % 1;
        const x = u * (w + 100) - 50;
        const angle = u * 5.6 + time * 0.18 + p.offset;
        const y =
          ((p.band +
            0.145 * Math.sin(angle) +
            0.035 * Math.cos(2 * angle + time * 0.2) -
            (scroll * p.parallax) / h +
            10) %
            1) *
            h +
          (wave ? wave * 24 * Math.sin(u * 7 + time) : 0);
        const rx = x - px,
          ry = y - py;
        const pull = force ? force * clamp(1 - (rx * rx + ry * ry) / 41000) ** 2 : 0;
        const point = points[i];
        const amount = point ? formation : 0;
        const tx = point ? logoX + point.x * spacing : 0;
        const ty = point ? logoY + point.y * spacing : 0;
        p.dx = mix(p.dx, pull * (ry * 0.85 - rx * 0.3), ease);
        p.dy = mix(p.dy, pull * (-rx * 0.85 - ry * 0.3), ease);
        const sx = mix(x + p.dx, tx, amount);
        const sy = mix(y + p.dy, ty, amount);
        const edge = Math.abs(u - 0.5) * 2;
        const shimmer = 0.65 + 0.35 * Math.sin(time * 0.9 + phase);
        const base = (0.065 + 0.19 * edge * edge * edge) * shimmer * (0.45 + depth);
        const brightness = base + pull * 0.52 + waveLight;
        const alpha = clamp(mix(brightness, 0.23 + (point?.light ?? 0) * 0.48, amount));
        const color = amount > 0.15 || pull > 0.12 || depth > 0.91 ? '#e1ff4f' : '#b9ccb0';
        if (
          transition > depth * 0.65 ||
          (pull > 0.23 && i % 9 === 0) ||
          (depth > 0.987 && shimmer > 0.85 && !amount)
        ) {
          const fall = clamp((transition - depth * 0.65) / 0.35);
          ctx.globalAlpha = clamp(alpha + fall * 0.4);
          fill = fall > 0.35 ? '#72f78d' : '#dcff84';
          ctx.fillStyle = fill;
          ctx.fillText(
            glyphs[(i + Math.floor(time * 3)) % glyphs.length],
            mix(sx, Math.round(sx / 16) * 16, fall),
            (sy + fall * fall * (160 + phase * 60) + h) % h
          );
        } else if (depth < 0.62 || amount > 0.2) {
          ctx.globalAlpha = alpha;
          if (fill !== color) {
            fill = color;
            ctx.fillStyle = fill;
          }
          const size = amount > 0.2 ? spacing * 0.78 : 1 + depth;
          ctx.fillRect(sx, sy, size, size);
        } else {
          const length = 2 + depth * 3 + pull * 8;
          const slope =
            ((0.81 * Math.cos(angle) - 0.39 * Math.sin(2 * angle + time * 0.2)) * h) / w;
          ctx.globalAlpha = alpha;
          if (stroke !== color) {
            stroke = color;
            ctx.strokeStyle = stroke;
          }
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx + length + pull * ry * 0.13, sy + length * slope - pull * rx * 0.13);
          ctx.stroke();
        }
      }
    };
    function restart() {
      cancelAnimationFrame(frame);
      open = !!terminal?.open;
      if (reduced.matches) {
        blend = open ? 1 : 0;
      }
      frame = requestAnimationFrame(draw);
    }
    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      const scale = Math.min(devicePixelRatio, 1.5);
      canvas.width = Math.round(w * scale);
      canvas.height = Math.round(h * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      leave();
      restart();
    };
    const observer = new MutationObserver(restart);
    if (terminal) {
      observer.observe(terminal, { attributes: true, attributeFilter: ['open'] });
    }
    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll);
    window.addEventListener('pointermove', pointer);
    document.addEventListener('pointerleave', leave);
    document.addEventListener('focusin', focus);
    document.addEventListener('focusout', leave);
    document.addEventListener('visibilitychange', restart);
    reduced.addEventListener('change', restart);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', pointer);
      document.removeEventListener('pointerleave', leave);
      document.removeEventListener('focusin', focus);
      document.removeEventListener('focusout', leave);
      document.removeEventListener('visibilitychange', restart);
      reduced.removeEventListener('change', restart);
    };
  }, []);
  return <canvas className={styles.field} ref={ref} aria-hidden="true" />;
}
