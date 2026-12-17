import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useHomepageTheme } from '../../hooks/useHomepageTheme';

export function HeroSection({ onOpenQuiz }) {
  const canvasRef = useRef(null);
  const { isChristmas } = useHomepageTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let t = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const ribbons = isChristmas
      ? [
          { color: 'rgba(139, 30, 43, 0.07)', amp: 34, freq: 0.004, yOffset: 0.36, speed: 0.01 },
          { color: 'rgba(31, 74, 56, 0.06)', amp: 44, freq: 0.003, yOffset: 0.56, speed: -0.008 },
          { color: 'rgba(197, 160, 89, 0.12)', amp: 28, freq: 0.005, yOffset: 0.74, speed: 0.012 },
        ]
      : [
          { color: 'rgba(197, 160, 89, 0.14)', amp: 36, freq: 0.004, yOffset: 0.34, speed: 0.012 },
          { color: 'rgba(184, 91, 53, 0.10)', amp: 48, freq: 0.003, yOffset: 0.54, speed: -0.009 },
          { color: 'rgba(221, 167, 165, 0.14)', amp: 30, freq: 0.005, yOffset: 0.72, speed: 0.015 },
        ];

    const draw = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      ribbons.forEach((r) => {
        ctx.beginPath();
        const baseY = h * r.yOffset;
        ctx.moveTo(0, baseY);
        for (let x = 0; x <= w; x += 24) {
          const y = baseY + Math.sin(x * r.freq + t * r.speed * 60) * r.amp;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fillStyle = r.color;
        ctx.fill();
      });

      if (!prefersReduced) {
        t += 0.016;
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [isChristmas]);

  return (
    <section
      id="heroSection"
      className={`w-full min-h-[calc(100vh-5rem)] flex flex-col items-center justify-center px-6 lg:px-12 py-14 lg:py-20 relative overflow-hidden select-none transition-colors duration-500 ${
        isChristmas
          ? 'bg-gradient-to-b from-[#FBF6F0] via-[#F6ECE6] to-[#EFE2D9]'
          : 'bg-gradient-to-b from-[#F4EFE6] via-[#F6F1E8] to-[#EDE5D8]'
      }`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_center,rgba(255,252,247,0.65)_0%,rgba(237,229,216,0.2)_60%,rgba(224,213,196,0.35)_100%)]"
      />

      <canvas
        ref={canvasRef}
        id="heroChromaticCanvas"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none z-[2]"
      />

      <div className="max-w-4xl mx-auto w-full flex flex-col items-center text-center relative z-10">
        {isChristmas && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-container-lowest/90 border border-[#8B1E2B]/25 text-[#8B1E2B] text-xs font-semibold mb-5 shadow-2xs"
          >
            <span className="material-symbols-outlined text-[15px]">ac_unit</span>
            <span>Holiday Edition · Gợi ý sắc son mùa lễ hội</span>
          </motion.div>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="font-display-lg text-display-lg-mobile sm:text-5xl lg:text-[62px] text-on-surface tracking-tight leading-[1.1] mb-space-md"
        >
          Đánh Thức{' '}
          <span
            className={`italic font-normal transition-colors duration-500 ${
              isChristmas ? 'text-[#8B1E2B]' : 'text-primary'
            }`}
          >
            Vẻ Đẹp Độc Bản
          </span>{' '}
          <br className="hidden sm:inline" />
          Qua Bảng Màu Cá Nhân
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="font-body-lg text-body-md md:text-body-lg text-on-surface-variant max-w-2xl mb-space-xl leading-relaxed text-balance"
        >
          Công nghệ AI phân tích sắc tố da (Undertone) và độ tương phản tự nhiên,
          <br className="hidden md:inline" /> giúp bạn chọn đúng bảng màu chuẩn gu cùng mỹ phẩm phù
          hợp nhất.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-center gap-space-sm w-full sm:w-auto"
        >
          <button
            type="button"
            onClick={onOpenQuiz}
            className={`taste-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-sans text-sm font-semibold tracking-normal shadow-lg hover:shadow-xl group transition-colors duration-300 ${
              isChristmas
                ? 'bg-[#8B1E2B] text-white hover:bg-[#1F4A38]'
                : 'bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary'
            }`}
          >
            <span
              className="material-symbols-outlined text-[19px] transition-transform group-hover:rotate-12"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              biotech
            </span>
            <span>Chẩn Đoán Undertone Nhanh (30s)</span>
          </button>

          <Link
            to="/studio"
            className="taste-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-md hover:bg-surface-container text-on-surface font-sans text-sm font-semibold tracking-normal border border-outline-variant/40 shadow-xs"
          >
            <span className="material-symbols-outlined text-[19px]">camera_front</span>
            <span>Quét Ảnh Studio AI</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
