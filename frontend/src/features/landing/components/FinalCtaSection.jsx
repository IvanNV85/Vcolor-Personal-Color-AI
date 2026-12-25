import { Link } from 'react-router-dom';

export function FinalCtaSection({ onOpenQuiz }) {
  return (
    <section id="ctaSection" className="w-full px-6 lg:px-12 pb-20">
      <div className="max-w-5xl mx-auto rounded-3xl bg-gradient-to-br from-surface-container-low via-surface to-primary-fixed/40 border border-primary/25 p-8 sm:p-12 text-center flex flex-col items-center gap-5 shadow-md">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-surface-container-lowest/90 border border-outline-variant/30 font-label-sm text-[11px] uppercase tracking-widest text-primary font-semibold">
          <span className="material-symbols-outlined text-[15px]">auto_awesome</span>
          Bắt đầu ngay hôm nay
        </span>

        <h2 className="font-headline-lg text-3xl sm:text-4xl text-on-surface max-w-2xl leading-tight">
          Sẵn Sàng Khám Phá Bảng Màu Dành Riêng Cho Bạn?
        </h2>

        <p className="font-body-md text-on-surface-variant max-w-xl">
          Thử quét ảnh selfie hoặc làm bài trắc nghiệm nhanh 30 giây — hoàn toàn miễn phí lần đầu.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1 w-full sm:w-auto">
          <Link
            to="/studio"
            className="taste-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-primary text-on-primary font-sans text-sm font-semibold shadow-md hover:bg-primary/90"
          >
            <span className="material-symbols-outlined text-[19px]">camera_front</span>
            <span>Quét Ảnh Studio AI</span>
          </Link>

          <button
            type="button"
            onClick={onOpenQuiz}
            className="taste-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-surface-container-lowest border border-outline-variant/40 text-on-surface font-sans text-sm font-semibold hover:bg-surface-container"
          >
            <span className="material-symbols-outlined text-[19px]">biotech</span>
            <span>Test Nhanh 30 Giây</span>
          </button>
        </div>
      </div>
    </section>
  );
}
