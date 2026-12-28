import { useEffect, useRef } from 'react';
import type { ThemeId } from '../data/reportData';

interface AtmosphereCanvasProps {
  theme: ThemeId;
  intensity?: 'subtle' | 'hero';
}

interface Drop {
  x: number;
  y: number;
  len: number;
  speed: number;
  alpha: number;
  isAccent: boolean;
}

/**
 * Lightweight, theme-aware diagonal rain atmosphere on HTML5 Canvas.
 * Respects prefers-reduced-motion and redraws cleanly on resize/theme change.
 */
export function AtmosphereCanvas({ theme, intensity = 'subtle' }: AtmosphereCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const readAccent = () => {
      const style = getComputedStyle(document.documentElement);
      return {
        accent: style.getPropertyValue('--accent').trim() || '#cc3a3e',
        ink: style.getPropertyValue('--ink').trim() || '#f3ece1',
      };
    };

    let colors = readAccent();
    let width = 0;
    let height = 0;
    let rafId = 0;

    const count = intensity === 'hero' ? 54 : 26;
    const drops: Drop[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      colors = readAccent();
    };

    const initDrops = () => {
      drops.length = 0;
      for (let i = 0; i < count; i++) {
        drops.push({
          x: Math.random() * (width || 1200),
          y: Math.random() * (height || 700),
          len: intensity === 'hero' ? 45 + Math.random() * 75 : 30 + Math.random() * 55,
          speed: intensity === 'hero' ? 2.4 + Math.random() * 3.8 : 1.4 + Math.random() * 2.2,
          alpha: intensity === 'hero' ? 0.1 + Math.random() * 0.24 : 0.05 + Math.random() * 0.12,
          isAccent: Math.random() < (intensity === 'hero' ? 0.55 : 0.35),
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 1;
      for (const d of drops) {
        ctx.beginPath();
        ctx.globalAlpha = d.alpha;
        ctx.strokeStyle = d.isAccent ? colors.accent : colors.ink;
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - d.len * 0.16, d.y + d.len);
        ctx.stroke();

        if (!prefersReduced) {
          d.y += d.speed;
          d.x -= d.speed * 0.16;
          if (d.y > height + 40 || d.x < -40) {
            d.y = -d.len - Math.random() * 60;
            d.x = Math.random() * (width + 120);
          }
        }
      }
      ctx.globalAlpha = 1;
      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    resize();
    initDrops();
    draw();

    const onResize = () => {
      resize();
      if (prefersReduced) draw();
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [theme, intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
