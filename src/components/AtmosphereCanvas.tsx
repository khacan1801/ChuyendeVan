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
  lineWidth: number;
  isAccent: boolean;
}

interface Ember {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftX: number;
  phase: number;
  alpha: number;
  isAccent: boolean;
}

/**
 * Layered cinematic rain, drifting crimson/amber embers, and subtle optical depth on HTML5 Canvas.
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
    const readColors = () => {
      const style = getComputedStyle(document.documentElement);
      return {
        accent: style.getPropertyValue('--accent').trim() || '#cc3a3e',
        secondary: style.getPropertyValue('--accent-secondary').trim() || '#c99e67',
        ink: style.getPropertyValue('--ink').trim() || '#f3ece1',
      };
    };

    let colors = readColors();
    let width = 0;
    let height = 0;
    let rafId = 0;
    let tick = 0;

    const count = intensity === 'hero' ? 76 : 36;
    const emberCount = intensity === 'hero' ? 24 : 10;
    const drops: Drop[] = [];
    const embers: Ember[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      colors = readColors();
    };

    const initParticles = () => {
      drops.length = 0;
      embers.length = 0;
      for (let i = 0; i < count; i++) {
        const depth = 0.4 + Math.random() * 1.1; // parallax depth factor
        drops.push({
          x: Math.random() * (width || 1200),
          y: Math.random() * (height || 700),
          len: (intensity === 'hero' ? 40 + Math.random() * 82 : 28 + Math.random() * 52) * depth,
          speed: (intensity === 'hero' ? 2.2 + Math.random() * 3.8 : 1.3 + Math.random() * 2.1) * depth,
          alpha: (intensity === 'hero' ? 0.08 + Math.random() * 0.24 : 0.04 + Math.random() * 0.12) * Math.min(depth, 1.1),
          lineWidth: depth > 1.15 ? 1.45 : 0.85,
          isAccent: Math.random() < (intensity === 'hero' ? 0.58 : 0.35),
        });
      }
      for (let i = 0; i < emberCount; i++) {
        embers.push({
          x: Math.random() * (width || 1200),
          y: Math.random() * (height || 700),
          radius: intensity === 'hero' ? 1.2 + Math.random() * 2.6 : 1 + Math.random() * 1.8,
          speedY: 0.25 + Math.random() * 0.55,
          driftX: 0.2 + Math.random() * 0.45,
          phase: Math.random() * Math.PI * 2,
          alpha: intensity === 'hero' ? 0.18 + Math.random() * 0.42 : 0.1 + Math.random() * 0.22,
          isAccent: Math.random() < 0.65,
        });
      }
    };

    const draw = () => {
      tick += 0.016;
      ctx.clearRect(0, 0, width, height);

      // Diagonal layered rain streaks
      for (const d of drops) {
        ctx.beginPath();
        ctx.lineWidth = d.lineWidth;
        ctx.globalAlpha = d.alpha;
        ctx.strokeStyle = d.isAccent ? colors.accent : colors.ink;
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - d.len * 0.17, d.y + d.len);
        ctx.stroke();

        if (!prefersReduced) {
          d.y += d.speed;
          d.x -= d.speed * 0.17;
          if (d.y > height + 50 || d.x < -50) {
            d.y = -d.len - Math.random() * 70;
            d.x = Math.random() * (width + 140);
          }
        }
      }

      // Soft floating embers / bokeh motes
      for (const e of embers) {
        const pulse = 0.65 + 0.35 * Math.sin(tick * 2.1 + e.phase);
        const r = e.radius * (0.9 + 0.18 * pulse);
        const grad = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, r * 3.2);
        const c = e.isAccent ? colors.accent : colors.secondary;
        grad.addColorStop(0, c);
        grad.addColorStop(1, 'transparent');

        ctx.beginPath();
        ctx.globalAlpha = e.alpha * pulse;
        ctx.fillStyle = grad;
        ctx.arc(e.x, e.y, r * 3.2, 0, Math.PI * 2);
        ctx.fill();

        if (!prefersReduced) {
          e.y -= e.speedY;
          e.x += Math.sin(tick * 1.1 + e.phase) * e.driftX;
          if (e.y < -20) {
            e.y = height + 20;
            e.x = Math.random() * width;
          }
        }
      }

      ctx.globalAlpha = 1;
      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    resize();
    initParticles();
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
