import { useEffect, useRef } from 'react';
import { useHomepageTheme } from '../../hooks/useHomepageTheme';

export function SnowfallOverlay() {
  const canvasRef = useRef(null);
  const { isChristmas } = useHomepageTheme();

  useEffect(() => {
    if (!isChristmas) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let t = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const flakes = Array.from({ length: 55 }, (_, i) => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 1.6 + (i % 4) * 0.9,
      vy: 0.4 + (i % 5) * 0.16,
      vx: (i % 2 === 0 ? 1 : -1) * 0.18,
      alpha: 0.35 + (i % 3) * 0.18,
      warm: i % 5 === 0,
    }));

    const draw = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      flakes.forEach((f) => {
        f.y += f.vy;
        f.x += f.vx + Math.sin(t + f.r) * 0.2;
        if (f.y > h + 8) {
          f.y = -8;
          f.x = Math.random() * w;
        }
        if (f.x > w + 8) f.x = -8;
        if (f.x < -8) f.x = w + 8;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = f.warm
          ? `rgba(197, 160, 89, ${f.alpha * 0.65})`
          : `rgba(255, 255, 255, ${f.alpha})`;
        ctx.shadowColor = 'rgba(139, 30, 43, 0.12)';
        ctx.shadowBlur = 3;
        ctx.fill();
      });

      t += 0.016;
      rafId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [isChristmas]);

  if (!isChristmas) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-40"
    />
  );
}
