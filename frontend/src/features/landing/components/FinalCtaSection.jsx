import { Link } from 'react-router-dom';
import { useHomepageTheme } from '../../../hooks/useHomepageTheme';

const CTA_THEME_CONFIG = {
  tet: {
    bg: 'bg-gradient-to-b from-[#FFF6EC] via-[#FAEFE2] to-[#F4E3D4]',
    ribbons: [
      'rgba(242, 156, 168, 0.16)',
      'rgba(242, 182, 46, 0.11)',
      'rgba(181, 32, 46, 0.07)',
    ],
  },
  christmas: {
    bg: 'bg-gradient-to-b from-[#FBF6F0] via-[#F6ECE6] to-[#EFE2D9]',
    ribbons: [
      'rgba(139, 30, 43, 0.07)',
      'rgba(31, 74, 56, 0.06)',
      'rgba(197, 160, 89, 0.12)',
    ],
  },
  default: {
    bg: 'bg-gradient-to-b from-[#F4EFE6] via-[#F6F1E8] to-[#EDE5D8]',
    ribbons: [
      'rgba(197, 160, 89, 0.14)',
      'rgba(184, 91, 53, 0.10)',
      'rgba(221, 167, 165, 0.14)',
    ],
  },
};

export function FinalCtaSection({ onOpenQuiz }) {
  const { isChristmas, isTet } = useHomepageTheme();
  const themeKey = isTet ? 'tet' : isChristmas ? 'christmas' : 'default';
  const { bg, ribbons } = CTA_THEME_CONFIG[themeKey];

  return (
    <section id="ctaSection" className="w-full px-6 lg:px-12 pb-20">
      <div
        className={`max-w-5xl mx-auto relative overflow-hidden rounded-3xl border border-outline-variant/25 py-16 sm:py-20 px-6 sm:px-12 text-center shadow-sm transition-colors duration-500 ${bg}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,rgba(255,252,247,0.65)_0%,rgba(237,229,216,0.2)_60%,rgba(224,213,196,0.35)_100%)]"
        />

        <svg
          aria-hidden="true"
          viewBox="0 0 1200 260"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-44 sm:h-52 z-[1]"
        >
          <path
            d="M0,90 C280,35 560,145 900,80 C1050,52 1140,68 1200,85 L1200,260 L0,260 Z"
            fill={ribbons[0]}
          />
          <path
            d="M0,145 C320,195 640,85 960,145 C1090,170 1160,150 1200,135 L1200,260 L0,260 Z"
            fill={ribbons[1]}
          />
          <path
            d="M0,195 C360,155 720,230 1200,175 L1200,260 L0,260 Z"
            fill={ribbons[2]}
          />
        </svg>

        <div className="relative z-10 flex flex-col items-center gap-5">
          <h2 className="font-display-lg text-3xl sm:text-5xl text-on-surface tracking-tight leading-[1.24] max-w-2xl">
            Khám Phá{' '}
            <span className="italic font-normal text-primary">Sắc Độ Độc Bản</span>{' '}
            Dành Riêng Cho Bạn
          </h2>

          <p className="font-body-lg text-sm sm:text-base text-on-surface-variant max-w-xl leading-relaxed text-balance">
            Chụp selfie hoặc trả lời vài câu hỏi để tìm bảng màu tôn da và mỹ phẩm hợp với bạn.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2 w-full sm:w-auto">
            <Link
              to="/studio"
              className="taste-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-primary text-on-primary font-sans text-sm font-semibold shadow-lg hover:shadow-xl hover:bg-primary/90 transition-colors duration-300"
            >
              <span className="material-symbols-outlined text-[19px]">camera_front</span>
              <span>Quét selfie bằng AI</span>
            </Link>

            <button
              type="button"
              onClick={onOpenQuiz}
              className="taste-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-surface-container-lowest/90 border border-outline-variant/40 text-on-surface font-sans text-sm font-semibold hover:bg-surface-container transition-colors duration-300"
            >
              <span className="material-symbols-outlined text-[19px]">palette</span>
              <span>Trắc nghiệm 30 giây</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
