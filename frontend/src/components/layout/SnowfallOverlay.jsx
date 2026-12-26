import { useEffect, useRef } from 'react';
import { useHomepageTheme } from '../../hooks/useHomepageTheme';

export function SnowfallOverlay() {
  const canvasRef = useRef(null);
  const { isChristmas, isTet } = useHomepageTheme();
  const isActive = isChristmas || isTet;

  useEffect(() => {
    if (!isActive) return;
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

    const count = isTet ? 28 : 55;
    const particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: isTet ? 3.5 + (i % 3) * 1.4 : 1.6 + (i % 4) * 0.9,
      vy: isTet ? 0.5 + (i % 4) * 0.18 : 0.4 + (i % 5) * 0.16,
      vx: (i % 2 === 0 ? 1 : -1) * 0.22,
      alpha: isTet ? 0.55 + (i % 3) * 0.12 : 0.35 + (i % 3) * 0.18,
      angle: Math.random() * Math.PI * 2,
      spin: (i % 2 === 0 ? 1 : -1) * 0.015,
      alt: i % 2 === 0,
    }));

    const draw = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      particles.forEach((p) => {
        p.y += p.vy;
        p.x += p.vx + Math.sin(t + p.r) * 0.22;
        p.angle += p.spin;
        if (p.y > h + 12) {
          p.y = -12;
          p.x = Math.random() * w;
        }
        if (p.x > w + 12) p.x = -12;
        if (p.x < -12) p.x = w + 12;

        if (isTet) {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r, p.r * 0.58, 0, 0, Math.PI * 2);
          ctx.fillStyle = p.alt
            ? `rgba(242, 156, 168, ${p.alpha})`
            : `rgba(242, 182, 46, ${p.alpha * 0.85})`;
          ctx.fill();
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = p.alt
            ? `rgba(255, 255, 255, ${p.alpha})`
            : `rgba(197, 160, 89, ${p.alpha * 0.65})`;
          ctx.shadowColor = 'rgba(139, 30, 43, 0.12)';
          ctx.shadowBlur = 3;
          ctx.fill();
        }
      });

      t += 0.016;
      rafId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [isActive, isTet]);

  if (!isActive) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-40"
    />
  );
}
